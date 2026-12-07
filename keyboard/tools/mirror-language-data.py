"""Mirror the signed Android feed from the release workspace to Gitee."""
import hashlib
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import requests

REPOSITORY = 'luggroo/bizic-dictionary'
TAG = 'language-data-v1'
API = f'https://gitee.com/api/v5/repos/{REPOSITORY}'
DOWNLOAD = f'https://gitee.com/{REPOSITORY}/releases/download/{TAG}'
CHANNELS = [f'data-v1-{edition}-{kind}' for edition in ('academy', 'keyboard')
            for kind in ('handwriting', 'typing')]


def request(method, path='', **kwargs):
    # Confine the publishing credential to this exact API origin.
    response = requests.request(method, API + path, timeout=(15, 120), allow_redirects=False,
                                headers={'Authorization': 'token ' + os.environ['GITEE_RELEASE_TOKEN']},
                                **kwargs)
    if 300 <= response.status_code < 400:
        raise RuntimeError('Unexpected redirect from Gitee publishing API')
    return response


def release_branch():
    response = request('GET')
    response.raise_for_status()
    default = response.json().get('default_branch')
    if default:
        return default
    branches = request('GET', '/branches')
    branches.raise_for_status()
    existing = branches.json()
    if existing:
        return existing[0]['name']

    # Gitee requires a commit to tag. Seed only its data branch on an empty repository.
    branch = 'android-language-data'
    with tempfile.TemporaryDirectory() as work:
        subprocess.run(['git', 'init', '-q', '-b', branch], cwd=work, check=True)
        Path(work, 'README.md').write_text('# Android 语言资料\n\n联网版的签名资料包见本仓库的 Releases。\n',
                                           encoding='utf-8')
        subprocess.run(['git', 'add', 'README.md'], cwd=work, check=True)
        subprocess.run(['git', '-c', 'user.name=Language data publisher',
                        '-c', 'user.email=language-data@users.noreply.github.com',
                        'commit', '-qm', 'Initialize the Android language data mirror'], cwd=work, check=True)
        credential = ('!f() { if test "$1" = get; then '
                      'printf "username=luggroo\\npassword=%s\\n" "$GITEE_RELEASE_TOKEN"; fi; }; f')
        subprocess.run(['git', '-c', 'credential.helper=', '-c', f'credential.helper={credential}',
                        '-c', 'http.followRedirects=false', 'push', f'https://gitee.com/{REPOSITORY}.git',
                        f'HEAD:refs/heads/{branch}'], cwd=work, check=True,
                       env={**os.environ, 'GIT_TERMINAL_PROMPT': '0'})
    return branch


def release_id():
    response = request('GET', f'/releases/tags/{TAG}')
    if response.status_code != 404:
        response.raise_for_status()
        release = response.json()
        if release:
            return int(release['id'])
    response = request('POST', '/releases', data={
        'tag_name': TAG, 'target_commitish': release_branch(), 'name': 'Android 语言资料',
        'body': '四个联网版使用的签名资料包和校验清单。', 'prerelease': 'true',
    })
    response.raise_for_status()
    return int(response.json()['id'])


def verify_download(path):
    # Check the same anonymous URL used by the APK, including the actual ZIP bytes.
    with requests.get(f'{DOWNLOAD}/{path.name}', stream=True, timeout=(15, 120)) as response:
        if response.status_code == 404:
            return False
        response.raise_for_status()
        digest = hashlib.sha256()
        size = 0
        expected_size = path.stat().st_size
        for chunk in response.iter_content(256 * 1024):
            size += len(chunk)
            if size > expected_size:
                return False
            digest.update(chunk)
    with path.open('rb') as file:
        return size == path.stat().st_size and digest.digest() == hashlib.file_digest(file, 'sha256').digest()


def publish(folder):
    archives = [folder / (channel + '.zip') for channel in CHANNELS]
    manifests = [path.with_suffix('.json') for path in archives]
    for archive, manifest in zip(archives, manifests):
        fields = json.loads(manifest.read_bytes())['record'].split()
        with archive.open('rb') as file:
            digest = hashlib.file_digest(file, 'sha256').hexdigest()
        if len(fields) != 4 or fields[0] != archive.stem or int(fields[2]) != archive.stat().st_size or fields[3] != digest:
            raise ValueError(f'Archive and signed manifest differ: {archive.name}')

    endpoint = f'/releases/{release_id()}/attach_files'
    response = request('GET', endpoint, params={'per_page': 100})
    response.raise_for_status()
    existing = {asset['name']: asset for asset in response.json()}
    for path in archives + manifests:
        asset = existing.get(path.name)
        if asset:
            if asset['size'] == path.stat().st_size and verify_download(path):
                continue
            request('DELETE', f"{endpoint}/{int(asset['id'])}").raise_for_status()
        with path.open('rb') as file:
            request('POST', endpoint, files={'file': (path.name, file)}).raise_for_status()
        if not verify_download(path):
            raise ValueError(f'Public Gitee download differs from the signed release: {path.name}')
        print('Verified', path.name)


if __name__ == '__main__':
    publish(Path(sys.argv[1]))
