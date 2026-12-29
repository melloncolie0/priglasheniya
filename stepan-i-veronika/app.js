// Куда отправлять ответы гостей. Пусто: форма только показывает, как она работает.
const ENDPOINT='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// первый экран: тёмная картина светлеет и от дома к краям превращается в фотографию того же места
const hero=$('.hero'),pin=$('.pin'),names=$('.names'),topBtn=$('.btn.top'),paint=$('#paint'),photo=$('#photo'),cv=$('#gl'),bgPhoto=$('.photo'),veil=$('.veil');
const FS=`precision highp float;uniform sampler2D A,B;uniform vec2 S,I,M;uniform float P,V,T;varying vec2 q;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float sa=S.x/S.y,ia=I.x/I.y;vec2 k=sa>ia?vec2(1.,ia/sa):vec2(sa/ia,1.);vec2 u=(q-.5)*k*(.965-.035*V)+.5+M*.006;
vec2 a=vec2(q.x*sa,q.y),c=vec2((((I.x>I.y?.575:.45)-.5)/k.x+.5)*sa,((I.x>I.y?.56:.53)-.5)/k.y+.5);
float d=length(a-c)/length(vec2(max(c.x,sa-c.x),.6));
// граница перехода: крупный шум плюс мелкие касания кисти
float f=d*.62+n(a*4.)*.2+n(a*13.)*.11+n(a*38.)*.05,m=smoothstep(f,f+.16,P*1.18),e=m*(1.-m)*4.;
vec3 r=mix(texture2D(A,u,-.6).rgb,texture2D(B,u,-.6).rgb,m)+e*.02;
float g=dot(r,vec3(.3,.59,.11));vec3 z=mix(vec3(g),r,.55)*vec3(.27,.275,.17)+vec3(.118,.127,.062);
z*=1.-.22*smoothstep(.5,1.1,length((q-.5)*vec2(1.1,1.)));
gl_FragColor=vec4(mix(r,z,V),1.);}`;
let gl=null,mip=false,U={},ready=false,sizeKey='',texKey='';
const start=()=>{
  const o={alpha:false,antialias:false,powerPreference:'high-performance'};gl=cv.getContext('webgl2',o)||cv.getContext('webgl',o);if(!gl)return;
  // уменьшенные копии нужны, чтобы листва не рябила на небольших экранах
  mip=!!gl.texStorage2D;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){q=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){if(!gl.isContextLost())console.error(gl.getProgramInfoLog(p));gl=null;return}
  gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
  'A B S I M P V T'.split(' ').forEach(n=>U[n]=gl.getUniformLocation(p,n));gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);
  [0,1].forEach(i=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x))});
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);ready=false;texKey='';sizeKey='';load();
};
const load=async()=>{
  if(!gl)return;const key=paint.currentSrc+photo.currentSrc;if(key===texKey)return;
  try{await Promise.all([paint.decode(),photo.decode()])}catch{return}
  if(!gl||gl.isContextLost()||key!==paint.currentSrc+photo.currentSrc)return;
  [paint,photo].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D)});
  gl.uniform2f(U.I,paint.naturalWidth,paint.naturalHeight);texKey=key;ready=true;dirty=true;
};
let dirty=true;
if(!calm){start();[paint,photo].forEach(i=>i.addEventListener('load',load));
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;document.documentElement.classList.remove('gl')});cv.addEventListener('webglcontextrestored',start)}

// появление заголовков, снимков и текста
if(!calm){
  $$('.side>p,.tx,.cols>div,.days>.btn,.lead,.num').forEach(e=>e.classList.add('fade'));
  const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'99999px 0px -12% 0px',threshold:.08});
  // у спрятанного снимка нет видимой площади, поэтому следим за его местом через обёртку
  $$('h2,.fade,.left').forEach(e=>io.observe(e));
  $$('.ph').forEach(e=>{const m=document.createElement('span');m.className='mark';m.style.cssText='position:absolute;align-self:start;width:1px;height:1px;pointer-events:none';e.before(m);const o=new IntersectionObserver(l=>{if(l[0].isIntersecting||l[0].boundingClientRect.top<0){e.classList.add('in');e.parentElement.classList.add('open');o.disconnect()}},{rootMargin:'99999px 0px -14% 0px'});o.observe(m)});
}
const phs=$$('.ph').map(e=>({e,i:e.querySelector('img')})),dog=$('.dog'),hunt=$('.hunt'),flora=$('.flora'),days=$('.days');
let s=0,mx=0,my=0,tx=0,ty=0,last=0,run=0;
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=.5-e.clientY/innerHeight},{passive:true});
const frame=now=>{
  requestAnimationFrame(frame);const dt=Math.min(50,now-last||16);last=now;const vh=innerHeight,k=1-Math.pow(.88,dt/16.7);
  const hr=hero.getBoundingClientRect(),room=hr.height-pin.offsetHeight,goal=room>0?clamp(-hr.top/room):0;
  if(hr.bottom>0){
    const was=s;s=Math.abs(goal-s)<.0004?goal:s+(goal-s)*k;mx+=(tx-mx)*k*.4;my+=(ty-my)*k*.4;
    const out=ease(clamp((s-.03)/.24)),v=1-ease(clamp((s-.10)/.40)),p=clamp((s-.34)/.54);
    names.style.opacity=1-out;names.style.transform=`translateY(calc(-50% - ${(out*vh*.14).toFixed(1)}px))`;topBtn.style.opacity=1-out;topBtn.style.pointerEvents=names.style.pointerEvents=out>.6?'none':'';
    if(gl&&ready){
      const r=Math.min(devicePixelRatio||1,Math.sqrt(3.6e6/(pin.clientWidth*pin.clientHeight))),w=Math.round(pin.clientWidth*r),h=Math.round(pin.clientHeight*r),key=w+'x'+h;
      if(key!==sizeKey){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);sizeKey=key;dirty=true}
      if(dirty||was!==s||Math.abs(tx-mx)+Math.abs(ty-my)>.0008){gl.uniform2f(U.S,w,h);gl.uniform2f(U.M,mx,my);gl.uniform1f(U.P,p);gl.uniform1f(U.V,v);gl.drawArrays(gl.TRIANGLES,0,3);if(dirty){document.documentElement.classList.add('gl');dirty=false}}
    }else{bgPhoto.style.opacity=ease(p);veil.style.opacity=v*.76}
  }
  for(const {e,i} of phs){const r=e.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)continue;const t=clamp((r.top+r.height)/(vh+r.height));i.style.transform=`translateY(${(-10.700*t).toFixed(2)}%)`}
  // борзая выбегает из-за снимка с палитрой
  const h=hunt.getBoundingClientRect();if(h.bottom>-100&&h.top<vh+100){const g=ease(clamp((vh*.80-h.top)/(vh*.50)));if(getComputedStyle(dog).opacity==='1')run+=(g-run)*k*.45;const gait=Math.sin(run*15)*(1-run)*1.6;dog.style.transform=`translate(${(4-run*(innerWidth<900?44:47)).toFixed(2)}%,${(-Math.abs(gait)*1.500).toFixed(2)}%) rotate(${gait.toFixed(2)}deg)`}
  const d=days.getBoundingClientRect();if(d.bottom>0&&d.top<vh)flora.style.transform=`translateY(${((d.top+d.height/2-vh/2)/(vh+d.height)*-9).toFixed(2)}%)`;
};
if(!calm)requestAnimationFrame(frame);

// сколько осталось до церемонии
const DAY=new Date('2027-08-07T16:00:00+03:00'),cells=$$('.num p'),W=[['день','дня','дней'],['час','часа','часов'],['минута','минуты','минут'],['секунда','секунды','секунд']];
const form3=(n,w)=>w[n%100>10&&n%100<20?2:n%10===1?0:n%10>1&&n%10<5?1:2];
const tick=()=>{const x=Math.max(0,Math.floor((DAY-Date.now())/1000));[Math.floor(x/86400),Math.floor(x/3600)%24,Math.floor(x/60)%60,x%60].forEach((n,i)=>{const [b,t]=cells[i].children;if(b.textContent!==String(n)){b.textContent=n;t.textContent=form3(n,W[i])}})};
tick();setInterval(tick,1000);

// снимки догружаем сразу после первого экрана, чтобы при быстрой прокрутке не было пустых мест
addEventListener('load',()=>$$('img[loading=lazy]').forEach(i=>i.loading='eager'));

// анкета
const form=$('#form'),done=$('#done'),val=n=>form.querySelector(`[name=${n}]:checked`)?.value||'';
const sync=()=>{const c=val('come');form.classList.toggle('is-yes',!!c&&c!=='не смогу');form.classList.toggle('is-two',c==='приедем вдвоём')};
form.addEventListener('change',e=>{if(e.target.name==='come'){sync();$('#e-come').textContent=''}});sync();
const nameErr=t=>{$('#e-name').textContent=t;$('#name').classList.toggle('bad',!!t);$('#name').setAttribute('aria-invalid',!!t)};
$('#name').addEventListener('input',()=>nameErr(''));
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=new FormData(form),name=(d.get('name')||'').trim(),c=val('come');
  nameErr(name?'':'Напишите имя и фамилию, чтобы мы внесли вас в список гостей.');
  $('#e-come').textContent=c?'':'Выберите один из трёх ответов.';
  if(!name||!c){(name?$('#c1'):$('#name')).focus();return}
  if(c==='не смогу')['day','night','drink','dish','allergy','song','pair'].forEach(k=>d.delete(k));else if(c==='приеду')d.delete('pair');
  const btn=form.querySelector('button');btn.disabled=true;$('#e-send').textContent='';
  if(ENDPOINT){try{const x=await fetch(ENDPOINT,{method:'POST',body:d});if(!x.ok)throw 0}catch{btn.disabled=false;$('#e-send').textContent='Ответ не отправился. Проверьте интернет и нажмите кнопку ещё раз, всё заполненное сохранилось.';return}}
  const add=(n,t,k)=>{const el=document.createElement(n);el.textContent=t;if(k)el.className=k;done.append(el)};
  add('h3','Спасибо, '+name.split(/\s+/)[0],'s');
  add('p',c==='не смогу'?'Жаль, что не получится увидеться. Если планы изменятся, позвоните Кате до\u00a020\u00a0июля.':'Ждём вас в\u00a0усадьбе Липки. За\u00a0неделю до\u00a0праздника Катя позвонит и\u00a0напомнит про автобус.');
  if(!ENDPOINT)add('p','Это пример сайта, поэтому ответ никуда не отправлен.');
  form.style.display='none';$('#ask h2').style.display='none';done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
});
