"""Regenerate catalog thumbnails from the actual desktop demos."""

from io import BytesIO
from pathlib import Path
from urllib.parse import urljoin

from PIL import Image
from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]


if __name__ == "__main__":
    index = (ROOT / "index.html").as_uri()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 810, "height": 450}, color_scheme="light")
        page.goto(index)
        styles = page.evaluate("window.STYLE_LIBRARY")
        for style in styles:
            for example in style["examples"]:
                separator = "&" if "?" in example["demo"] else "?"
                url = urljoin(index, f'{example["demo"]}{separator}preview-theme=light')
                page.goto(url)
                page.locator("h1:visible").wait_for()
                target = (
                    ROOT / "previews/styles" / f'{style["preview"]}.webp'
                    if example["id"] == "default"
                    else ROOT / "previews/examples" / f'{style["id"]}-{example["id"]}.webp'
                )
                target.parent.mkdir(parents=True, exist_ok=True)
                with Image.open(BytesIO(page.screenshot(animations="disabled"))) as preview:
                    preview.save(target, "WEBP", quality=86)
        browser.close()
