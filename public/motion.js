;(()=>{
 const back=document.createElement('canvas'),front=document.createElement('canvas')
 for(const el of [back,front]){
  el.setAttribute('aria-hidden','true')
  el.style.cssText='position:fixed;inset:0;pointer-events:none;width:100%;height:100%;z-index:'+(el===back?-1:3)
  document.body.append(el)
 }
 const bg=back.getContext('2d'),c=front.getContext('2d')
 const {sin,cos,PI,abs,min,max}=Math, tau=2*PI, clamp=n=>min(1,max(0,n)), mix=(a,b,p)=>a+(b-a)*p
 let w,h,dpr,clock=0,prev=0,sy=scrollY,velocity=0,x,y,mx=-500,my=-500,boost=0,waypoints=[],trail=[],lastScroll=0,still=false
 const sections=[...document.querySelectorAll('main section')]
 const scenes={home:0,projects:1,experience:2,achievements:3,skills:4,activity:5,contact:6,opensource:7}
 function layout(){
  w=document.documentElement.clientWidth;h=innerHeight;dpr=min(2,devicePixelRatio)
  for(const el of [back,front]){el.width=w*dpr;el.height=h*dpr;el.getContext('2d').setTransform(dpr,0,0,dpr,0,0)}
  waypoints=sections.map(el=>el.getBoundingClientRect().top+scrollY)
  still=false
 }
 new ResizeObserver(layout).observe(document.querySelector('main'))
 addEventListener('resize',layout); layout()
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true})
 addEventListener('pointerdown',e=>{if(Math.hypot(e.clientX-x,e.clientY-y)<55)boost=1},{passive:true})
 const accents=sections.map(()=> '#a5ff60')
 const icons=['</>','{ }','git','AI','λ','++','=>','01','[ ]','JS','SQL','C++']
 function circuitry(t,ink,light){
  bg.clearRect(0,0,w,h)
  const edge=w<800?14:w*.043
  for(let side=0;side<2;side++){
   bg.save();if(side){bg.translate(w,0);bg.scale(-1,1)}
   for(let k=0;k<4;k++){
    let a=edge*(.22+k*.2)
    bg.beginPath()
    for(let j=-1;j<h/300+2;j++){
     let b=j*300-(scrollY*.36+side*120)%300
     bg.lineTo(a,b);bg.lineTo(a,b+85+k*8);bg.lineTo(a+edge*.6,b+120+k*8)
     bg.lineTo(a+edge*.6,b+190-k*6);bg.lineTo(a,b+225-k*6)
    }
    bg.strokeStyle=ink;bg.globalAlpha=.13;bg.lineWidth=1;bg.stroke()
    bg.setLineDash([12+k*5,450+k*27]);bg.lineDashOffset=-t*(65+18*k)-scrollY*.58-k*122
    bg.globalAlpha=.75;bg.stroke();bg.setLineDash([])
   }
   bg.restore()
   for(let i=0;i<5;i++){
    let u=(i*277+side*142-scrollY*(.18+i*.035)+8000*1385)%1385-70
    let a=(side? w-edge:edge)+sin(t*.8+i)*edge*.22
    let near=clamp(1-Math.hypot(mx-a,my-u)/190)
    bg.save();bg.translate(a,u);bg.rotate(.15*sin(t+i)+near*.32)
    bg.globalAlpha=.45+near*.5;bg.fillStyle=light?'#ceffae':'#080e08';bg.strokeStyle=ink
    let size=w<800?10:19
    bg.beginPath();bg.roundRect(-size,-size,size*2,size*2,5);bg.fill();bg.stroke()
    bg.fillStyle=ink;bg.font='bold '+(w<800?8:13)+'px monospace';bg.textAlign='center';bg.fillText(icons[(i+6*side)%12],0,4);bg.restore()
   }
  }
  bg.globalAlpha=1
  if(w<880)return
  // Low-contrast topographic signal field behind the actual page.
  for(let band=0;band<2;band++){
   const base=h*(band?.92:.14)-scrollY*.1%h
   for(let j=0;j<19;j++){
    bg.beginPath()
    for(let i=0;i<=w+8;i+=8){
     const p=i/w
     const by=base+j*4+(band?1:-1)*(.055*h*sin(p*8+t*.54+j*.06)+.032*h*cos(p*15-t*.45+j*.09))+22*sin(p*4+t*.4)
     bg.lineTo(i,by+(base<0?h:0))
    }
    bg.strokeStyle=ink;bg.globalAlpha=.045+.05*(1+sin(j*.25+t));bg.lineWidth=.75;bg.stroke()
   }
  }
  bg.globalAlpha=1
 }
 function box(a,b,l,m,r,color,stroke){
  c.fillStyle=color;c.beginPath();c.roundRect(a,b,l,m,r);c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke()}
 }
 function line(a,b,d,e,width,color){
  c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()
 }
 function dot(a,b,r,color){c.beginPath();c.arc(a,b,r,0,tau);c.fillStyle=color;c.fill()}
 const black='#040704',white='#dcffc5'
 function robot(t,mode,fly,ink,scale,perch,squash=0){
  c.save();c.translate(x,y);c.scale(scale*(1+.18*squash),scale*(1-.18*squash))
  const dance=mode===3||mode===5, beat=sin(t*(dance?9:5)),wave=mode===0||mode===6
  const lean=fly*(velocity<0?-.29:.29)+(dance?.19*beat:.035*sin(t*3))
  c.rotate(lean+tau*(1-boost)*(boost>0?1:0))
  const shell=c.createLinearGradient(-24,-38,27,21)
  shell.addColorStop(0,'#dcffc5');shell.addColorStop(.52,'#a5ff60');shell.addColorStop(.86,'#69b541');shell.addColorStop(1,'#285d19')
  for(const s of [-1,1]){
   c.save();c.translate(s*9,13);c.rotate(s*(fly*.47+.14)+(perch?.48*sin(t*5+s*1.6):dance?.6*beat:sin(t*4)*.12))
   box(-5,0,10,17,4,black);box(-8,9,16,12,5,shell,black);box(-7,18,14,3,1,ink)
   if(fly>.05){
    c.globalAlpha=fly;c.shadowColor=ink;c.shadowBlur=15
    c.fillStyle=ink;c.beginPath();c.moveTo(-5,22);c.lineTo(0,28+fly*(13+6*sin(t*39)));c.lineTo(5,22);c.fill()
    line(0,22,0,28+fly*6,3,white)
   }c.restore()
  }
  box(-16,-7,32,26,9,shell,black);box(-10,0,20,13,4,black)
  line(-5,4,-2,6,1.6,ink);line(-2,6,-5,9,1.6,ink);line(1,9,5,9,1.6,ink)
  for(const s of [-1,1]){
   c.save();c.translate(17*s,-2)
   c.rotate(-s*(.25+(dance?1.27+s*beat:fly*.95)+(wave&&s===1?1.92+.35*beat:0)))
   line(0,0,0,14,8,black);box(-6,6,12,15,6,shell,black);line(-4,12,4,12,2,ink);c.restore()
  }
  c.translate(0,-18+sin(t*4)*1.5);c.rotate(.075*sin(t*3)-lean*.32)
  for(const s of [-1,1]){
   c.save();c.scale(s,1);c.fillStyle=ink;c.strokeStyle=black;c.lineWidth=2
   c.beginPath();c.moveTo(10,-14);c.lineTo(22,-26);c.lineTo(25,-6);c.closePath();c.fill();c.stroke()
   box(23,-6,8,17,4,ink,black);c.restore()
  }
  box(-28,-17,56,38,14,shell,black);box(-24,-12,48,28,11,'#080e08','#36592b')
  box(-21,-10,42,23,10,'#040704')
  c.shadowColor=ink;c.shadowBlur=8
  let gaze=mx<0?sin(t*1.5)*2:max(-4,min(4,(mx-x)/80))
  for(const s of [-1,1]){
   let a=9*s+gaze
   if(dance){line(a-4,3,a,-2,3,ink);line(a,-2,a+4,3,3,ink)}
   else{let height=t%3.7<.13?2:10;box(a-3,1-height/2,6,height,3,ink)}
  }
  line(-2,7,0,8,1.4,ink);line(0,8,2,7,1.4,ink)
  c.restore()
 }
 // Trace a handful of key positions to real calendar cells, then build a pixel trophy.
 const trophy=['00111111100','11111111111','10111111101','10111111101','01111111110','00011111000','00001110000','00000100000','00001110000','00011111000']
 const pixels=trophy.flatMap((row,j)=>Array.from(row,(v,i)=>v==='1'?[i-5,j-5]:null).filter(Boolean))
 const keys=[...document.querySelectorAll('#keys button')]
 let cells=[]
 function readCells(){cells=[...document.querySelectorAll('.heatgrid button')].filter(b=>b.dataset.level!=='0')}
 readCells()
 new MutationObserver(readCells).observe(document.querySelector('#calendar'),{childList:true,subtree:true})
 function bridges(){
  if(w<880||!keys.length||!cells.length)return
  const target=waypoints[2]-sy,award=waypoints[3]-sy
  const fromKeys=target<h*.78&&target>h*.05
  const fromGrid=award<h*.85&&award>h*.12
  if(!fromKeys&&!fromGrid)return
  const progress=fromKeys?clamp((h*.78-target)/(h*.73)):clamp((h*.85-award)/(h*.73))
  const count=fromKeys?keys.length:pixels.length
  const origin=document.querySelector('.sih').getBoundingClientRect()
  c.save()
  for(let i=0;i<count;i++){
   const u=clamp(progress*1.16-(i%7)*.022)
   if(!u||u===1)continue
   const r=cells[Math.floor(i*cells.length/count)].getBoundingClientRect()
   const src=fromKeys?keys[i].getBoundingClientRect():r
   const dest=fromKeys?r:null
   const f=fromKeys?u:clamp(u*1.55),step=Math.min(9,w*.006)
   const bx=fromKeys?dest.left+dest.width/2:origin.right-103+pixels[i][0]*step
   const by=fromKeys?dest.top+dest.height/2:origin.top-55+pixels[i][1]*step
   const arc=sin(PI*f)
   const xx=mix(src.left+src.width/2,bx,f)+arc*65*sin(i*1.43)
   const yy=mix(src.top+src.height/2,by,f)-arc*(25+(i%4)*11)
   const size=fromKeys?mix(12,6,u):step*.82
   c.globalAlpha=fromKeys?.66*sin(PI*u):Math.min(.95,u*3,(1-u)*6)
   c.fillStyle=fromKeys?'#affb76':u>.45?'#a6ed74':'#9cdd75'
   c.fillRect(xx-size/2,yy-size/2,size,size)
  }
  c.restore()
 }
 // Land on the actual button, including when the keyboard is tilted or scaled.
 let hop=null,companion=null
 document.addEventListener('demo-press',({detail})=>{
  if(document.hidden||document.body.classList.contains('paused'))return
  const {target,kind,stage}=detail
  hop={target,kind,stage,start:performance.now(),fromX:x,fromY:y,
   buddy:companion,duration:kind==='card'?300:230}
 })
 function release(){hop=null;companion=null}
 document.addEventListener('tourend',release)
 for(const event of ['pointerdown','wheel','keydown','pagehide'])window.addEventListener(event,release,{passive:true})
 function impact(px,py,r,p,ink){
  if(p<0||p>=1)return
  c.save()
  c.translate(px,py)
  c.globalAlpha=(1-p)*.95
  c.strokeStyle=ink;c.lineWidth=2.2*(1-p)+.5
  c.beginPath();c.ellipse(0,0,r*(.38+p),r*(.12+.36*p),0,0,tau);c.stroke()
  for(let i=0;i<7;i++){
   const angle=PI*(1.02+i*.16),distance=r*(.4+p*1.2)
   const dx=cos(angle)*distance,dy=sin(angle)*distance+8*p*p
   line(dx,dy,dx+cos(angle)*5,dy+sin(angle)*5,2,i%2?white:ink)
  }
  c.restore()
 }
 function playHop(now,t,ink){
  if(!hop)return false
  const {kind,target,stage,fromX,fromY,duration,buddy}=hop
  const age=now-hop.start
  if(age>(kind==='intro'?570:1520)||document.querySelector('.focus-room[open]')){
   release();return false
  }
  const key=kind==='key',card=kind==='card',mobile=w<730
  const rect=target.getBoundingClientRect(),panel=stage?.getBoundingClientRect()
  const inView=r=>r&&r.width>0&&r.top>68&&r.top<h-8&&r.right>0&&r.left<w
  const r=inView(rect)?rect:panel
  if(!inView(r))return false
  const size=key?min(.68,r.width/100):card?(mobile?.46:.73):(mobile?.34:.49)
  const tx=card?r.right-min(42,r.width*.18):r.left+r.width/2
  const ty=r.top+(key?min(8,r.height*.13):card?min(34,r.height*.4):5)
  const u=clamp(age/duration),v=u*u*(3-2*u)
  const arc=4*u*(1-u),squash=sin(PI*clamp((age-duration)/105))
  const height=min(mobile?50:90,28+abs((fromX??tx)-tx)*.16)
  x=mix(fromX??tx,tx,v)
  y=max(52+size*45,mix(fromY??ty-80,ty-33*size,v)-height*arc+size*6*squash)
  impact(tx,ty,key?min(30,r.width*.51):30,(age-duration)/310,ink)
  robot(t,card?1:key?4:0,arc*.78,ink,size,false,squash)
  // The little robot follows a beat later and points to the corresponding preview.
  const dest=card&&inView(panel)?panel:r
  const bx=min(w-16,dest.right-min(card?82:22,dest.width*.22))
  const by=dest.top+min(14,dest.height*.25)
  const b=clamp((age-65)/duration),turn=b*b*(3-2*b)
  const ox=x,oy=y
  x=mix(buddy?.x??ox,bx,turn)
  y=mix(buddy?.y??oy-12,by-15*size,turn)-4*b*(1-b)*height*.65
  companion={x,y}
  impact(bx,by,15,(age-duration-65)/200,ink)
  robot(t+.4,4,4*b*(1-b),ink,size*.49,false)
  x=ox;y=oy
  trail.length=0
  return true
 }
 function animate(now){
  requestAnimationFrame(animate)
  if(now-prev<15)return
  const dt=min(.05,(now-prev)/1000);prev=now
  const stopped=document.body.classList.contains('paused'),light=document.body.classList.contains('light')
  if(stopped||document.body.classList.contains('browsing')){
   release()
   if(!still){bg.clearRect(0,0,w,h);c.clearRect(0,0,w,h);still=true}
   return
  }
  still=false;clock+=dt
  const t=clock,small=w<880,dy=scrollY-sy;sy=scrollY
  if(abs(dy)>0)lastScroll=t
  velocity=mix(velocity,dy/max(.01,dt),1-Math.exp(-9*dt))
  const focus=sy+h*.44
  let current=0
  while(current<waypoints.length-1&&focus>=waypoints[current+1])current++
  let mode=scenes[sections[current].id]
  if(sy+h>=document.documentElement.scrollHeight-3)mode=6
  const ink=accents[mode]
  circuitry(t,light?'#243c1e':ink,light)
  c.clearRect(0,0,w,h)
  bridges()
  if(playHop(now,t,ink))return
  const speed=clamp(abs(velocity)/850)
  const scale=small?.38:min(1.22,w/1170)
  const rail=max(34,w*.041),left=mode===2||mode===4
  let ax=left?rail:w-rail,ay=h*(.56+.18*sin(t*1.7+sy*.007))
  if(small){ax=w-15;ay=h*.76+sin(t*2)*28}
  if(mode===0&&!small){
   let title=document.querySelector('.copy h1').getBoundingClientRect()
   let a=clamp(sy/(h*.52))
   ax=mix(title.left+title.width*.594,w-rail,a)
   ay=mix(title.top-27*scale+sy,h*.58,a)-sin(a*PI)*92
  }else if(!small){
   const target=document.querySelector(['.hello','.work-stage','.job.city .job-art','.sih','.lid','.heat','.transmit','.patches'][mode]).getBoundingClientRect()
   const inRange=clamp((target.top-125)/65)*clamp((h-target.top)/80)
   ax=mix(ax,mode===4?target.left+target.width*.48:mode===1?target.right-200:mode===2?target.right-50:target.right-60,inRange)
   ay=mix(ay,target.top-(mode===4?10:34)*scale,inRange)
  }
  if(!Number.isFinite(x)){x=ax;y=ay}
  boost=max(0,boost-dt*1.28)
  const perch=mode===4&&ax>rail+100||mode===0&&sy<24
  let jump=sin(PI*boost)
  const flight=clamp(speed+abs(x-ax)/130+jump)
  const k=1-Math.exp(-dt*8)
  x=mix(x,ax,k);y=mix(y,max(108,ay-jump*110-speed*60+(mode===3||mode===5? -abs(sin(t*9))*20:sin(t*3)*2)),k)
  // A second, springing courier chases the same route with a short delay.
  trail.unshift([x,y]);if(trail.length>36)trail.pop()
  const follow=trail[min(8,trail.length-1)]
  const dir=small?0:mode===0||mode===1?1:x>w*.5?-1:1
  const margin=x<rail+10||x>w-rail-10
  const dx=max(15,min(w-15,mix(x,follow[0],.68)+(margin?0:dir*scale*(66+sin(t*3)*17))))
  const dy2=max(86,mix(y,follow[1],.58)-(small?22:margin?55:0)-scale*(30+cos(t*3)*22))
  c.save();c.strokeStyle=ink;c.globalAlpha=.6;c.lineWidth=1.6;c.setLineDash([2,6]);c.lineDashOffset=-t*27
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+dx)/2,y+sin(t*4)*39,dx,dy2);c.stroke();c.restore()
  c.save();c.translate(dx,dy2);c.scale(scale,scale);c.rotate(sin(t*5)*.34)
  c.shadowBlur=10;c.shadowColor=ink;box(-11,-9,22,18,6,ink,black);box(-8,-6,16,12,5,black)
  dot(0,0,3.5,ink);line(-14,-12,-6,-12,2,ink);line(6,-12,14,-12,2,ink);c.restore()
  for(let i=2;i<trail.length;i+=3){
   const [a,b]=trail[i];c.globalAlpha=(1-i/trail.length)*flight*.7
   dot(a+sin(t*8+i)*10,b+22*scale,3*scale,ink)
  }
  c.globalAlpha=1
  if(!small&&(mode===3||mode===5)&&speed<.5){
   for(let j=0;j<9;j++){
    let p=(t*.61+j*.11)%1
    c.save();c.globalAlpha=.9*sin(p*PI);c.translate(x+(j%2?-1:1)*(34+38*p),y-90*p+8*sin(t*4+j))
    c.rotate(j+t*3);c.fillStyle=j%3?ink:white;c.fillRect(-2,-4,4,8);c.restore()
   }
  }
  robot(t,mode,flight,ink,scale,perch)
 }
 requestAnimationFrame(animate)
})()
