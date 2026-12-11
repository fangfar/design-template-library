from collections import Counter
from functools import partial
from http.server import ThreadingHTTPServer
import re
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright

from liquid_glass_check import QuietHandler, ROOT


def check(browser, url, width):
    reduced = width <= 400
    page = browser.new_page(
        viewport={'width': width, 'height': 900},
        reduced_motion='reduce' if reduced else 'no-preference',
    )
    page.add_init_script('''
        window.libraryAnimations = [];
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (...args) {
            window.libraryAnimations.push(this.id);
            return animate.apply(this, args);
        };
    ''')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(f'{url}#catalog')
    expect(page.get_by_role('heading', name='网页与 UI 设计风格')).to_be_visible()
    nav = page.get_by_role('navigation', name='全站')
    expect(nav.get_by_role('link')).to_have_text(['首页', 'StyleKit', 'Stringers', '设计资源', 'Liquid Glass'])
    page.evaluate("location.hash = '#style/glass/demo'")
    expect(page.locator('#public-library')).to_be_visible()
    expect(nav.get_by_role('link', name='StyleKit')).to_have_attribute('aria-current', 'page')
    theme = page.get_by_role('button', name='深色', exact=True)
    theme.click()
    expect(page.locator('html')).to_have_attribute('data-tone', 'dark')
    page.reload()
    expect(theme).to_have_attribute('aria-pressed', 'true')
    theme.click()
    catalog = page.evaluate('window.STYLEKIT_PUBLIC_CATALOG')
    assert Counter(row['kind'] for row in catalog['assets']) == catalog['counts']
    assert len({(row['kind'], row['id']) for row in catalog['assets']}) == catalog['count'] == 700
    assert len(catalog['collections']) == 12
    archived = page.evaluate('window.STYLEKIT_OFFLINE_SHOWCASES')
    assert set(archived) == {row['id'] for row in catalog['assets'] if row['kind'] == 'style'}
    for row in catalog['assets']:
        kind, slug = row['kind'], row['id']
        assert (ROOT / f'stylekit/assets/data/{row["file"]}.js').is_file()
        if kind in ('style', 'template'):
            assert (ROOT / 'stylekit/assets' / row['cover']).stat().st_size > 0
        if kind == 'style':
            showcases = ROOT / 'stylekit/assets/showcases'
            html = (showcases / f'{slug}.html').read_text(encoding='utf-8')
            assert html.endswith('</html>')
            css = re.findall(r'href="shared/([^"/]+\.css)"', html)
            assert css and all((showcases / 'shared' / name).is_file() for name in css)
        if kind == 'template' and row['contentLevel'] == 'remote':
            with ZipFile(ROOT / f'stylekit/assets/downloads/{slug}.zip') as archive:
                assert archive.testzip() is None
    assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
    expect(page.locator('.public-card')).to_have_count(24)
    expect(page.locator('#public-count')).to_have_text('已显示 24 / 151 项')
    expect(page.locator('#public-totals dd')).to_have_text(['151', '133', '18'])
    page.evaluate('window.libraryAnimations.length = 0')
    page.get_by_role('button', name='布局模式', exact=True).click()
    expect(page.locator('#public-count')).to_have_text('已显示 18 / 18 项')
    assert page.evaluate('window.libraryAnimations') == ([] if reduced else ['public-cards'])
    all_types = page.get_by_role('group', name='类型').get_by_role('button', name='全部', exact=True)
    page.evaluate('window.libraryAnimations.length = 0')
    all_types.press('Enter')
    expect(page.locator('#public-count')).to_have_text('已显示 24 / 151 项')
    assert page.evaluate('window.libraryAnimations') == []
    first_card = page.locator('.public-card').first.element_handle()
    page.get_by_role('button', name='加载更多').click()
    expect(page.locator('.public-card')).to_have_count(48)
    assert first_card.evaluate("card => card === document.querySelector('.public-card')")
    search = page.get_by_role('searchbox', name='搜索公开素材')
    page.keyboard.press('/')
    expect(search).to_be_focused()
    search.fill('neo-brutalist')
    page.get_by_role('heading', name='新野兽派', exact=True).click()
    detail = page.locator('#public-detail')
    expect(detail.get_by_text('设计令牌 JSON')).to_be_visible()
    expect(detail.get_by_text('全局 CSS')).to_be_visible()
    expect(detail.get_by_role('link', name='查看原版交互')).to_have_attribute('href', 'https://www.stylekit.top/zh/styles/neo-brutalist/showcase')
    detail.get_by_role('button', name='站内整页预览').click()
    full_page = page.frame_locator('.catalog-showcase')
    expect(full_page.locator('h1').first).to_be_visible()
    assert full_page.locator('h1').first.evaluate('heading => parseFloat(getComputedStyle(heading).fontSize) > 32')

    detail.get_by_role('link', name='返回风格库').click()
    expect(search).to_have_value('neo-brutalist')
    page.get_by_role('navigation', name='StyleKit 分类').get_by_role('link', name='页面模板', exact=True).click()
    expect(page.locator('#public-count')).to_have_text('已显示 24 / 42 项')
    page.goto(f'{url}#library/template/brutal-landing')
    with page.expect_download() as download:
        detail.get_by_role('link', name='下载模板 ZIP').click()
    assert download.value.suggested_filename == 'brutal-landing.zip'
    page.goto(f'{url}#library/template/anx-portfolio')
    expect(detail.get_by_role('link', name='GitHub 源码')).to_have_attribute('href', 'https://github.com/AnxForever/anx-portfolio')

    page.goto(f'{url}#library/animation/fade-in-up')
    preview = page.frame_locator('.catalog-animation')
    expect(preview.get_by_text('Notification', exact=True)).to_be_visible()
    expect(detail.get_by_text('完整资源数据')).to_be_visible()
    if width > 400:
        for row in catalog['assets']:
            if row['kind'] == 'animation':
                page.goto(f'{url}#library/animation/{row["id"]}')
                expect(preview.locator('#animation > *').first).to_be_visible()
    page.goto(f'{url}#library/all')
    expect(page.locator('#public-count')).to_have_text('已显示 24 / 700 项')
    page.get_by_role('group', name='素材类型').get_by_role('button', name='提示词', exact=True).click()
    expect(page.locator('#public-count')).to_have_text('已显示 15 / 15 项')
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=ROOT)) as server, sync_playwright() as p:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = p.chromium.launch(channel='chrome', args=[f'--explicitly-allowed-ports={server.server_port}'])
            check(browser, f'http://127.0.0.1:{server.server_port}/index.html', 1280)
            check(browser, (ROOT / 'index.html').as_uri(), 320)
            browser.close()
        finally:
            server.shutdown()
    print('StyleKit catalog: 700 entries, 151 styles, all previews, filters and template ZIP downloads passed.')
