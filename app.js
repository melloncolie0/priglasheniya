const $=s=>document.querySelector(s),rail=$('.rail'),items=[...rail.children],cards=items.map(l=>l.firstElementChild),pics=cards.map(c=>c.firstElementChild),N=items.length;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:900px) and (hover:hover)');
const TG='https://t.me/Brainlook_Production?text=',START=4;
const theme=$('meta[name=theme-color]');
const mod=(a,n)=>((a%n)+n)%n,wrap=d=>mod(d+N/2,N)-N/2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),soft=t=>t*t*(3-2*t);
const rgb=items.map(l=>l.dataset.bg.match(/\w\w/g).map(h=>parseInt(h,16)));

// p: какое приглашение в середине (дробное), v: скорость, goal: куда ряд докатится
const hashAt=items.findIndex(l=>'#'+l.dataset.id===location.hash);
let p=hashAt<0?START:hashAt,v=0,goal=p,now=-1,w=0,pitch=0,hand=null,scrub=null,lean=0,muted=false;
const spring=(x=0,k=170,z=.8)=>({x,v:0,to:x,k,c:2*z*Math.sqrt(k)});
const grab=spring(0,260,.75),tx=spring(0,120,.7),ty=spring(0,120,.7),fan=spring(1,34,.78);
const move=(s,h)=>{s.v+=((s.to-s.x)*s.k-s.v*s.c)*h;s.x+=s.v*h;return Math.abs(s.to-s.x)>.0008||Math.abs(s.v)>.004};

// имена по буквам: при листании старые уезжают вверх, новые приходят снизу
const names=items.map(l=>{const b=document.createElement('b');b.ariaHidden='true';for(const c of l.dataset.name){const i=document.createElement('i');i.textContent=c===' '?'\u00a0':c;b.append(i)}$('.name').append(b);return b});
const dial=$('.dial'),marks=items.map((l,i)=>{const b=document.createElement('button');b.type='button';b.ariaLabel=l.dataset.name;b.append(document.createElement('i'));dial.append(b);b.onclick=()=>{if(!muted)go(i)};return b});

// буквы стоят отдельно, поэтому возвращаем им расстояния, которые шрифт задаёт парам
const kern=()=>names.forEach(b=>{const L=[...b.children].filter(i=>i.tagName==='I'),e=parseFloat(getComputedStyle(b).fontSize),t=document.createElement('span');t.style.cssText='position:absolute;left:0;visibility:hidden;white-space:nowrap;font-kerning:normal';t.textContent=L.map(i=>i.textContent).join('');b.append(t);
  const R=document.createRange(),x=k=>{R.setStart(t.firstChild,k);R.setEnd(t.firstChild,k+1);return R.getBoundingClientRect().left};L.forEach(i=>i.style.marginLeft='');
  const real=L.map((_,k)=>x(k)),wide=L.map(i=>i.getBoundingClientRect().width);t.remove();
  L.forEach((i,k)=>{if(k)i.style.marginLeft=((real[k]-real[k-1]-wide[k-1])/e).toFixed(4)+'em'})});
const size=()=>{w=cards[0].offsetWidth;pitch=w*(innerWidth<900?1.08:1.1);const f=$('.card iframe');if(f)f.style.transform=`scale(${w/390})`};
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
const go=i=>{goal=Math.round(goal);goal+=wrap(i-mod(goal,N));if(calm){p=goal;v=0}wake()};
let raf=0,last=0;

const draw=()=>{const u=fan.x,g=grab.x;
  items.forEach((l,i)=>{const d=wrap(i-p),a=Math.abs(d),s=Math.sign(d),k=soft(Math.min(a,1)),m=Math.max(0,a-1),c=1-k;
    const x=(d*pitch-s*w*(.02*k+.0225*m*Math.min(a,4)))*u*(1+Math.abs(lean)*.006),turn=(-s*(11*k+3*m)-lean*1.5)*u+ty.x*c,sc=(1-.1*k-.035*m)*(1-.035*g);
    l.style.transform=`translate3d(${x.toFixed(2)}px,0,0) perspective(${(w*4.2).toFixed(0)}px) rotateY(${turn.toFixed(3)}deg) rotateX(${(tx.x*c).toFixed(3)}deg) rotateZ(${((1-u)*d*3).toFixed(3)}deg) scale(${sc.toFixed(4)})`;
    l.style.zIndex=20-Math.round(a*2);l.style.opacity=clamp((N/2-a)*3,0,1);
    // имя
    const b=names[i];if(a>=.999){if(b.dataset.on){b.dataset.on='';b.style.visibility='hidden'}}
    else{if(!b.dataset.on){b.dataset.on=1;b.style.visibility='visible'}const t=d>0?1-a:a,n=b.children.length-1;
      [...b.children].forEach((e,j)=>{const q=soft(clamp(t*1.7-.7*j/n,0,1));e.style.transform=`translateY(${((d>0?1-q:-q)*104).toFixed(1)}%)`})}
    const f=marks[i].firstElementChild,h=Math.exp(-a*a*.9);f.style.transform=`scaleY(${(.36+.64*h).toFixed(3)})`;f.style.opacity=(.55+.45*h).toFixed(3)});
  const i=Math.floor(p),t=soft(p-i),A=rgb[mod(i,N)],B=rgb[mod(i+1,N)];C=A.map((c,j)=>c+(B[j]-c)*t),L=(.299*C[0]+.587*C[1]+.114*C[2])/255,q=soft(clamp((L-.52)/.08,0,1));
  // полоска браузера над страницей красится тем же цветом и в том же кадре
  const bg='#'+C.map(c=>Math.round(c).toString(16).padStart(2,'0')).join('');document.body.style.backgroundColor=bg;if(theme.content!==bg)theme.content=bg;document.body.style.color=`rgb(${[251-222*q,248-221*q,243-217*q].map(Math.round)})`;
  const n=mod(Math.round(p),N);if(n!==now)pick(n)};

const tick=t=>{raf=0;const dt=clamp((t-last)/1000,.001,.25);last=t;let busy=false;const p0=p;
  if(hand?.on||scrub){const to=scrub?scrub.p:hand.p0-(hand.x-hand.x0)/pitch;p+=(to-p)*(1-Math.exp(-dt*(hand?.touch?70:26)));v=(p-p0)/dt;busy=true}
  const n=Math.ceil(dt/.006),h=dt/n;for(let j=0;j<n;j++){if(!(hand?.on||scrub)){if(hand)v=0;else{v+=((goal-p)*85-v*15.4)*h;p+=v*h}}
    for(const s of [grab,tx,ty,fan])busy=move(s,h)||busy}
  if(!hand&&!scrub){if(Math.abs(goal-p)>.0004||Math.abs(v)>.002)busy=true;else{p=goal;v=0}}
  lean+=(clamp(v,-5,5)-lean)*(1-Math.exp(-dt*9));if(Math.abs(lean)>.004)busy=true;else lean=0;
  if(film){const y=film.y+(film.to-film.y)*(1-Math.exp(-dt*11));film.y=Math.abs(film.to-y)<.3?film.to:y;film.w.scrollTo({top:film.y,behavior:'instant'});if(film.y!==film.to)busy=true}
  draw();if(busy)wake2();else rest()};
const wake2=()=>raf=requestAnimationFrame(tick);

const pick=n=>{const first=now<0;now=n;const {id,name}=items[n].dataset;
  items.forEach((l,i)=>{l.classList.toggle('now',i===n);cards[i].tabIndex=i===n?0:-1;marks[i].ariaCurrent=i===n?'true':null});
  $('.say').textContent=name;$('#open').href=cards[n].href;$('#order').href=TG+encodeURIComponent(`Здравствуйте, хочу сайт-приглашение как «${name}»`);
  if(!first&&(hand?.touch||scrub?.touch))navigator.vibrate?.(7);still()};
const mark=()=>{try{history.replaceState(null,'','#'+items[now].dataset.id)}catch{}};

// на компьютере средний экран живой: колесо над ним листает само приглашение
let film=null,timer;
const still=()=>{clearTimeout(timer);film=null;document.querySelectorAll('.card iframe').forEach(f=>{f.parentNode.classList.remove('live');setTimeout(()=>f.remove(),600)})};
const rest=()=>{if(started)mark();clearTimeout(timer);timer=setTimeout(()=>live(now),700)};
const live=n=>{if(!wide.matches||calm||n!==now||raf||hand||cards[n].querySelector('iframe'))return;const c=cards[n],f=document.createElement('iframe');
  f.title=items[n].dataset.name;f.tabIndex=-1;f.src=c.getAttribute('href');f.style.transform=`scale(${w/390})`;
  f.onload=()=>{try{const s=f.contentDocument.createElement('style');s.textContent='html{scrollbar-width:none}::-webkit-scrollbar{display:none}';f.contentDocument.head.append(s)}catch{return f.remove()}
    setTimeout(()=>{if(f.isConnected&&n===now){c.classList.add('live');film={w:f.contentWindow,y:0,to:0}}},4200)};
  c.append(f)};

// рука: ряд едет за пальцем или мышью, после броска докатывается и встаёт на ближайшее
rail.addEventListener('mousedown',e=>e.preventDefault());rail.addEventListener('dragstart',e=>e.preventDefault());
rail.addEventListener('pointerdown',e=>{if(e.button||hand)return;muted=false;hand={id:e.pointerId,x0:e.clientX,x:e.clientX,p0:p,from:Math.round(p),touch:e.pointerType!=='mouse',log:[],on:false};grab.to=1;tx.to=ty.to=0;wake()});
addEventListener('pointermove',e=>{
  if(hand&&e.pointerId===hand.id){hand.x=e.clientX;hand.log.push([e.timeStamp,e.clientX]);if(hand.log.length>12)hand.log.shift();
    if(!hand.on&&Math.abs(hand.x-hand.x0)>5){hand.on=true;muted=true;hand.total=hand.x0;hand.x0+=Math.sign(hand.x-hand.x0)*5;rail.classList.add('held');try{rail.setPointerCapture(hand.id)}catch{}}wake()}
  else if(!hand&&!calm&&e.pointerType==='mouse'&&now>=0){const r=cards[now].getBoundingClientRect(),X=(e.clientX-r.x)/r.width*2-1,Y=(e.clientY-r.y)/r.height*2-1,over=Math.abs(X)<1&&Math.abs(Y)<1;
    const nx=over?-Y*3.2:0,ny=over?X*5.5:0;if(nx!==tx.to||ny!==ty.to){tx.to=nx;ty.to=ny;wake()}}});
const drop=e=>{if(!hand||e.pointerId!==hand.id)return;const H=hand;hand=null;grab.to=0;rail.classList.remove('held');
  if(H.on){const old=H.log.find(q=>e.timeStamp-q[0]<90),speed=old&&e.timeStamp>old[0]?-(e.clientX-old[1])/(e.timeStamp-old[0])*1000/pitch:0,dx=e.type==='pointercancel'?0:e.clientX-H.total;
    v=clamp(speed,-14,14);goal=Math.round(p+clamp(v*.2,-3,3));if(goal===H.from&&Math.abs(dx)>36)goal-=Math.sign(dx);if(calm){p=goal;v=0}}
  else goal=Math.round(goal);wake()};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
cards.forEach((c,i)=>c.addEventListener('click',e=>{if(muted){e.preventDefault();muted=false}else if(i!==now){e.preventDefault();go(i)}else mark()}));
$('#open').addEventListener('click',mark);

// шкала: по ней можно вести пальцем
const aim=e=>{const r=dial.getBoundingClientRect(),i=clamp((e.clientX-r.x)/r.width*N-.5,0,N-1);return scrub.base+i};
dial.addEventListener('pointerdown',e=>{if(e.button)return;muted=false;scrub=null;dial.start={x:e.clientX,id:e.pointerId}});
addEventListener('pointermove',e=>{const s=dial.start;if(!s||s.id!==e.pointerId)return;if(!scrub&&Math.abs(e.clientX-s.x)>5){muted=true;scrub={base:Math.round(p)-mod(Math.round(p),N),touch:e.pointerType!=='mouse'}}if(scrub){scrub.p=aim(e);wake()}});
const off=e=>{if(!dial.start)return;dial.start=null;if(scrub){goal=Math.round(scrub.p);scrub=null;setTimeout(()=>muted=false,0);wake()}};
addEventListener('pointerup',off);addEventListener('pointercancel',off);

let roll;rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();goal=clamp(goal+e.deltaX/pitch*.9,p-2.5,p+2.5);clearTimeout(roll);roll=setTimeout(()=>{goal=Math.round(goal);wake()},110);wake();return}
  if(!film||e.ctrlKey||!cards[now].contains(e.target))return;const d=e.deltaY*(e.deltaMode?32:1)*390/w*.9,max=film.w.document.documentElement.scrollHeight-film.w.innerHeight;
  if(d>0?film.to<max-1:film.to>1){e.preventDefault();film.to=clamp(film.to+d,0,max);wake()}},{passive:false});
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowLeft')go(goal-1);else if(e.key==='ArrowRight')go(goal+1);else return;e.preventDefault()});
document.addEventListener('touchstart',()=>{},{passive:true});
addEventListener('resize',()=>{size();wake()});
addEventListener('pageshow',e=>{if(e.persisted){hand=scrub=null;grab.to=0;wake()}});
new IntersectionObserver((a,o)=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.disconnect()}}),{threshold:.25}).observe($('.ask'));

// вход: приглашения лежат стопкой и раскладываются в ряд
let started=false;size();kern();document.fonts.ready.then(()=>{kern();draw()});document.fonts.onloadingdone=()=>{kern();draw()};
if(hashAt>=0||calm){started=true;rail.classList.add('on');rail.style.transition='none';draw();wake()}
else{fan.x=fan.to=0;draw();Promise.race([Promise.all(pics.map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,1800))]).then(()=>{rail.classList.add('on');setTimeout(()=>{fan.to=1;wake();started=true},320)})}
