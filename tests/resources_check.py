from functools import partial
from http.server import ThreadingHTTPServer
import re
from threading import Thread

from playwright.sync_api import expect, sync_playwright

from liquid_glass_check import QuietHandler, ROOT


COUNTS = {'typography': 41, 'gradients': 65, 'shadows': 42, 'backgrounds': 32, 'open-source-designs': 6}


def check(browser, home, width):
    page = browser.new_page(viewport={'width': width, 'height': 850})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script('''Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('Clipboard unavailable')) }
    });''')
    page.goto(home)
    page.get_by_role('navigation', name='全站').get_by_role('link', name='设计资源', exact=True).click()
    expect(page.get_by_role('heading', name='设计资源库')).to_be_visible()
    expect(page.get_by_role('navigation', name='全站').get_by_role('link')).to_have_text(
        ['首页', 'StyleKit', 'Stringers', '设计资源', 'Liquid Glass']
    )
    expect(page.get_by_role('link', name='StyleKit 开源仓库')).to_have_attribute('href', 'https://github.com/AnxForever/stylekit')
    tabs = page.locator('.resource-tabs')
    cards = page.locator('.resource-card')
    for section, count in COUNTS.items():
        tab = tabs.locator(f'[data-section="{section}"]')
        tab.click()
        expect(tab).to_have_attribute('aria-current', 'page')
        expect(cards).to_have_count(count)
        assert page.locator('html').evaluate('node => node.scrollWidth <= node.clientWidth')
    repos = cards.get_by_role('link', name='GitHub 仓库').evaluate_all('links => links.map(a => [a.href, a.target])')
    assert len(repos) == 6 and all(url.startswith('https://github.com/') and target == '_blank' for url, target in repos)
    expect(cards.get_by_role('link', name='查看演示')).to_have_count(6)
    assert cards.locator('img').evaluate_all('''async images => {
        images.forEach(img => { img.loading = 'eager'; });
        await Promise.all(images.map(img => img.decode()));
        return images.every(img => img.naturalWidth > 0);
    }''')

    page.get_by_role('button', name='深色').click()
    tabs.get_by_role('link', name='渐变', exact=True).click()
    expect(page.locator('html')).to_have_attribute('data-tone', 'dark')
    search = page.get_by_role('searchbox', name='搜索资源')
    search.fill('sunrise-warmth')
    expect(cards).to_have_count(1)
    slider = cards.get_by_role('slider')
    slider.press('Home')
    slider.press('ArrowRight')
    cards.get_by_role('button', name='复制 CSS').click()
    expect(page.get_by_role('textbox', name='代码')).to_have_value(re.compile(r'linear-gradient\(1deg,'))
    page.keyboard.press('Escape')
    page.get_by_label('渐变类型').select_option('radial')
    expect(cards).to_have_count(0)
    expect(page.locator('#resource-count')).to_contain_text('没有符合')
    page.reload()
    expect(search).to_have_value('sunrise-warmth')
    expect(page.get_by_label('渐变类型')).to_have_value('radial')

    tabs.get_by_role('link', name='背景纹理').click()
    assert cards.locator('.resource-texture').evaluate_all('items => items.every(item => item.style.backgroundImage)')
    expect(cards.get_by_role('link', name='CC BY 4.0').first).to_have_attribute('href', 'https://creativecommons.org/licenses/by/4.0/')

    tabs.get_by_role('link', name='着色器').click()
    expect(page.locator('.shader-stage canvas')).to_be_visible()
    shader = page.get_by_role('combobox', name='着色器', exact=True)
    options = shader.locator('option').evaluate_all('items => items.map(item => item.value)')
    assert len(options) == 30
    if width > 400:
        for value in options:
            shader.select_option(value)
            expect(page.locator('.shader-stage canvas')).to_be_visible()
    shader.select_option('image-dithering')
    images = page.get_by_role('combobox', name='源图像')
    expect(images.locator('option')).to_have_text(['侘寂', '北欧'])
    images.select_option('/styles/scandinavian.jpg')
    expect(page.locator('.shader-stage canvas')).to_be_visible()
    shader.select_option('mesh-gradient')
    speed = page.get_by_role('slider', name='speed', exact=True)
    speed.press('End')
    expect(page.locator('.shader-code')).to_contain_text('speed={2}')
    page.get_by_role('button', name='复制 React 代码').click()
    expect(page.get_by_role('textbox', name='代码')).to_have_value(re.compile(r'speed=\{2\}'))
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=ROOT)) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = playwright.chromium.launch(channel='chrome', args=[
                '--enable-unsafe-swiftshader', f'--explicitly-allowed-ports={server.server_port}',
            ])
            check(browser, f'http://127.0.0.1:{server.server_port}/index.html', 1280)
            check(browser, (ROOT / 'index.html').as_uri(), 390)
            browser.close()
        finally:
            server.shutdown()
    print('Six categories, 216 resources, GitHub links, filters, copy, theme and WebGL2 passed on HTTP and file URLs.')
