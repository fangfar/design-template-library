from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin
import re

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]


def check_preview(page, url):
    page.goto(f"{url}#personal")
    frame = page.frame_locator("#demo")
    expect(frame.get_by_role("heading", name="纸间")).to_be_visible()
    assert frame.locator("html").evaluate("document.documentElement.clientWidth") > 660
    page.get_by_role("button", name="手机").click()
    assert frame.locator("html").evaluate("document.documentElement.clientWidth") <= 390

    page.get_by_role("button", name="深色", exact=True).click()
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    frame.get_by_role("link", name="查看作品").click()
    expect(page.locator("#preview-title")).to_have_text("软件官网")
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    frame.get_by_role("button", name="切换到浅色").click()
    expect(page.get_by_role("button", name="浅色", exact=True)).to_have_attribute("aria-pressed", "true")

    page.get_by_role("link", name="原生工具").click()
    frame.get_by_role("button", name="最近 7 天").click()
    page.get_by_role("button", name="深色", exact=True).click()
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    expect(frame.locator("#total")).to_have_text("8.76 GB")

    page.get_by_role("link", name="分组图库").click()
    frame.get_by_role("button", name="姿势", exact=True).click()
    expect(frame.get_by_role("button", name="站姿")).to_be_visible()
    page.reload()
    expect(frame.get_by_role("heading", name="参考图库")).to_be_visible()


def check_catalog(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("""
        Object.defineProperty(navigator, "clipboard", {
            value: { writeText: () => Promise.reject(new Error("Clipboard unavailable")) }
        });
    """)
    page.goto(url)
    expect(page.locator("#results")).to_have_text("10 种风格 · 30 个演示")
    assert page.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth")
    for image in page.locator(".card img").all():
        image.scroll_into_view_if_needed()
        expect(image).to_have_js_property("complete", True)
        assert image.evaluate("image => image.naturalWidth > 0")

    search = page.get_by_role("searchbox", name="搜索风格")
    page.get_by_role("button", name="软件", exact=True).click()
    expect(page.locator("#results")).to_have_text("5 种风格 · 15 个演示")
    search.fill(" Swiss Grid ")
    expect(page.locator("#empty")).to_be_visible()
    page.get_by_role("button", name="清除搜索和筛选").click()
    expect(search).to_be_focused()
    search.fill("海报索引")
    expect(page.locator("#results")).to_have_text("1 种风格 · 3 个演示")
    search.fill(" Swiss Grid ")
    expect(page.locator("#results")).to_have_text("1 种风格 · 3 个演示")
    page.get_by_role("link", name="瑞士网格", exact=True).click()
    expect(page.locator("#detail-title")).to_have_text("瑞士网格")
    expect(page.locator("#detail-palette li")).to_have_count(4)
    expect(page.locator("#detail-sources a").first).to_have_attribute("href", re.compile(r"^https://"))
    frame = page.frame_locator("#demo")
    expect(frame.locator("html")).to_have_attribute("data-theme", "light")
    page.get_by_role("button", name="深色", exact=True).click()
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    page.get_by_role("button", name="手机", exact=True).click()
    assert frame.locator("html").evaluate("el => el.clientWidth <= 390")
    page.get_by_role("link", name="海报索引", exact=True).click()
    expect(page.locator("#example-title")).to_have_text("海报索引")
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    expect(page.locator("#open-preview")).to_have_attribute("href", re.compile("example=poster-index"))
    expect(page.get_by_role("link", name="海报索引", exact=True)).to_have_attribute("aria-current", "true")
    expect(page.get_by_role("button", name="手机", exact=True)).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="复制设计规范").click()
    expect(page.get_by_role("textbox", name="手动复制设计规范")).to_have_value(re.compile("瑞士网格"))
    page.get_by_role("link", name="返回风格库").click()
    expect(search).to_have_value(" Swiss Grid ")

    page.goto(url + "#personal")
    expect(frame.get_by_role("heading", name="纸间", exact=True)).to_be_visible()
    if url.startswith("http"):
        # An in-frame link can be clicked before the current demo reports ready.
        page.evaluate("pendingDemo = true")
    frame.get_by_role("link", name="查看作品").click()
    expect(page.locator("#detail-title")).to_have_text("暖纸编辑 · 软件官网")
    frame.get_by_role("checkbox", name="整理实验笔记").check()
    expect(frame.get_by_role("status")).to_have_text("待办已完成 1 / 2")
    frame.get_by_role("button", name="周四").click()
    expect(frame.locator(".agenda")).to_contain_text("数据结构")
    frame.get_by_role("button", name="周三").click()
    expect(frame.get_by_role("checkbox", name="整理实验笔记")).to_be_checked()
    assert not errors, errors


def check_all_examples(page, url):
    page.goto(url)
    styles = page.evaluate("window.STYLE_LIBRARY")
    assert len(styles) == 10 and all(len(style["examples"]) == 3 for style in styles)
    visited = set()
    for style in styles:
        for example in style["examples"]:
            route = "#style/" + style["id"]
            if example["id"] != "default":
                route += "/" + example["id"]
            page.goto(url + route)
            expect(page.locator("#example-title")).to_have_text(example["name"])
            for image in page.locator(".example-link img").all():
                expect(image).to_have_js_property("complete", True)
                assert image.evaluate("image => image.naturalWidth > 0"), route
            expected_url = urljoin(url, example["demo"])
            separator = "&" if "?" in expected_url else "?"
            frame = page.locator("#demo").element_handle().content_frame()
            frame.wait_for_url(lambda active: active.startswith(expected_url + separator + "preview-theme="))
            child = page.frame_locator("#demo")
            expect(child.get_by_role("heading", level=1)).to_be_visible()
            href = child.locator("html").evaluate("() => location.href")
            assert href not in visited, route
            visited.add(href)
            assert child.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth"), route
    assert len(visited) == 30


if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = playwright.chromium.launch(channel="chrome")
        try:
            host = f"http://127.0.0.1:{server.server_port}"
            for make_url, width in (
                (lambda path: f"{host}/{path}", 1440),
                (lambda path: (ROOT / path).as_uri(), 320),
            ):
                page = browser.new_page(viewport={"width": 1440, "height": 900}, color_scheme="light")
                check_preview(page, make_url("preview.html"))
                page.close()
                page = browser.new_page(viewport={"width": width, "height": 900}, color_scheme="light")
                check_catalog(page, make_url("index.html"))
                check_all_examples(page, make_url("index.html"))
                page.close()
            print("Catalog and all 30 case routes passed desktop HTTP and narrow file checks.")
        finally:
            browser.close()
            server.shutdown()
