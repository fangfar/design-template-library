from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def check(context, url, mobile):
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    if not mobile:
        page.add_init_script('''
            const getContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function (type, ...args) {
                const context = getContext.call(this, type, ...args);
                if (type === 'webgl2' && context) document.documentElement.dataset.webgl2 = 'true';
                return context;
            };
        ''')
    page.goto(url)
    nav = page.get_by_role('navigation', name='全站')
    nav.get_by_role('link', name='Liquid Glass', exact=True).click()
    expect(nav.get_by_role('link', name='Liquid Glass', exact=True)).to_have_attribute('aria-current', 'page')
    expect(nav.get_by_role('link')).to_have_text(['首页', 'StyleKit', 'Stringers', '设计资源', 'Liquid Glass'])
    expect(page.get_by_role('heading', name='Liquid Glass', exact=True)).to_be_visible()
    frame = page.frame_locator('iframe')
    expect(frame.get_by_text('Istanbul', exact=True)).to_be_visible()
    expect(frame.locator('main')).to_have_css('display', 'flex')
    if not mobile:
        expect(frame.locator('html')).to_have_attribute('data-webgl2', 'true')
    assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
    page.get_by_role('button', name='手机', exact=True).click()
    assert page.locator('iframe').bounding_box()['width'] <= 390
    page.get_by_role('button', name='深色', exact=True).click()
    expect(frame.locator('html')).to_have_attribute('data-theme', 'dark')

    tabs = page.locator('nav[aria-label="组件与动效"] a')
    slugs = tabs.evaluate_all('links => links.map(link => link.hash.slice(1))')
    assert len(slugs) == 20

    def choose(slug):
        if mobile:
            page.locator('#glass-component').select_option(slug)
        else:
            page.locator(f'.glass-index a[href="#{slug}"]').click()
        expect(page.locator(f'.glass-index a[href="#{slug}"]')).to_have_attribute('aria-current', 'true')
        expect(frame.locator('main > *').first).to_be_visible()

    choose('tabs')
    frame.get_by_role('radio', name='Week').press('ArrowRight')
    expect(frame.get_by_text('Distance this month')).to_be_visible()
    component = page.locator('article.glass-paper')
    component.locator('summary').first.click()
    expect(page.locator('.glass-source-code')).to_contain_text('GlassTabs')
    component.locator('summary').nth(1).click()
    expect(component).to_contain_text('/r/tabs.json')
    expect(component.locator('table').first).to_be_visible()

    choose('select')
    frame.get_by_role('combobox').click()
    frame.get_by_role('option', name='Express').click()
    expect(frame.get_by_role('combobox')).to_contain_text('Express')
    choose('input')
    frame.get_by_role('textbox', name='Email').fill('reader@example.com')
    frame.get_by_role('button', name='Subscribe', exact=True).click()
    expect(frame.get_by_role('button', name='Subscribed')).to_be_visible()
    choose('dialog')
    trigger = frame.get_by_role('button', name='Spring launch', exact=True)
    trigger.click()
    expect(frame.get_by_role('dialog')).to_be_visible()
    frame.get_by_role('textbox', name='Board name').press('Escape')
    expect(frame.get_by_role('dialog')).to_be_hidden()
    expect(trigger).to_be_focused()

    if not mobile:
        checked = set()
        for slug in slugs:
            choose(slug)
            examples = page.locator('#glass-example')
            ids = examples.locator('option').evaluate_all('options => options.map(option => option.value)')
            for demo in ids:
                examples.select_option(demo)
                expect(page.locator('iframe')).to_have_attribute('src', f'preview.html?demo={demo}')
                expect(frame.locator(f'main[data-demo="{demo}"] > *').first).to_be_visible()
                checked.add(demo)
        assert len(checked) == 53, checked
        with page.expect_download() as saved:
            page.get_by_role('link', name='下载原项目资料包').click()
        with ZipFile(saved.value.path()) as bundle:
            files = bundle.namelist()
            assert bundle.testzip() is None
            assert {Path(path).stem for path in files if path.startswith('src/docs/demos/')} == checked
            for path in ('LICENSE', 'public/docs/input.md', 'public/tr/docs/input.md',
                         'public/llms-full.txt', 'public/r/liquid-glass.json', 'skills/liquid-glass/SKILL.md'):
                assert path in files
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    handler = partial(QuietHandler, directory=ROOT)
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = playwright.chromium.launch(channel='chrome', args=[
                '--enable-unsafe-swiftshader', f'--explicitly-allowed-ports={server.server_port}',
            ])
            with browser.new_context(viewport={'width': 1280, 'height': 900}) as desktop:
                check(desktop, f'http://127.0.0.1:{server.server_port}/index.html', mobile=False)
            with browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce', offline=True) as mobile:
                check(mobile, (ROOT / 'index.html').as_uri(), mobile=True)
            browser.close()
        finally:
            server.shutdown()
    print('20 components, 53 examples, keyboard interactions, theme, responsive preview, offline fallback and archive passed.')
