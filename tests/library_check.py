from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def check(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("""Object.defineProperty(navigator, "clipboard", {
        value: { writeText: () => Promise.reject(new Error("Clipboard unavailable")) }
    });""")
    page.goto(f'{url}#catalog')
    styles = page.evaluate("window.STYLE_LIBRARY")
    expect(page.locator(".style-card")).to_have_count(10)
    page.locator("[data-category=material]").click()
    expect(page.locator(".style-card-link")).to_have_count(1)
    expect(page.get_by_role("link", name="打开雾面玻璃网站", exact=True)).to_be_visible()
    page.locator("[data-category=all]").click()
    page.get_by_role("searchbox").fill("Swiss Grid")
    expect(page.locator(".style-card")).to_have_count(1)
    page.locator(".card-save").click()
    page.get_by_role("searchbox").fill("")
    page.locator("#saved-filter").click()
    expect(page.locator(".style-card")).to_have_count(1)
    page.locator(".card-guide").click()
    expect(page.locator("#detail-title")).to_have_text("瑞士网格")
    expect(page.locator(".specimen")).to_have_attribute("data-mode", "typography")
    with page.expect_download() as saved:
        page.locator("#download-css").click()
    assert saved.value.suggested_filename == "swiss-palette.css"
    css = saved.value.path().read_text(encoding="utf-8")
    assert '--spec-paper:' in css and '[data-theme="dark"]' in css
    page.locator("#copy-css").click()
    expect(page.locator("#copy-fallback textarea")).to_have_value(css)
    page.locator("#appearance").click()
    expect(page.locator("html")).to_have_attribute("data-tone", "dark")
    page.locator("button[data-size=mobile]").click()
    assert page.locator(".specimen").evaluate("(node) => node.getBoundingClientRect().width <= 390")

    layouts = set()
    titles = set()
    for style in styles:
        for mode in ("typography", "components", "layout"):
            page.goto(f'{url}#style/{style["id"]}/{mode}')
            sample = page.locator(".specimen")
            expect(sample).to_have_attribute("data-mode", mode)
            expect(sample).to_have_attribute("data-style", style["id"])
            expect(page.locator("#palette > div")).to_have_count(10)
            assert page.locator("html").evaluate("node => node.scrollWidth <= node.clientWidth")
            if mode == "typography":
                titles.add(sample.get_by_role("heading", level=2).inner_text())
                expect(sample.locator(".reading-main section p")).to_have_count(2)
                expect(sample.locator(".reading-aside")).to_be_visible()
                assert sample.evaluate("node => node.scrollWidth <= node.clientWidth")
            if mode == "components":
                expect(sample.locator(".specimen-control")).to_have_count(15)
                expect(sample.locator(".specimen-control:disabled")).to_have_count(5)
                expect(sample.locator('.specimen-control[data-state="selected"]')).to_have_count(5)
                sample.get_by_role("button", name="按钮 · 常态").click()
                expect(sample.get_by_role("status")).to_have_text("按钮 · 主按钮")
                sample.get_by_role("textbox", name="表单 · 常态").fill("示例")
                expect(sample.get_by_role("status")).to_have_text("已编辑表单示例。")
            if mode == "layout":
                layouts.add(sample.evaluate("node => getComputedStyle(node).getPropertyValue('--spec-areas')"))
                expect(sample.locator(".specimen-region h3")).to_have_count(4)
                regions = sample.locator(".specimen-region")
                before = regions.evaluate_all("(items) => items.map(item => item.getBoundingClientRect().height)")
                guide = sample.locator(".specimen-guide-button")
                guide.focus()
                guide.press("Enter")
                expect(guide).to_have_attribute("aria-pressed", "true")
                expect(sample.locator(".specimen-region-key:visible")).to_have_count(4)
                after = regions.evaluate_all("(items) => items.map(item => item.getBoundingClientRect().height)")
                assert before == after
                guide.press("Enter")
                expect(sample.locator(".specimen-region-key:visible")).to_have_count(0)
    assert len(layouts) >= 8 and len(titles) == 10
    assert not errors, errors


if __name__ == "__main__":
    handler = partial(QuietHandler, directory=ROOT)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = playwright.chromium.launch(channel="chrome")
        for url, width in (
            (f"http://127.0.0.1:{server.server_port}/", 1280),
            ((ROOT / "index.html").as_uri(), 390),
        ):
            page = browser.new_page(viewport={"width": width, "height": 900}, accept_downloads=True)
            check(page, url)
            page.close()
        browser.close()
        server.shutdown()
    print("30 specimens, component states, filters, favorites, CSS downloads and color modes passed over HTTP and file://.")
