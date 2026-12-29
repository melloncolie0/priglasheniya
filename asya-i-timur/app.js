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
  add('h2','Спасибо, '+name.split(/\s+/)[0]);
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Кате до 5\u00a0сентября.':'Ждём вас 18\u00a0сентября в\u00a015:00 на\u00a0причале\u00a03.');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
}
{
// Строка скользит по волне вместе с прокруткой.
const w=document.querySelector('.wave'),t=w.querySelector('textPath');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let q=0;const go=()=>{q=0;const r=w.getBoundingClientRect();if(r.bottom>-50&&r.top<innerHeight+50)t.setAttribute('startOffset',Math.round((r.top/innerHeight-1)*520))};
  addEventListener('scroll',()=>{q||=requestAnimationFrame(go)},{passive:true});go();
}
}
