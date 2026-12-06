from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
DEMOS = {
    "swiss": "形式的秩序",
    "brutal": "把声音 印出来。",
    "bento": "我的工作节奏",
    "terminal": "同步控制台",
    "notebook": "今日清单",
    "glass": "城市天气",
}
VARIANTS = {
    ("swiss", "poster-index"): "海报索引",
    ("swiss", "type-specimen"): "字体样张",
    ("brutal", "workshop"): "拼贴 工坊",
    ("brutal", "shop"): "小报样书",
    ("bento", "release"): "发布计划",
    ("bento", "media"): "收藏书架",
    ("terminal", "logs"): "日志筛查",
    ("terminal", "queue"): "任务队列",
    ("notebook", "reading"): "留白与阅读",
    ("notebook", "journal"): "每周复盘",
    ("glass", "focus"): "专注面板",
    ("glass", "quick-search"): "快捷查找",
}


def check_demos(browser, address, width):
    page = browser.new_page(viewport={"width": width, "height": 680})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    for demo, heading in DEMOS.items():
        page.goto(f"{address}?style={demo}&preview-theme=dark")
        expect(page.get_by_role("heading", name=heading, level=1)).to_be_visible()
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        page.get_by_role("button", name="切换到浅色").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "light")
        assert page.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth"), (demo, width)
        if demo in {"swiss", "brutal"}:
            page.locator("summary").click()
            expect(page.locator("details > p")).to_be_visible()
        if demo == "bento":
            page.get_by_role("button", name="本月").click()
            expect(page.locator("#focus-hours")).to_have_text("61.8 小时")
            expect(page.locator(".bento-chart > span")).to_have_count(4)
        if demo == "terminal":
            page.get_by_role("button", name="verify").click()
            expect(page.locator("#terminal-output")).to_contain_text("校验完成")
        if demo == "notebook":
            page.get_by_label("整理三条版式要点").check()
            expect(page.locator("#checklist-count")).to_have_text("已完成 2 / 3")
            page.get_by_role("button", name="项目随记").click()
            expect(page.get_by_role("heading", name="项目随记")).to_be_visible()
            expect(page.get_by_role("heading", name="今日清单")).to_be_hidden()
        if demo == "glass":
            page.get_by_role("combobox", name="城市").select_option("成都")
            expect(page.locator("#weather-temperature")).to_have_text("12°")
    assert not errors, errors
    page.close()


def check_variants(browser, address, width):
    page = browser.new_page(viewport={"width": width, "height": 680})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    for (demo, case), heading in VARIANTS.items():
        page.goto(f"{address}?style={demo}&example={case}&preview-theme=dark")
        expect(page.get_by_role("heading", name=heading, level=1)).to_be_visible()
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        page.get_by_role("button", name="切换到浅色").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "light")
        if case == "poster-index":
            page.get_by_role("button", name="音乐", exact=True).click()
            expect(page.locator(".poster-index li:visible")).to_have_count(1)
            expect(page.get_by_role("heading", name="可见的节拍")).to_be_visible()
        elif case == "type-specimen":
            page.get_by_role("button", name="正文").click()
            expect(page.get_by_role("status")).to_have_text("25 px")
        elif case == "workshop":
            page.get_by_role("button", name="周日 11:00").click()
            page.get_by_role("button", name="示例预约", exact=True).click()
            expect(page.get_by_role("status")).to_have_text("已预约 周日 11:00")
            page.get_by_role("button", name="取消示例预约").click()
            expect(page.get_by_role("status")).to_have_text("当前没有预约")
        elif case == "shop":
            page.get_by_text("读一句", exact=True).first.click()
            expect(page.get_by_text("最末一班车把这座城", exact=False)).to_be_visible()
            page.get_by_role("button", name="加入试读").first.click()
            expect(page.get_by_role("status")).to_have_text("试读清单 1 本")
        elif case == "release":
            page.get_by_label("检查移动端预览").check()
            expect(page.get_by_role("status")).to_have_text("2 / 3")
            expect(page.get_by_role("progressbar")).to_have_js_property("value", 2)
        elif case == "media":
            later = page.get_by_role("group", name="书架范围").get_by_role("button", name="稍后阅读")
            later.click()
            expect(page.locator("[data-book]:visible")).to_have_count(1)
            page.get_by_role("button", name="取消稍后阅读").click()
            expect(page.get_by_role("status")).to_be_visible()
            expect(later).to_be_focused()
        elif case == "logs":
            page.get_by_role("button", name="error").click()
            expect(page.locator(".log-list li:visible")).to_have_text("10:25:06ERROR找不到样例字幕文件")
        elif case == "queue":
            page.get_by_role("button", name="本地快照", exact=False).click()
            expect(page.get_by_role("heading", name="本地快照")).to_be_visible()
            expect(page.locator("#job-detail")).to_contain_text("28 个")
        elif case == "reading":
            page.get_by_role("checkbox", name="标记为重点").check()
            page.get_by_role("button", name="顺序").click()
            expect(page.get_by_role("heading", name="阅读的顺序")).to_be_visible()
            page.get_by_role("button", name="留白").click()
            expect(page.locator("[data-note-page]:visible input")).to_be_checked()
        elif case == "journal":
            page.get_by_label("本周完成了什么？").fill("核对了<版式>与间距")
            page.get_by_label("下周先做什么？").fill("补齐窄屏截图")
            page.get_by_role("button", name="预览复盘").click()
            expect(page.locator("#journal-preview dd").first).to_have_text("核对了<版式>与间距")
            expect(page.locator("#journal-preview")).to_be_focused()
        elif case == "focus":
            page.get_by_role("button", name="25 分钟").click()
            expect(page.get_by_role("timer")).to_have_text("25:00")
            page.get_by_role("button", name="开始计时").click()
            expect(page.get_by_role("timer")).not_to_have_text("25:00")
            page.get_by_role("button", name="暂停计时").click()
            expect(page.get_by_role("button", name="继续计时")).to_be_visible()
            page.get_by_role("button", name="重置").click()
            expect(page.get_by_role("timer")).to_have_text("25:00")
        elif case == "quick-search":
            search = page.get_by_role("searchbox")
            search.fill("色板")
            expect(page.get_by_role("heading", name="浅色色板")).to_be_visible()
            search.fill("不存在")
            expect(page.get_by_role("status")).to_contain_text("没有匹配项")
            expect(page.locator(".quick-preview")).to_be_hidden()
            search.clear()
            expect(page.get_by_role("heading", name="排版参考")).to_be_visible()
        assert page.locator("html").evaluate("el => el.scrollWidth <= el.clientWidth"), (demo, case, width)
    assert not errors, errors
    page.close()


def check_iframe(browser, address):
    page = browser.new_page()
    page.goto(f"{address}?style=swiss")
    page.evaluate("""() => {
        const frame = document.createElement('iframe');
        frame.title = '模板预览';
        frame.src = '?style=glass&example=focus&preview-theme=light';
        window.addEventListener('message', event => {
            if (event.source !== frame.contentWindow || event.origin !== window.origin) return;
            if (event.data?.type === 'library-preview-ready') {
                const origin = window.origin === 'null' ? '*' : window.origin;
                frame.contentWindow.postMessage({type: 'library-preview-theme', theme: 'dark'}, origin);
            }
            if (event.data?.type === 'library-preview-changed') frame.dataset.theme = event.data.theme;
        });
        document.body.append(frame);
    }""")
    frame = page.frame_locator("iframe")
    expect(frame.locator("html")).to_have_attribute("data-theme", "dark")
    expect(frame.get_by_role("heading", name="专注面板")).to_be_visible()
    frame.get_by_role("button", name="切换到浅色").click()
    expect(page.locator("iframe")).to_have_attribute("data-theme", "light")
    page.close()


if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = playwright.chromium.launch(channel="chrome")
        try:
            address = f"http://127.0.0.1:{server.server_port}/style-demo/index.html"
            file_address = (ROOT / "style-demo/index.html").as_uri()
            check_demos(browser, address, 1080)
            check_demos(browser, address, 320)
            check_demos(browser, file_address, 390)
            check_variants(browser, address, 1080)
            check_variants(browser, address, 320)
            check_variants(browser, file_address, 390)
            check_iframe(browser, address)
            check_iframe(browser, file_address)
            print("All 18 style scenes passed desktop and mobile checks over HTTP and direct files. Iframe theme sync passed.")
        finally:
            browser.close()
            server.shutdown()
