const menu=document.querySelector<HTMLButtonElement>('#menu')!
const trigger=document.querySelector<HTMLButtonElement>('#trigger')!
const nav=document.querySelector('nav')!
const drop=document.querySelector<HTMLElement>('.drop')!
const panel=document.querySelector<HTMLElement>('#panel')!
const header=document.querySelector('header')!
const domains=[...document.querySelectorAll<HTMLButtonElement>('.domain')]
const mobile=matchMedia('(max-width: 820px)')
const expanded=(el:HTMLElement)=>el.getAttribute('aria-expanded')==='true'
const choices=(button:HTMLElement)=>document.getElementById(button.getAttribute('aria-controls')!)!
let pinned=false
let closeTimer=0
function select(active?:HTMLButtonElement){
 for(const domain of domains){
   domain.setAttribute('aria-expanded',String(domain===active))
   choices(domain).hidden=domain!==active
 }
}
function dropdown(open:boolean){
 clearTimeout(closeTimer)
 if(!open)pinned=false
 if(open&&panel.hidden){
   select(mobile.matches?undefined:domains.find(d=>d.dataset.current==='true')??domains[0])
   panel.scrollTop=0
 }
 trigger.setAttribute('aria-expanded',String(open))
 panel.hidden=!open
}
function toggle(open:boolean){
 dropdown(false)
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
 menu.textContent=open?'Close':'Menu'
}
menu.onclick=()=>{toggle(!expanded(menu));if(expanded(menu))nav.querySelector('a')?.focus()}
drop.onpointerenter=e=>{
 if(e.pointerType==='mouse'&&!mobile.matches)dropdown(true)
}
drop.onpointerleave=e=>{
 if(e.pointerType==='mouse'&&!mobile.matches&&!pinned)
   closeTimer=window.setTimeout(()=>dropdown(false),180)
}
trigger.onclick=()=>{
 if(pinned)dropdown(false)
 else {dropdown(true);pinned=true}
}
for(const domain of domains){
 domain.onclick=()=>{
   select(mobile.matches&&expanded(domain)?undefined:domain)
   if(mobile.matches)domain.scrollIntoView({block:'nearest',behavior:'instant'})
 }
 domain.onkeydown=e=>{
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault()
     const next=domains[(domains.indexOf(domain)+(e.key==='ArrowDown'?1:-1)+domains.length)%domains.length]
     next.focus()
     select(next)
   }
 }
}
document.addEventListener('click',e=>{
 const target=e.target as Element
 if(target.closest('a')||!header.contains(target))toggle(false)
 else if(!drop.contains(target))dropdown(false)
})
document.addEventListener('focusin',e=>{
 if(!drop.contains(e.target as Node))dropdown(false)
 if(!header.contains(e.target as Node)||(e.target as Element).closest('.lookup'))toggle(false)
 if(panel.contains(e.target as Node)) {pinned=true;clearTimeout(closeTimer)}
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(expanded(trigger)){dropdown(false);trigger.focus()}
 else if(expanded(menu)){toggle(false);menu.focus()}
})
mobile.onchange=()=>toggle(false)

