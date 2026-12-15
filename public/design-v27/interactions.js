(()=>{

const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=q('.menu'),nav=q('nav')
function toggle(open){nav.classList.toggle('show',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×　Meny':'☰　Meny'}
menu.onclick=()=>toggle(!nav.classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
function update(){q('header').classList.toggle('down',scrollY>10)
const section=all('section').filter(el=>el.offsetHeight&&el.getBoundingClientRect().top<innerHeight*.4).pop()
all('nav a').forEach(a=>a.classList.toggle('active',!!section&&a.hash==='#'+section.id))}
addEventListener('scroll',update,{passive:true});update()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}))
all('.split>div:not(.gift),form').forEach(el=>observer.observe(el))
function route(){
 const contact=location.hash==='#kontakt'
 document.body.classList.toggle('contact',contact);q('#toplink').href=contact?'#kontakt':'#'
 document.title=contact?'Kontakt Caroline · Nygren Massasje':'Nygren Massasje · Tolvsrød Torg'
 const dest=document.getElementById(location.hash.slice(1))
 if(contact){q('#kontakt h1').focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})}
 else if(dest)dest.scrollIntoView({behavior:'instant'})
 else scrollTo({top:0,behavior:'instant'})
 update()
}
addEventListener('hashchange',route);route()
q('#toplink').onclick=e=>{e.preventDefault();scrollTo({top:0});q('header a').focus({preventScroll:true})}
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('show')){toggle(false);menu.focus()}}
const f=q('form')
q('#ask').onclick=()=>{f.topic.value='Gavekort';setTopic()}
function setTopic(){
const field=f.message
const prompts=['Hei Caroline! Jeg ønsker å kjøpe et gavekort. ','Hei Caroline! Jeg har et spørsmål om behandling. ']
if(!field.value||prompts.includes(field.value))field.value=({Gavekort:prompts[0],Behandling:prompts[1]})[f.topic.value]||''
}
f.onchange=e=>{if(e.target.name==='topic')setTopic()}
f.onsubmit=e=>{e.preventDefault()
const enc=encodeURIComponent
q('[role=status]').textContent='Hvis e-postappen ikke åpnes, kan du kopiere meldingen og sende den til bedrehverdagnygren@gmail.com.'
location.href='mailto:bedrehverdagnygren@gmail.com?subject='+enc(f.topic.value+' – Nygren Massasje')+'&body='+enc(f.message.value+'\n\n'+f.person.value+'\n'+f.email.value)}

const picker=q('#choose')
all('a.book[href="https://bestill.timma.no/reservation/bedrehverdag"]').forEach(a=>{
 a.setAttribute('aria-haspopup','dialog')
 a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();picker.showModal()}
})
q('#dismiss').onclick=()=>picker.close()
picker.onclick=e=>{if(e.target.closest('a'))picker.close();else if(e.target===picker){const r=picker.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)picker.close()}}
const reader=q('#reader'), prose=q('#reader .prose')
all('.readmore').forEach((button,index)=>button.onclick=()=>{
 const details=button.closest('details')
 q('#reader b').textContent='Behandling 0'+(index+1)
 q('#readTitle').textContent=details.querySelector('summary').lastChild.textContent.trim()
 prose.replaceChildren(details.querySelector('template').content.cloneNode(true))
 q('#reader a').href=details.querySelector('a.book').href
 reader.showModal()
 prose.scrollTop=0
})
reader.onclick=e=>{
 if(e.target.closest('button'))reader.close()
 else if(e.target===reader){
 const r=reader.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)reader.close()
 }
}

})();