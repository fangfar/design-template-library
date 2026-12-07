from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
from os import environ
from pathlib import Path
from shutil import copy2, copytree, which
from subprocess import check_call
from tempfile import TemporaryDirectory
from urllib.request import urlopen
from zipfile import ZipFile

from build_stylekit_resources import REMOTE, REVISION, ROOT


def download_template(asset, assets, output):
    name = f'{asset["id"]}.zip'
    original = assets / 'downloads' / name
    if original.is_file():
        data = original.read_bytes()
    else:
        url = next(link for link in asset['sourceUrls'] if link.endswith('/download'))
        with urlopen(url, timeout=30) as response:
            data = response.read()
    with ZipFile(BytesIO(data)) as archive:
        if archive.testzip() is not None or not any(name.endswith('package.json') for name in archive.namelist()):
            raise ValueError(f'Invalid template package: {name}')
    (output / name).write_bytes(data)


def build(workspace):
    npm = which('npm')
    if not npm:
        raise SystemExit('npm is required to build the StyleKit library.')
    source = workspace / 'source'
    deps = workspace / 'dependencies'
    deps.mkdir()
    check_call(['git', 'clone', '--depth=1', '--filter=blob:none', '--no-checkout', REMOTE, str(source)], cwd=workspace)
    check_call(['git', 'sparse-checkout', 'set', 'lib', 'packages/core', 'public/styles', 'public/templates',
                'public/experiments'], cwd=source)
    check_call(['git', 'fetch', '--depth=1', 'origin', REVISION], cwd=source)
    check_call(['git', 'checkout', '--quiet', '--detach', 'FETCH_HEAD'], cwd=source)
    check_call([npm, 'install', '--no-audit', '--no-fund', '--save-exact', 'esbuild@0.25.12', 'react@19.2.3',
                'react-dom@19.2.3', 'animejs@4.4.1', 'zod@4.3.6', 'tailwindcss@4.3.3', '@tailwindcss/cli@4.3.3'], cwd=deps)
    for name in ('public-catalog.ts', 'animation-preview.jsx', 'animation-preview.css'):
        copy2(ROOT / 'scripts' / 'stylekit' / name, source / name)

    assets = ROOT / 'stylekit' / 'assets'
    output = workspace / 'assets'
    supplemental = Path('covers/templates/covers/editorial-profile-archive.webp')
    if (assets / supplemental).is_file():
        (output / supplemental).parent.mkdir(parents=True)
        copy2(assets / supplemental, output / supplemental)
    modules = deps / 'node_modules'
    env = {**environ, 'NODE_PATH': str(modules)}
    bin_path = str(modules / '.bin')
    esbuild = ['node', str(modules / 'esbuild/bin/esbuild')]
    tailwind = which('tailwindcss', path=bin_path)
    check_call([*esbuild, 'public-catalog.ts', '--bundle', '--platform=node', '--format=cjs', '--alias:@=./',
                '--outfile=template-export.cjs'], cwd=source, env=env)
    check_call(['node', 'template-export.cjs', str(output)], cwd=source)
    copytree(source / 'public/experiments', output / 'experiments')
    check_call([*esbuild, 'animation-preview.jsx', '--bundle', '--minify', '--format=iife', '--jsx=automatic',
                '--define:process.env.NODE_ENV="production"', f'--outfile={output / "animation-preview.js"}'], cwd=source, env=env)
    check_call([tailwind, '-i', 'animation-preview.css', '-o', str(output / 'animation-preview.css'), '--minify'], cwd=source, env=env)

    record = (output / 'public-catalog.js').read_text(encoding='utf-8')
    catalog = json.loads(record.removeprefix('window.STYLEKIT_PUBLIC_CATALOG = ').strip().removesuffix(';'))
    downloads = output / 'downloads'
    downloads.mkdir()
    templates = [asset for asset in catalog['assets'] if asset['kind'] == 'template' and asset['contentLevel'] == 'remote']
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(lambda template: download_template(template, assets, downloads), templates))

    licenses = [('StyleKit', source / 'LICENSE')]
    for package in ('react', 'react-dom', 'scheduler', 'tailwindcss', 'animejs'):
        licenses.append((package, modules / package / ('LICENSE.md' if package == 'animejs' else 'LICENSE')))
    (output / 'licenses.txt').write_text('\n\n'.join(
        f'{name}\n{path.read_text(encoding="utf-8")}' for name, path in licenses), encoding='utf-8')
    copytree(output, assets, dirs_exist_ok=True)


if __name__ == '__main__':
    with TemporaryDirectory(prefix='stylekit-public-library-') as directory:
        build(Path(directory))
