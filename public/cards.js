;(()=>{
 const get=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
 const stage=get('.work-stage'),city=get('.job.city'),wellness=get('.job.wellness')
 function wrap(name,...items){
  const shell=document.createElement('div')
  shell.className=name
  items[0].before(shell)
  shell.append(...items)
  return shell
 }
 const deck=wrap('project-deck',stage),stack=wrap('job-stack',city,wellness)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const off=()=>document.body.classList.contains('paused')||reduced.matches
 let pending=false
 function stackProgress(){
  pending=false
  if(off())return
  const r=stack.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight)return
  const limit=Math.min(94,innerHeight-city.offsetHeight-16)
  const overlap=Math.min(1,Math.max(0,(limit+city.offsetHeight-wellness.getBoundingClientRect().top)/city.offsetHeight))
  city.style.setProperty('--pin',limit+'px')
  city.style.setProperty('--shrink',1-.075*overlap)
  city.style.setProperty('--lit',1-.41*overlap)
 }
 function refresh(){if(!pending){pending=true;requestAnimationFrame(stackProgress)}}
 addEventListener('scroll',refresh,{passive:true})
 addEventListener('resize',refresh)
 new ResizeObserver(refresh).observe(stack)
 const animations=new Set()
 function move(el,frames,duration,delay=0){
  if(off())return
  const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.24,.6,.32,1)',fill:'backwards'})
  animations.add(a);a.oncancel=a.onfinish=()=>animations.delete(a)
  return a
 }
 const entries=all('.work-row,.years a,.job,.award,.patches a,.heat').concat(deck)
 const observer=new IntersectionObserver(batch=>{
  for(const e of batch){
   const el=e.target
   if(!e.isIntersecting||off())continue
   const n=[...el.parentElement.children].indexOf(el)
   const row=el.matches('.work-row,.years a'),dir=n%2?1:-1
   const delay=row?n*48:n*85
   const angle=row?2:4
   move(el,[
    {opacity:.2,translate:(row?-22:dir*15)+'px '+(row?24:58)+'px',rotate:dir*angle+'deg',scale:'.93'},
    {opacity:1,translate:'0 -10px',rotate:-dir*angle*.3+'deg',scale:'1.012',offset:.54},
    {translate:'0 4px',rotate:dir*.3+'deg',scale:'.997',offset:.76},
    {translate:'0 -1px',rotate:'0deg',scale:'1',offset:.9},
    {translate:'0 0',rotate:'0deg',scale:'1'}
   ],row?570:780,delay)
  }
 },{threshold:.025,rootMargin:'0px 0px -3%'})
 entries.forEach(el=>observer.observe(el))
 let direction=1
 let shown=get('.show-item:not([hidden])'),flip
 new MutationObserver(()=>{
  const next=get('.show-item:not([hidden])')
  if(!next||next===shown)return
  direction*=-1
  const dir=direction
  shown=next
  flip?.cancel()
  if(off())return
  const angle=innerWidth<730?3:5
  flip=move(stage,[
   {translate:'0 0',rotate:'0deg',scale:'1'},
   {translate:dir*10+'px -5px',rotate:dir*angle+'deg',scale:'.948',offset:.27},
   {translate:dir*5+'px -3px',rotate:dir*angle*.64+'deg',scale:'.98',offset:.55},
   {translate:'0 1px',rotate:-dir*.65+'deg',scale:'1',offset:.84},
   {translate:'0 0',rotate:'0deg',scale:'1'}
  ],780)
  move(next.querySelector('.story'),[
   {opacity:.15,translate:dir*32+'px 0'},
   {opacity:1,translate:'0 0'}
  ],360,80)
 }).observe(stage,{subtree:true,attributes:true,attributeFilter:['hidden']})
 // Integrate the spring at a bounded timestep, even on slower displays.
 const resets=[]
 for(const el of all('.work-stage,.award,.patches a,.job')){
  const job=el.matches('.job')
  const pos=[0,0,0],v=[0,0,0],goal=[0,0,0]
  let id=0,previous=0
  function update(now){
   const dt=Math.min(.032,(now-previous)/1000);previous=now
   let moving=false
   for(let i=0;i<3;i++){
    const delta=goal[i]-pos[i]
    v[i]+=(220*delta-19*v[i])*dt
    pos[i]+=v[i]*dt
    if(Math.abs(delta)+Math.abs(v[i])>.015)moving=true
   }
   el.style.setProperty('--rx',pos[0]+'deg');el.style.setProperty('--ry',pos[1]+'deg');el.style.setProperty('--lift',pos[2]+'px')
   id=moving?requestAnimationFrame(update):0
  }
  function start(){if(!id){previous=performance.now();id=requestAnimationFrame(update)}}
  el.addEventListener('pointermove',e=>{
   if(off()||e.pointerType!=='mouse')return
   const r=el.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height
   el.style.setProperty('--beam',u*100+'% '+b*100+'%')
   if(job)return
   goal[0]=(0.5-b)*8;goal[1]=(u-.5)*10;goal[2]=-7;start()
  })
  el.addEventListener('pointerleave',()=>{goal.fill(0);if(!job&&!off())start()})
  resets.push(()=>{cancelAnimationFrame(id);id=0;pos.fill(0);goal.fill(0);v.fill(0);for(const key of ['--rx','--ry','--lift'])el.style.removeProperty(key)})
 }
 function reset(){
  if(off()){for(const a of animations)a.cancel();resets.forEach(fn=>fn())}
  else refresh()
 }
 new MutationObserver(reset).observe(document.body,{attributes:true,attributeFilter:['class']})
 reduced.addEventListener('change',reset)
})()
