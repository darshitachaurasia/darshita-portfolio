(()=>{
const root=document.querySelector('#skills')
const $=id=>root.querySelector(id)
const phone=matchMedia('(max-width:730px)')
function updateClock(){
 if(phone.matches)$('#phone-time').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
}
updateClock()
phone.addEventListener('change',updateClock)
setInterval(updateClock,15000)
const git='https://github.com/darshitachaurasia/'
const projects={
 eco:['EcoSphere','https://eco-sphere-v1.vercel.app/'],
 cine:['CineFind','https://movie-search-app-eight-henna.vercel.app/'],
 blog:['Appwrite Blog',git+'Appwrite-blog'],
 c:['ConnectPro',git+'connectPro'],
 t:['TradeSeekho','https://hedging-frontened.vercel.app/'],
 p:['TradeSeekho · Forecasting',git+'TS_ml_backend'],
 e:['EventCraft',git+'eventcraft'],
 n:['Neural City','https://mycityscore.in/','City Rankings','https://ranking.neuralcity.in/'],
 s:['Serene Minds','https://www.sereneminds.life/','Wellness','https://wellness.sereneminds.life/'],
 i:['Imaginaa · WebSnaps21','https://www.linkedin.com/posts/darshita-chaurasia-094581156_websnaps21-21daysofminicode-activity-7353787389900722176-ponT'],
 w:['WebSnaps21',git+'WebSnaps21'],
 b:['Bityl · WebSnaps21','https://www.linkedin.com/posts/darshita-chaurasia-094581156_websnaps21-21daysofminicode-activity-7354837132303089664-ZOu_'],
 l:['TrackedIn',git+'TrackedIn'],
 a:['LeetCode','https://leetcode.com/u/darshitachaurasia07/'],
 d:['Research Atlas',git+'directory']
}
const categories=[
 ['AI & retrieval','#a5ff60'],['Interfaces','#a5ff60'],['Backend & data','#a5ff60'],
 ['Engineering tools','#a5ff60'],['Mapping','#a5ff60']
]
// Each key has a short name, a category, a public example and a 24-unit line icon.
const skills=[
 ['AI agents',0,'c','I built an agent that checks practice history before finding exercises.','M12 3v4M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2M8 12v2m8-2v2M1 12v4m22-4v4M11 3h2'],
 ['RAG',0,'c','I combined vector search with tag rankings. A relevant resource appeared in the top three for 12 of 12 synthetic queries, up from seven.','M4 4h11v5M4 4v16h7M7 8h5M7 12h2M19 15a4 4 0 1 1-8 0 4 4 0 1 1 8 0m-1 3 4 4'],
 ['LangChain',0,'t','I connected Gemini to a multilingual assistant that explains hedging and helps farmers navigate TradeSeekho.','M10 13a4 4 0 0 0 6 0l4-4a4.2 4.2 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4.2 4.2 0 0 0 6 6l2-2'],
 ['Gemini',0,'t','I used Gemini to answer questions about hedging and added a fallback for questions outside the assistant’s scope.','M12 1Q12 12 1 12Q12 12 12 23Q12 12 23 12Q12 12 12 1Z'],
 ['Nemotron',0,'c','I used NVIDIA Nemotron to choose between reading a study plan and searching for practice resources.','M3 20V4l12 16V4m5 0v16M3 4h5l12 16'],
 ['Embeddings',0,'c','I represented the practice catalog as vectors so students can find relevant material even when they use different wording.','M4 20 12 4l8 16ZM4 20l8-6 8 6M12 4v10M7 9l10 0M3 19h2m14 0h2'],
 ['Tool calls',0,'c','I gave the study agent separate tools to read progress and search for exercises, then tested which tool it called first.','M8 3H5v6l-3 3 3 3v6h3M16 3h3v6l3 3-3 3v6h-3M10 8l5 4-5 4Z'],
 ['Clipdrop',0,'i','I sent spoken or typed prompts to the Clipdrop API and displayed the generated image with a browser blob URL.','M3 5h18v15H3ZM3 17l6-6 5 6 3-3 4 4M16 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0'],
 ['Speech API',0,'i','I used the Web Speech API to transcribe voice prompts and read back a confirmation as image generation began.','M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6'],
 ['Evaluation',0,'c','I measured whether the right resource appeared in the top three results and timed each search. Median retrieval time was 406 ms.','M4 20V4m0 16h17M8 16v-3m5 3V9m5 7V5'],
 ['TanStack',1,'e','I used TanStack Query to manage server data for event listings and bookings.','M5 6a9 9 0 0 1 15 3M20 4v5h-5M19 18a9 9 0 0 1-15-3m0 5v-5h5'],
 ['Tailwind',1,'w','I paired Tailwind CSS with Vite to style the interfaces in my WebSnaps21 mini projects.','M3 11q4-8 10-3 5 4 9-2-4 9-11 4-5-3-8 1ZM2 18q4-8 10-3 5 4 9-2-4 9-11 4-5-3-8 1Z'],
 ['Express',2,'t','I built Express routes for farmers, producer groups and buyers, with JWT authentication and role-based permissions.','M2 12h9a4.5 5 0 1 0-9 0q0 8 9 5M13 7l9 11M22 7l-9 11'],
 ['React',1,'blog','I built the post editor in React and used React Router to protect signed-in pages.','react'],
 ['TypeScript',1,'n','I migrated city dashboard modules to TypeScript while rebuilding the interface with shadcn/ui.','TS'],
 ['Python',2,'p','I used Python in the forecasting service that returns mandi price predictions for a selected crop and market.','M5 8h10M8 8V4q0-2 4-2t4 2v6q0 2-2 2H9q-2 0-2 2v3H5q-3 0-3-4V11q0-3 3-3M19 16H9m7 0v4q0 2-4 2t-4-2v-4m9-9h2q3 0 3 4v2q0 3-3 3M11 5h.3M13 19h.3'],
 ['shadcn/ui',1,'n','I rebuilt dashboard controls with shadcn/ui so the map and data views shared consistent interaction patterns.','M4 17 17 4M10 21 21 10'],
 ['Vite',3,'w','I used Vite for fast local development while building a series of small React apps.','M2 5l10 17L22 5 14 7M13 2 8 12h4l-1 6 6-11h-4Z'],
 ['Node.js',2,'d','I built a server-rendered researcher directory in Node.js, keeping private drafts separate from published profiles.','M12 2 21 7v10l-9 5-9-5V7ZM8 16V8l8 8V8'],
 ['PostgreSQL',2,'e','I used relational constraints and transactions to keep event inventory consistent during booking and cancellation.','db'],
 ['MongoDB',2,'eco','I worked on the carbon calculator and article publishing tools for our MongoDB-backed platform.','M12 2q-14 12 0 18Q25 14 12 2ZM12 9v13'],
 ['SQL',2,'e','I used SQL migrations to define the tables and constraints behind users, events and ticket reservations.','SQL'],
 ['Docker',3,'e','EventCraft supports Docker for local PostgreSQL, with separate development and test databases.','M2 13h16l3-3 1 3-3 1q-2 7-10 7-6 0-7-8ZM5 13V9h12v4M9 13V5h4v8'],
 ['FastAPI',2,'p','I connected a FastAPI endpoint to the platform so a single request can return both 7-day and 15-day forecasts.','M14 2 4 14h7l-1 8 10-13h-7Z'],
 ['GeoJSON',4,'n','I represented road segments as GeoJSON features so the dashboards could draw road networks on interactive maps.','M2 5l7-2 6 3 7-2v15l-7 2-6-3-7 2ZM9 3v15m6-12v15M5 11l5-3 5 6 4-3'],
 ['HTML',1,'w','I structured input forms and results for interactive web tools, including a link shortener and an image generator.','M4 3h16l-2 17-6 2-6-2ZM8 7h8m-8 0 .5 5h7l-.5 4-3 1-3-1'],
 ['JavaScript',1,'b','I connected a URL input to the Bitly API and displayed the shortened link in Bityl.','JS'],
 ['Clerk',2,'l','I used Clerk for authentication and session management in TrackedIn, including OAuth and password sign-in.','M19 6a9 9 0 1 0 0 12M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 17l4 4'],
 ['Leaflet',4,'n','I used Leaflet to turn city rankings and road-level data into interactive maps across more than ten dashboards.','M4 17Q1 5 21 3q0 20-16 15M2 22 16 9M10 14V9m0 5h6'],
 ['Zod',2,'e','I validated API request data with Zod before passing it to the event and booking services.','M3 4h18v16H3ZM7 12l4 4 7-8'],
 ['Redux',1,'cine','I used Redux to share sign-in state across movie search and personal favorites.','M5 13q-3 6 5 7t9-6M9 13Q4 5 11 3t6 6M12 9q11 0 9 8M8 12h2m6-3h2m0 6h2'],
 ['C++',3,'a','I use C++ for competitive programming, including graph traversal, dynamic programming and sliding windows.','C++'],
 ['Vitest',3,'e','I wrote automated tests for the event booking system, using Vitest and Supertest to exercise API behavior.','M2 13l7 7L22 7M13 2 7 11h5l-1 4 7-10h-5Z'],
 ['Prisma',2,'e','I modeled the relationships between users, events and bookings and ran inventory updates in Prisma transactions.','M14 2 3 17l5 5 13-3ZM8 22 14 2'],
 ['Next.js',1,'s','I used server-side rendering in Next.js for the Serene Minds wellness platform.','M6 18V6l13 15M17 6v8M21 16a10 10 0 1 0-6 5'],
 ['Material UI',1,'s','I led the migration of more than 40 reusable interface modules from Mantine to Material UI.','M2 18V5l7 4 7-4v10l-7 4v-5l3-2V9L9 11 5 9v7ZM20 6v3m0 4v5l-5 3']
]
const letters='1234567890QWERTYUIOPASDFGHJKLZXCVBNM'
function icon(path){
 let art
 if(path==='react')art=[0,60,120].map(deg=>'<ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate('+deg+' 12 12)"/>').join('')+'<circle cx="12" cy="12" r="1" fill="currentColor"/>'
 else if(path==='db')art='<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>'
 else if(path.length<5)art='<text x="12" y="16.5" font-family="Arial" font-weight="900" font-size="'+(path.length===3?11:15)+'" fill="currentColor" text-anchor="middle" stroke="none">'+path+'</text>'
 else art='<path d="'+path+'"/>'
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+art+'</svg>'
}
// Small project illustrations, drawn locally so the display never loads an external embed.
const art={
 c:['Practice assistant','<rect x="44" y="12" width="185" height="33" rx="12" fill="#dcffc51a"/><text x="56" y="33">What should I practice?</text><path d="M14 57h186v51H14Z" fill="currentColor" opacity=".17"/><text x="24" y="78">Try a sliding window</text><text x="24" y="96">problem next.</text>'],
 t:['Price forecast','<path d="M14 24H226M14 57H226M14 90H226" stroke="#dcffc524"/><path d="M15 80L41 65 72 72 98 39 124 52 150 41" class="trace"/><path d="M150 41L172 23 194 39 225 14" stroke-dasharray="5 5" stroke="currentColor" stroke-width="3" fill="none"/><text x="12" y="112">Today</text><text x="175" y="112">15 days</text>'],
 e:['Event booking','<path d="M18 20H222V48a12 12 0 0 0 0 24V100H18V72a12 12 0 0 0 0-24Z" fill="currentColor" opacity=".18"/><path d="M164 20v80" stroke="currentColor" stroke-dasharray="4 4"/><text x="38" y="55">ADMIT ONE</text><path d="M38 75H128" class="trace"/><path d="M180 58l10 10 16-20" class="trace"/>'],
 n:['Road network','<path d="M8 30L98 59 238 16M40 4l27 114M133 2l13 112M189 2l-20 60 63 53M0 90l240-18" stroke="#dcffc535" stroke-width="6" fill="none"/><path class="trace" d="M60 115L46 43 98 59 180 33 190 4"/><circle cx="98" cy="59" r="7" fill="currentColor"/>'],
 i:['Voice to image','<circle cx="164" cy="39" r="23" fill="currentColor"/><path d="M0 112L68 31 112 83 141 64 171 86 202 51 240 112Z" fill="#243c1e"/><path d="M0 112L60 86 110 101 166 72 240 112" fill="#6b9e51"/>'],
 w:['Web tools','<rect x="14" y="12" width="212" height="95" rx="8" fill="#dcffc512"/><path d="M14 34H226" stroke="currentColor"/><text x="25" y="28">● ● ●</text><path class="trace" d="M96 55L78 72 96 87M144 55L162 72 144 87M127 48L113 93"/>'],
 b:['Link shortener','<text x="16" y="35">https://example.com/…</text><path class="trace" d="M20 52V85H51M42 76L51 85 42 94"/><text x="68" y="90">bit.ly/…</text>'],
 l:['Account access','<rect x="85" y="47" width="70" height="56" rx="10" fill="currentColor" opacity=".25"/><path class="trace" d="M99 47V34a21 21 0 0 1 42 0v13M110 74l8 8 14-17"/>'],
 a:['Graph traversal','<path class="trace" d="M35 63L105 21 193 46 121 99 35 63M105 21L121 99"/><g fill="currentColor"><circle cx="35" cy="63" r="10"/><circle cx="105" cy="21" r="10"/><circle cx="193" cy="46" r="10"/><circle cx="121" cy="99" r="10"/></g>'],
 d:['Research profiles',[24,60,96].map(y=>'<circle cx="32" cy="'+y+'" r="12" fill="currentColor"/><path d="M58 '+y+'h145" class="trace"/>').join('')],
 s:['Wellness platform','<g fill="currentColor" opacity=".5"><ellipse cx="120" cy="57" rx="23" ry="50"/><ellipse cx="120" cy="57" rx="23" ry="50" transform="rotate(-50 120 90)"/><ellipse cx="120" cy="57" rx="23" ry="50" transform="rotate(50 120 90)"/></g>']
}
art.p=art.t
art.eco=['Carbon footprint','<path class="trace" d="M28 91V35M54 91V48M80 91V63M106 91V76M15 94H117M149 92Q128 32 217 20Q218 92 149 92L197 41M149 92L137 105"/>']
art.cine=['Movie favorites','<path class="trace" d="M19 27H216V97H19ZM19 46H216M42 27L26 46M72 27L56 46M102 27L86 46M132 27L116 46M162 27L146 46M192 27L176 46M70 58L93 71L70 85ZM163 85L143 68Q140 51 163 61Q186 51 183 68Z"/>']
art.blog=['Post editor','<path class="trace" d="M34 14H170V101H34ZM51 34H145M51 52H122M51 69H101M51 84H88M137 82L142 66L196 12L208 24L154 78ZM188 20L200 32"/>']
// Keep the keyboard layout independent of the order of featured projects.
const highlights=['FastAPI','AI agents','PostgreSQL','Node.js','MongoDB','Redux','React']
 .map(name=>skills.findIndex(skill=>skill[0]===name))
const dwell=index=>index<2?2400:1750
const board=$('#keys'),panel=$('.screen'),buttons=[]
let selected=-1
const moving=()=>!document.body.classList.contains('paused')
let screenTimer,lidMotion
function select(i,animate=true,automatic=false){
 if(animate&&!automatic)takeControl()
 if(i===selected&&!animate)return
 const [name,type,work,description,path]=skills[i]
 const [category,tint]=categories[type], [title,url,related,relatedUrl]=projects[work]
 if(selected>=0)buttons[selected].setAttribute('aria-pressed','false')
 selected=i
 const btn=buttons[i]
 btn.setAttribute('aria-pressed','true')
 root.style.setProperty('--glow',tint)
 clearTimeout(screenTimer)
 lidMotion?.cancel()
 function renderScreen(){
  $('#discipline').textContent=category
  $('#skill-name').textContent=name
  $('#emblem').innerHTML=icon(path)
  $('#work-link').href=url
  $('#work-link').textContent=title
  const other=$('#related-work')
  other.hidden=!relatedUrl
  other.textContent=related ? related+' ↗' : ''
  if(relatedUrl)other.href=relatedUrl
  else other.removeAttribute('href')
  $('#usage').textContent=description
  const number=String(1+(automatic?highlights.indexOf(i):i)).padStart(2,'0')
  const count=automatic?highlights.length:skills.length
  $('#key-id').textContent='KEY  '+letters[i]+'  /  '+number+' of '+count
  $('#phone-count').textContent=number+' / '+count
  const [caption,illustration]=art[work]
  $('.preview-art').innerHTML='<strong>'+caption+'</strong><svg viewBox="0 0 240 120">'+illustration+'</svg>'
  if(work==='c')$('.preview-art').insertAdjacentHTML('beforeend','<div class="phone-only phone-chat"><div>What should I practice?</div><div>Try a sliding window problem next.</div></div>')
  // Replace tiny lettering in the phone artwork with graphic strokes.
  for(const label of $('.preview-art').querySelectorAll('text')){
   const line=document.createElementNS('http://www.w3.org/2000/svg','path')
   const x=Number(label.getAttribute('x')),y=Number(label.getAttribute('y'))
   line.setAttribute('d','M'+x+' '+(y-5)+'h'+Math.min(225-x,label.textContent.length*7))
   line.setAttribute('class','mini-line')
   label.after(line)
  }
  if(!animate||!moving())return
  for(const el of [$('#skill-name'),$('#work-link'),$('#usage'),$('.preview-art')]){
   el.getAnimations().forEach(a=>a.cancel())
   el.animate([{opacity:.15,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:235,easing:'ease-out'})
  }
  $('#skill-name').animate([{textShadow:'0 0 16px #a5ff60',color:'#a5ff60'},{textShadow:'0 0 0 transparent',color:'#fff'}],{duration:440})
 }
 if(!animate||!moving()){renderScreen();return}
 const hit=automatic?230:90
 if(!phone.matches){
  const tilt=angle=>'perspective(1250px) rotateX('+angle+'deg)'
  lidMotion=$('.lid').animate([
   {transform:tilt(0),filter:'brightness(1)'},
   {transform:tilt(-14)+' scaleY(.90)',filter:'brightness(.68)',offset:.4},
   {transform:tilt(2),filter:'brightness(1.1)',offset:.82},
   {transform:tilt(0),filter:'brightness(1)'}
  ],{duration:hit*2.5,easing:'linear'})
 }
 screenTimer=setTimeout(renderScreen,hit)
 if(automatic)document.dispatchEvent(new CustomEvent('demo-press',{detail:{target:btn,kind:'key'}}))
 const origin=btn.getBoundingClientRect()
 for(const b of buttons){
  const box=b.getBoundingClientRect()
  const dist=Math.hypot(box.left-origin.left,box.top-origin.top)
  const layer=b.querySelector('.flash')
  layer.getAnimations().forEach(a=>a.cancel())
  layer.animate([{opacity:0},{opacity:b === btn ? .8 : .36,offset:.2},{opacity:0}],{duration:480,delay:dist*.39+(automatic?145:0)})
 }
 if(!btn.classList.contains('held')){
  const cap=btn.firstElementChild
  cap.animate([{transform:'translateZ(1px) translateY(2px)'},{transform:'translateZ(var(--depth)) translateY(-6px)',offset:.65},{}],{duration:230,delay:automatic?230:0,easing:'ease-out'})
 }
 $('.leds').animate([{opacity:1},{opacity:.18},{opacity:1}],{duration:320})
}
skills.forEach(([name,type],i)=>{
 const btn=document.createElement('button')
 btn.type='button'
 btn.style.setProperty('--tint',categories[type][1])
 btn.style.setProperty('--delay',(i%10)*34+Math.floor(i/10)*87+'ms')
 btn.innerHTML='<span class="flash"></span><kbd>'+letters[i]+'</kbd>'+icon(skills[i][4])+'<b>'+name+'</b>'
 btn.setAttribute('aria-pressed','false')
 btn.setAttribute('aria-keyshortcuts',letters[i])
 btn.setAttribute('aria-label',letters[i]+' · '+name)
 btn.addEventListener('click',()=>select(i))
 board.append(btn);buttons.push(btn)
})
const plate=$('.plate'),deck=$('.key-deck')
for(const button of plate.querySelectorAll('button')){
 const cap=document.createElement('span')
 cap.className='cap'
 cap.append(...button.childNodes)
 button.append(cap)
}
// The tour uses the same press, project and lighting as a manual selection.
let visible=false
let entered=false,timer=null,nextKey=0
function stopTour(){
 clearTimeout(timer)
 timer=null
 panel.setAttribute('aria-live','polite')
}
function takeControl(){
 entered=true
 nextKey=0
 stopTour()
}
function stepTour(){
 if(!moving()||document.hidden||document.body.classList.contains('browsing'))return stopTour()
 if(nextKey===highlights.length){takeControl();return}
 const index=nextKey++
 select(highlights[index],true,true)
 timer=setTimeout(stepTour,dwell(index))
}
function startTour(delay){
 entered=true
 panel.setAttribute('aria-live','off')
 timer=setTimeout(stepTour,delay)
}
portfolioTour.register('.console',highlights.length,dwell,i=>{
 panel.setAttribute('aria-live','off')
 select(highlights[i],true,true)
})
document.addEventListener('tourstart',stopTour)
document.addEventListener('tourend',()=>{if(visible)takeControl();else stopTour()})
root.addEventListener('click',takeControl)
plate.addEventListener('pointerdown',takeControl)
panel.addEventListener('pointerdown',stopTour)
$('.evidence').addEventListener('focusin',stopTour)

document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTour()})
const tourObserver=new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting&&entry.intersectionRatio>=.2
 if(!entry.isIntersecting){
  entered=false
  nextKey=0
  stopTour()
 }else if(visible&&!portfolioTour.running&&!entered&&moving()){
  startTour(380)
 }else if(!visible&&timer!==null)stopTour()
},{threshold:[0,.2]})
tourObserver.observe($('.console'))
function resetTilt(){
 root.style.removeProperty('--light')
}
deck.addEventListener('pointermove',e=>{
 if(!moving()||e.pointerType!=='mouse')return
 const rect=deck.getBoundingClientRect()
 root.style.setProperty('--light',100*(e.clientX-rect.left)/rect.width+'%')
})
deck.addEventListener('pointerleave',resetTilt)
const held=new Map()
function hold(e,button){
 held.set(e.code,button)
 button.classList.add('held')
}
window.addEventListener('keyup',e=>{
 held.get(e.code)?.classList.remove('held')
 held.delete(e.code)
})
window.addEventListener('blur',()=>{
 held.forEach(button=>button.classList.remove('held'))
 held.clear()
})
function shuffle(){select((selected+1+Math.floor(Math.random()*(skills.length-1)))%skills.length)}
$('#shuffle').onclick=shuffle
$('#prev-skill').onclick=()=>select((selected+skills.length-1)%skills.length)
$('#next-skill').onclick=()=>select((selected+1)%skills.length)
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||document.body.classList.contains('browsing')||e.target.closest('input,textarea,select,[contenteditable]'))return
 const r=board.getBoundingClientRect()
 if(timer===null&&!root.contains(e.target)&&(r.top>innerHeight*.78||r.bottom<innerHeight*.22))return
 if(r.top>=innerHeight||r.bottom<=0)return
 if(e.key===' '&&root.contains(e.target)&&!e.target.closest('a,button')){e.preventDefault();hold(e,$('#shuffle'));shuffle();return}
 if(e.key===' '&&e.target===document.body&&r.top>=0&&r.bottom<=innerHeight){e.preventDefault();hold(e,$('#shuffle'));shuffle();return}
 if(e.key.length!==1)return
 const i=letters.indexOf(e.key.toUpperCase())
 if(i>=0){hold(e,buttons[i]);select(i)}
})
const observer=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){
  board.classList.add('played')
  if(moving())$('.lid').classList.add('opened')
  observer.disconnect()
 }
},{threshold:.12})
observer.observe($('.console'))
document.querySelector('#motion').addEventListener('click',()=>{
 resetTilt()
 stopTour()
 if(visible&&moving()&&!portfolioTour.running)startTour(380)
 if(!moving())root.getAnimations({subtree:true}).forEach(a=>a.cancel())
})
select(highlights[0],false)
})()
