from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import re
from sys import argv
from threading import Thread

from playwright.sync_api import expect, sync_playwright

from liquid_glass_check import QuietHandler, ROOT


NAV = ['首页', 'StyleKit', 'Stringers', '设计资源', 'Liquid Glass']


def check(browser, home, width, screenshots=None):
    with browser.new_context(viewport={'width': width, 'height': 900}) as context:
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(home)
        nav = page.get_by_role('navigation', name='全站')
        expect(nav.get_by_role('link')).to_have_text(NAV)
        expect(nav.get_by_role('link', name='首页')).to_have_attribute('aria-current', 'page')
        expect(page.get_by_role('heading', name='设计素材库')).to_be_visible()
        expect(page.locator('#stringers-shelf-links a')).to_have_count(7)
        assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
        if screenshots:
            page.screenshot(path=screenshots / f'library-home-{width}.png', full_page=True, animations='disabled')

        search = page.get_by_role('searchbox', name='搜索素材库')
        search.fill('neo-brutalist')
        search.press('Enter')
        page.locator('#library-search-groups').get_by_role('link', name=re.compile('新野兽派')).first.click()
        expect(page.locator('#public-detail').get_by_role('heading', name='新野兽派')).to_be_visible()
        page.get_by_role('link', name='返回搜索结果').click()
        expect(search).to_have_value('neo-brutalist')

        search.fill('Ivory Tide')
        search.press('Enter')
        page.locator('#library-search-groups').get_by_role('link', name=re.compile('Ivory Tide')).first.click()
        expect(page.locator('#stringers-detail').get_by_role('heading', name='Ivory Tide')).to_be_visible()
        expect(nav.get_by_role('link', name='Stringers')).to_have_attribute('aria-current', 'page')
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
            check(browser, f'http://127.0.0.1:{server.server_port}/index.html', 1440, screenshots)
            for width in (390, 320):
                check(browser, (ROOT / 'index.html').as_uri(), width, screenshots)
            browser.close()
        finally:
            server.shutdown()
    print('Home search, shared navigation and list restoration passed at 1440, 390 and 320 px.')
