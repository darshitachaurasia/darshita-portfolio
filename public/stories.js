(()=>{
 const one=s=>document.querySelector(s)
 const work=one('.workbench'),stage=one('.work-stage')
 const rows=[...work.querySelectorAll('.work-row')],panels=[...work.querySelectorAll('.show-item')]
 let current=0,timer,active=false,manual=false,hover=false
 const paused=()=>document.body.classList.contains('paused')
 const update=()=>{
  clearTimeout(timer)
  stage.classList.remove('running')
  if(portfolioTour.running||document.querySelector('.focus-room[open]')||stage.querySelector(':focus-visible')||paused()||manual||hover||!active||document.hidden||document.body.classList.contains('browsing'))return
  void stage.offsetWidth
  stage.classList.add('running')
  timer=setTimeout(()=>display((current+1)%rows.length,true),1500)
 }
 function display(i,automatic=false){
  current=i
  rows.forEach((row,j)=>{
   row.querySelector('button').setAttribute('aria-pressed',String(i===j))
   panels[j].hidden=i!==j
  })
  if(automatic){
   const target=rows[i].querySelector('button')
   document.dispatchEvent(new CustomEvent('demo-press',{detail:{target,kind:'card',stage}}))
   target.animate([{translate:'0 0'},{translate:'0 4px',offset:.2},{translate:'0 -2px',offset:.62},{translate:'0 0'}],{delay:245,duration:290})
  }
  stage.style.setProperty('--tint',rows[i].style.getPropertyValue('--tint'))
  update()
 }
 rows.forEach((row,i)=>{
  const button=row.querySelector('button')
  row.addEventListener('pointermove',e=>{if(!portfolioTour.running&&!hover&&e.pointerType==='mouse'){hover=true;display(i)}})
  row.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;update()}})
  row.addEventListener('focusin',()=>{manual=true;display(i)})
  button.onclick=()=>{manual=true;display(i);if(innerWidth<=820&&stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:"start",behavior:paused()?"instant":"smooth"})}
  button.onkeydown=e=>{
   if(!['ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault()
   rows[(i+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length].querySelector('button').focus()
  }
 })
 
 stage.addEventListener('pointerleave',()=>{hover=false;update()})
 stage.addEventListener('focusin',update);stage.addEventListener('focusout',()=>queueMicrotask(update));document.addEventListener('close',()=>setTimeout(update,0),true)
 portfolioTour.register('.work-stage',rows.length,1500,i=>display(i,true))
 document.addEventListener('tourstart',()=>{manual=false;hover=false;update()})
 document.addEventListener('tourend',()=>{if(active)manual=true;update()})
 work.addEventListener('click',()=>{manual=true;update()},{capture:true})
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(!active){manual=false;hover=false}update()},{threshold:.2}).observe(stage)
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',update)
 display(0)
 const targets=document.querySelectorAll('.award,.patches a,.years a,.show-item .visual')
 for(const target of targets){
  target.addEventListener('pointermove',e=>{
   if(paused()||e.pointerType!=='mouse')return
   const r=target.getBoundingClientRect()
   target.style.setProperty('--x',(e.clientX-r.left)/r.width-.5)
   target.style.setProperty('--y',(e.clientY-r.top)/r.height-.5)
  })
  target.addEventListener('pointerleave',()=>{
   target.style.removeProperty('--x');target.style.removeProperty('--y')
  })
 }
 const copy=one('#copy-email')
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(one('.mail').textContent);copy.textContent='Copied ✓'}
  catch{const range=document.createRange();range.selectNodeContents(one('.mail'));getSelection().removeAllRanges();getSelection().addRange(range);copy.textContent='Email selected'}
  setTimeout(()=>copy.textContent='Copy email',2000)
 }
})()

