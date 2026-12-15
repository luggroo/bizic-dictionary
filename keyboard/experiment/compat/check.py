"""Read signed APKs, validate both directions of content-v1 and try local updates."""

import argparse
from hashlib import file_digest
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_STORED

HERE = Path(__file__).resolve().parent
KEYBOARD = HERE.parents[1]
ROOT = KEYBOARD.parent
sys.path.insert(0, str(KEYBOARD / 'tools'))
from content_archive import ARCHIVE, INDEX, GRAMMAR, offsets
from content_delta import build

# The first-parent revision used by the online APKs, before reader refresh.
RELEASES = {
    '0.4.13': ('3c6d01702ab889ef4c35cb627e76ff9d677e5b81', 28, 764),
    '0.4.14': ('7219d2d98babecfab77abdd9f57a092643e3d532', 29, 788),
    '0.4.14-pr118': ('74decf8f81d1c35bb93142387e8901b964617c58', 29, 789),
}
TEST = 10000  # Synthetic version, never publish.
EDITIONS = ('keyboard-typing', 'keyboard-handwriting', 'academy-typing', 'academy-handwriting')
CERT = '76a10e80a87bd4a6e5eab23767a303e5c8f7652eaaaa741df10f4c905f20773b'
PINS = {name: digest for digest, name in
        (line.split() for line in (HERE / 'apks.sha256').read_text().splitlines())}
CORRECTIONS = {
    'yubao-60757-v-1277': ('kanrkuxlax', '山路', 'kǎnkūlā'),
    'han-tujia-365-4973a699da3296': ('navlongv hivlier', '每年', 'nàlòng hìliě'),
}


def capture(*args):
    return subprocess.check_output(args, cwd=ROOT)


def run(*args, **kwargs):
    subprocess.run(args, cwd=ROOT, check=True, **kwargs)


def digest(path):
    with path.open('rb') as f:
        return file_digest(f, 'sha256').hexdigest()


def apk(folder, version, edition, online):
    release = version.split('-')[0]
    name = f'bizic-cipu-{release}-{edition}' + ('-online' if online else '') + '.apk'
    path = folder / f'v{version}' / name
    if digest(path) != PINS[f'v{version}/{name}']:
        raise ValueError(f'{name}: SHA-256 mismatch')
    certs = capture('apksigner', 'verify', '--print-certs', path).decode().splitlines()
    assert [s for s in certs if 'certificate SHA-256 digest:' in s] == [
        f'Signer #1 certificate SHA-256 digest: {CERT}'], name
    package = 'biz.tujia.ime' + ('.online.' + edition.replace('-', '.') if online else '')
    info = capture('aapt', 'dump', 'badging', path).decode()
    assert info.startswith(f"package: name='{package}' versionCode='{RELEASES[version][1]}' "
                           f"versionName='{release}' "), name
    assert ("uses-permission: name='android.permission.INTERNET'" in info) == online
    return path


def original(folder, version, edition, archive):
    """Use only previously verified APKs for grammar conversion."""
    online = apk(folder, version, edition, True)
    offline = apk(folder, version, edition, False)
    with ZipFile(online) as bundled, ZipFile(offline) as loose:
        assert bundled.getinfo('assets/' + ARCHIVE).compress_type == ZIP_STORED
        archive.write_bytes(bundled.read('assets/' + ARCHIVE))
        with ZipFile(archive) as content:
            assert offsets(content) == bundled.read('assets/' + INDEX)
            for name in content.namelist():
                if name == 'version':
                    continue
                member = 'assets/' + name
                assert member not in bundled.namelist(), member
                grammar = GRAMMAR.get(name.removeprefix('learning/').removesuffix('.json'))
                if grammar:
                    data = subprocess.check_output(
                        ['node', KEYBOARD / 'tools/grammar-update.cjs', *grammar.split()],
                        input=loose.read(member.removesuffix('.json')))
                else:
                    data = loose.read(member)
                assert data == content.read(name), (version, edition, member)
            print(version, edition, 'paired APK assets', len(content.namelist()) - 1,
                  'bytes offline / online / ZIP / index', offline.stat().st_size,
                  online.stat().st_size, archive.stat().st_size, bundled.getinfo('assets/' + INDEX).file_size)
    return online


def vocabulary(archive, revision, folder, reference):
    with ZipFile(archive) as content:
        assert int(content.read('version')) == revision
        assert len(content.namelist()) == len(set(content.namelist()))
        assert content.testzip() is None
        rows = []
        for name in ('words.tsv', 'northern-words.tsv'):
            for line in content.read(name).decode().splitlines():
                fields = line.split('\t')
                assert len(fields) == 15
                if fields[0] != 'id':
                    rows.append(fields)
        if reference is None:
            assert len(rows) == 79795 and len({r[0] for r in rows}) == 79794
        else:
            assert [r[0] for r in rows] == [r[0] for r in reference]
            changed = {a[0]: (a[1], a[3], a[11]) for a, b in zip(rows, reference) if a != b}
            assert changed == ({} if revision == 764 else CORRECTIONS), changed
        if folder:
            for name in content.namelist():
                if name.endswith('.tsv') and '/' not in name:
                    (folder / name).write_bytes(content.read(name))
        return rows, set(content.namelist())


def source(ref, target, relative):
    if not ref:
        return KEYBOARD / relative
    path = target / Path(relative).name
    path.write_bytes(capture('git', 'show', f'{ref}:keyboard/{relative}'))
    return path


def replay(work, archives, java):
    # Reuse the same replay and metadata driver. Exclude direct IPA modes
    # which were never part of the historical Lexicon interface.
    sys.path.insert(0, str(HERE.parent / 'diff'))
    from compare import cases
    suites = cases(2048)
    requests = ''.join(f'{c.schema} {c.key}\n' for c in suites
                       if c.suite != 'pr118' and c.schema not in ('bizic_phone', 'bizic_ipa'))
    count = requests.count('\n')
    assert count == 4723
    expected = {}
    # Only these six tables feed diff/core.cpp. Avoid duplicate compilations
    # and queries only after checking the corresponding inputs byte for byte.
    unique = {}
    for rev, folder in archives.items():
        key = tuple(digest(folder / (name + '.tsv')) for name in
                    ('words', 'northern-words', 'ngrams', 'syllable_bigrams', 'syllable_senses', 'gloss-pinyin'))
        if key in unique:
            print(rev, 'Lexicon tables identical to', unique[key])
        else:
            unique[key] = rev
    compiled = {}
    for label, ref in [(v, r[0]) for v, r in RELEASES.items()] + [('legacy', None), ('session', None)]:
        src = work / label
        src.mkdir()
        exe = src / 'replay'
        files = ['lexicon.cpp', 'lexicon.hpp', 'handwords.hpp']
        if ref:
            for filename in files:
                source(ref, src, 'shared/src/' + filename)
            if label.startswith('0.4.14'):
                for filename in ('session_access.hpp', 'packed_index.hpp', 'lexicon_packed.inc', 'packed_entries.inc'):
                    source(ref, src, 'shared/src/' + filename)
            key = tuple(sorted((f.name, digest(f)) for f in src.iterdir()))
            if key in compiled:
                print(label, 'Lexicon source identical to', compiled[key])
                continue
            compiled[key] = label
        else:
            src = KEYBOARD / 'shared/src'
        mode = ['-DBIZIC_EXPERIMENT=1', src / 'session.cpp'] if label == 'session' else ['-DLEGACY']
        run(os.environ.get('CXX', 'g++'), '-std=c++17', '-O2', *mode, '-I', src,
            HERE.parent / 'diff/core.cpp', src / 'lexicon.cpp', '-o', exe)
        prior = None
        for rev in unique.values():
            folder = archives[rev]
            output = work / f'{label}-{rev}.meta'
            corrected = [('kaoxkuxlax', '山路'), ('navningvhivlier', '每年')] if rev == 764 else [
                (word, gloss) for word, gloss, _ in CORRECTIONS.values()]
            probes = ''.join(f"bizic_ye {word.replace(' ', '')}\n" for word, _ in corrected)
            result = subprocess.run([exe, folder, output, '--final-only'], input=requests + probes,
                                    text=True, check=True, capture_output=True)
            # Strip only latency. Retain the commit, top six texts and their labels.
            lines = [line.split('\t') for line in result.stdout.splitlines()]
            assert len(lines) == count + len(corrected) and all(len(x) >= 4 for x in lines)
            for target, fields in zip(corrected, lines[count:], strict=True):
                assert target in list(zip(fields[4::2], fields[5::2], strict=True)), (label, rev, target)
            rows = [(x[:3], x[4:]) for x in lines[:count]]
            meta = output.read_bytes()
            assert len(meta.splitlines()) == 18
            baseline, original_meta = expected.setdefault(rev, (rows, meta))
            assert meta == original_meta, (label, rev, 'metadata')
            same = sum(a == b for a, b in zip(rows, baseline, strict=True))
            if prior:
                previous, reference = prior
                retained = sum(a == b for a, b in zip(rows, reference, strict=True))
                print(label, 'same menu and commit across revisions', previous, rev, retained, '/', count)
            prior = rev, rows
            if label != 'session':
                assert same == count, (label, rev, 'legacy regression')
            else:
                # Mixed only consumes the entire draft. Check the mobile typing
                # contract separately before reporting missing Android choices.
                missing = ''.join(f"{head[0]} {head[1]}\n"
                                  for (head, menu), (_, old) in zip(rows, baseline, strict=True)
                                  if old and not menu)
                if missing:
                    run(*java, 'biz.tujia.ime.ArchiveTyping', folder, input=missing, text=True)
            commit = sum(a[0][2] == b[0][2] for a, b in zip(rows, baseline, strict=True))
            text = sum(a[1][::2] == b[1][::2] for a, b in zip(rows, baseline, strict=True))
            print(label, rev, 'vs 0.4.13 Lexicon, same menu and commit', same, '/', count,
                  'same commit', commit, 'same ordered menu texts', text,
                  'metadata 18/18, spelling corrections 2/2')


def compile_host(work, ref, json_jar, sdk, jni):
    src = work / 'java'
    src.mkdir()
    package = 'java/biz/tujia/ime/'
    files = [source(ref, src, f'app/src/{kind}/{package}{name}.java')
             for kind, names in [('online', ['ContentChannel', 'ContentDelta', 'ContentDownload',
                                              'ContentProgress', 'ContentUpdateJob', 'GrammarAssets',
                                              'BundledContent']), ('main', ['ContentAssets', 'UserDictionary'])]
             for name in names]
    cp = os.pathsep.join(map(str, [src, json_jar, sdk]))
    if not ref:
        files.extend(['-sourcepath', KEYBOARD / 'app/src/main/java', HERE / 'ArchiveTyping.java'])
    run('javac', '-cp', cp, '-d', src, *files, *sorted((HERE / 'host').rglob('*.java')),
        KEYBOARD / 'qa/ContentDeltaTest.java', HERE.parent / 'offline/UpdateBenchmark.java')
    return ['java', '-Xmx512m', '-Xcheck:jni', f'-Djava.library.path={jni}',
            f'-Dphase2={str(not ref).lower()}', '-cp', cp]


def main(options):
    if not __debug__:
        raise RuntimeError('Run without -O, assertions are part of this test')
    if digest(options.json_jar) != '3ea61b2a06e31edf1c91134fe9106b0ebb16628be169f3db75bc7a2b06b45796':
        raise ValueError('Expected org.json:json:20250517')
    if options.published:
        sample = options.published / 'data-v1-keyboard-typing.zip'
        if digest(sample) != '82010743b626314164876a71b6ab777b817838f477ccf8c1b44215adac37327b':
            raise ValueError('Expected the published revision 789, not a newer release')
        if digest(sample.with_suffix('.json')) != '425d21e87a749c3acf06d5990c51277c68b3ce93872a0d8cbf58228b977d9754':
            raise ValueError('Expected the published revision 789 manifest')
    published = [options.published] if options.published else []
    if options.base786:
        base = options.base786.resolve() / 'data-v1-keyboard-typing.zip'
        if digest(base) != '90941bb9951c9a4ed9f4bf130a574f4405870b9bac1e59d0ec5fa768d449f4ea':
            raise ValueError('Expected keyboard-typing revision 786')
        published.append(base)
    with TemporaryDirectory() as temp:
        work = Path(temp)
        sdk = Path(os.environ['ANDROID_HOME']) / 'platforms/android-35/android.jar'
        candidate = work / 'candidate'
        candidate.mkdir()
        if not options.archives:
            run(sys.executable, '-B', KEYBOARD / 'tools/build-content-update.py',
                KEYBOARD / 'learning-content', candidate, str(TEST))
        else:
            for edition in EDITIONS:
                shutil.copy(options.archives / f'data-v1-{edition}.zip', candidate)
        versions = {v: info[0] for v, info in RELEASES.items()}
        versions['phase2'] = None
        java = {}
        jni = options.jni_dir or work
        if not options.jni_dir:
            # UserDictionary dispatches ranking to Session in the phase-two build.
            include = Path(os.environ['JAVA_HOME']) / 'include'
            src = KEYBOARD / 'shared/src'
            run(os.environ.get('CXX', 'g++'), '-std=c++17', '-fPIC', '-shared', '-DBIZIC_EXPERIMENT=1',
                '-I', src, '-I', include, '-I', include / 'linux', KEYBOARD / 'app/src/main/cpp/jni.cpp',
                *(src / (s + '.cpp') for s in ['lexicon', 'session', 'edit', 'strokes']),
                '-o', jni / 'libtujia_core.so')
        for label, ref in versions.items():
            home = work / ('host-' + label)
            home.mkdir()
            java[label] = compile_host(home, ref, options.json_jar, sdk, jni.resolve())

        # Only this ephemeral key can sign the test version, never a release key.
        store, cert = work / 'test.p12', work / 'test.der'
        key = ['-keystore', store, '-alias', 'fixture', '-storepass', 'ephemeral']
        run('keytool', '-genkeypair', '-keyalg', 'RSA', '-dname', 'CN=Local testing', *key)
        run('keytool', '-exportcert', '-file', cert, *key)
        run('javac', '-d', work, KEYBOARD / 'tools/SignContent.java')
        archives = {}
        first = None
        pairs = []
        for edition in EDITIONS:
            new = candidate / f'data-v1-{edition}.zip'
            index = new.with_suffix('.idx')
            with ZipFile(new) as archive:
                index.write_bytes(offsets(archive))
            for reader in java.values():
                run(*reader, 'biz.tujia.ime.ReadArchive', new, index)
            for version, (_, _, revision) in RELEASES.items():
                local = work / f'{edition}-{version}'
                local.mkdir()
                old = local / ARCHIVE
                online = original(options.apks, version, edition, old)
                rows, names = vocabulary(old, revision, local if edition == EDITIONS[0] else None, first)
                if first is None:
                    first = rows
                if edition == EDITIONS[0]:
                    archives[revision] = local
                if version == '0.4.13':
                    names_before = names
                else:
                    assert names == names_before
                # Isolate each generated delta. Never write next to the input APKs.
                target = local / new.name
                shutil.copy(new, target)
                build(old, target)
                patch = target.with_suffix('.delta')
                for reader in [version, 'phase2']:
                    print('Java', reader, edition, revision, '->', TEST)
                    run(*java[reader], 'biz.tujia.ime.ContentDeltaTest', old, target, patch, online)
                pairs.append((edition, revision, old, target, patch))
                if edition == EDITIONS[0]:
                    run('java', '-cp', work, 'SignContent', store, target, str(TEST), cert,
                        env={**os.environ, 'ANDROID_KEY_ALIAS': 'fixture',
                             'ANDROID_STORE_PASSWORD': 'ephemeral', 'ANDROID_KEY_PASSWORD': 'ephemeral'})
                    for reader in [version, 'phase2']:
                        run(*java[reader], f'-Drevision={revision}', 'biz.tujia.ime.HostUpdate',
                            online, target, local / reader, cert,
                            KEYBOARD / 'app/src/online/res/raw/content_publisher.der',
                            *published)
            _, names_after = vocabulary(new, TEST, candidate if edition == EDITIONS[0] else None, first)
            assert names_before.issubset(names_after)
        archives[TEST] = candidate
        if options.rounds:
            for turn in range(options.rounds):
                for edition, revision, old, target, patch in pairs[::1 if turn % 2 == 0 else -1]:
                    print('round', turn + 1, edition, revision, patch.stat().st_size, target.stat().st_size)
                    run(*java['phase2'], 'biz.tujia.ime.UpdateBenchmark', old, target, patch)
        if not options.skip_native:
            replay(work, archives, java['phase2'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('apks', type=Path, help='Contains v0.4.13/, v0.4.14/ and v0.4.14-pr118/')
    parser.add_argument('json_jar', type=Path, help='org.json:json:20250517, checksum pinned')
    parser.add_argument('--archives', type=Path, help='Reuse build-content-update.py output with test version 10000')
    parser.add_argument('--published', type=Path, help='Local signed keyboard-typing ZIP and JSON, revision 789')
    parser.add_argument('--base786', type=Path, help='Previous release ZIP folder, requires --published with delta')
    parser.add_argument('--rounds', type=int, default=0, help='Optional host delta microbenchmark')
    parser.add_argument('--jni-dir', type=Path, help='Reuse a trusted host Session JNI build')
    parser.add_argument('--skip-native', action='store_true')
    options = parser.parse_args()
    if options.base786 and not options.published:
        parser.error('--base786 requires --published')
    options.apks = options.apks.resolve()
    options.json_jar = options.json_jar.resolve()
    if options.published:
        options.published = options.published.resolve()
    main(options)
