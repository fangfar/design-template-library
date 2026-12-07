from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def exercise(page, style):
    if style == "editorial":
        page.get_by_role("link", name="阅读本期").click()
        page.locator("summary").first.click()
        expect(page.locator("details[open] p").first).to_be_visible()
    elif style == "swiss":
        page.get_by_role("button", name="版式").click()
        expect(page.locator("[data-kind]:visible")).to_have_count(1)
        expect(page.locator("#result-count")).to_have_text("1 件作品")
    elif style == "brutal":
        page.get_by_role("button", name="周日").click()
        expect(page.locator('[data-schedule="sun"]')).to_be_visible()
        expect(page.locator('[data-schedule="sat"]')).to_be_hidden()
    elif style == "bento":
        page.get_by_role("button", name="近一月").click()
        expect(page.locator("#total")).to_have_text("58 小时")
        expect(page.locator("#bars li")).to_have_count(4)
        expect(page.locator("#shares")).to_contain_text("42%")
    elif style == "utility":
        search = page.get_by_role("searchbox", name="搜索组件")
        search.fill("文本框")
        expect(page.locator("[data-row]:visible")).to_have_count(1)
        page.get_by_role("button", name="暂存文本框").click()
        search.clear()
        page.get_by_role("button", name="只看暂存").click()
        expect(page.locator("[data-row]:visible")).to_have_count(1)
        search.fill("没有")
        expect(page.locator("#no-matches")).to_be_visible()
    elif style == "terminal":
        page.get_by_role("button", name="警告").click()
        expect(page.locator("[data-log]:visible")).to_have_count(1)
        expect(page.locator("[data-log]:visible")).to_contain_text("使用回退字体")
    elif style == "notebook":
        page.get_by_role("button", name="重新提问").click()
        expect(page.locator('[data-note="repeat"]')).to_be_visible()
    elif style == "gallery":
        page.get_by_role("button", name="金属").click()
        expect(page.locator('[data-material-panel="metal"]')).to_be_visible()
        expect(page.locator('[data-material-panel="paper"]')).to_be_hidden()
    elif style == "glass":
        page.get_by_role("button", name="蓝调").click()
        expect(page.locator("#sky")).to_have_attribute("data-sky", "blue")
        expect(page.locator("#scene-title")).to_have_text("入夜前的蓝调")
    elif style == "product":
        page.get_by_role("textbox", name="输入正文").fill("新的排版文字")
        page.get_by_role("button", name="紧凑").click()
        expect(page.locator("#draft-preview")).to_have_text("新的排版文字")
        expect(page.locator(".draft-paper")).to_have_attribute("data-measure-shape", "compact")


def check(browser, url, width):
    page = browser.new_page(viewport={"width": width, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(f"{url}#catalog")
    expect(page.locator(".style-card-link")).to_have_count(10)
    styles = page.evaluate("window.STYLE_LIBRARY.map(style => style.id)")
    device = "mobile" if width <= 590 else "desktop"
    for tone in ("light", "dark"):
        if page.locator("html").get_attribute("data-tone") != tone:
            page.locator("#appearance").click()
        assert page.locator("html").evaluate("node => node.scrollWidth <= node.clientWidth")
        for index, style in enumerate(styles):
            image = page.locator(".site-preview img").nth(index)
            image.scroll_into_view_if_needed()
            source, natural_width, natural_height = image.evaluate(
                "async img => { await img.decode(); return [img.currentSrc, img.naturalWidth, img.naturalHeight]; }"
            )
            assert source.endswith(f"{style}-{device}-{tone}.webp"), source
            assert (natural_width, natural_height) == ((390, 844) if device == "mobile" else (896, 560))
            bounds = image.bounding_box()
            assert abs(bounds["width"] / bounds["height"] - natural_width / natural_height) < 0.02
    page.locator(".card-guide").first.click()
    expect(page.locator("#demo-link")).to_have_attribute("href", f"examples/{styles[0]}.html")
    for index, style in enumerate(styles):
        page.goto(f"{url}#catalog")
        page.locator(".style-card-link").nth(index).locator(".site-preview").click()
        expect(page).to_have_url(f"{url}#style/{style}/demo")
        frame = page.frame_locator(".site-frame")
        expect(frame.locator("html")).to_have_attribute("data-demo", style)
        expect(frame.locator("h1")).to_be_visible()
        expect(frame.get_by_role("button", name="深色主题")).to_be_hidden()
        if style == "glass":
            exercise(frame, style)
            for size in ("desktop", "mobile"):
                page.locator(f"button[data-size={size}]").click()
                bounds = page.locator(".site-frame").bounding_box()
                assert bounds["width"] >= 780 if size == "desktop" else bounds["width"] <= 390
            for tone in ("light", "dark"):
                if page.locator("html").get_attribute("data-tone") != tone:
                    page.locator("#appearance").click()
                expect(frame.locator("html")).to_have_attribute("data-tone", tone)
                expect(frame.locator("#scene-title")).to_have_text("入夜前的蓝调")
        page.locator("#demo-link").click()
        expect(page).to_have_url(urljoin(url, f"examples/{style}.html"))
        expect(page.locator("html")).to_have_attribute("data-demo", style)
        expect(page.locator("h1")).to_be_visible()
        expect(page.get_by_role("link", name="返回风格库")).to_be_visible()
        assert page.locator("a[href^='#']").evaluate_all(
            "links => links.every(link => document.getElementById(link.getAttribute('href').slice(1)))"
        ), style
        for tone in ("light", "dark"):
            actual = page.locator("html").get_attribute("data-tone")
            if actual != tone:
                page.get_by_role("button", name="深色主题").click()
            expect(page.locator("html")).to_have_attribute("data-tone", tone)
            assert page.locator("html").evaluate("node => node.scrollWidth <= node.clientWidth"), (style, width, tone)
        exercise(page, style)
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    handler = partial(QuietHandler, directory=ROOT)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = playwright.chromium.launch(channel="chrome")
        check(browser, f"http://127.0.0.1:{server.server_port}/", 1280)
        check(browser, (ROOT / "index.html").as_uri(), 390)
        check(browser, (ROOT / "index.html").as_uri(), 320)
        browser.close()
        server.shutdown()
    print("All ten template cards open embedded and standalone demos on desktop HTTP and mobile file URLs.")
