"""Keep provisional days beyond the last combined calendar date."""
import asyncio
import json
from pathlib import Path

from activity import DAY, FILE, TODAY, fetch, validate

RECENT = Path("public/recent.json")


def merge(base, previous, counts):
    validate(base)
    validate(previous)
    from datetime import date
    start = date.fromisoformat(max(base)) + DAY
    result = {}
    while start <= TODAY:
        key = start.isoformat()
        n = counts.get(start)
        if n is None and key not in previous:
            break
        result[key] = max(previous.get(key, 0), n or 0)
        start += DAY
    if not result:
        return previous
    validate(result)
    return result


async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(channel="chrome", headless=True)
        try:
            counts = await fetch(browser, "development")
        finally:
            await browser.close()
    data = merge(json.loads(FILE.read_text()), json.loads(RECENT.read_text()), counts)
    RECENT.write_text(json.dumps(data, indent=2) + "\n")


if __name__ == "__main__":
    asyncio.run(main())
