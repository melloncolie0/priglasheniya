// Куда отправлять ответы гостей: вставьте адрес формы, пока пусто, ответ никуда не уходит
const ENDPOINT='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// мягкое появление
$$('.inv>*,.tx,.qa,.v,.rsvp>h2,form,.ph').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'99999px 0px -9% 0px'});
$$('.rv,.hill').forEach(e=>io.observe(e));

// дорога тянется вслед за прокруткой
const road=$('.way .ink'),line=road.querySelector('path');let ask=0;
const draw=()=>{ask=0;const r=road.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.92-r.top)/(r.height+innerHeight*.22)));line.style.setProperty('--o',(1.06*(1-p)).toFixed(4))};
if(!calm){const go=()=>{ask||=requestAnimationFrame(draw)};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);draw()}

// снимки догружаем сразу после первого экрана
addEventListener('load',()=>$$('img[loading=lazy]').forEach(i=>i.loading='eager'));

// вопросы раскрываются плавно
$$('details').forEach(d=>{const s=d.querySelector('summary'),b=d.querySelector('.an');let an;
  s.addEventListener('click',e=>{if(calm)return;e.preventDefault();const open=d.open&&!d.classList.contains('cl'),h=d.open?b.offsetHeight:0;an?.cancel();d.open=true;d.classList.toggle('cl',open);
    an=b.animate({height:[h+'px',(open?0:b.scrollHeight)+'px']},{duration:480,easing:'cubic-bezier(.22,.7,.2,1)'});an.onfinish=()=>{if(open){d.open=false;d.classList.remove('cl')}}})});

// сколько осталось до свадьбы
const n=Math.ceil((new Date('2027-09-11T15:00:00+07:00')-Date.now())/864e5),w=n%100>10&&n%100<20?'дней':n%10===1?'день':n%10>1&&n%10<5?'дня':'дней';
if(n>0)$('#left').textContent=n+'\u00a0'+w;else $('footer p').remove();

// анкета
const form=$('#form'),done=$('#done'),val=n=>form.querySelector(`[name=${n}]:checked`)?.value||'';
const sync=()=>{const c=val('come');form.classList.toggle('is-yes',!!c&&c!=='не смогу');form.classList.toggle('is-two',c==='приедем вместе')};
form.addEventListener('change',e=>{if(e.target.name==='come'){sync();$('#e-come').textContent=''}});sync();
const nameErr=t=>{$('#e-name').textContent=t;$('#name').classList.toggle('bad',!!t);$('#name').setAttribute('aria-invalid',!!t)};
$('#name').addEventListener('input',()=>nameErr(''));
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=new FormData(form),name=(d.get('name')||'').trim(),c=val('come');
  nameErr(name?'':'Напишите имя и фамилию, чтобы мы внесли вас в список гостей.');
  $('#e-come').textContent=c?'':'Выберите один из трёх ответов.';
  if(!name||!c){(name?$('#c1'):$('#name')).focus();return}
  if(c==='не смогу')['bus','drink','dish','allergy','song','pair'].forEach(k=>d.delete(k));else if(c==='приеду')d.delete('pair');
  const btn=form.querySelector('button');btn.disabled=true;$('#e-send').textContent='';
  if(ENDPOINT){try{const x=await fetch(ENDPOINT,{method:'POST',body:d});if(!x.ok)throw 0}catch{btn.disabled=false;$('#e-send').textContent='Ответ не отправился. Проверьте интернет и нажмите кнопку ещё раз, всё заполненное сохранилось.';return}}
  const add=(n,t,k)=>{const el=document.createElement(n);el.textContent=t;if(k)el.className=k;done.append(el)};
  add('h3','Спасибо, '+name.split(/\s+/)[0]);
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Нине до\u00a020\u00a0августа.':'Ждём вас на\u00a0Телецком озере. За\u00a0неделю до\u00a0поездки Нина позвонит и\u00a0расскажет, что взять с\u00a0собой.');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';$('.rsvp>h2').style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
