(()=>{
const fallback={
  "2026-01-01": 0,
  "2026-01-02": 0,
  "2026-01-03": 18,
  "2026-01-04": 3,
  "2026-01-05": 1,
  "2026-01-06": 5,
  "2026-01-07": 2,
  "2026-01-08": 1,
  "2026-01-09": 1,
  "2026-01-10": 1,
  "2026-01-11": 10,
  "2026-01-12": 1,
  "2026-01-13": 1,
  "2026-01-14": 4,
  "2026-01-15": 8,
  "2026-01-16": 2,
  "2026-01-17": 5,
  "2026-01-18": 5,
  "2026-01-19": 4,
  "2026-01-20": 4,
  "2026-01-21": 1,
  "2026-01-22": 1,
  "2026-01-23": 4,
  "2026-01-24": 4,
  "2026-01-25": 4,
  "2026-01-26": 1,
  "2026-01-27": 9,
  "2026-01-28": 1,
  "2026-01-29": 1,
  "2026-01-30": 3,
  "2026-01-31": 3,
  "2026-02-01": 2,
  "2026-02-02": 2,
  "2026-02-03": 1,
  "2026-02-04": 1,
  "2026-02-05": 1,
  "2026-02-06": 1,
  "2026-02-07": 0,
  "2026-02-08": 1,
  "2026-02-09": 1,
  "2026-02-10": 1,
  "2026-02-11": 1,
  "2026-02-12": 2,
  "2026-02-13": 2,
  "2026-02-14": 1,
  "2026-02-15": 1,
  "2026-02-16": 7,
  "2026-02-17": 8,
  "2026-02-18": 6,
  "2026-02-19": 5,
  "2026-02-20": 10,
  "2026-02-21": 10,
  "2026-02-22": 5,
  "2026-02-23": 8,
  "2026-02-24": 10,
  "2026-02-25": 2,
  "2026-02-26": 8,
  "2026-02-27": 6,
  "2026-02-28": 5,
  "2026-03-01": 3,
  "2026-03-02": 4,
  "2026-03-03": 9,
  "2026-03-04": 2,
  "2026-03-05": 4,
  "2026-03-06": 16,
  "2026-03-07": 4,
  "2026-03-08": 27,
  "2026-03-09": 4,
  "2026-03-10": 1,
  "2026-03-11": 2,
  "2026-03-12": 1,
  "2026-03-13": 1,
  "2026-03-14": 8,
  "2026-03-15": 1,
  "2026-03-16": 3,
  "2026-03-17": 3,
  "2026-03-18": 5,
  "2026-03-19": 4,
  "2026-03-20": 3,
  "2026-03-21": 1,
  "2026-03-22": 1,
  "2026-03-23": 1,
  "2026-03-24": 7,
  "2026-03-25": 3,
  "2026-03-26": 5,
  "2026-03-27": 2,
  "2026-03-28": 5,
  "2026-03-29": 4,
  "2026-03-30": 8,
  "2026-03-31": 3,
  "2026-04-01": 3,
  "2026-04-02": 2,
  "2026-04-03": 1,
  "2026-04-04": 4,
  "2026-04-05": 5,
  "2026-04-06": 2,
  "2026-04-07": 5,
  "2026-04-08": 2,
  "2026-04-09": 3,
  "2026-04-10": 1,
  "2026-04-11": 7,
  "2026-04-12": 2,
  "2026-04-13": 1,
  "2026-04-14": 1,
  "2026-04-15": 1,
  "2026-04-16": 1,
  "2026-04-17": 1,
  "2026-04-18": 1,
  "2026-04-19": 8,
  "2026-04-20": 3,
  "2026-04-21": 1,
  "2026-04-22": 1,
  "2026-04-23": 2,
  "2026-04-24": 3,
  "2026-04-25": 2,
  "2026-04-26": 5,
  "2026-04-27": 27,
  "2026-04-28": 4,
  "2026-04-29": 1,
  "2026-04-30": 1,
  "2026-05-01": 4,
  "2026-05-02": 1,
  "2026-05-03": 4,
  "2026-05-04": 4,
  "2026-05-05": 3,
  "2026-05-06": 2,
  "2026-05-07": 2,
  "2026-05-08": 1,
  "2026-05-09": 9,
  "2026-05-10": 12,
  "2026-05-11": 5,
  "2026-05-12": 1,
  "2026-05-13": 2,
  "2026-05-14": 1,
  "2026-05-15": 1,
  "2026-05-16": 4,
  "2026-05-17": 8,
  "2026-05-18": 1,
  "2026-05-19": 1,
  "2026-05-20": 1,
  "2026-05-21": 2,
  "2026-05-22": 4,
  "2026-05-23": 4,
  "2026-05-24": 3,
  "2026-05-25": 1,
  "2026-05-26": 4,
  "2026-05-27": 2,
  "2026-05-28": 1,
  "2026-05-29": 1,
  "2026-05-30": 1,
  "2026-05-31": 2,
  "2026-06-01": 1,
  "2026-06-02": 2,
  "2026-06-03": 2,
  "2026-06-04": 1,
  "2026-06-05": 1,
  "2026-06-06": 16,
  "2026-06-07": 10,
  "2026-06-08": 1,
  "2026-06-09": 3,
  "2026-06-10": 11,
  "2026-06-11": 6,
  "2026-06-12": 2,
  "2026-06-13": 4,
  "2026-06-14": 10,
  "2026-06-15": 1,
  "2026-06-16": 1,
  "2026-06-17": 1,
  "2026-06-18": 3,
  "2026-06-19": 4,
  "2026-06-20": 11,
  "2026-06-21": 12,
  "2026-06-22": 3,
  "2026-06-23": 9,
  "2026-06-24": 1,
  "2026-06-25": 8,
  "2026-06-26": 1,
  "2026-06-27": 1,
  "2026-06-28": 8,
  "2026-06-29": 0,
  "2026-06-30": 1,
  "2026-07-01": 7,
  "2026-07-02": 8,
  "2026-07-03": 5,
  "2026-07-04": 8,
  "2026-07-05": 5,
  "2026-07-06": 2,
  "2026-07-07": 2,
  "2026-07-08": 4,
  "2026-07-09": 3,
  "2026-07-10": 5,
  "2026-07-11": 6,
  "2026-07-12": 12,
  "2026-07-13": 0,
  "2026-07-14": 0,
  "2026-07-15": 1,
  "2026-07-16": 1,
  "2026-07-17": 0,
  "2026-07-18": 13,
  "2026-07-19": 0,
  "2026-07-20": 0,
  "2026-07-21": 0,
  "2026-07-22": 1,
  "2026-07-23": 24,
  "2026-07-24": 4,
  "2026-07-25": 8,
  "2026-07-26": 15,
  "2026-07-27": 6,
  "2026-07-28": 4,
  "2026-07-29": 7,
  "2026-07-30": 0,
  "2026-07-31": 0,
  "2026-08-01": 8,
  "2026-08-02": 12,
  "2026-08-03": 2,
  "2026-08-04": 1,
  "2026-08-05": 0,
  "2026-08-06": 5,
  "2026-08-07": 4,
  "2026-08-08": 9,
  "2026-08-09": 3,
  "2026-08-10": 0,
  "2026-08-11": 0,
  "2026-08-12": 0,
  "2026-08-13": 0,
  "2026-08-14": 0,
  "2026-08-15": 5,
  "2026-08-16": 4,
  "2026-08-17": 0,
  "2026-08-18": 0,
  "2026-08-19": 0,
  "2026-08-20": 11,
  "2026-08-21": 3,
  "2026-08-22": 10,
  "2026-08-23": 22,
  "2026-08-24": 4,
  "2026-08-25": 17,
  "2026-08-26": 2,
  "2026-08-27": 7,
  "2026-08-28": 0,
  "2026-08-29": 8,
  "2026-08-30": 15,
  "2026-08-31": 4,
  "2026-09-01": 12,
  "2026-09-02": 5,
  "2026-09-03": 13,
  "2026-09-04": 14,
  "2026-09-05": 8,
  "2026-09-06": 2,
  "2026-09-07": 9,
  "2026-09-08": 14,
  "2026-09-09": 13,
  "2026-09-10": 1,
  "2026-09-11": 9,
  "2026-09-12": 10,
  "2026-09-13": 13,
  "2026-09-14": 14,
  "2026-09-15": 16,
  "2026-09-16": 4,
  "2026-09-17": 4,
  "2026-09-18": 0,
  "2026-09-19": 0,
  "2026-09-20": 0,
  "2026-09-21": 27,
  "2026-09-22": 4,
  "2026-09-23": 8,
  "2026-09-24": 0,
  "2026-09-25": 0,
  "2026-09-26": 5,
  "2026-09-27": 0,
  "2026-09-28": 1,
  "2026-09-29": 37,
  "2026-09-30": 2,
  "2026-10-01": 2,
  "2026-10-02": 4,
  "2026-10-03": 10,
  "2026-10-04": 8,
  "2026-10-05": 0,
  "2026-10-06": 4,
  "2026-10-07": 4,
  "2026-10-08": 1,
  "2026-10-09": 7,
  "2026-10-10": 14,
  "2026-10-11": 12,
  "2026-10-12": 5,
  "2026-10-13": 4,
  "2026-10-14": 3,
  "2026-10-15": 0,
  "2026-10-16": 10,
  "2026-10-17": 15,
  "2026-10-18": 15,
  "2026-10-19": 17,
  "2026-10-20": 23,
  "2026-10-21": 5,
  "2026-10-22": 4,
  "2026-10-23": 14,
  "2026-10-24": 1,
  "2026-10-25": 4,
  "2026-10-26": 9,
  "2026-10-27": 0,
  "2026-10-28": 5,
  "2026-10-29": 28,
  "2026-10-30": 13,
  "2026-10-31": 0,
  "2026-11-01": 0,
  "2026-11-02": 0,
  "2026-11-03": 0,
  "2026-11-04": 0,
  "2026-11-05": 0,
  "2026-11-06": 9,
  "2026-11-07": 6,
  "2026-11-08": 7,
  "2026-11-09": 17,
  "2026-11-10": 1,
  "2026-11-11": 8,
  "2026-11-12": 8,
  "2026-11-13": 3,
  "2026-11-14": 4,
  "2026-11-15": 3,
  "2026-11-16": 0,
  "2026-11-17": 0,
  "2026-11-18": 0,
  "2026-11-19": 0,
  "2026-11-20": 5,
  "2026-11-21": 17,
  "2026-11-22": 5,
  "2026-11-23": 8,
  "2026-11-24": 7,
  "2026-11-25": 1,
  "2026-11-26": 7,
  "2026-11-27": 2,
  "2026-11-28": 2,
  "2026-11-29": 0,
  "2026-11-30": 2,
  "2026-12-01": 0,
  "2026-12-02": 1,
  "2026-12-03": 11,
  "2026-12-04": 0,
  "2026-12-05": 3,
  "2026-12-06": 1,
  "2026-12-07": 1,
  "2026-12-08": 0,
  "2026-12-09": 8,
  "2026-12-10": 2,
  "2026-12-11": 38,
  "2026-12-12": 15,
  "2026-12-13": 5,
  "2026-12-14": 1,
  "2026-12-15": 0,
  "2026-12-16": 0,
  "2026-12-17": 15,
  "2026-12-18": 8,
  "2026-12-19": 0
}
const phone=matchMedia('(max-width:560px)'),tablet=matchMedia('(max-width:960px)')
let active
function show(data){
 const keys=Object.keys(data).sort()
 const last=keys.at(-1)
 if(!last || (active && active.last>last))return
 const end=new Date(last+'T12:00:00Z')
 if(!Number.isFinite(+end))return
 const start=new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth()-11,1,12))
 const dates=[],daily=[]
 for(let date=new Date(start);date<=end;date.setUTCDate(date.getUTCDate()+1)){
  const key=date.toISOString().slice(0,10)
  if(!Number.isSafeInteger(data[key])||data[key]<0)return
  if(date.getUTCDate()===1)daily.push([])
  dates.push(key)
  daily.at(-1).push(data[key])
 }
 const signature=JSON.stringify(daily)
 if(active?.signature===signature)return
 active={last,signature}
 const stamp=document.querySelector('#activity time')
 const fmt=(date,year)=>date.toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:year?'numeric':undefined})
 stamp.dateTime=last
 stamp.textContent=fmt(start,start.getUTCFullYear()!==end.getUTCFullYear())+' – '+fmt(end,true)
const chart=document.querySelector('#calendar'),out=document.querySelector('#day')
const values=daily.flat()
document.querySelector('#total').textContent=values.reduce((a,b)=>a+b,0).toLocaleString('en-US')
const daysLabel=document.querySelector('#active-days')
if(daysLabel)daysLabel.textContent=values.filter(n=>n>0).length.toLocaleString('en-US')
let selected=values.indexOf(Math.max(...values))
function draw(){
 const span=phone.matches?3:tablet.matches?6:12,cells=[]
 chart.replaceChildren()
 let grid,offset
 daily.forEach((month,m)=>{
  if(m%span===0){
   grid=document.createElement('div');grid.className='heatgrid'
   offset=cells.length-(new Date(dates[cells.length]).getUTCDay()+6)%7
   chart.append(grid)
  }
  month.forEach((n,j)=>{
   const index=cells.length,d=new Date(dates[index]),col=Math.floor((index-offset)/7)+1
   const name=d.toLocaleString('en-US',{month:'short',timeZone:'UTC'})
   if(!j){
    const label=document.createElement('div')
    label.style.gridArea='1 / '+col+' / 2 / span 3';label.textContent=name;grid.append(label)
   }
   const btn=document.createElement('button')
   btn.style.gridArea=((index-offset)%7+2)+' / '+col
   btn.tabIndex=-1;btn.dataset.level=n<=1?n:n<=3?2:n<=6?3:n<=11?4:5
   const text=fmt(d,true)+' · '+n+' contribution'+(n===1?'':'s')
   btn.setAttribute('aria-label',text)
   btn.onpointerenter=()=>out.textContent=text
   btn.onpointerleave=()=>out.textContent=cells[selected].getAttribute('aria-label')
   btn.onclick=btn.onfocus=()=>{
    cells[selected].tabIndex=-1;cells[selected].classList.remove('chosen')
    selected=index;btn.tabIndex=0;btn.classList.add('chosen');out.textContent=text
   }
   btn.onkeydown=e=>{const delta={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key];if(delta){e.preventDefault();cells[index+delta]?.focus()}}
   grid.append(btn);cells.push(btn)
  })
 })
 cells[selected].click()
}
draw();phone.onchange=tablet.onchange=draw
}

// Use recent counts only until each date has a combined result.
let recent={}
let main=fallback, additional={"2026-06-27":1,"2026-06-29":1,"2026-07-01":1,"2026-07-02":1,"2026-07-05":1,"2026-07-07":1,"2026-07-09":1,"2026-07-10":1,"2026-07-16":1,"2026-07-20":1,"2026-07-24":1,"2026-07-26":1,"2026-08-03":1,"2026-08-04":1,"2026-08-07":1,"2026-08-08":1,"2026-08-18":1,"2026-08-19":1,"2026-08-22":1,"2026-09-01":1,"2026-09-03":2,"2026-09-10":1,"2026-09-30":1,"2026-10-02":2,"2026-10-05":4,"2026-10-07":1,"2026-11-11":4,"2026-11-12":1,"2026-11-17":2,"2026-11-18":2,"2026-11-22":2}
function paint(){
 const data={...main}
 let last=Object.keys(main).sort().at(-1)
 for(const key of Object.keys(recent).sort()){
  if(key<=last)continue
  if(Date.parse(key)-Date.parse(last)!==86400000)break
  data[key]=recent[key]
  last=key
 }
 for(const [key,n] of Object.entries(additional)){
  if(Object.hasOwn(data,key))data[key]+=n
 }
 show(data)
}
async function loadCalendar(path,full){
 const response=await fetch(path,{cache:'no-cache',signal:AbortSignal.timeout(9000)})
 if(!response.ok)throw Error('Calendar unavailable')
 const data=await response.json()
 if(!data||Array.isArray(data)||typeof data!=='object')throw Error('Invalid response')
 const days=Object.keys(data).sort()
 if(!days.length)throw Error('Missing dates')
 days.forEach((key,i)=>{
  if(!/^\d{4}-\d{2}-\d{2}$/.test(key)||new Date(key).toISOString().slice(0,10)!==key||
     !Number.isSafeInteger(data[key])||data[key]<0||data[key]>100000||
     (full&&i&&Date.parse(key)-Date.parse(days[i-1])!==86400000))throw Error('Invalid calendar')
 })
 if(full&&days.length<330)throw Error('Incomplete calendar')
 return data
}
async function refresh(){
 const [a,b,c]=await Promise.allSettled([loadCalendar('./activity.json',true),loadCalendar('./additional.json',false),loadCalendar('./recent.json',false)])
 if(a.status==='fulfilled')main=a.value
 if(c.status==='fulfilled')recent=c.value
 if(b.status==='fulfilled')additional=b.value
 paint()
}
paint()
refresh()
setInterval(()=>{if(!document.hidden)refresh()},3600000)
})()
