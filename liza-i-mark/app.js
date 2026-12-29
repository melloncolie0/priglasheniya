{
// Куда отправлять ответы гостей. Пусто: сайт работает как пример и ничего не отправляет.
const ENDPOINT='';
const $=s=>document.querySelector(s);
const form=$('#form'),done=$('#done'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const come=()=>form.elements.come.value;
const sync=()=>{const c=come();form.classList.toggle('is-yes',!!c&&c!=='не смогу');form.classList.toggle('is-two',c==='приду с парой')};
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
  if(ENDPOINT){try{const r=await fetch(ENDPOINT,{method:'POST',body:d});if(!r.ok)throw 0}catch{btn.disabled=false;$('#e-send').textContent='Ответ не отправился. Проверьте интернет и нажмите кнопку ещё раз, всё заполненное сохранилось.';return}}
  const box=done.querySelector('div');box.textContent='';
  const add=(tag,t)=>{const el=document.createElement(tag);el.textContent=t;box.append(el)};
  add('h2',name.split(/\s+/)[0]);
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Анастасии до\u00a010\u00a0октября.':'Ждём вас 23\u00a0октября в\u00a015:00 в\u00a0ресторане «Аврора».');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
}
{
// Заголовки пишутся пером, когда доходят до экрана.
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
if(!still&&'IntersectionObserver'in window){
  let n=0;const el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
  const arm=s=>{const id='m'+n++,v=s.viewBox.baseVal,m=el('mask',{id,maskUnits:'userSpaceOnUse',x:-20,y:-20,width:v.width+40,height:v.height+40});
    s._p=JSON.parse(s.dataset.p).map(([d,l])=>{const p=el('path',{d,fill:'none',stroke:'#fff','stroke-width':9,'stroke-linejoin':'round','stroke-dasharray':`${l+4} ${l+50}`,'stroke-dashoffset':l+4});m.append(p);return[p,l]});
    s.append(m);s._g=s.querySelector('path');s._g.setAttribute('mask',`url(#${id})`)};
  const write=(s,wait=0)=>{const all=s._p.reduce((a,p)=>a+p[1],0),T=Math.min(1700,500+all*.7);let t=wait;
    for(const[p,l]of s._p){const d=T*l/all;p.animate([{strokeDashoffset:l+4},{strokeDashoffset:0}],{duration:d,delay:t,fill:'both',easing:'linear'});t+=d}
    setTimeout(()=>{s._g.removeAttribute('mask');s.querySelector('mask')?.remove()},t+80);return t};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);write(e.target)}}),{rootMargin:'0px 0px -12%'});
  document.querySelectorAll('h2 .w,.cal .w,.name .w,figcaption .w').forEach(s=>{if(s.getBoundingClientRect().top>innerHeight){arm(s);io.observe(s)}});
  let t=350;document.querySelectorAll('h1 .w').forEach(s=>{arm(s);t=write(s,t)});
}
}
