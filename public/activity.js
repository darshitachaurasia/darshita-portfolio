(()=>{
const daily=[
[0,0,18,3,1,5,2,1,1,1,10,1,1,4,8,2,5,5,4,4,1,1,4,4,4,1,9,1,1,3,3],
[2,2,1,1,1,1,0,1,1,1,1,2,2,1,1,7,8,6,5,10,10,5,8,10,2,8,6,5],
[3,4,9,2,4,16,4,27,4,1,2,1,1,8,1,3,3,5,4,3,1,1,1,7,3,5,2,5,4,8,3],
[3,2,1,4,5,2,5,2,3,1,7,2,1,1,1,1,1,1,8,3,1,1,2,3,2,5,27,4,1,1],
[4,1,4,4,3,2,2,1,9,12,5,1,2,1,1,4,8,1,1,1,2,4,4,3,1,4,2,1,1,1,2],
[1,2,2,1,1,16,10,1,3,11,6,2,4,10,1,1,1,3,4,11,12,3,9,1,8,1,1,8,0,1],
[7,8,5,8,5,2,2,4,3,5,6,12,0,0,1,1,0,13,0,0,0,1,24,4,8,15,6,4,7,0,0],
[8,12,2,1,0,5,4,9,3,0,0,0,0,0,5,4,0,0,0,11,3,10,22,4,17,2,7,0,8,15,4],
[12,5,13,14,8,2,9,14,13,1,9,10,13,14,16,4,4,0,0,0,27,4,8,0,0,5,0,1,37,2],
[2,4,10,8,0,4,4,1,7,14,12,5,4,3,0,10,15,15,17,23,5,4,14,1,4,9,0,5,28,13,0],
[0,0,0,0,0,9,6,7,17,1,8,8,3,4,3,0,0,0,0,5,12,2,0,0,0,3,2,2,0,0],
[0,1,11,0,3,1,0,0,0,1,38,13,4,1,0,0,0,0,0]]
const chart=document.querySelector('#calendar'),out=document.querySelector('#day')
const values=daily.flat()
document.querySelector('#total').textContent=values.reduce((a,b)=>a+b,0).toLocaleString('en-US')
const phone=matchMedia('(max-width:560px)'),tablet=matchMedia('(max-width:960px)')
let selected=values.indexOf(Math.max(...values))
function draw(){
 const span=phone.matches?3:tablet.matches?6:12,cells=[]
 chart.replaceChildren()
 let grid,offset
 daily.forEach((month,m)=>{
  if(m%span===0){
   grid=document.createElement('div');grid.className='heatgrid'
   offset=cells.length-(new Date(2026,m,1).getDay()+6)%7
   chart.append(grid)
  }
  month.forEach((n,j)=>{
   const index=cells.length,d=new Date(2026,m,j+1),col=Math.floor((index-offset)/7)+1
   const name=d.toLocaleString('en-US',{month:'short'})
   if(!j){
    const label=document.createElement('div')
    label.style.gridArea='1 / '+col+' / 2 / span 3';label.textContent=name;grid.append(label)
   }
   const btn=document.createElement('button')
   btn.style.gridArea=((index-offset)%7+2)+' / '+col
   btn.tabIndex=-1;btn.dataset.level=n<=1?n:n<=3?2:n<=6?3:n<=11?4:5
   const text=(j+1)+' '+name+' · '+n+' contribution'+(n===1?'':'s')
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
})()
