const $=s=>document.querySelector(s),body=document.body,menu=$('#menu'),links=$('nav'),motion=$('#motion')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function controls(){body.classList.toggle('paused',paused);motion.textContent=paused?'▷':'Ⅱ';motion.title=paused?'Play animations':'Pause animations';motion.setAttribute('aria-label',motion.title);if(paused)$('#intro')?.remove()}
controls()
motion.onclick=()=>{paused=!paused;controls()}
$('#theme').onclick=()=>$('#theme').setAttribute('aria-pressed',body.classList.toggle('contrast'))

// The page and section demos share one clock while the guided tour runs.
const portfolioTour=(()=>{
 const watch=$('#watch'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const demos=new Map()
 let running=false,waiting=true,delay,frame,index
 const stops=['#home','#skills','.console','#activity','#achievements','#experience','.job-stack','.wellness','#projects','.work-stage','#opensource','#contact','footer']
 function stop(){
  if(!waiting&&!running)return
  clearTimeout(delay)
  cancelAnimationFrame(frame)
  running=waiting=false
  watch.hidden=false
  document.dispatchEvent(new Event('tourend'))
 }
 function arrive(selector){
  const demo=demos.get(selector)
  let dwell=selector==='#home'?1650:1500
  if(demo){
   let i=0
   function show(){
    if(!running)return
    if(i===demo.count)return advance()
    const ms=typeof demo.ms==='function'?demo.ms(i):demo.ms
    demo.show(i++)
    delay=setTimeout(show,ms)
   }
   show()
  }else delay=setTimeout(advance,dwell)
 }
 function advance(){
  if(!running)return
  if(paused||document.hidden)return stop()
  const from=scrollY
  while(index<stops.length){
   const selector=stops[index++],section=$(selector)
   if(!section)continue
   const rect=section.getBoundingClientRect(),header=$('header').offsetHeight
   const margin=demos.has(selector)&&selector!=='#home'?Math.max(0,(innerHeight-header-rect.height)/2):0
   const target=selector==='footer'?Infinity:rect.top+from-header-margin
   const to=Math.max(0,Math.min(target,document.documentElement.scrollHeight-innerHeight))
   if(selector!=='#home'&&to<=from+25){
    if(demos.has(selector))return arrive(selector)
    continue
   }
   if(Math.abs(to-from)<2)return arrive(selector)
   const start=performance.now()
   const duration=Math.min(2400,Math.max(500,Math.abs(to-from)*1.25))
   function tick(now){
    if(!running)return
    const p=Math.min(1,Math.max(0,(now-start)/duration))
    window.scrollTo({top:from+(to-from)*(.5-.5*Math.cos(Math.PI*p)),behavior:'instant'})
    if(p<1)frame=requestAnimationFrame(tick)
    else arrive(selector)
   }
   frame=requestAnimationFrame(tick)
   return
  }
  stop()
 }
 function start(){
  if(running)return
  waiting=false
  running=true
  index=0
  watch.hidden=true
  document.dispatchEvent(new Event('tourstart'))
  advance()
 }
 watch.onclick=()=>{
  if(paused){paused=false;controls()}
  window.scrollTo({top:0,behavior:'instant'})
  start()
 }
 for(const type of ['pointerdown','touchstart','wheel','keydown','click','hashchange','pagehide']){
  window.addEventListener(type,e=>{
   if(e.target===watch||e.isTrusted===false)return
   stop()
  },{capture:true,passive:true})
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&running)stop()
  else if(!document.hidden&&waiting)auto()
 })
 reduced.addEventListener('change',stop)
 function auto(){
  if(!waiting||document.hidden)return
  if(paused||reduced.matches||location.hash&&location.hash!=='#home'||scrollY>2)return stop()
  start()
 }
 document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(auto),{once:true})
 return {get running(){return running},register:(selector,count,ms,show)=>demos.set(selector,{count,ms,show})}
})()

const backdrop=$('#shade'), cards=[...links.querySelectorAll('a')]
function toggle(open){
 links.inert=!open
 body.classList.toggle('browsing',open)
 menu.setAttribute('aria-expanded',open)
 menu.firstChild.nodeValue=open?'Close ':'Menu '
 $('main').inert=open
 if(open){
  const current=scrollY+innerHeight>=document.documentElement.scrollHeight-2?cards.at(-1):cards.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.38).pop()||cards[0]
  cards.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
  links.scrollTop=0
  if(menu.matches(':focus-visible'))current.focus({preventScroll:true})
 }
}
menu.onclick=()=>toggle(links.inert)
backdrop.onclick=()=>{toggle(false);menu.focus({preventScroll:true})}
links.onclick=e=>{
 const a=e.target.closest('a')
 if(!a)return
 toggle(false)
 const dest=$(a.hash)
 dest.tabIndex=-1
 dest.focus({preventScroll:true})
}
links.onkeydown=e=>{
 const step={ArrowDown:1,ArrowUp:-1}[e.key]
 if(step){e.preventDefault();cards[(cards.indexOf(document.activeElement)+step+cards.length)%cards.length].focus()}
}
for(const a of cards){
 a.onpointermove=e=>{
  if(paused||e.pointerType!=='mouse')return
  const box=a.getBoundingClientRect()
  a.style.setProperty('--px',(e.clientX-box.left)+'px')
  a.style.setProperty('--py',(e.clientY-box.top)+'px')
 }
}
$('.logo').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!links.inert){toggle(false);menu.focus()}})
let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}}))
document.querySelectorAll('article,.job,section:not(#home)>h2,.stack-title h2').forEach(el=>{if(!paused){el.classList.add('appear','waiting');io.observe(el)}})
document.querySelectorAll('article h3,.tech').forEach(el=>{
 el.setAttribute('aria-label',el.textContent)
 el.replaceChildren(...[...el.textContent].map((ch,i)=>{
 const letter=document.createElement('span');letter.textContent=ch;letter.style.setProperty('--i',i);return letter}))
})

// Keep decorative loops dormant outside the viewport.
const scenes=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('onstage',entry.isIntersecting)
})
document.querySelectorAll('#home,article,.job,.heat,#contact').forEach(el=>scenes.observe(el))
for(const job of document.querySelectorAll('.job')){
 const button=job.querySelector('.compare')
 const original=button.textContent
 button.onclick=()=>{
  const before=job.classList.toggle('before')
  button.setAttribute('aria-pressed',String(before))
  button.textContent=before?(job.classList.contains('city')?'Snap to roads':'Show components'):original
 }
}
for(const card of document.querySelectorAll('article,.job,.heat')){
 card.addEventListener('pointermove',e=>{
  if(paused||e.pointerType!=='mouse')return
  const rect=card.getBoundingClientRect()
  const x=e.clientX-rect.left,y=e.clientY-rect.top
  card.style.setProperty('--spot',x+'px '+y+'px')
  card.style.setProperty('--turn',(x/rect.width-.5)*7+'deg')
  card.style.setProperty('--pitch',(.5-y/rect.height)*6+'deg')
 })
 card.addEventListener('pointerleave',()=>{
  for(const key of ['--turn','--pitch','--spot'])card.style.removeProperty(key)
 })
}
function waveCalendar(){
 for(const cell of document.querySelectorAll('.heatgrid button')){
  const {gridColumnStart,gridRowStart}=cell.style
  cell.style.setProperty('--wave', (Number(gridColumnStart)*16+Number(gridRowStart)*25)+'ms')
 }
}
waveCalendar()
new MutationObserver(waveCalendar).observe($('#calendar'),{childList:true})


// Exploded view of ConnectPro's three workflow stages.
;(()=>{
 const diagram=$('.diagram'), machine=$('.machine')
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const plate=(depth,index,label)=>{
  const pins=repeat(23,i=>`<path d="M${8+i*7} ${6+i*3.5}v9" stroke-width="3" stroke="#5a8a44"/>`)
  const tracks=repeat(9,i=>`<path d="M${-76+i*18} 80V${60-i*1.3}l10 -10V32" stroke-width="1.4"/><circle cx="${-76+i*18}" cy="81" r="2"/>`)
  return `<g transform="translate(300 ${depth})"><g class="wafer w${index}">
  <path d="M-180 0L0 90 180 0V18L0 108 -180 18Z" fill="url(#metal)" stroke="#4e7a3c"/>
  <g transform="translate(0 90) scale(-1 -1) translate(0 -16)">${pins}</g>
  <g transform="translate(0 90) scale(1 -1) translate(0 -16)">${pins}</g>
  <path d="M-180 0L0 -90 180 0 0 90Z" fill="url(#silicon)" stroke="currentColor" stroke-width="2"/>
  <path d="M-180 15L0 105 180 15" stroke="currentColor" class="rim" stroke-width="2"/>
  <g transform="matrix(1 .5 -1 .5 0 0)">
  <rect x="-84" y="-84" width="168" height="168" fill="url(#lattice)" stroke="currentColor"/>
  ${repeat(4,i=>`<g transform="rotate(${90*i})" opacity=".68">${tracks}</g>`)}
  <rect x="-48" y="-48" width="96" height="96" rx="5" fill="#080e08" stroke="currentColor"/>
  <rect x="-42" y="-42" width="84" height="84" rx="4" fill="currentColor"/>
  <path d="M-24 -16L-5 0 -24 16M5 16H24" stroke="#080e08" stroke-width="7"/>
  </g></g></g>
  <g class="tag w${index}"><path d="${index===1?'M158 '+(depth+10)+'l-48 -48H22':'M442 '+(depth+10)+'l48 -48H578'}" stroke="currentColor"/>
  <text x="${index===1?22:490}" y="${depth-48}">${label}</text></g>`
 }
 const wires=repeat(8,i=>{
  let d=`M${300+i*16} ${405-i*8}l58 29h${32+i*4}l${150-i*12} ${75-i*6}`
  return `<path d="${d}" stroke="currentColor" opacity=".38"/><path class="signal" style="animation-delay:-${i*.43}s" d="${d}" stroke="var(--accent)" stroke-width="2.5"/>`
 })
 diagram.innerHTML=`<svg viewBox="0 0 600 488" focusable="false"><defs>
 <linearGradient id="metal"><stop stop-color="#111d10"/><stop offset=".495" stop-color="#2b4924"/><stop offset=".505" stop-color="#080e08"/><stop offset="1" stop-color="#111d10"/></linearGradient>
 <linearGradient id="silicon" x2="1" y2=".75"><stop stop-color="#243c1e"/><stop offset=".5" stop-color="#0c160b"/><stop offset="1" stop-color="#080e08"/></linearGradient>
 <pattern id="lattice" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8V0H8" stroke="#9cdd75" opacity=".28"/></pattern>
 </defs>
 <g opacity=".66">${wires}<g transform="translate(600 0) scale(-1 1)">${wires}</g>
 <path stroke-dasharray="3 6" d="M120 65V358M480 65V358M300 0V480"/></g>
 ${plate(315,2,'03 RANK')}${plate(216,1,'02 SEARCH')}${plate(117,0,'01 PLAN')}
 </svg>`
 const descriptions=[$('#flow-text').textContent,'It searches 27 practice resources using both keywords and semantic similarity.','It combines the two rankings to suggest a practice problem for your next session.']
 const buttons=[...machine.querySelectorAll('button')]
 let step=0
 function select(i){
  step=i
  machine.dataset.step=i
  if(portfolioTour.running)document.dispatchEvent(new CustomEvent('demo-press',{detail:{target:buttons[i],kind:'intro'}}))
  buttons.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
  const caption=$('#flow-text')
  caption.textContent=descriptions[i]
  if(!paused)caption.animate([{opacity:.2,translate:'12px 0',color:'#a5ff60'},{opacity:1,translate:'0 0'}],{duration:210,easing:'ease-out'})
 }
 select(0)
 portfolioTour.register('#home',buttons.length,550,select)
 machine.addEventListener('click',()=>{machine.dataset.manual='yes'})
 buttons.forEach((b,i)=>b.onclick=()=>{select(i);machine.dataset.manual='yes'})
 setInterval(()=>{
  if(!portfolioTour.running&&!paused&&!document.hidden&&$('#home').classList.contains('onstage')&&links.inert&&!machine.dataset.manual&&!machine.matches(':focus-within'))select((step+1)%3)
 },1200)
 diagram.onpointermove=e=>{
  if(paused||e.pointerType!=='mouse')return
  const r=diagram.getBoundingClientRect()
  diagram.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*18+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*14+'deg)'
 }
 diagram.onpointerleave=()=>diagram.style.transform=''
})()

