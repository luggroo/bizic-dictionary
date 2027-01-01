"""Resume the immutable v0.5.0 Gitee APK mirror one verified asset at a time."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
from urllib.parse import quote

import requests

from apk_release_names import apk_names

TAG = 'v0.5.0'
REPO = 'luggroo/bizic-dictionary'
API = f'https://gitee.com/api/v5/repos/{REPO}'
RELEASE = 1555766
SOURCE = f'https://github.com/luggroo/bizic-apps/releases/download/{TAG}/'
CHECKSUM_HASH = '25cc64d86df2a22b034153eed555a1f47df0742e827aab2e7880207bd3c127e8'
NAMES = apk_names(TAG[1:])
TRANSIENT = {408, 429, 500, 502, 503, 504}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def fetch_source(name, directory):
    # This checksum file was verified against the published signed Apps release.
    r = requests.get(SOURCE + 'SHA256SUMS', timeout=(20, 90))
    r.raise_for_status()
    if digest(r.content) != CHECKSUM_HASH:
        raise ValueError('Upstream release checksum file changed')
    entries = {name: sha for sha, name in (line.split() for line in r.text.splitlines())}
    if not set(NAMES) <= entries.keys() or any(not re.fullmatch(r'[a-f0-9]{64}', entries[n]) for n in NAMES):
        raise ValueError('Invalid upstream APK checksum list')
    file = directory / name
    if name == 'SHA256SUMS':
        data = ''.join(f'{entries[n]}  {NAMES[n]}\n' for n in sorted(NAMES)).encode()
        file.write_bytes(data)
        return file, digest(data)
    if name not in NAMES:
        raise ValueError('Unexpected APK')
    with requests.get(SOURCE + name, stream=True, timeout=(20, 120)) as download:
        download.raise_for_status()
        with file.open('wb') as output:
            for chunk in download.iter_content(256 * 1024):
                output.write(chunk)
    with file.open('rb') as f:
        actual = hashlib.file_digest(f, 'sha256').hexdigest()
    if actual != entries[name]:
        raise ValueError('Downloaded APK checksum mismatch')
    return file, entries[name]


def publish(name, file, expected):
    token = os.environ['GITEE_RELEASE_TOKEN']
    if not token:
        raise ValueError('Missing release token')
    public_name = NAMES.get(name, name)
    endpoint = f'/releases/{RELEASE}/attach_files'
    url = f'https://gitee.com/{REPO}/releases/download/{TAG}/{quote(public_name, safe="")}'

    def api(suffix, **options):
        r = requests.get(API + suffix, headers={'Authorization': 'token ' + token},
                         timeout=(20, 90), allow_redirects=False, **options)
        if not 200 <= r.status_code < 300:
            raise RuntimeError(f'Gitee metadata HTTP {r.status_code}')
        return r.json()

    release = api('/releases/tags/' + TAG)
    if int(release['id']) != RELEASE:
        raise RuntimeError('Unexpected Gitee release: refusing to modify it')
    # The GitHub and Gitee tags were restored separately; ensure the exact tag
    # still exists before trying the large multipart transfer.
    refs = subprocess.check_output(
        ['git', 'ls-remote', '--refs', f'https://gitee.com/{REPO}.git', f'refs/tags/{TAG}'],
        text=True, timeout=60)
    if refs.split() != ['8e5b59e486d313761e1a2fc0ee94053eb66fe308', 'refs/tags/' + TAG]:
        raise RuntimeError('Gitee mirror tag missing or different')

    def attached():
        return any(a.get('name') == public_name for a in api(endpoint, params={'per_page': 100}))

    def verify():
        with requests.get(url, stream=True, timeout=(20, 120)) as r:
            if r.status_code == 404:
                return False
            r.raise_for_status()
            sha = hashlib.sha256()
            for b in r.iter_content(256 * 1024):
                sha.update(b)
            if sha.hexdigest() != expected:
                raise RuntimeError('Public file has a different checksum; preserving it for review')
        print('VERIFIED', public_name, expected, flush=True)
        return True

    if attached():
        if not verify():
            raise RuntimeError('Existing attachment is not publicly downloadable; preserving it')
        return

    for attempt in range(2):
        print(f'Uploading {public_name} ({file.stat().st_size} bytes), attempt {attempt + 1}', flush=True)
        timeout = max(600, 180 + (file.stat().st_size + 8191) // 8192)
        response = file.parent / 'response.json'
        result = subprocess.run([
            'curl', '--disable', '-sS', '--fail-with-body', '--http1.1',
            '--connect-timeout', '30', '--max-time', str(timeout),
            '--speed-limit', '1024', '--speed-time', '90', '-H', '@-', '-H', 'Expect:',
            '-F', f'file=@{file.name};filename={public_name}', '-o', str(response),
            '--write-out', '%{http_code} %{size_upload}', API + endpoint,
        ], cwd=file.parent, text=True, capture_output=True,
            input='Authorization: token ' + token + '\n')
        match = re.fullmatch(r'(\d{3}) (\d+)', result.stdout.strip())
        status, sent = (int(match[1]), int(match[2])) if match else (0, 0)
        print(f'Upload response HTTP {status}, transferred {sent} bytes, curl exit {result.returncode}', flush=True)
        if not 200 <= status < 300:
            # Show the actual server reason, not just curl's generic exit 22.
            # Never print credentials or whole successful API bodies.
            try:
                body = json.loads(response.read_text())
                reason = {k: body[k] for k in ('message', 'error', 'errors', 'detail') if k in body}
                print('Gitee error:', json.dumps(reason, ensure_ascii=False).replace(token, '[redacted]')[:800], flush=True)
            except (OSError, ValueError, TypeError):
                print('Gitee returned no JSON error detail', flush=True)
        # A connection can close after the remote side accepted the upload.
        for check in range(3):
            try:
                if attached() and verify():
                    return
            except requests.RequestException as e:
                print('Public verification retry:', type(e).__name__, flush=True)
            if check != 2:
                time.sleep(10)
        if status and status not in TRANSIENT and not 200 <= status < 300:
            raise RuntimeError(f'Non-transient Gitee upload failure HTTP {status}')
        if attached():
            raise RuntimeError('Uploaded attachment exists but did not verify; preserving it')
        if attempt == 0:
            time.sleep(30)
    raise RuntimeError(f'Could not verify {public_name}')


if __name__ == '__main__':
    name = sys.argv[1]
    with tempfile.TemporaryDirectory(prefix='bizic-mirror-') as tmp:
        file, sha = fetch_source(name, Path(tmp))
        publish(name, file, sha)
