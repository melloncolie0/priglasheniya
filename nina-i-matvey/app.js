{
// Куда отправлять ответы гостей. Пусто: сайт работает как пример и ничего не отправляет.
const ENDPOINT='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// меню на телефоне
const bar=$('.bar'),burger=$('.burger'),menu=on=>{bar.classList.toggle('open',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'Закрыть меню':'Меню');document.body.style.overflow=on?'hidden':''};
burger.addEventListener('click',()=>menu(!bar.classList.contains('open')));$$('nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// появление: каллиграфические буквы прописываются слева направо
const w=$$('h1,.big,.bye'),r=$$('.facts,.two article,.lead,.acc,.cloth li,.note,form,.last');w.forEach(e=>e.classList.add('w'));r.forEach(e=>e.classList.add('r'));
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');if(e.target.classList.contains('w'))setTimeout(()=>e.target.classList.add('ok'),2500);io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
const go=()=>[...w,...r].forEach(e=>io.observe(e));Promise.race([document.fonts.load('100px "Usadba Narrow"','Н').then(()=>document.fonts.load('100px "Usadba Script"','Н')),new Promise(f=>setTimeout(f,2500))]).then(go,go);
// снимки идут мимо текста с разной скоростью
if(!calm){const P=$$('.call img').map(e=>({e,v:+e.dataset.v,y:0,h:0}));let q=0;
const size=()=>{P.forEach(p=>{p.e.style.transform='';const b=p.e.getBoundingClientRect();p.y=b.top+scrollY+b.height/2;p.h=b.height});draw()};
const draw=()=>{q=0;const k=innerWidth<900?.5:1.600;for(const p of P){const d=p.y-scrollY-innerHeight/2;if(Math.abs(d)<innerHeight*1.500+p.h)p.e.style.transform=`translate3d(0,${(d*p.v*k).toFixed(1)}px,0)`}};
addEventListener('scroll',()=>{q||(q=requestAnimationFrame(draw))},{passive:true});let W=0;const re=()=>{if(innerWidth!==W){W=innerWidth;size()}};addEventListener('resize',re);addEventListener('load',size);re()}
// анкета
const form=$('#form'),done=$('#done'),come=()=>form.elements.come.value;
const sync=()=>{const c=come();form.classList.toggle('is-yes',!!c&&c!=='не смогу');form.classList.toggle('is-two',c==='приеду с парой')};
form.addEventListener('change',e=>{if(e.target.name==='come'){sync();$('#e-come').textContent=''}});sync();
const nameErr=t=>{$('#e-name').textContent=t;$('#name').classList.toggle('bad',!!t);$('#name').setAttribute('aria-invalid',!!t)};
$('#name').addEventListener('input',()=>nameErr(''));
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=new FormData(form),name=(d.get('name')||'').trim(),c=come();
  nameErr(name?'':'Напишите имя и фамилию, чтобы мы внесли вас в список гостей.');
  $('#e-come').textContent=c?'':'Выберите один из трёх ответов.';
  if(!name||!c){(name?$('#c1'):$('#name')).focus();return}
  const btn=form.querySelector('button');btn.disabled=true;$('#e-send').textContent='';
  if(ENDPOINT){try{const x=await fetch(ENDPOINT,{method:'POST',body:d});if(!x.ok)throw 0}catch{btn.disabled=false;$('#e-send').textContent='Ответ не отправился. Проверьте интернет и нажмите кнопку ещё раз, всё заполненное сохранилось.';return}}
  const add=(k,t)=>{const el=document.createElement('p');el.textContent=t;if(k)el.className=k;done.append(el)};
  add('say','Спасибо, '+name.split(/\s+/)[0]);
  add('',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Ольге до\u00a01\u00a0августа.':d.get('days')==='только суббота'?'Ждём вас в\u00a0субботу, 21\u00a0августа, к\u00a016:00.':'Ждём вас в\u00a0пятницу, 20\u00a0августа, к\u00a017:00.');
  if(!ENDPOINT)add('','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
}
