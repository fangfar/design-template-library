from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import re
from sys import argv
from threading import Thread

from playwright.sync_api import expect, sync_playwright

from liquid_glass_check import QuietHandler, ROOT


NAV = ['首页', '网页设计', '应用设计', '设计资源', '玻璃组件']


def check(browser, home, width, screenshots=None):
    with browser.new_context(viewport={'width': width, 'height': 900}) as context:
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(home)
        assert page.evaluate("""() => !window.STYLEKIT_PUBLIC_CATALOG && !window.STRINGERS_CATALOG &&
            !document.querySelector('script[src*="shaders.js"]')""")
        nav = page.get_by_role('navigation', name='全站')
        expect(nav.get_by_role('link')).to_have_text(NAV)
        expect(nav.get_by_role('link', name='首页')).to_have_attribute('aria-current', 'page')
        expect(page.get_by_role('heading', name='设计素材库')).to_be_visible()
        expect(page.locator('#stringers-shelf-links a')).to_have_count(7)
        assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
        if screenshots:
            page.screenshot(path=screenshots / f'library-home-{width}.png', full_page=True, animations='disabled')

        search = page.get_by_role('searchbox', name='搜索素材库')
        page.keyboard.press('/')
        expect(search).to_be_focused()
        search.fill('neo-brutalist')
        search.press('Enter')
        page.locator('#library-search-groups').get_by_role('link', name=re.compile('新野兽派')).first.click()
        expect(page.locator('#public-detail').get_by_role('heading', name='新野兽派')).to_be_visible()
        page.get_by_role('link', name='返回搜索结果').click()
        expect(search).to_have_value('neo-brutalist')
        expect(page.locator('#library-search-groups a').first).to_be_focused()

        # Expanded results survive a round trip into another document, including a tab change.
        search.fill('设计资源')
        search.press('Enter')
        resource = page.locator('.overview-result-group').filter(has=page.get_by_role('heading', name='设计资源', exact=True))
        resource.get_by_role('button', name=re.compile('查看全部')).click()
        row = resource.locator('li a').nth(23)
        row.evaluate("el => el.scrollIntoView({block: 'center'})")
        top = page.evaluate('scrollY')
        href = row.get_attribute('href')
        row.click()
        expect(page.locator('#resource-results .resource-card').first).to_be_visible()
        here = page.locator('[data-section][aria-current]').get_attribute('data-section')
        other = page.locator('[data-section]:not([aria-current])').first
        other.click()
        page.reload()
        page.locator(f'[data-section="{here}"]').click()
        page.get_by_role('link', name='返回搜索结果').click()
        expect(search).to_have_value('设计资源')
        expect(row).to_be_focused()
        assert row.get_attribute('href') == href
        assert abs(page.evaluate('scrollY') - top) < 3
        page.get_by_role('button', name='返回顶部').click()
        page.wait_for_function('scrollY === 0')

        nav.get_by_role('link', name='网页设计').click()
        local = page.locator('#public-search')
        expect(local).to_be_visible()
        reset = page.locator('#public-reset')
        expect(reset).to_be_hidden()
        local.evaluate("""el => {
            el.value = 'zz-no-match';
            el.dispatchEvent(new InputEvent('input', {isComposing: true}));
        }""")
        expect(page.locator('.public-card')).to_have_count(24)
        local.dispatch_event('compositionend')
        expect(page.locator('.public-card')).to_have_count(0)
        expect(reset).to_be_visible()
        assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
        reset.click()
        expect(local).to_have_value('')
        expect(reset).to_be_hidden()
        page.locator('#public-sort').select_option('name')
        expect(reset).to_be_visible()
        reset.click()
        expect(page.locator('#public-sort')).to_have_value('recommended')
        expect(page.locator('.public-card')).to_have_count(24)
        page.locator('#public-more').click()
        selected = page.locator('#public-cards [data-asset]').nth(28)
        selected.click()
        page.locator('#public-detail .back').click()
        expect(selected).to_be_focused()
        expect(page.locator('.public-card')).to_have_count(48)
        nav.get_by_role('link', name='首页').click()
        page.locator('.shelf-links a[href="#library/component-pattern"]').click()
        expect(page.locator('.catalog-section-nav [aria-current]')).to_have_text('全部素材')
        nav.get_by_role('link', name='首页').click()
        expect(search).to_be_visible()

        search.fill('Ivory Tide')
        search.press('Enter')
        page.locator('#library-search-groups').get_by_role('link', name=re.compile('Ivory Tide')).first.click()
        expect(page.locator('#stringers-detail').get_by_role('heading', name='Ivory Tide')).to_be_visible()
        expect(nav.get_by_role('link', name='应用设计')).to_have_attribute('aria-current', 'page')
        expect(nav.get_by_role('link')).to_have_text(NAV)
        page.get_by_role('link', name='返回素材列表').click()
        stringers_search = page.locator('#stringers-search')
        expect(stringers_search).to_have_value('Ivory Tide')
        card = page.locator('[data-asset="styles-ivory-tide"]').first
        card.click()
        expect(page.locator('#stringers-detail').get_by_role('heading', name='Ivory Tide')).to_be_visible()
        page.go_back()
        expect(card).to_be_focused()
        expect(stringers_search).to_have_value('Ivory Tide')
        stringers_search.fill('Native')
        page.reload()
        page.get_by_role('link', name='返回搜索结果').click()
        expect(search).to_have_value('Ivory Tide')
        assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
        assert not errors, errors


if __name__ == '__main__':
    screenshots = Path(argv[1]) if len(argv) > 1 else None
    if screenshots:
        screenshots.mkdir(parents=True, exist_ok=True)
    handler = partial(QuietHandler, directory=ROOT)
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = playwright.chromium.launch(channel='chrome')
            home = f'http://127.0.0.1:{server.server_port}/index.html'
            check(browser, home, 1440, screenshots)
            with browser.new_context(reduced_motion='reduce') as context:
                page = context.new_page()
                page.route('**/stringers/data/catalog.js', lambda route: route.abort(), times=1)
                page.goto(home + '#search?q=neo-brutalist')
                expect(page.locator('#library-search-groups a').first).to_be_visible()
                page.get_by_role('button', name='重试').click()
                expect(page.get_by_role('button', name='重试')).to_have_count(0)
                expect(page.locator('#library-search-count')).to_contain_text('找到')
                assert page.evaluate('!!window.STRINGERS_CATALOG')
                assert page.evaluate('document.getAnimations().every(a => !(a instanceof CSSAnimation))')
            for width in (390, 320):
                check(browser, (ROOT / 'index.html').as_uri(), width, screenshots)
            browser.close()
        finally:
            server.shutdown()
    print('Home search, shared navigation and list restoration passed at 1440, 390 and 320 px.')
