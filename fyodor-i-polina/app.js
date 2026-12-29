{
// Куда отправлять ответы гостей. Пусто: сайт работает как пример и ничего не отправляет.
const ENDPOINT='';
const START=new Date('2027-07-10T16:30:00+03:00');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*t*(t*(6*t-15)+10),mix=(a,b,t)=>a+(b-a)*t;
// сколько осталось до церемонии
{const box=$('#left'),c=[...box.children],w=(n,a,b,d)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<11||n%100>14)?b:d;
const tick=()=>{const m=Math.floor((START-Date.now())/6e4);box.hidden=m<=0;if(m<=0)return;const v=[Math.floor(m/1440),Math.floor(m/60)%24,m%60],t=[w(v[0],'день','дня','дней'),w(v[1],'час','часа','часов'),w(v[2],'минута','минуты','минут')];c.forEach((e,i)=>{e.firstChild.textContent=v[i];e.lastChild.textContent=t[i]})};tick();setInterval(tick,15e3)}
// шапка уходит при прокрутке вниз и возвращается при прокрутке вверх
{const bar=$('.bar'),ask=$('#ask');let y=0;addEventListener('scroll',()=>{const n=scrollY;if(Math.abs(n-y)<6)return;const a=ask.getBoundingClientRect().top<innerHeight*.5;// над анкетой кнопка «Ответить» не нужна
bar.classList.toggle('up',n>120&&(n>y||a));bar.classList.toggle('on',n>innerHeight*.6);y=n},{passive:true});bar.addEventListener('focusin',()=>bar.classList.remove('up'))}
// появление
const R=$$('.t,.list li,.two>div,.left,.grid,.ask h2,.lead,form,.tel,.end .cap');R.forEach(e=>e.classList.add('r'));
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});R.forEach(e=>io.observe(e));
Promise.race([document.fonts.load('80px Prata','Ф'),new Promise(f=>setTimeout(f,2000))]).then(()=>$('.names').classList.add('on'),()=>$('.names').classList.add('on'));
// запотевшее стекло: рука его протирает, потом оно снова затягивается, а при прокрутке проясняется целиком
const fog=$('#fog');
{const x=fog.getContext('2d'),im=new Image(),hole=document.createElement('canvas'),hx=hole.getContext('2d'),Q=6;let base=null,W=0,H=0,k=1,gw=0,gh=0,m=null,pic=null,live=false,last=0,px=0,py=0;
// протёртые места лежат отдельной сеткой, а туман каждый раз рисуется заново из чистой картинки: цвет не ломается
const show=()=>{x.globalCompositeOperation='copy';x.drawImage(base,0,0);const d=pic.data;for(let i=0;i<m.length;i++)d[i*4+3]=m[i]*255;hx.putImageData(pic,0,0);x.globalCompositeOperation='destination-out';x.imageSmoothingQuality='high';x.drawImage(hole,0,0,fog.width,fog.height)};
const build=()=>{const r=fog.getBoundingClientRect();if(!r.width||!im.naturalWidth||(r.width===W&&Math.abs(r.height-H)<140))return;W=r.width;H=r.height;k=Math.min(1,1100/Math.max(W,H));fog.width=W*k;fog.height=H*k;base=document.createElement('canvas');base.width=fog.width;base.height=fog.height;
const b=base.getContext('2d'),s=Math.max(base.width/im.naturalWidth,base.height/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s;b.drawImage(im,(base.width-iw)/2,(base.height-ih)*.4,iw,ih);gw=hole.width=Math.ceil(fog.width/Q);gh=hole.height=Math.ceil(fog.height/Q);m=new Float32Array(gw*gh);pic=hx.createImageData(gw,gh);show()};
im.onload=build;im.src='img/fog.webp';addEventListener('resize',build);
const step=t=>{const dt=Math.min(.1,(t-last)/1000);last=t;let left=0;const f=Math.exp(-dt*.34),c=dt*.012;for(let i=0;i<m.length;i++){const v=m[i];if(v){const n=v*f-c;m[i]=n>0?n:0;if(n>left)left=n}}if(scrollY<innerHeight)show();if(left>0)requestAnimationFrame(step);else live=false};
const dab=(X,Y,q)=>{const x0=Math.max(0,Math.floor(X-q)),x1=Math.min(gw-1,Math.ceil(X+q)),y0=Math.max(0,Math.floor(Y-q)),y1=Math.min(gh-1,Math.ceil(Y+q));for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const d=Math.hypot(i-X,j-Y)/q;if(d<1){const u=1-d*d,n=j*gw+i;m[n]+=(1-m[n])*.55*u*u}}};
const wipe=e=>{if(!base||calm||scrollY>innerHeight*.7)return;const r=fog.getBoundingClientRect(),X=(e.clientX-r.left)*k/Q,Y=(e.clientY-r.top)*k/Q,q=(r.width<700?50:80)*k/Q,d=Math.hypot(X-px,Y-py),far=d>q*6,n=far?1:Math.max(1,Math.ceil(d/(q*.3)));
for(let i=1;i<=n;i++)dab(far?X:mix(px,X,i/n),far?Y:mix(py,Y,i/n),q);px=X;py=Y;if(!live){live=true;last=performance.now();requestAnimationFrame(step)}};
$('.hero').addEventListener('pointermove',wipe,{passive:true});$('.hero').addEventListener('touchmove',e=>wipe(e.touches[0]),{passive:true})}
// кольца летят от места к месту, снимки идут навстречу
const tun=$('.tunnel'),ph=$$('.fly img');
// угол, под которым снимок уходит к краю экрана: левый нижний угол занят заголовком
const A=[-28,-152,-88,14,-182,-58,-122,40,-8,-164,-72,26,-136,-38,-104,4,-174,-50],T=[-7,6,-4,8,-9,5,-6,7,-3,9,-8,4,-5,7,-6,3,-9,6],GAP=.34;
const vis=$('#rings');let V=null;try{V=window.Rings&&window.Rings.rings(vis)}catch{V=null}
if(V)document.documentElement.classList.add('gl');else vis.remove();
// снимки готовим по одному, чтобы не дёргать прокрутку
if(V&&!calm)(async()=>{for(let i=0;i<ph.length;i++){try{await ph[i].decode()}catch{continue}await new Promise(f=>setTimeout(f,60));V.photo(ph[i],innerWidth<900?720:1000,i,ph.length)}})();
const nums=$('.nums'),SC=[...$$('.rings')];SC.splice(3,0,nums);
const scenes=SC.map(e=>({s:[...e.querySelectorAll('s')],bow:e.dataset.bow===undefined?.26:+e.dataset.bow}));
const tilt=[[[.5,.75,.1],[1.150,-.35,-.25]],[[.1,.35,0],[.25,-.4,.5]],[[.12,.3,0],[.3,-.25,-.55]],[[.2,.6,.1],[.35,-.5,.45]],[[.5,-.4,.1],[.75,.3,.2]],[[.3,.55,-.1],[.55,-.5,.6]],[[.15,-.55,0],[.4,.35,-.5]],[[.55,.4,.1],[.2,-.45,.4]],[[.32,.62,0],[.28,-.72,.12]]];
let W=0,H=0,sy=scrollY,py=scrollY,tp=-1,spin=0,run=true;
const size=()=>{const h=vis.isConnected?vis.clientHeight:innerHeight;if(innerWidth===W&&h===H)return;W=innerWidth;H=h;V&&V.size(W,H)};size();addEventListener('resize',size);
const cur=[{},{}];
function frame(now){
  const vh=innerHeight,end=document.documentElement.scrollHeight-vh,Y=scrollY,ds=Y-sy,dY=Y-py;py=Y;sy=calm?Y:mix(sy,Y,.14);
  // читаем всё сразу, пишем потом
  const tr=tun.getBoundingClientRect(),pts=V?scenes.map(c=>c.s.map(e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,d:r.width}})):null;
  if(!calm){
    const f=clamp(Y/(vh*.62));fog.style.opacity=(1-f).toFixed(3);
    const goal=clamp(-tr.top/(tr.height-vh),-.2,1.050);tp=tp<-.5?goal:mix(tp,goal,.12);
    if(V){const on=tr.top<vh&&tr.bottom>-40,sm=W<900,cy=tr.top>0?tr.top+vh*(sm?.43:.46):tr.bottom<vh?tr.bottom-vh*(sm?.57:.54):vh*(sm?.43:.46);
      A.forEach((g,i)=>{if(!on)return V.fly(i);
      const z=1.250+i*GAP-(tp+.05)*(A.length*GAP+1.450),s=1/(1+Math.max(z,-.76));// чем ближе, тем больше
      const a=g*Math.PI/180+tp*.5*(i%2?1:-1),r=Math.pow(s,1.120);
      V.fly(i,{s,x:W/2+Math.cos(a)*r*W*(sm?.46:.27),y:cy+Math.sin(a)*r*vh*(sm?.27:.36),w:s*(sm?W*.33:Math.min(W*.165,vh*.29)),r:(T[i]+tp*14*(i%2?1:-1))*Math.PI/180,o:clamp((s-.2)/.42)*clamp((z+.74)/.14)})})}
  }
  if(V){
    if(!calm)spin+=.0032+Math.abs(ds)*.0011*(ds<0?-1:1);
    const out=[0,1].map(i=>{
      let q={...pts[0][i],r:tilt[0][i],free:1,o:1};
      for(let k=1;k<pts.length;k++){const b=pts[k][i],last=k===pts.length-1,low=b.y+Y-end,gap=b.y-pts[k-1][i].y,to=Math.max(vh*.54,low+4),from=Math.max(Math.min(vh*.98,gap+vh*.3),to+vh*.2);
        const t=ease(clamp((from-b.y)/(from-to)*1.080-i*.08));if(t<=0)break;
        const bow=Math.sin(Math.PI*t)*scenes[k].bow*W*(W<900?3.200:1);
        q={x:mix(q.x,b.x,t)+bow,y:mix(q.y,b.y,t),d:mix(q.d,b.d,t),r:[0,1,2].map(n=>mix(q.r[n],tilt[k][i][n],t)),free:last?1-t:1,
          // над анкетой кольца растворяются, над остальным текстом бледнеют
          o:1-clamp(Math.sin(Math.PI*t)*(last?2.400:k>1?.82:0))}}
      return q});
    out.forEach((q,i)=>{const c=cur[i],g=c.x===undefined||calm?1:.16;
      // сдвиг страницы повторяем сразу, плавно догоняем только собственное движение
      c.x=mix(c.x??q.x,q.x,g);c.y=mix((c.y??q.y)-(tr.top<=0&&tr.bottom>=vh?0:dY),q.y,g);c.d=mix(c.d??q.d,q.d,g);c.o=mix(c.o??q.o,q.o,calm?1:.3);
      const w=Math.sin(now*.0007+i*2)*.12*q.free,sp=(i?-1:1)*Math.sin(spin*.5+i*1.300)*.85*q.free;
      Object.assign(c,{rx:mix(c.rx??q.r[0],q.r[0]+w,g),ry:mix(c.ry??q.r[1],q.r[1]+sp,g),rz:mix(c.rz??q.r[2],q.r[2]+w*.6,g),z:0})});
    V.draw(cur)
  }
  if(run)requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{const v=!document.hidden;if(v&&!run){run=true;requestAnimationFrame(frame)}run=v});
requestAnimationFrame(frame);
// анкета
const form=$('#form'),done=$('#done'),come=()=>form.elements.come.value;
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
  if(ENDPOINT){try{const x=await fetch(ENDPOINT,{method:'POST',body:d});if(!x.ok)throw 0}catch{btn.disabled=false;$('#e-send').textContent='Ответ не отправился. Проверьте интернет и нажмите кнопку ещё раз, всё заполненное сохранилось.';return}}
  const add=(n,t)=>{const el=document.createElement(n);el.textContent=t;done.append(el)};
  add('h3','Спасибо, '+name.split(/\s+/)[0]);
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Марине до\u00a01\u00a0июля.':'Ждём вас в\u00a0субботу, 10\u00a0июля, к\u00a015:30.');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
}
