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
q('.replay').onclick=()=>draw()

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

const reel = q('.reel')
if (reel) {
  const slides = all('.example')
  const [prev, next] = all('.reel-controls button')
  const count = q('.reel-controls span')
  const number = n => String(n).padStart(2, '0')
  const current = () => Math.round(reel.scrollLeft / reel.clientWidth)
  const move = delta => {
    const target = (current() + delta + slides.length) % slides.length
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    reel.scrollTo({left: target * reel.clientWidth, behavior: reduced ? 'instant' : 'smooth'})
  }
  prev.onclick = () => move(-1)
  next.onclick = () => move(1)
  reel.addEventListener('scroll', () => {
    const i = Math.min(slides.length - 1, Math.max(0, current()))
    const label = number(i+1) + ' / ' + number(slides.length)
    if (count.textContent !== label) count.textContent = label
  }, {passive: true})
}

// Reveal once per illustration. Never drive layout or scroll position from animation.
if ('IntersectionObserver' in window && q('.hero')) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.35) continue
      entry.target.classList.add('in-view')
      reveal.unobserve(entry.target)
    }
  }, {threshold: 0.35})
  all('.example, .job, .sws__story').forEach(el => reveal.observe(el))
}
