"""Collect only public calendar counts. Do not store individual submissions."""
import asyncio, datetime as dt, json, re, sys
from pathlib import Path
from zoneinfo import ZoneInfo

FILE = Path('public/activity.json')
DAY = dt.timedelta(days=1)
TODAY = dt.datetime.now(ZoneInfo('Asia/Kolkata')).date()
END = TODAY - DAY
START = END - 30*DAY
HISTORY = min(START, TODAY.replace(month=1,day=1))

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
        if source == 'algorithms':
            return await public_calendar(page.request)
        url = {'practice':'https://takeuforward.org/profile/darshita_ch',
               'coding':'https://www.geeksforgeeks.org/profile/darshitachemgt?tab=activity',
               'contests':'https://www.codechef.com/users/such_yarn_61',
               'development':'https://github.com/darshitachaurasia'}[source]
        response = await page.goto(url,wait_until='domcontentloaded',timeout=45000)
        print(source, 'HTTP',response.status,flush=True)
        if not response.ok:
            raise ValueError('Calendar unavailable')
        if source == 'coding':
            return await coding_calendar(page)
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
            # Select native practice only. Exclude mirrored submissions from other platforms.
            tab=page.get_by_role('radio',name='TUF',exact=True).first
            await tab.click()
            await page.get_by_role('radio',name='TUF',exact=True,checked=True).first.wait_for()
            await page.wait_for_timeout(2200)
            values=await page.locator('[aria-label*="submission"]').evaluate_all('els=>els.map(e=>e.getAttribute("aria-label"))')
            rows=[m.groups() for v in values if (m:=re.match(r'(\d\d-\d\d-\d{4}):\s*(\d+)',v))]
            return parse(rows,'%d-%m-%Y')
        cells = page.locator('rect.day[data-date]')
        await cells.first.wait_for(state='attached')
        values = await cells.evaluate_all(
            "els => els.map(e => [e.dataset.date,e.dataset.count || '0'])")
        if len(values) < 28:
            raise ValueError('Incomplete grid')
        return parse(values, '%Y-%m-%d')
    finally:
        await page.close()


def checked_grid(rows, year, total):
    days = {}
    for date, count in rows:
        if not date or (count is not None and (type(count) is not int or count<0)):
            raise ValueError('Invalid calendar cell')
        day = dt.date.fromisoformat(date)
        if day in days and days[day] != (count or 0):
            raise ValueError('Conflicting cells')
        days[day] = count or 0
    if len(days)<330 or sum(days.values())!=total or not all(
            day.year == year for day,n in days.items() if n):
        raise ValueError('Calendar total or coverage mismatch')
    return {day:n for day,n in days.items() if day.year==year and day<=TODAY}


async def coding_calendar(page):
    # Validate the daily values bound to the public chart against its annual heading.
    await page.locator('rect.ch-subdomain-bg').first.wait_for(state='attached',timeout=18000)
    for _ in range(10):
        heading = re.search(r'([\d,]+)\s+Submissions?\s+in\s+Year\s+(\d{4})',
                            await page.locator('body').inner_text(), re.I)
        if heading:
            total,year = int(heading[1].replace(',','')),int(heading[2])
            rows = await page.locator('rect.ch-subdomain-bg').evaluate_all("""cells => {
                const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'})
                return cells.map(cell=>{
                    const point=cell.__data__ ?? cell.parentElement.__data__
                    if (!Number.isFinite(point?.t)) return [null,null]
                    return [fmt.format(new Date(point.t)),point.v ?? null]
                })
            }""")
            try:
                data=checked_grid(rows,year,total)
                print('Verified annual submissions:',total,flush=True)
                return data
            except ValueError:
                pass
        await page.wait_for_timeout(500)
    if heading:
        print('Grid check:',len(rows),'cells,',sum(bool(d) for d,n in rows),'dated,',
              sum(n for d,n in rows if type(n) is int),'submissions, expected',total,flush=True)
    else:
        print('Missing annual heading',flush=True)
    raise ValueError('Unverified annual calendar')


async def public_calendar(client):
    query = """query userProfileCalendar($username: String!, $year: Int!) {
      matchedUser(username: $username) {
        userCalendar(year: $year) { submissionCalendar totalActiveDays }
      }
    }"""
    result = {}
    for year in sorted({START.year, TODAY.year}):
        response = await client.post('https://leetcode.com/graphql/', data={
            'query': query, 'operationName': 'userProfileCalendar',
            'variables': {'username':'darshitachaurasia07','year':year}
        }, timeout=20000)
        print('algorithms calendar HTTP', response.status, flush=True)
        if not response.ok:
            raise ValueError('Calendar unavailable')
        body = await response.json()
        if body.get('errors'):
            raise ValueError('Invalid calendar response')
        calendar = body['data']['matchedUser']['userCalendar']
        counts = submission_counts(calendar['submissionCalendar'])
        if not counts and (calendar['totalActiveDays'] or year==2026):
            raise ValueError('Incomplete calendar')
        if any(d.year!=year or not 0<=v<=100000 for d,v in counts.items()):
            raise ValueError('Unexpected date or count')
        for i in range((TODAY-HISTORY).days+1):
            day = HISTORY + i*DAY
            if day.year==year:
                result[day]=counts.get(day,0)
    return result


def submission_counts(raw):
    values = json.loads(raw) if isinstance(raw,str) else raw
    if not isinstance(values,dict):
        raise ValueError('Unexpected calendar')
    rows=[]
    for timestamp,count in values.items():
        day=dt.datetime.fromtimestamp(int(timestamp),dt.timezone.utc).date()
        rows.append((day.isoformat(),count))
    return parse(rows,'%Y-%m-%d')


async def fetch(browser,source):
    for attempt in range(2):
        try:
            data=await collect(browser,source)
            if not data: raise ValueError('Empty calendar')
            print(source,len(data),'dates',min(data),max(data),flush=True)
            if any(type(n) is not int or not 0<=n<=100000 for n in data.values()):
                raise ValueError('Invalid day')
            if END not in data:
                raise ValueError('Missing latest complete date')
            return data
        except Exception as exc:
            print(source,type(exc).__name__,flush=True)
            if attempt or 'unavailable' in str(exc): raise
            await asyncio.sleep(5)

async def daily_counts(browser):
    # These calendars are disjoint: native practice, coding submissions and development.
    sources = ['practice','algorithms','contests','development','coding']
    results = await asyncio.gather(*(fetch(browser,s) for s in sources),return_exceptions=True)
    calendars = [r for r in results if isinstance(r,dict)]
    if not calendars:
        raise RuntimeError('No verified calendars')
    print('Available calendars:',len(calendars),'of',len(sources))
    # Reconcile older dates only when the new calendar reports actual activity.
    # Recompute an overlapping total rather than adding submissions to an old total.
    coding = results[sources.index('coding')]
    days = {d for d in set().union(*calendars) if START<=d<=TODAY}
    if isinstance(coding,dict):
        days.update(d for d,n in coding.items() if n and HISTORY<=d<START)
    return {d:sum(c.get(d,0) for c in calendars) for d in days}


def merge(old,counts,recent):
    validate(old)
    validate(recent)
    if dt.date.fromisoformat(max(old))<START:
        raise ValueError('Gap requires backfill')
    result=old.copy()
    for date,n in counts.items():
        if date<START and str(date) in old:
            result[str(date)]=max(old[str(date)],n)
    for index in range((END-START).days+1):
        date=START+index*DAY
        key=str(date)
        if date not in counts and key not in old and key not in recent:
            raise ValueError('Missing day')
        # The old totals and provisional totals overlap. Never add them together.
        result[key]=max(old.get(key,0),recent.get(key,0),counts.get(date,0))
    validate(result)
    return result


async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as pw:
        browser=await pw.chromium.launch(channel='chrome',headless=True)
        try:
            counts=await daily_counts(browser)
            data=merge(json.loads(FILE.read_text()),counts,json.loads(Path('public/recent.json').read_text()))
            FILE.write_text(json.dumps(data,indent=2)+'\n')
            print('Through',max(data),'total',sum(data.values()))
        finally:
            await browser.close()

if __name__=='__main__':
    if '--validate' in sys.argv: validate(json.loads(FILE.read_text()))
    else: asyncio.run(main())
