from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import gettempdir
from threading import Thread
from urllib.parse import unquote, urlparse
import re
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[2]

def check(browser, url, viewport, name):
    page = browser.new_page(viewport=viewport, color_scheme="light", accept_downloads=True, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url + "#personal")
    frame = page.frame_locator("#demo")
    heading = frame.get_by_role("heading", name="纸间")
    expect(heading).to_be_visible()
    expect(frame.locator(".personal-intro")).to_be_visible()
    expect(page.locator("#demo")).to_have_attribute("src", re.compile("preview-theme=light"))
    for width in ("手机", "桌面"):
        page.get_by_role("button", name=width, exact=True).click()
        expect(page.get_by_role("button", name=width, exact=True)).to_have_attribute("aria-pressed", "true")
        upper = width == "手机"
        active = page.locator("#demo").element_handle().content_frame()
        active.wait_for_function("upper => upper ? document.documentElement.clientWidth <= 390 : document.documentElement.clientWidth >= 890", arg=upper, timeout=5000)
        assert frame.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth")
    page.get_by_role("button", name="手机", exact=True).click()
    page.get_by_role("button", name="深色", exact=True).click()
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    page.get_by_role("button", name="原版", exact=True).click()
    expect(page.locator("#demo")).to_have_attribute("src", re.compile(r"(?<!/v2)/web/personal\.html"))
    expect(frame.locator(".personal-intro")).to_have_count(0)
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    page.get_by_role("button", name="优化版", exact=True).click()
    expect(frame.locator(".personal-intro")).to_be_visible()
    frame.get_by_role("link", name="查看作品").click()
    expect(page.locator("#preview-title")).to_have_text("软件官网")
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    frame.get_by_role("button", name="周四", exact=True).click()
    expect(frame.locator(".agenda")).to_contain_text("数据结构")
    frame.get_by_role("button", name="切换到浅色").click()
    expect(page.get_by_role("button", name="浅色", exact=True)).to_have_attribute("aria-pressed", "true")
    page.get_by_role("link", name="原生工具").click()
    frame.get_by_role("button", name="最近 7 天").click()
    expect(frame.locator("#total")).to_have_text("8.76 GB")
    assert frame.locator("meter").first.evaluate("m => m.value") == 48
    for width in ("桌面", "手机"):
        page.get_by_role("button", name=width, exact=True).click()
        assert frame.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth")
    page.get_by_role("link", name="分组图库").click()
    expect(frame.locator("#visible-groups")).to_have_text("2 组")
    frame.get_by_role("button", name="室内", exact=True).click()
    expect(frame.locator("#visible-groups")).to_have_text("1 组")
    frame.get_by_text("窗边人像", exact=True).click()
    save = frame.get_by_role("link", name="保存当前预览")
    first = save.get_attribute("href")
    frame.get_by_role("button", name="侧脸", exact=True).click()
    assert save.get_attribute("href") != first
    expect(save).to_have_attribute("download", "window-portrait-02.svg")
    with page.expect_download() as event:
        save.click()
    assert event.value.suggested_filename == "window-portrait-02.svg"
    assert "<svg" in event.value.path().read_text(encoding="utf-8")
    frame.get_by_role("button", name="收藏", exact=True).click()
    page.reload()
    frame.get_by_role("button", name="仅收藏", exact=True).click()
    expect(frame.locator("#visible-groups")).to_have_text("1 组")
    frame.get_by_role("button", name="姿势", exact=True).click()
    expect(frame.locator(".empty")).to_be_visible()
    frame.get_by_role("button", name="仅收藏", exact=True).click()
    expect(frame.get_by_role("button", name="站姿", exact=True)).to_be_visible()
    assert frame.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth")
    if name == "desktop-http":
        page.get_by_role("button", name="桌面", exact=True).click()
        for title, id, demo_heading in [("个人主页", "#personal", "纸间"), ("软件官网", "#product", "周记清单"), ("原生工具", "#utility", "用量概览"), ("分组图库", "#gallery", "参考图库")]:
            page.get_by_role("link", name=title).first.click()
            expect(page.locator("#demo")).to_have_attribute("title", title + "交互预览")
            expect(frame.get_by_role("heading", name=demo_heading, exact=True)).to_be_visible()
            page.screenshot(path=str(Path(gettempdir()) / ("xvyan-style-" + id[1:] + ".png")))
    page.get_by_role("link", name="查看参考案例与取舍").click()
    expect(page.get_by_role("heading", name="参考案例与取舍")).to_be_visible()
    assert page.get_by_role("link", name=re.compile("Behance")).count() == 1
    assert not errors, errors
    print(name + ": version, theme, viewport, navigation, agenda, usage, filters, favorites, download and references passed")
    page.close()

if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as p:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = p.chromium.launch(channel="chrome")
        try:
            address = f"http://127.0.0.1:{server.server_port}/v2/index.html"
            check(browser, address, {"width": 1440, "height": 940}, "desktop-http")
            check(browser, address, {"width": 390, "height": 844}, "mobile-http")
            check(browser, (ROOT / "v2/index.html").as_uri(), {"width": 1440, "height": 940}, "desktop-file")
        finally:
            browser.close()
            server.shutdown()
