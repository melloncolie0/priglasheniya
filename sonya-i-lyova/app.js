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
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Насте до 7\u00a0августа.':'Ждём вас 21\u00a0августа в\u00a015:00 в\u00a0доме «Тихая вода».');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  if(c==='не смогу')done.querySelector('img').src='img/sleep.webp';
  form.style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
}
{
// Канон Пахельбеля на музыкальной шкатулке. Чтобы поставить песню пары, замените start и stop на audio.play() и audio.pause().
const b=document.querySelector('#play'),label=b.querySelector('span'),f=n=>440*2**((n-69)/12);
const chords=[[50,57,62,66],[45,57,61,64],[47,54,59,62],[42,54,57,61],[43,55,59,62],[50,57,62,66],[43,55,59,62],[45,57,61,64]];
const tunes=[[],[78,,76,,74,,73,,71,,69,,71,,73,,],[74,78,81,79,78,74,78,76,74,71,74,81,79,83,81,79]];
let ac,out,timer,next,step;
const note=(n,t,v)=>{for(const [k,g,d] of [[1,1,1.9],[4,.16,.5]]){const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f(n)*k;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v*g,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(out);o.start(t);o.stop(t+d)}};
const plan=()=>{while(next<ac.currentTime+.5){const c=chords[(step>>3)%8],i=step%8,tune=tunes[(step>>6)%3];
  note(c[[0,1,2,3,2,3,2,1][i]]+12,next,i?.07:.11);
  const m=i%4===0&&tune[(step>>2)%16];if(m)note(m+12,next,.13);
  next+=.21;step++}};
const start=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.connect(ac.destination);next=ac.currentTime+.08;step=0;plan();timer=setInterval(plan,150)};
const stop=()=>{clearInterval(timer);const a=ac;out.gain.setTargetAtTime(0,a.currentTime,.12);setTimeout(()=>a.close(),700)};
const set=on=>{on?start():stop();b.setAttribute('aria-pressed',on);label.textContent=on?'Выключить музыку':'Включить музыку'};
b.addEventListener('click',()=>set(b.getAttribute('aria-pressed')!=='true'));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&b.getAttribute('aria-pressed')==='true')set(false)});
}
