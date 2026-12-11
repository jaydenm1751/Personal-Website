"""Capture the running local Swagger UI without credentials or mutating data.
Install: python -m pip install playwright
          python -m playwright install chromium
Run from any directory: python capture-swagger.py
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(__file__).resolve().parent / 'images'
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1440, 'height': 1000}, device_scale_factor=1)
    page.goto('http://localhost:8000/docs', wait_until='networkidle')
    page.locator('.opblock').first.wait_for(timeout=20000)
    page.screenshot(path=str(out / 'swagger-full.png'), full_page=True)
    for tag in page.locator('.opblock-tag-section').all():
        heading = tag.locator('.opblock-tag').first
        name = heading.inner_text().splitlines()[0].strip()
        safe = ''.join(c if c.isalnum() else '-' for c in name.lower()).strip('-')
        if safe:
            tag.screenshot(path=str(out / f'swagger-{safe}.png'))
    browser.close()
print(f'Screenshots saved to {out}. Review before publishing.')
