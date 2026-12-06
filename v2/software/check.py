from pathlib import Path

from playwright.sync_api import expect, sync_playwright


HERE = Path(__file__).parent


def open_example(page, file_name, theme):
    page.goto((HERE / file_name).resolve().as_uri() + "?preview-theme=" + theme)
    expect(page.locator("html")).to_have_attribute("data-theme", theme)
    assert page.locator("html").evaluate("(html) => html.scrollWidth <= html.clientWidth")


def check_settings(page):
    master = page.get_by_role("switch", name="同步通知")
    digest = page.get_by_role("switch", name="每日摘要")
    expect(page.locator("#notification-summary")).to_have_text("已开启 2 类提醒")
    digest.check()
    expect(page.get_by_text("今天的同步摘要")).to_be_visible()
    master.uncheck()
    expect(digest).to_be_disabled()
    expect(page.get_by_text("同步通知已暂停")).to_be_visible()
    master.check()
    expect(digest).to_be_checked()
    page.get_by_role("button", name="恢复默认").click()
    expect(digest).not_to_be_checked()
    expect(page.locator("#notification-summary")).to_have_text("已开启 2 类提醒")


def check_tasks(page):
    attention = page.get_by_role("button", name="待处理")
    attention.click()
    expect(page.get_by_text("显示 2 项，共 4 项")).to_be_visible()
    page.get_by_role("button", name="重试").click()
    expect(attention).to_be_focused()
    page.get_by_role("button", name="继续").click()
    expect(page.locator("#queue-empty")).to_be_visible()
    page.get_by_role("button", name="进行中").click()
    expect(page.get_by_text("显示 3 项，共 4 项")).to_be_visible()
    page.get_by_role("button", name="暂停").first.click()
    expect(page.get_by_text("显示 2 项，共 4 项")).to_be_visible()


def check_gallery(page, scope, section, name, other, expected_download):
    assert page.locator(".group:not([hidden]) .cover").evaluate_all(
        "(covers) => covers.every((cover) => getComputedStyle(cover).backgroundSize === 'cover')"
    )
    page.get_by_role("button", name=scope, exact=True).click()
    page.get_by_role("button", name=section, exact=True).click()
    expect(page.locator("#visible-groups")).to_have_text("1 组")
    page.get_by_text(name, exact=True).click()
    link = page.get_by_role("link", name="保存当前预览")
    initial_art = link.get_attribute("href")
    page.get_by_role("button", name=other, exact=True).click()
    assert link.get_attribute("href") != initial_art
    with page.expect_download() as download:
        link.click()
    assert download.value.suggested_filename == expected_download
    assert "<svg" in download.value.path().read_text(encoding="utf-8")
    favorite = page.get_by_role("button", name="收藏", exact=True)
    favorite.click()
    page.get_by_role("button", name="仅收藏").click()
    expect(page.locator("#visible-groups")).to_have_text("1 组")
    page.get_by_role("button", name="已收藏", exact=True).click()
    expect(page.locator(".empty")).to_be_visible()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        for width, theme in [(1080, "light"), (320, "dark")]:
            page = browser.new_page(viewport={"width": width, "height": 900})
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            open_example(page, "settings.html", theme)
            check_settings(page)
            open_example(page, "tasks.html", theme)
            check_tasks(page)
            open_example(page, "icons.html", theme)
            check_gallery(page, "工具", "文件", "文件管理", "加粗笔画", "icons-files-02.svg")
            open_example(page, "moodboard.html", theme)
            check_gallery(page, "界面", "自然", "社区花园", "配色构成", "moodboard-garden-02.svg")
            assert not errors, errors
            page.close()
        browser.close()
    print("Notification settings, sync queue, icon and moodboard interactions passed in Chrome.")
