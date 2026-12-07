from concurrent.futures import ThreadPoolExecutor, as_completed
from hashlib import sha256
from html.parser import HTMLParser
from io import BytesIO
import json
import re
from threading import Lock
from urllib.request import urlopen
from zipfile import ZipFile

from build_stylekit_resources import ROOT


SITE = 'https://www.stylekit.top'
ASSETS = ROOT / 'stylekit' / 'assets'
SHOWCASES = ASSETS / 'showcases'
STYLE = re.compile(r'<style(?:\s+data-stylekit-standalone-css)?>(.*?)</style>', re.DOTALL | re.IGNORECASE)
ROOT_URL = re.compile(r'\b(href|src|poster)=("|\')(/(?!/)[^"\']*)\2', re.IGNORECASE)
CSS_LOCK = Lock()


class StreamedSections(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=False)
        self.line_offsets = [0, *(match.end() for match in re.finditer('\n', html))]
        self.divs = []
        self.pending = []
        self.boundaries = {}
        self.sections = {}
        self.feed(html)

    def position(self):
        line, column = self.getpos()
        return self.line_offsets[line - 1] + column

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        identity = attributes.get('id') or ''
        if tag == 'div':
            self.divs.append((identity[2:], self.position(), self.position() + len(self.get_starttag_text()))
                             if identity.startswith('S:') and 'hidden' in attributes else None)
        if tag == 'template' and identity.startswith('B:') and self.pending:
            self.pending[-1][1] = identity[2:]

    def handle_endtag(self, tag):
        if tag != 'div' or not self.divs:
            return
        section = self.divs.pop()
        if section:
            key, start, content = section
            self.sections[key] = (start, content, self.position(), self.position() + len('</div>'))

    def handle_comment(self, comment):
        if comment in ('$', '$?', '$!', '$~'):
            self.pending.append([self.position(), None])
        elif comment == '/$' and self.pending:
            start, key = self.pending.pop()
            if key is not None:
                self.boundaries[key] = (start, self.position() + len('<!--/$-->'))


def reveal_streamed_sections(html):
    # The export omits React's hydration scripts, so materialize its server-rendered sections in place.
    while '<template id="B:' in html:
        stream = StreamedSections(html)
        key = next((key for key in stream.boundaries if key in stream.sections), None)
        if key is None:
            break
        start, end = stream.boundaries[key]
        outer, content_start, content_end, close = stream.sections[key]
        content = html[content_start:content_end]
        for before, after, replacement in sorted([(outer, close, ''), (start, end, content)], reverse=True):
            html = html[:before] + replacement + html[after:]
    return html


def gallery_snapshot():
    from playwright.sync_api import sync_playwright

    # The gallery ZIP returns 502. Capture its original loaded page with the built-in image fallbacks.
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': 1440, 'height': 960}, reduced_motion='reduce')
        page.goto(f'{SITE}/styles/gallery-dark/showcase', wait_until='domcontentloaded')
        page.locator('h1').first.wait_for()
        page.evaluate("document.images && Array.from(document.images).forEach(img => { img.loading = 'eager'; })")
        page.wait_for_function("Array.from(document.querySelectorAll('img[src*=\"/images/styles/gallery-dark/\"]')).every(img => img.complete)")
        html = page.evaluate('''() => {
            const snapshot = document.documentElement.cloneNode(true);
            snapshot.querySelectorAll('script, link').forEach(node => node.remove());
            const selector = 'img[src*="/images/styles/gallery-dark/"]';
            const liveImages = [...document.querySelectorAll(selector)];
            snapshot.querySelectorAll(selector).forEach((image, index) => {
                if (liveImages[index].naturalWidth) return;
                if (image.classList.contains('hidden')) image.remove();
                else {
                    const fallback = document.createElement('div');
                    fallback.className = 'absolute inset-0 bg-gradient-to-br from-[#222] to-[#141414]';
                    image.replaceWith(fallback);
                }
            });
            return '<!doctype html>' + snapshot.outerHTML;
        }''')
        browser.close()
    reference = (SHOWCASES / 'neo-brutalist.html').read_text(encoding='utf-8')
    styles = re.findall(r'<link rel="stylesheet" href="shared/[^\"]+">|<style data-stylekit-showcase-download>.*?</style>',
                        reference, re.DOTALL)
    if not styles:
        raise RuntimeError('The shared StyleKit styles are missing.')
    return html.replace('</head>', ''.join(styles) + '</head>', 1)


def save(slug):
    target = SHOWCASES / f'{slug}.html'
    html = target.read_text(encoding='utf-8') if target.is_file() else ''
    if not html.endswith('</html>'):
        url = f'{SITE}/api/styles/{slug}/showcase/download'
        for _ in range(3):
            try:
                with urlopen(url, timeout=25) as response:
                    archive = response.read()
                with ZipFile(BytesIO(archive)) as zipped:
                    html = zipped.read('index.html').decode('utf-8-sig').rstrip()
                if not html.endswith('</html>'):
                    raise ValueError(f'Incomplete HTML in {slug}')
                break
            except (ValueError, OSError, KeyError) as error:
                last = error
        else:
            if slug != 'gallery-dark':
                raise RuntimeError(f'{slug}: {last}')
            html = gallery_snapshot()

    def stylesheet(match):
        css = match[1].encode('utf-8')
        if len(css) < 100_000:
            return match[0]
        name = f'{sha256(css).hexdigest()[:16]}.css'
        path = SHOWCASES / 'shared' / name
        with CSS_LOCK:
            if not path.is_file():
                path.write_bytes(css)
        return f'<link rel="stylesheet" href="shared/{name}">'

    def root_url(match):
        attr, quote, path = match.groups()
        return f'{attr}={quote}{SITE}{path}{quote}'

    html = STYLE.sub(stylesheet, ROOT_URL.sub(root_url, html))
    html = html.replace(f'{SITE}/experiments/', '../experiments/')
    html = reveal_streamed_sections(html)
    temporary = target.with_suffix('.tmp')
    temporary.write_bytes(html.encode('utf-8'))
    temporary.replace(target)
    return slug


def build():
    raw = (ASSETS / 'public-catalog.js').read_text(encoding='utf-8')
    catalog = json.loads(raw.removeprefix('window.STYLEKIT_PUBLIC_CATALOG = ').strip().removesuffix(';'))
    sites = [item['id'] for item in catalog['assets'] if item['kind'] == 'style']
    (SHOWCASES / 'shared').mkdir(parents=True, exist_ok=True)
    saved, failures = [], []
    with ThreadPoolExecutor(max_workers=6) as pool:
        futures = [pool.submit(save, slug) for slug in sites]
        for scanned, future in enumerate(as_completed(futures), start=1):
            try:
                saved.append(future.result())
            except Exception as error:
                failures.append(str(error))
            if scanned % 25 == 0:
                print(f'{len(saved)} / {len(sites)} showcases', flush=True)
    (ASSETS / 'offline-showcases.js').write_text(
        f'window.STYLEKIT_OFFLINE_SHOWCASES = {json.dumps(sorted(saved))};\n', encoding='utf-8')
    if failures:
        raise SystemExit('\n'.join(failures))


if __name__ == '__main__':
    build()
