const $=s=>document.querySelector(s),body=document.body,menu=$('#menu'),links=$('nav'),motion=$('#motion')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function controls(){body.classList.toggle('paused',paused);motion.textContent=paused?'▷':'Ⅱ';motion.title=paused?'Play animations':'Pause animations';motion.setAttribute('aria-label',motion.title);if(paused)$('#intro')?.remove()}
controls()
motion.onclick=()=>{paused=!paused;controls()}
$('#theme').onclick=()=>body.classList.toggle('light')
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
const skills=[
["AI Agents", "I tested whether ConnectPro’s agent chose the right tools in the right order. It passed all eight evaluations on synthetic study plans."], ["LangChain", "I built a multilingual assistant for questions about hedging."], ["MongoDB", "I combined Atlas Vector Search with tag rankings in ConnectPro."], ["Python", "I connected market price predictions to TradeSeekho through FastAPI."], ["RAG", "I combined vector search and tag rankings to find relevant practice resources in ConnectPro."], ["Gemini", "I integrated Gemini into TradeSeekho to answer questions about hedging in multiple languages."], ["Node.js", "I wrote APIs for farmers, buyers and producer groups in TradeSeekho."], ["TypeScript", "I migrated mapping dashboards to TypeScript at Neural City."], ["React", "I built career quizzes and an assessment planner in ConnectPro."], ["FastAPI", "I served seven-day and fifteen-day price forecasts for a selected crop and market."], ["Next.js", "I implemented server-side rendering at Serene Minds."], ["C++", "I use C++ for competitive programming and algorithm practice."]]
const letters='qwertyasdfgh'
skills.forEach(([name,desc],i)=>{let b=document.createElement('button');b.innerHTML='<small>'+letters[i].toUpperCase()+'</small>'+name;$('#keys').append(b);b.onclick=()=>{document.querySelectorAll('#keys button').forEach(k=>{k.classList.toggle('active',k===b);k.setAttribute('aria-pressed',k===b)});$('#usage').textContent=desc};if(!i)b.click()})
onkeydown=e=>{if(e.key==='Escape'&&!links.inert){toggle(false);menu.focus()}let r=$('#keys').getBoundingClientRect();if(links.inert&&r.top<innerHeight&&r.bottom>0&&!e.metaKey&&!e.altKey&&!e.ctrlKey)$('#keys').children[letters.indexOf(e.key.toLowerCase())]?.click()}
let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}}))
document.querySelectorAll('article,.job,section:not(#home)>h2,#keys').forEach(el=>{if(!paused){el.classList.add('appear','waiting');io.observe(el)}})
const tau=2*Math.PI,{sin,cos,sqrt,random:r}=Math
function ctx(canvas,w,h){canvas.width=w;canvas.height=h;return canvas.getContext('2d')}
const world=ctx($('#world'),1400,1400),map=ctx(document.createElement('canvas'),1400,1400)
map.translate(700,700)
function glow(c,x,y,R,color){let g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2)}
function dot(c,x,y,size){c.beginPath();c.arc(x,y,size,0,tau);c.fill()}
glow(map,0,0,690,'#6844e888')
function rings(front){
for(let j=0;j<165;j++){
let a=408+r()*238
if(a>523&&a<542||a>582&&a<608)continue
map.strokeStyle='rgba(179,159,255,'+(.025+r()*.18)+')';map.lineWidth=r()*2
map.beginPath();map.ellipse(0,0,a,a*.22,0,front?0:Math.PI,front?Math.PI:tau);map.stroke()}
for(let i=0;i<24500;i++){let a=401+r()*250,t=(front?0:Math.PI)+r()*Math.PI
if(a>523&&a<542||a>582&&a<608)continue
map.fillStyle=i%4?'#aa8dff':'#fff';map.globalAlpha=.15+r()*.8
dot(map,a*cos(t),a*.22*sin(t)+(r()-.5)*15,r()**4*2.1+.35)}
map.globalAlpha=1}
rings(false)
let g=map.createRadialGradient(-240,-270,0,-110,-125,510)
;['#f6efff','#baa2ff','#7552de','#352679','#100d30','#070811'].forEach((v,i)=>g.addColorStop(i/5,v))
map.fillStyle=g;dot(map,0,0,335)
map.save();map.clip()
for(let i=0;i<125000;i++){
let x=r()*670-335,y=r()*670-335,z=sqrt(335**2-x*x-y*y);if(!z)continue
let v=y+.12*z+3*sin(x*.018+y*.07)+sin(x*.04+y*.13)*1.3
map.globalAlpha=r()*.53;map.fillStyle=sin(v*.055)+sin(v*.17)*.55+sin(v*.94)*.45+r()*.8>.5?'#e9ddff':'#180743'
map.fillRect(x,y,r()*4+1,r()*2+.45)}
let shade=map.createRadialGradient(170,205,30,170,205,560)
shade.addColorStop(0,'#030511fa');shade.addColorStop(.55,'#08031e96');shade.addColorStop(1,'transparent')
map.globalAlpha=1;map.fillStyle=shade;map.fillRect(-340,-340,680,680)
map.restore()
map.strokeStyle='#d8c7ff88';map.lineWidth=2;map.beginPath();map.arc(0,0,335,2.8,5.9);map.stroke()
rings(true)
const sky=$('#sky'),stars=Array.from({length:440},()=>[r(),r(),r()**4*1.35+.35,r()*tau])
let sc;onresize=()=>{sc=ctx(sky,innerWidth*1.5,innerHeight*1.5);sc.scale(1.5,1.5)};onresize()
let px=0,py=0,x=0,y=0,show=false,trail=$('#trail')
onpointermove=e=>{px=e.clientX;py=e.clientY;if(!show){x=px;y=py}show=e.pointerType==='mouse'}
document.onmouseleave=()=>show=false
let frozen="",last=-100,t=0,start=performance.now()
function frame(now){
requestAnimationFrame(frame)
if(now-last<30)return
let state=[innerWidth,innerHeight,scrollY,body.className].join(",");if(paused&&state===frozen)return;frozen=paused?state:""
if(!paused)t+=Math.min(50,now-last)/1000
last=now
x+=(px-x)*.29;y+=(py-y)*.29
trail.style.display=show&&!paused?'block':'none'
trail.style.transform='translate('+(x-7)+'px,'+(y-7)+'px) rotate('+Math.atan2(py-y,px-x)+'rad) scaleX('+Math.min(4,1+Math.hypot(px-x,py-y)/35)+')'
let dx=show&&!paused?x/innerWidth-.5:0,dy=show&&!paused?y/innerHeight-.5:0
sc.clearRect(0,0,innerWidth,innerHeight);sc.fillStyle=body.classList.contains('light')?'#6146aa':'#eeeaff'
for(let [u,v,s,a] of stars){sc.globalAlpha=.54+.35*sin(a+t);let X=u*innerWidth+dx*s*10,Y=(v*innerHeight+innerHeight-((paused?0:scrollY)*s*.11+t*s)%innerHeight)%innerHeight;dot(sc,X,Y,s);if(s>1.66){sc.fillRect(X-.5,Y-6,1,12);sc.fillRect(X-5,Y-.5,10,1)}}
if(scrollY<innerHeight*1.6){
world.clearRect(0,0,1400,1400);world.save();world.translate(700+dx*55,700+sin(t)*15+dy*45);world.rotate(-.42+.04*sin(t*.55)+dy*.16+(paused?0:scrollY*.00055));world.drawImage(map.canvas,-700,-700)
for(let j=0;j<4;j++){let a=j*1.65+t*.18,X=550*cos(a),Y=470*sin(a);glow(world,X,Y,30,'#ae93ff');world.fillStyle='#fcfaff';dot(world,X,Y,4+j)}
world.restore()}
}
requestAnimationFrame(frame)

document.querySelectorAll('article h3,.tech').forEach(el=>{
 el.setAttribute('aria-label',el.textContent)
 el.replaceChildren(...[...el.textContent].map((ch,i)=>{
 const letter=document.createElement('span');letter.textContent=ch;letter.style.setProperty('--i',i);return letter}))
})
