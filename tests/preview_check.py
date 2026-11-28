from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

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


if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = playwright.chromium.launch(channel="chrome")
        try:
            for url in (f"http://127.0.0.1:{server.server_port}/", (ROOT / "index.html").as_uri()):
                page = browser.new_page(viewport={"width": 1440, "height": 900}, color_scheme="light")
                check_preview(page, url)
                page.close()
        finally:
            browser.close()
            server.shutdown()
