from os import environ
from pathlib import Path
from shutil import copy2, copytree, which
from subprocess import check_call
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
REMOTE = 'https://github.com/bilalgursen/liquid-glass.git'
REVISION = '6dedc5d0e7f54b04740bf250d82dab23f9f0a72e'


def archive(source, output):
    docs = source / 'public'
    files = [source / name for name in ('LICENSE', 'README.md', 'package.json', 'src/styles.css')]
    for folder in ('src/components/liquid-glass', 'src/docs/demos', 'skills/liquid-glass'):
        files.extend(path for path in (source / folder).rglob('*') if path.is_file())
    for folder in ('docs', 'tr', 'r'):
        files.extend(path for path in (docs / folder).rglob('*') if path.is_file())
    files.extend(docs / name for name in ('llms.txt', 'llms-full.txt', 'changelog.md'))
    with ZipFile(output, 'w') as bundle:
        for path in sorted(files):
            entry = ZipInfo(path.relative_to(source).as_posix())
            bundle.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
        bundle.writestr('UPSTREAM_COMMIT.txt', f'{REMOTE}\n{REVISION}\n')


def build(source):
    pnpm = which('pnpm')
    if not pnpm:
        raise SystemExit('pnpm is required to build the pinned Liquid Glass reference.')
    check_call(['git', 'init', '--quiet'], cwd=source)
    check_call(['git', '-c', 'core.autocrlf=false', 'fetch', '--depth=1', REMOTE, REVISION], cwd=source)
    check_call(['git', '-c', 'core.autocrlf=false', 'checkout', '--quiet', '--detach', 'FETCH_HEAD'], cwd=source)
    copytree(ROOT / 'scripts' / 'liquid-glass', source / 'template-library')
    check_call([pnpm, 'install', '--frozen-lockfile'], cwd=source)
    check_call([
        'node', 'node_modules/vite/bin/vite.js', 'build', '--config', 'template-library/vite.config.mjs',
    ], cwd=source, env={**environ, 'LIQUID_GLASS_REFERENCE_COMMIT': REVISION})

    bundle = source / 'upstream.zip'
    archive(source, bundle)
    site = ROOT / 'liquid-glass'
    assets = site / 'assets'
    assets.mkdir(exist_ok=True)
    for name in ('reference.js', 'preview.css'):
        copy2(source / 'template-reference-assets' / name, assets / name)
    licenses = (source / 'template-reference-assets/third-party.md').read_text(encoding='utf-8')
    tailwind = (source / 'node_modules/tailwindcss/LICENSE').read_text(encoding='utf-8')
    (assets / 'third-party.md').write_text(f'{licenses.rstrip()}\n\n## Tailwind CSS (MIT)\n\n{tailwind}', encoding='utf-8')
    copy2(source / 'LICENSE', site / 'LICENSE.txt')
    copy2(bundle, site / bundle.name)


if __name__ == '__main__':
    with TemporaryDirectory(prefix='template-liquid-glass-') as directory:
        build(Path(directory))
