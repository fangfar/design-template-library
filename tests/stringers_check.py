from base64 import b64decode
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
from threading import Thread
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
STRINGERS = ROOT / "stringers"
ARCHIVE_MANIFEST = STRINGERS / "data/local-source/manifest.js"


class QuietRequestHandler(SimpleHTTPRequestHandler):
    def log_message(self, _format, *_args):
        pass


def check_offline(browser, width, screenshots):
    page = browser.new_page(
        viewport={"width": width, "height": 910},
        reduced_motion="reduce" if width < 400 else "no-preference",
        permissions=["clipboard-read", "clipboard-write"],
        offline=True,
    )
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto((STRINGERS / "index.html").as_uri())
    expect(page.get_by_role("heading", name="Stringers 素材库")).to_be_visible()
    expect(page.locator(".stringers-card")).to_have_count(24)
    if screenshots:
        page.screenshot(path=screenshots / f"stringers-index-{width}.png")
    page.get_by_role("button", name="加载更多").click()
    expect(page.locator(".stringers-card")).to_have_count(48)
    page.get_by_role("link", name="交互动效 100").click()
    if screenshots and width in (1440, 390):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=screenshots / f"stringers-motion-{width}.png")
    if ARCHIVE_MANIFEST.is_file():
        page.locator("#stringers-availability").select_option("archived")
        expect(page.locator("#stringers-result-count")).to_contain_text("24 / 100")
        expect(page.locator(".stringers-card").first).to_contain_text("本机有原版")
    page.locator("#stringers-availability").select_option("local")
    page.get_by_role("button", name="清除筛选").click()
    expect(page.locator("#stringers-result-count")).to_contain_text("24 / 100")
    page.locator('.stringers-card[data-asset="motion-3d-drum-balance-pop-in"]').click()
    expect(page.get_by_role("link", name="打开原站演示")).to_have_attribute(
        "href", "https://stringers.io/motion/play/3d-drum-balance-pop-in.html"
    )
    expect(page.get_by_role("link", name="SwiftUI 源码")).to_be_visible()
    expect(page.get_by_role("link", name="下载文件")).to_have_count(0)
    if ARCHIVE_MANIFEST.is_file():
        expect(page.get_by_role("link", name="返回素材列表")).to_be_visible()
        page.get_by_role("button", name="阅读本地原版").click()
        expect(page.locator(".stringers-upstream-code")).to_contain_text("import SwiftUI")
        page.get_by_role("button", name="复制本地原版").click()
        assert "import SwiftUI" in page.evaluate("navigator.clipboard.readText()")
        stack = page.get_by_role("combobox", name="技术栈")
        stack.select_option(label="Expo 源码")
        expect(page.locator(".stringers-upstream-code")).to_have_count(0)
        page.get_by_role("button", name="阅读本地原版").click()
        expect(page.locator(".stringers-upstream-code")).to_contain_text("react-native")
        with page.expect_download() as source:
            page.get_by_role("button", name="下载本地原版").click()
        assert source.value.suggested_filename == "3d-drum-balance-pop-in.tsx"
        if screenshots and width in (1440, 390):
            page.screenshot(path=screenshots / f"stringers-original-motion-{width}.png")
    page.get_by_role("link", name="返回素材列表").click()
    expect(page.locator('a[data-group="motion"]')).to_have_attribute("aria-current", "page")
    page.get_by_role("link", name="UI 风格 301").click()
    page.keyboard.press("/")
    expect(page.locator("#stringers-search")).to_be_focused()
    page.locator("#stringers-search").fill("ivory tide")
    expect(page.locator(".stringers-card")).to_have_count(1)
    page.locator(".stringers-card").click()
    expect(page.get_by_role("heading", name="Ivory Tide")).to_be_focused()
    page.get_by_role("button", name="复制 #FAF8F3").click()
    expect(page.locator("#stringers-feedback")).to_have_text("已复制")
    assert page.evaluate("navigator.clipboard.readText()") == "#FAF8F3"
    expect(page.locator(".stringers-palette-swatch").first).to_be_visible()
    if ARCHIVE_MANIFEST.is_file():
        page.get_by_role("button", name="阅读本地原版").click()
        expect(page.locator(".stringers-upstream-code")).to_contain_text("name: Ivory Tide")
    expect(page.get_by_role("link", name="在原站查看参考图")).to_have_attribute(
        "href", "https://stringers.io/styles/refs/ivory-tide.jpg"
    )
    if screenshots and width in (1440, 390):
        page.screenshot(path=screenshots / f"stringers-detail-{width}.png")
    expect(page.get_by_role("link", name="下载文件")).to_have_attribute("href", "data/styles/ivory-tide.md")
    with page.expect_popup() as opened:
        page.get_by_role("link", name="打开文件").click()
    opened.value.wait_for_load_state()
    assert opened.value.url.endswith("/data/styles/ivory-tide.md")
    opened.value.close()
    page.get_by_role("link", name="预览风格").click()
    expect(page.get_by_role("heading", name="Ivory Tide", exact=True).first).to_be_visible()
    page.go_back()
    expect(page.get_by_role("heading", name="Ivory Tide")).to_be_visible()
    page.get_by_role("link", name="返回素材列表").click()
    expect(page.locator("#stringers-search")).to_have_value("ivory tide")
    expect(page.locator(".stringers-card")).to_be_focused()
    page.get_by_role("button", name="深色").click()
    expect(page.locator("html")).to_have_attribute("data-tone", "dark")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    assert not errors, errors
    page.close()


def check_http(browser):
    handler = partial(QuietRequestHandler, directory=ROOT)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        page = browser.new_page(permissions=["clipboard-read", "clipboard-write"])
        try:
            base = f"http://127.0.0.1:{server.server_port}/stringers/"
            page.goto(base + "#group=styles&asset=styles-ivory-tide&availability=local&q=ivory")
            expect(page.get_by_role("heading", name="Ivory Tide")).to_be_visible()
            expect(page.locator(".stringers-code")).to_contain_text("Ivory Tide")
            if ARCHIVE_MANIFEST.is_file():
                page.get_by_role("button", name="阅读本地原版").click()
                expect(page.locator(".stringers-upstream-code")).to_contain_text("name: Ivory Tide")
            with page.expect_download() as material:
                page.get_by_role("link", name="下载文件").click()
            assert material.value.suggested_filename == "ivory-tide.md"
            page.get_by_role("button", name="复制原文").click()
            expect(page.locator("#stringers-feedback")).to_have_text("已复制")
            assert "Ivory Tide" in page.evaluate("navigator.clipboard.readText()")
            page.get_by_role("link", name="返回素材列表").click()
            expect(page.locator("#stringers-search")).to_have_value("ivory")
            expect(page.locator("#stringers-availability")).to_have_value("local")
            with page.expect_download() as downloaded:
                page.get_by_role("link", name="下载站内素材包").click()
            with ZipFile(downloaded.value.path()) as archive:
                assert any(path.endswith("ivory-tide.md") for path in archive.namelist())
        finally:
            page.close()
            server.shutdown()
            thread.join()


def check_public(browser, width, screenshots):
    page = browser.new_page(
        viewport={"width": width, "height": 900},
        permissions=["clipboard-read", "clipboard-write"],
    )
    paths = []

    def serve_mirror(route):
        path = unquote(urlsplit(route.request.url).path)
        paths.append(path)
        file = ROOT / path.lstrip("/")
        if file.is_dir():
            file /= "index.html"
        if file.is_file():
            route.fulfill(path=file)
        else:
            route.fulfill(status=404)

    page.route("https://public-preview.test/**", serve_mirror)
    image_url = "https://stringers.io/styles/refs/ivory-tide.jpg"
    pixel = b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/fioAAAAASUVORK5CYII=")
    page.route(image_url, lambda route: route.fulfill(content_type="image/png", body=pixel))
    demo_url = "https://stringers.io/motion/play/3d-drum-balance-pop-in.html"
    page.route(demo_url, lambda route: route.fulfill(content_type="text/html", body="<h1>Interactive preview</h1>"))
    page.goto("https://public-preview.test/stringers/#group=styles&asset=styles-ivory-tide")
    expect(page.get_by_role("heading", name="原版风格规范")).to_be_visible()
    expect(page.get_by_role("link", name="原站 DESIGN.md")).to_have_attribute(
        "href", "https://stringers.io/styles/cards/ivory-tide.md"
    )
    expect(page.get_by_role("button", name="阅读本地原版")).to_be_hidden()
    ref = page.get_by_role("region", name="风格参考图")
    image = ref.get_by_role("img", name="Ivory Tide 风格参考图")
    image.scroll_into_view_if_needed()
    expect(image).to_have_attribute("src", image_url)
    assert image.evaluate("image => image.decode().then(() => image.naturalWidth)") == 1
    facts = page.get_by_role("region", name="素材信息")
    expect(facts).to_contain_text("New York")
    expect(facts).to_contain_text("26px")
    if screenshots:
        facts.screenshot(path=screenshots / f"stringers-public-style-{width}.png", animations="disabled")
    facts.get_by_role("button", name="复制素材信息").click()
    expect(page.locator("#stringers-feedback")).to_have_text("已复制")
    assert "New York" in page.evaluate("navigator.clipboard.readText()")
    page.get_by_role("link", name="返回素材列表").click()
    page.locator("#stringers-search").fill("ivory tide new york")
    expect(page.locator(".stringers-card")).to_have_count(1)

    base = "https://public-preview.test/stringers/"
    page.goto(base + "#group=motion&asset=motion-3d-drum-balance-pop-in")
    expect(facts).to_contain_text("875 行")
    expect(facts).to_contain_text("Reanimated")
    demo = page.get_by_role("region", name="动效预览")
    expect(demo.locator("iframe, video")).to_have_count(0)
    demo.get_by_role("button", name="加载交互演示").click()
    expect(demo.locator("iframe")).to_have_attribute("sandbox", "allow-scripts")
    expect(demo.frame_locator("iframe").get_by_role("heading", name="Interactive preview")).to_be_visible()
    demo.get_by_role("combobox", name="预览方式").select_option(label="SwiftUI 录屏")
    expect(demo.locator("iframe, video")).to_have_count(0)
    expect(demo.get_by_role("link", name="在原站播放录屏")).to_have_attribute(
        "href", "https://stringers.io/motion/videos/swiftui/3d-drum-balance-pop-in.mp4?v=3"
    )
    if screenshots:
        facts.screenshot(path=screenshots / f"stringers-public-motion-{width}.png", animations="disabled")
    for route, field in (
        ("#group=flows&asset=flows-ladderstrengthtrainingplans", "5 张"),
        ("#group=ads&asset=ads-802473915202086", "10.8 秒"),
        ("#group=aso&asset=aso-6473753684", "Anthropic PBC"),
    ):
        page.goto(base + route)
        expect(facts).to_contain_text(field)
        expect(page.locator(".stringers-media")).to_have_count(0)
        assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    assert all("local-source" not in path for path in paths), paths
    page.close()


if __name__ == "__main__":
    screenshots = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    if screenshots:
        screenshots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright, playwright.chromium.launch(channel="chrome") as browser:
        for width in (1440, 390, 320):
            check_offline(browser, width, screenshots)
        check_http(browser)
        for width in (1440, 390):
            check_public(browser, width, screenshots)
    print("Stringers: desktop, mobile, filter history, source reading, clipboard, and downloads passed.")
