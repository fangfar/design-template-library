"""Capture each local demo's first viewport for the style cards."""

from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "previews/websites"
VIEWPORTS = {"desktop": (1280, 800), "mobile": (390, 844)}


def capture():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="chrome")
        for device, (width, height) in VIEWPORTS.items():
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            page.goto((ROOT / "index.html").as_uri())
            ids = page.evaluate("window.STYLE_LIBRARY.map(style => style.id)")
            for style_id in ids:
                for tone in ("light", "dark"):
                    page.goto((ROOT / "examples" / f"{style_id}.html").as_uri())
                    if page.locator("html").get_attribute("data-tone") != tone:
                        page.get_by_role("button", name="深色主题").click()
                    expect(page.locator("html")).to_have_attribute("data-tone", tone)
                    expect(page.locator("h1")).to_be_visible()
                    page.evaluate("window.scrollTo(0, 0)")
                    page.evaluate("document.fonts.ready")
                    with Image.open(BytesIO(page.screenshot(animations="disabled"))) as frame:
                        image = frame.resize((896, 560), Image.Resampling.LANCZOS) if device == "desktop" else frame
                        image.save(OUTPUT / f"{style_id}-{device}-{tone}.webp", "WEBP", quality=87, method=6)
            page.close()
        browser.close()


if __name__ == "__main__":
    capture()
    print(f"Captured {len(list(OUTPUT.glob('*.webp')))} demo previews.")
