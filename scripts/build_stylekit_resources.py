from pathlib import Path
from shutil import copy2, which
from subprocess import check_call, check_output
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[1]
REMOTE = 'https://github.com/AnxForever/stylekit.git'
REVISION = 'd5c1139f3ed72115594ccc2bc8f78993e08b6512'
SOURCES = (
    'LICENSE', 'lib/typography/index.ts', 'lib/gradients/index.ts', 'lib/shadows/index.ts',
    'lib/backgrounds/index.ts', 'lib/backgrounds/presentation.ts',
    'lib/resources/open-source-designs.ts', 'components/shaders/shader-catalog.ts',
)
PROJECTS = ('animal-island-ui', 'chanh-dai', 'cult-ui', 'shadcn-admin', 'sticker-forge', 'tegaki')
DEPENDENCIES = (
    'esbuild@0.25.12', 'react@19.2.3', 'react-dom@19.2.3',
    '@paper-design/shaders@0.0.80', '@paper-design/shaders-react@0.0.80',
)


def export(source, upstream_path, destination):
    data = check_output(['git', 'show', f'{REVISION}:{upstream_path}'], cwd=source)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(data)


def build(workspace):
    npm = which('npm')
    if not npm:
        raise SystemExit('npm is required to build the StyleKit resources.')
    source = workspace / 'upstream'
    source.mkdir()
    check_call(['git', 'init', '--quiet'], cwd=source)
    check_call(['git', 'fetch', '--depth=1', REMOTE, REVISION], cwd=source)
    for path in SOURCES:
        export(source, path, source / path)

    images = workspace / 'images'
    for name in ('wabi-sabi.jpg', 'scandinavian.jpg'):
        export(source, f'public/styles/{name}', images / name)
    copy2(ROOT / 'previews/websites/gallery-desktop-light.webp', images)
    for name in PROJECTS:
        path = f'open-source/{name}.webp'
        export(source, f'public/{path}', workspace / path)

    for entry in ('catalog.ts', 'shaders.jsx'):
        copy2(ROOT / 'scripts' / 'stylekit' / entry, workspace / entry)
    check_call([npm, 'install', '--no-audit', '--no-fund', '--save-exact', *DEPENDENCIES], cwd=workspace)
    esbuild = which('esbuild', path=str(workspace / 'node_modules/.bin'))
    if not esbuild:
        raise RuntimeError('esbuild was not installed.')
    common = [esbuild, '--bundle', '--minify', '--format=iife', '--charset=utf8']
    check_call([*common, 'catalog.ts', '--global-name=StyleKitAssets', '--outfile=catalog.js'], cwd=workspace)
    check_call([
        *common, 'shaders.jsx', '--jsx=automatic', '--define:process.env.NODE_ENV="production"',
        '--loader:.jpg=dataurl', '--loader:.webp=dataurl', '--outfile=shaders.js',
    ], cwd=workspace)

    licenses = [f'StyleKit\n{REMOTE}\n{REVISION}\n', (source / 'LICENSE').read_text(encoding='utf-8')]
    for package in ('react', 'react-dom', 'scheduler', '@paper-design/shaders', '@paper-design/shaders-react'):
        folder = workspace / 'node_modules' / package
        licenses.extend([package, (folder / 'LICENSE').read_text(encoding='utf-8')])
        notice = folder / 'NOTICE'
        if notice.is_file():
            licenses.append(notice.read_text(encoding='utf-8'))
    licenses.append('Hero Patterns by Steve Schoger\nhttps://heropatterns.com\nCC BY 4.0 https://creativecommons.org/licenses/by/4.0/\n')

    assets = ROOT / 'resources' / 'assets'
    (assets / 'open-source').mkdir(parents=True, exist_ok=True)
    for name in ('catalog.js', 'shaders.js'):
        copy2(workspace / name, assets / name)
    for name in PROJECTS:
        file = f'open-source/{name}.webp'
        copy2(workspace / file, assets / file)
    (assets / 'licenses.txt').write_text('\n\n'.join(licenses), encoding='utf-8')


if __name__ == '__main__':
    with TemporaryDirectory(prefix='stylekit-resources-') as directory:
        build(Path(directory))
