(()=>{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px 12% 0px'});
document.querySelectorAll('.r').forEach(e=>io.observe(e));
const f=document.querySelector('form'),more=f.querySelector('.more'),done=document.querySelector('.done'),who=f.who;
const one=f.querySelector('[data-need]'),ew=document.getElementById('ew'),eg=one.querySelector('.err');
f.addEventListener('change',e=>{
 if(e.target.name==='go'){more.classList.toggle('off',e.target.value==='no');eg.textContent=''}
 if(e.target.name==='drink'&&e.target.checked)for(const d of f.querySelectorAll('[name=drink]'))if((d.value==='none')!==(e.target.value==='none'))d.checked=false});
who.addEventListener('input',()=>{ew.textContent='';who.removeAttribute('aria-invalid')});
f.addEventListener('submit',e=>{e.preventDefault();const name=who.value.trim(),go=f.elements.go.value;
 ew.textContent=name?'':'Напишите имя и фамилию';eg.textContent=go?'':one.dataset.need;
 if(!name)who.setAttribute('aria-invalid','true');
 if(!name)return who.focus();if(!go)return one.querySelector('input').focus();
 done.textContent=go==='no'?'Жаль, что не получится. Обязательно увидимся после свадьбы.':'Спасибо! Ждём вас четвёртого сентября у\u00a0озера.';
 f.hidden=true;done.hidden=false;done.focus({preventScroll:true});done.closest('section').querySelector('h2').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})});
})();
