// Сюда вставляем адрес, куда приходят ответы гостей. Пусто: ответы никуда не отправляются
const ENDPOINT='';
const START=new Date('2027-12-11T16:00:00+03:00');
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*t*(t*(6*t-15)+10),mix=(a,b,t)=>a+(b-a)*t;
// сколько осталось до праздника
{const box=$('#left'),c=[...box.querySelectorAll('.num span')],w=(n,a,b,d)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<11||n%100>14)?b:d;
const tick=()=>{const m=Math.floor((START-Date.now())/6e4);box.hidden=m<=0;if(m<=0)return;const v=[Math.floor(m/1440),Math.floor(m/60)%24,m%60],t=[w(v[0],'день','дня','дней'),w(v[1],'час','часа','часов'),w(v[2],'минута','минуты','минут')];c.forEach((e,i)=>{e.firstChild.textContent=v[i];e.lastChild.textContent=t[i]})};tick();setInterval(tick,15e3)}
// кнопка уходит при прокрутке вниз и возвращается при прокрутке вверх, над анкетой её нет
{const bar=$('.bar'),ask=$('#ask');let y=0;addEventListener('scroll',()=>{const n=scrollY;if(Math.abs(n-y)<6)return;bar.classList.toggle('up',n>120&&(n>y||ask.getBoundingClientRect().top<innerHeight*.6));y=n},{passive:true});bar.addEventListener('focusin',()=>bar.classList.remove('up'))}
// режем текст на слова, чтобы они проступали по одному
const split=el=>{let n=0;const go=p=>[...p.childNodes].forEach(c=>{if(c.nodeType===1)return go(c);const f=document.createDocumentFragment();c.textContent.split(/([ \n]+)/).forEach(t=>{if(!t)return;if(/^[ \n]+$/.test(t))return f.append(' ');const s=document.createElement('span');s.className='q';s.style.setProperty('--n',n++);s.textContent=t;f.append(s)});c.replaceWith(f)});go(el)};
$$('.t').forEach(split);const tale=$('.tale');if(!calm)split(tale);const say=[...tale.querySelectorAll('.q')];
const RV=$$('.t,.list li,.grid>div,.num,.toast,.lead,form>.f,form>fieldset,.tel');RV.forEach(e=>e.classList.contains('t')||e.classList.add('r'));
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});RV.forEach(e=>io.observe(e));
// напитки: цвет, уровень, пузырьки
const D={'игристое':['#f0c866',.62,1],'белое':['#e3d98c',.58,0],'красное':['#a8142f',.6,0],'негрони':['#e2491c',.5,0],'лимонад':['#ee8fa6',.62,.7]};
const form=$('#form'),done=$('#done'),F=form.elements,val=n=>F[n].value;
// бокалы
const cv=$('#glass');let G=null;try{G=window.Glass&&window.Glass.glass(cv)}catch{G=null}
const stage=$('.stage');if(!G)stage.remove();
const st={};$$('.st').forEach(e=>st[e.dataset.s]=e);
let W=0,H=0,PAD=0,run=true,mx=0,m0=0;
const words=()=>$$('.w').forEach(e=>G.word(e));
const size=()=>{if(!G)return W=innerWidth;const h=cv.clientHeight,w=cv.clientWidth;if(w===W&&h===H)return;const nw=w!==W;W=w;H=h;PAD=parseFloat(getComputedStyle(document.body).getPropertyValue('--pad'))||0;G.size(W,H,PAD);if(nw&&document.documentElement.classList.contains('gl'))words()};
size();addEventListener('resize',size);
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{m0=e.clientX/innerWidth-.5},{passive:true});
const S={strip:0,tale:0,cnt:0,clink:0,pour:0};
// у каждого раздела свои два бокала: они стоят на своём месте и уезжают вместе с разделом
const gold=D['игристое'],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),pair={};
for(const k in st)pair[k]=[0,1].map(()=>({c:rgb(gold[0]),l:k==='hero'||k==='ask'||k==='pour'?0:gold[1],f:k==='ask'||k==='pour'?0:1,s:0,v:0,r:null}));
const box=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,h:r.height,b:r.bottom,t:r.top}};
const at=(b,dx,dy,r,z=0)=>({x:b.x+dx*b.h,y:b.y+dy*b.h,h:b.h,r,z:z*b.h});
const pose={hero:b=>[at(b,-.29,.03,.14),at(b,.31,-.05,-.2)],
story:b=>{const a=Math.PI*S.tale,c=Math.cos(a),s=Math.sin(a);return[at(b,-.44*c,s*.03,.06+s*.1,s*.5),at(b,.44*c,-s*.03,-.06+s*.1,-s*.6)]},
count:b=>{const t=S.cnt,a=W<900?.58:.72;return[at(b,mix(-a,-.5,t),0,mix(.05,-.13,t)),at(b,mix(a,.5,t),0,mix(-.05,.13,t))]},
ask:b=>[at(b,-.4,0,.03),at(b,.4,0,-.03)],pour:b=>[at(b,-.4,0,.03),at(b,.4,0,-.03)],
end:b=>{const t=S.clink,a=.56;return[at(b,mix(-a,-.462,t),.02,mix(.06,-.2,t)),at(b,mix(a,.462,t),0,mix(-.06,.2,t))]}};
const strip=$('.strip'),row=$('.row'),story=$('.story');
let last=0;
function frame(now){
  const vh=innerHeight,dt=Math.min(50,now-last||16);last=now;const e=calm?1:1-Math.pow(.88,dt/16.7),near=(k,v)=>{S[k]+=(v-S[k])*e;if(Math.abs(v-S[k])<.0004)S[k]=v};
  // сначала читаем, потом пишем
  const sr=story.getBoundingClientRect(),br=strip.getBoundingClientRect(),rw=row.scrollWidth,B={};for(const k in st)B[k]=box(st[k]);
  const p=calm?0:clamp(-sr.top/(sr.height-vh));near('tale',clamp((p-.40)/.46));mx+=(m0-mx)*e*.5;
  if(!calm){const q=p*1.900+.12;say.forEach((el,i)=>{const t=clamp(q*say.length*.92-i*.92,0,1);if(el._t===t)return;el._t=t;el.style.opacity=(.1+.9*t).toFixed(3);el.style.filter=t<1?`blur(${((1-t)*9).toFixed(1)}px)`:'none'});
    if(W>=900){near('strip',clamp((vh-br.top)/(vh+br.height)));if(br.top<vh&&br.bottom>0)row.style.transform=`translate3d(${(-S.strip*(rw-W)).toFixed(1)}px,0,0)`}else if(row.style.transform)row.style.transform=''}
  if(G){
    const yes=form.classList.contains('is-yes'),two=form.classList.contains('is-two'),dr=yes?[val('drink'),two?val('drink2'):'']:['',''],P=[];
    // пока экран закреплён, холст закреплён тоже, в остальное время он прокручивается с текстом
    const sr2=st.ask.getBoundingClientRect(),stuck=!calm&&sr.top<=0&&sr.bottom>=vh||sr2.height>0&&Math.abs(sr2.top-vh*.24)<1;
    stage.classList.toggle('pin-on',stuck);cv.style.transform=`translate3d(0,${stuck?-PAD:scrollY-PAD}px,0)`;
    near('cnt',clamp((vh*.95-B.count.y)/(vh*.6)));near('clink',ease(clamp((vh*.98-B.end.y)/(vh*.44))));
    // на телефоне бокалы появляются над вопросом о напитке, когда он раскрылся целиком
    const open=yes&&B.pour.h>0&&B.pour.b<=st.pour.parentElement.getBoundingClientRect().bottom;if(open)near('pour',1);else S.pour=0;
    for(const k in st){const b=B[k];if(k==='story')b.h=Math.min(b.h*.86,W*(W<900?.56:.32),vh*.42);
      if(b.h<2||b.y+b.h*.75<-PAD||b.y-b.h*.75>vh+PAD||k==='pour'&&!S.pour){pair[k].forEach(g=>g.r=null);continue}
      pose[k](b).forEach((v,i)=>{const g=pair[k][i],own=k==='ask'||k==='pour',d=own?D[dr[i]]:gold,c=d?rgb(d[0]):g.c,q=1-Math.pow(.955,dt/16.7);
        if(calm){g.l=d?d[1]:0;g.f=d?d[2]:0;g.c=c}else{if(d)g.c=g.l<.05?c:g.c.map((a,n)=>a+(c[n]-a)*q*1.300);g.l+=((d?d[1]:0)-g.l)*q;g.f+=((d?d[2]:0)-g.f)*q}
        // лёгкое покачивание, наклон за курсором, жидкость догоняет бокал
        if(!calm){v.r+=Math.sin(now*.0007+i*2.100)*.022+mx*.10*(i?1:.8);v.y+=Math.sin(now*.0009+i*1.700)*v.h*.006}
        const dr2=g.r===null?0:v.r-g.r;g.r=v.r;if(!calm){g.v+=-g.s*.022-g.v*.045-dr2*1.150;g.s=clamp(g.s+g.v,-.32,.32)}
        P.push({...v,s:g.s,c:g.c,l:g.l,f:g.f,o:1,a:k==='pour'?S.pour:1})})}
    G.draw(P.slice(0,6),now)}
  if(run&&(!calm||G))requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{const v=!document.hidden;if(v&&!run){run=true;last=0;requestAnimationFrame(frame)}run=v});
const go=()=>{if(G){words();document.documentElement.classList.add('gl')}requestAnimationFrame(frame)};
Promise.race([document.fonts.load('80px "Great Vibes"','Аы'),new Promise(f=>setTimeout(f,3000))]).then(go,go);
document.fonts.ready.then(()=>G&&words());
// снимки ленты догружаем сразу после первого экрана, чтобы при быстрой прокрутке не было пустых мест
addEventListener('load',()=>$$('.row img').forEach(i=>i.loading='eager'));
// анкета
const come=()=>val('come');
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
  if(c==='не смогу')['drink','drink2','dish','allergy','song','pair'].forEach(k=>d.delete(k));else if(c==='приду')['drink2','pair'].forEach(k=>d.delete(k));
  const btn=form.querySelector('button');btn.disabled=true;$('#e-send').textContent='';
  if(ENDPOINT){try{const x=await fetch(ENDPOINT,{method:'POST',body:d});if(!x.ok)throw 0}catch{btn.disabled=false;$('#e-send').textContent='Ответ не отправился. Проверьте интернет и нажмите кнопку ещё раз, всё заполненное сохранилось.';return}}
  const add=(n,t)=>{const el=document.createElement(n);el.textContent=t;done.append(el)};
  add('h3','Спасибо, '+name.split(/\s+/)[0]);
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Олесе до\u00a020\u00a0ноября.':'Ждём вас в\u00a0субботу, 11\u00a0декабря, к\u00a016:00.');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
}
