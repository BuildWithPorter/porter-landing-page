const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=q('#menu'),mobile=q('.mobile'),resources=q('.resources')
function closeNav(){menu.classList.remove('open');mobile.setAttribute('aria-expanded','false');resources.open=false}
mobile.onclick=()=>mobile.setAttribute('aria-expanded',menu.classList.toggle('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu,.mobile')||e.target.closest('a'))closeNav()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeNav();(mobile.offsetWidth?mobile:resources.querySelector('summary')).focus()}})

if(q('.hero')){
let index=0;const items=all('.sws__story');function show(n){index=(n+items.length)%items.length;items.forEach((e,i)=>e.hidden=i!==index);q('#count').textContent=(index+1)+' / '+items.length}q('#prev').onclick=()=>show(index-1);q('#next').onclick=()=>show(index+1);show(0)
function tabs(id,names){let buttons=all(id+' .tabs button');function select(i){buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));names.forEach(s=>all(id+' '+s).forEach((e,n)=>{e.hidden=n!==i;if(e.hidden&&e.querySelector('video'))e.querySelector('video').pause()}))}buttons.forEach((b,i)=>b.onclick=()=>select(i));select(0)}
tabs('#services',['.job']);tabs('#software',['.movie','.caption'])
const hero=q('.hero'), svg=q('.hero svg'),curve=q('.trend'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
let frame=0
function paint(progress){
 const w=svg.clientWidth||innerWidth,h=svg.clientHeight||600
 const X=x=>x*w,Y=y=>y*h
 const anchors=[[0,.91],[.16,.762],[.29,.762],[.42,.762],[.46,.822],[.575,.822],[.78,.822],[.905,.53],[1-4.4/w,.236]]
 const pts=[[0,.91],[.103,.89],...anchors.slice(1)]
 const f=progress<.29?progress/.29:progress<.575?1+(progress-.29)/.285:2+(progress-.575)/.425
 let d='M0 '+Y(.91)
 const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],xy=p=>X(p[0])+' '+Y(p[1])
 for(let k=0;k<3;k++){
  const t=Math.min(1,Math.max(0,f-k)),[a,b,c,e]=pts.slice(3*k,3*k+4)
  const ab=mix(a,b,t),bc=mix(b,c,t),ce=mix(c,e,t),m=mix(ab,bc,t),n=mix(bc,ce,t)
  d+=' C'+xy(ab)+' '+xy(m)+' '+xy(mix(m,n,t))
  if(t<1)break
 }
 curve.setAttribute('d',d)
 const fill=d+(progress>=1?' H'+w:'')+' V'+h+' H0 Z'
 q('#underCurve').setAttribute('d',fill)
 q('#reflection').setAttribute('d',fill)
 q('#reflection').setAttribute('transform','translate(0 '+(h*.15)+') scale(1 .88)')
}
function draw(animate=true){
 cancelAnimationFrame(frame)
 if(reduced.matches||animate===false){paint(1);return}
 const start=performance.now()
 function tick(now){const t=Math.max(0,Math.min(1,(now-start)/3800));paint(t*(1.45-.45*t));if(t<1)frame=requestAnimationFrame(tick)}
 tick(start)
}

draw()
let width=svg.clientWidth,height=svg.clientHeight;new ResizeObserver(()=>{if(width!==svg.clientWidth||height!==svg.clientHeight){width=svg.clientWidth;height=svg.clientHeight;draw(false)}}).observe(svg)
}
if(q('.faqIndex')){
const field=q('.faqIndex input'), chapters=all('.chapters button'), groups=all('.answers section'),empty=q('.answers [role=status]')
function pick(i){
 field.value='';empty.hidden=true
 chapters.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 groups.forEach((s,k)=>{s.hidden=k!==i;s.querySelectorAll('details').forEach((e,j)=>{e.hidden=false;e.open=k===i&&j===0})})
}
chapters.forEach((b,i)=>b.onclick=()=>pick(i))
field.oninput=()=>{
 const terms=field.value.trim().toLowerCase().split(/\s+/)
 if(!terms[0])return pick(0)
 chapters.forEach(b=>b.setAttribute('aria-pressed','false'))
 let hits=0
 for(const group of groups){
 let count=0
 for(const item of group.querySelectorAll('details')){
 item.hidden=!terms.every(t=>item.textContent.toLowerCase().includes(t))
 item.open=!item.hidden&&hits===0
 if(!item.hidden){count++;hits++}
 }
 group.hidden=!count
 }
 empty.hidden=hits!==0
}
pick(0)


}
all('.demoFilters button').forEach((button,i)=>button.onclick=()=>{
 all('.demoFilters button').forEach(b=>b.setAttribute('aria-pressed',b===button))
 all('.demoRow').forEach(row=>row.hidden=i!==0&&row.dataset.cat!==String(i))
})
all('.tasks').forEach(panel=>{
 const inputs=[...panel.querySelectorAll('input')],update=()=>panel.querySelector('output').textContent=inputs.filter(el=>el.checked).length+' of '+inputs.length
 panel.addEventListener('change',update);update()
})

// The owner’s selected problem sets the starting point for the Porter chapter.
function chapters(section, follow) {
  const choices=[...section.querySelectorAll('.choices button')]
  const groups=[...section.querySelectorAll('.entries')]
  const [prev,next]=section.querySelectorAll('.browse button')
  const count=section.querySelector('.browse span')
  const positions=[0,0]
  let active=0
  const number=n=>String(n).padStart(2,'0')
  function select(g,i=positions[g]) {
    active=g
    const slides=groups[g].children
    positions[g]=(i+slides.length)%slides.length
    groups.forEach((group,k)=>{
      choices[k].setAttribute('aria-pressed',g===k)
      group.hidden=k!==g
    })
    Array.from(slides).forEach((slide,k)=>slide.hidden=k!==positions[g])
    const film=section.querySelector('video')
    if(film?.closest('[hidden]'))film.pause()
    count.textContent=number(positions[g]+1)+' / '+number(slides.length)
    follow?.(g,positions[g])
  }
  const move=step=>select(active,positions[active]+step)
  choices.forEach((button,g)=>button.onclick=()=>select(g))
  prev.onclick=()=>move(-1)
  next.onclick=()=>move(1)
  let start
  section.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&!e.target.closest('video,button')?e.touches[0]:null
  },{passive:true})
  section.addEventListener('touchend',e=>{
    if(!start)return
    const end=e.changedTouches[0], dx=end.clientX-start.clientX
    if(Math.abs(dx)>48&&Math.abs(dx)>2*Math.abs(end.clientY-start.clientY))move(dx<0?1:-1)
    start=null
  },{passive:true})
  return select
}
if(q('#examples')&&q('#difference'))chapters(q('#examples'),chapters(q('#difference')))

if ('IntersectionObserver' in window && q('.hero')) {
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(!entry.isIntersecting)continue
      entry.target.classList.add('in-view')
      reveal.unobserve(entry.target)
    }
  },{threshold:.25})
  all('.feature .wrap, .job, .sws__story, .movie').forEach(el=>reveal.observe(el))
}

const toTop=document.createElement('a')
toTop.className='return-top'
toTop.href=q('.hero')?'#top':'/#top'
toTop.setAttribute('aria-label','Return to Porter homepage')
toTop.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path d="M12 20V4M5 11l7-7 7 7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'
document.body.append(toTop)
function showReturn(){toTop.hidden=window.scrollY<window.innerHeight*.65}
showReturn()
window.addEventListener('scroll',showReturn,{passive:true})
