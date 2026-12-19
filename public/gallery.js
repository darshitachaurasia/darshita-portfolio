;(()=>{
 const rows=[...document.querySelectorAll('.work-row')],stage=document.querySelector('.work-stage')
 const slides=[...stage.querySelectorAll('.show-item')]
 const colors=['#b5fb62','#62e4cb','#ffbd77','#80c4ff','#a0e787','#ff92b8','#b5a6ff']
 const dark=['#446e10','#066a61','#9a5312','#1e629d','#397922','#ab2959','#614caa']
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const diagrams=[
 repeat(4,i=>repeat(3,j=>'<path d="M25 '+(10+i*17)+' L70 '+(15+j*20)+' L115 '+(26+14*(j%2))+'"/>'))+repeat(3,i=>'<circle cx="70" cy="'+(15+i*20)+'" r="4" fill="currentColor"/>'),
 repeat(8,i=>'<path d="M'+(15+i*13)+' 60v-'+(7+i*4)+'" stroke-width="5" opacity=".4"/>')+'<path d="M8 45L33 31 55 38 84 11 99 16 122 2" stroke-width="2"/>',
 '<g transform="rotate(-12 65 35)"><rect x="18" y="12" width="96" height="48" rx="5"/>'+repeat(19,i=>'<path d="M'+(26+i*3)+' 20v30" stroke-width="'+(i%3+1)+'"/>')+'<path d="M91 12v48" stroke-dasharray="3 4"/></g>',
 repeat(3,i=>'<circle cx="'+(38+i*26)+'" cy="'+(25+i%2*10)+'" r="9"/><path d="M'+(24+i*26)+' '+(51+i%2*10)+'a14 14 0 0 1 28 0"/>')+'<circle cx="67" cy="31" r="25"/><path d="M86 49l22 22" stroke-width="4"/>',
 repeat(10,i=>'<ellipse cx="65" cy="35" rx="39" ry="12" transform="rotate('+i*18+' 65 35)"/>'),
 repeat(3,i=>'<g transform="translate('+(16+i*32)+' 12) rotate('+(i-1)*10+' 15 23)"><rect width="29" height="46" rx="3"/><path d="M10 16l10 7-10 7Z" fill="currentColor"/></g>'),
 repeat(6,i=>'<path d="M'+(i%3*10+8)+' '+(10+i*9)+'h'+(98-i%3*17)+'" stroke-width="3"/>')
 ]
 const quiet=()=>document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion: reduce)').matches
 const modal=document.createElement('dialog')
 modal.className='focus-room'
 modal.setAttribute('aria-label','Project details')
 modal.innerHTML='<div class="bar"><span></span><button autofocus>Close ×</button></div><div class="detail" aria-live="polite"></div><div class="controls"><div class="sources"></div><button aria-label="Previous project">← Prev</button><button aria-label="Next project">Next →</button></div>'
 document.body.append(modal)
 const [close,prev,next]=modal.querySelectorAll('button'),detail=modal.querySelector('.detail')
 let page=0,origin
 function fill(i,dir=0){
  page=(i+slides.length)%slides.length
  const slide=slides[page].cloneNode(true)
  slide.hidden=false;slide.removeAttribute('id');slide.querySelector('.inspect').remove()
  slide.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
  detail.replaceChildren(slide)
  modal.querySelector('.bar span').textContent='PROJECT  /  0'+(page+1)+' OF 07'
  modal.querySelector('.sources').replaceChildren(...[...rows[page].querySelectorAll('a')].map(a=>a.cloneNode(true)))
  modal.scrollTop=0
  if(dir&&!quiet())detail.animate([{opacity:.35,translate:dir*36+'px 0'},{opacity:1,translate:'0 0'}],{duration:340,easing:'ease-out'})
 }
 function open(i,btn){
  origin=btn
  fill(i)
  modal.showModal()
  const from=btn.getBoundingClientRect(),to=modal.getBoundingClientRect()
  if(!quiet())modal.animate([{translate:(from.x+from.width/2-to.x-to.width/2)+'px '+(from.y+from.height/2-to.y-to.height/2)+'px',scale:Math.min(.86,from.width/to.width),opacity:.35},{scale:1.02,opacity:1,translate:'0 0',offset:.77},{scale:1}],{duration:440,easing:'cubic-bezier(.22,.7,.2,1)'})
 }
 prev.onclick=()=>fill(page-1,-1);next.onclick=()=>fill(page+1,1)
 close.onclick=()=>modal.close()
 modal.onclose=()=>{detail.replaceChildren();origin?.focus({preventScroll:true})}
 modal.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.key==='ArrowLeft'?prev.click():next.click()}}
 modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
 rows.forEach((row,i)=>{
  for(const el of [row,slides[i]])el.style.setProperty('--chip',colors[i])
  row.style.setProperty('--dark',dark[i])
  const artwork=document.createElement('span')
  artwork.className='artwork';artwork.setAttribute('aria-hidden','true')
  artwork.innerHTML='<svg viewBox="0 0 130 76"><g opacity=".7">'+diagrams[i]+'</g><path class="flowline" d="M15 51L40 30 66 42 92 12H124" stroke-width="2"/></svg>'
  const trace=artwork.querySelector('.flowline')
  trace.setAttribute('d',['M25 10L70 35 115 26','M8 45L33 31 55 38 84 11 99 16 122 2','M22 21H114V46H22Z','M42 31a25 25 0 1 0 50 0a25 25 0 1 0 -50 0','M26 35a39 12 0 1 0 78 0a39 12 0 1 0 -78 0','M58 28l10 7-10 7Z','M8 10H106M18 19H99M28 28H92'][i])
  row.querySelector('button').append(artwork)
  const btn=document.createElement('button')
  btn.className='inspect';btn.setAttribute('aria-label','Expand '+row.querySelector('strong').textContent)
  btn.setAttribute('aria-haspopup','dialog');btn.innerHTML='<span aria-hidden="true">↗</span>'
  btn.onclick=()=>open(i,btn)
  btn.onpointermove=e=>{const r=btn.getBoundingClientRect();btn.style.setProperty('--cx',e.clientX-r.x+'px');btn.style.setProperty('--cy',e.clientY-r.y+'px')}
  slides[i].querySelector('.visual').append(btn)
 })
 let last=slides[0]
 new MutationObserver(()=>{
  const slide=slides.find(el=>!el.hidden)
  if(!slide||slide===last)return
  last=slide
  if(quiet())return
  slide.querySelector('.visual').animate([{clipPath:'ellipse(94% 0% at 50% 0%)'},{clipPath:'ellipse(94% 126% at 50% 0%)'}],{duration:410,easing:'cubic-bezier(.18,.64,.22,1)'})
  const headline=slide.querySelector('h3')
  headline.animate([{opacity:0,translate:'0 14px',clipPath:'inset(0 0 90% 0)'},{opacity:1,translate:'0 0',clipPath:'inset(-10% 0 -10% 0)'}],{duration:300,easing:'ease-out'})
 }).observe(stage,{subtree:true,attributeFilter:['hidden']})
})()
