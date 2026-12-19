"""Collect only public calendar counts. Do not store individual submissions."""
import asyncio, datetime as dt, json, re, sys
from pathlib import Path
from zoneinfo import ZoneInfo

FILE = Path('public/activity.json')
DAY = dt.timedelta(days=1)
TODAY = dt.datetime.now(ZoneInfo('Asia/Kolkata')).date()
END = TODAY - DAY
START = END - 30*DAY

def validate(data):
    dates = [dt.date.fromisoformat(k) for k in data]
    if not dates or dates != [dates[0]+i*DAY for i in range(len(dates))] or dates[-1] > TODAY:
        raise ValueError('Invalid calendar range')
    if any(type(v) is not int or not 0 <= v <= 100000 for v in data.values()):
        raise ValueError('Invalid count')

def parse(rows, fmt):
    result = {}
    for date, value in rows:
        key = dt.datetime.strptime(date, fmt).date()
        count = int(value)
        if key in result and result[key] != count:
            raise ValueError('Conflicting counts for '+str(key))
        result[key] = count
    return result

async def collect(browser, source):
    page = await browser.new_page(locale='en-US', timezone_id='Asia/Kolkata', viewport={'width':1440,'height':950})
    try:
        url = {'practice':'https://takeuforward.org/profile/darshita_ch',
               'submissions':'https://codolio.com/profile/darshitach',
               'development':'https://github.com/darshitachaurasia'}[source]
        response = await page.goto(url,wait_until='domcontentloaded',timeout=45000)
        print(source, 'HTTP',response.status,flush=True)
        if not response.ok:
            raise ValueError('Calendar unavailable')
        if source == 'development':
            cells = page.locator('td[data-date][data-level]')
            await cells.first.wait_for(state='attached')
            values = await cells.evaluate_all("""els=>els.map(e=>[e.dataset.date,document.getElementById(e.getAttribute('aria-labelledby'))?.textContent || e.title || '',e.dataset.level])""")
            rows = []
            for date,label,level in values:
                if level=='0':
                    rows.append((date,0))
                else:
                    match=re.search(r'([0-9,]+) contribution',label,re.I)
                    if not match: raise ValueError('No exact contribution count')
                    rows.append((date,match[1].replace(',','')))
            return parse(rows,'%Y-%m-%d')
        if source=='practice':
            # Select native practice only. Mirrored LeetCode is already in Codolio.
            tab=page.get_by_role('radio',name='TUF',exact=True).first
            await tab.click()
            await page.get_by_role('radio',name='TUF',exact=True,checked=True).first.wait_for()
            await page.wait_for_timeout(2200)
            values=await page.locator('[aria-label*="submission"]').evaluate_all('els=>els.map(e=>e.getAttribute("aria-label"))')
            rows=[m.groups() for v in values if (m:=re.match(r'(\d\d-\d\d-\d{4}):\s*(\d+)',v))]
            return parse(rows,'%d-%m-%Y')
        cells=page.locator('rect[data-tooltip-content*="ubmission"]')
        await cells.first.wait_for(state='attached')
        values=await cells.evaluate_all('els=>els.map(e=>e.getAttribute("data-tooltip-content"))')
        rows=[(m[2],m[1]) for v in values if (m:=re.search(r'(\d+) submissions? on (\d\d/\d\d/\d{4})',v,re.I))]
        return parse(rows,'%d/%m/%Y')
    finally:
        await page.close()

async def fetch(browser,source):
    for attempt in range(2):
        try:
            data=await collect(browser,source)
            if not data: raise ValueError('Empty calendar')
            print(source,len(data),'dates',min(data),max(data),flush=True)
            if END not in data:
                raise ValueError('Missing latest complete date')
            return data
        except Exception as exc:
            print(source,str(exc)[:230],flush=True)
            if attempt or 'unavailable' in str(exc): raise
            await asyncio.sleep(5)

def merge(old,calendars):
    validate(old)
    latest=dt.date.fromisoformat(max(old))
    if latest<START: raise ValueError('Gap requires backfill')
    result=old.copy()
    for index in range((END-START).days+1):
        date=START+index*DAY
        key=str(date)
        if any(date not in c for c in calendars):
            if key in old: continue
            raise ValueError('Missing date '+key)
        # Never erase existing contributions due to delayed or partial syncs.
        result[key]=max(old.get(key,0),sum(c[date] for c in calendars))
    validate(result)
    return result

async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as pw:
        browser=await pw.chromium.launch(channel='chrome',headless=True)
        try:
            calendars=await asyncio.gather(*(fetch(browser,s) for s in ['practice','submissions','development']),return_exceptions=True)
            if any(isinstance(c,Exception) for c in calendars):
                raise RuntimeError('Incomplete source coverage. Preserving previous snapshot.')
            data=merge(json.loads(FILE.read_text()),calendars)
            FILE.write_text(json.dumps(data,indent=2)+'\n')
            print('Through',max(data),'total',sum(data.values()))
        finally:
            await browser.close()

if __name__=='__main__':
    if '--validate' in sys.argv: validate(json.loads(FILE.read_text()))
    else: asyncio.run(main())
