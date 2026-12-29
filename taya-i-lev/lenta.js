(()=>{
const $=(s,r=document)=>r.querySelector(s),cv=$('canvas'),main=$('main'),names=['.a','.b','.i'].map(s=>$(s)),notes=[$('.when'),$('.where')],stage=$('.st'),hang=$('.hang');
const gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
if(!gl){cv.remove();return}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// первый экран стоит на месте, пока лента проматывается и петля раскрывается вокруг имён
if(!still)document.documentElement.classList.add('pin');
// Путь ленты: раздел, x в долях ширины, y в долях высоты раздела, сдвиг в единицах просвета, высота над бумагой, поворот, ширина.
// Последняя буква «b» у раздела значит бант: x и y считаются от его центра в ширинах ленты.
const HERO_L=[['h',.715,-.18,0,.5,10],['h',.69,.06,0,.5,30],['h',.632,.235,0,.45,66],['h',.515,.33,0,.6,112],['h',.38,.43,0,.8,160],['h',.345,.61,0,.85,196],['h',.445,.765,0,.7,222],['h',.595,.755,0,0,262],['h',.692,.60,0,-.4,298],['h',.63,.45,0,-.4,340],['h',.505,.505,0,-.5,392],['h',.405,.65,0,-.6,400],['h',.325,.83,0,-.1,384],['h',.275,1,0,.3,372]];
const HERO_P=[['h',1.22,.17,0,.1,10],['h',1.02,.235,0,-.2,34],['h',.84,.295,0,-.1,66],['h',.58,.325,0,.6,112],['h',.24,.365,0,.85,160],['h',.07,.47,0,.85,196],['h',.26,.60,0,.7,222],['h',.62,.625,0,.3,262],['h',.97,.52,0,-.3,296],['h',.90,.385,0,-.5,335],['h',.56,.40,0,-.6,385],['h',.32,.525,0,-.7,400],['h',.13,.63,0,-.1,384],['h',0,.71,0,.3,372],['h',-.25,.80,0,.3,366]];
// куда приходит петля первого экрана: x и y в долях экрана
const RING_L=[['H',.44,-.42,0,.3,0],['H',.33,-.2,0,.4,20],['H',.225,-.02,0,.6,45],['H',.125,.14,0,.8,80],['H',.06,.36,0,.8,125],['H',.085,.66,0,.8,175],['H',.27,.885,0,.7,212],['H',.62,.855,0,.4,236],['H',.90,.66,0,0,322],['H',.925,.29,0,-.2,352],['H',.67,.105,0,-.4,385],['H',.33,.145,0,-.6,400],['H',.02,.24,0,-.5,384],['H',-.16,.72,0,0,372]];
const RING_P=[['H',.98,-.34,0,.3,0],['H',.74,-.2,0,.3,20],['H',.50,-.07,0,.4,45],['H',.26,.06,0,.7,85],['H',.09,.20,0,.8,130],['H',.05,.44,0,.8,180],['H',.14,.70,0,.7,222],['H',.46,.825,0,.4,238],['H',.85,.72,0,0,318],['H',.975,.46,0,-.2,348],['H',.80,.25,0,-.4,385],['H',.46,.165,0,-.6,400],['H',.08,.19,0,-.6,384],['H',-.3,.36,0,0,372],['H',-.45,.80,0,.3,366]];
const BOW=[['b',1.9,-3.2,0,.1,720],['b',.7,-1.5,0,0,735,.9],['b',.05,-.25,0,-.3,765,.45],['b',-1.1,.42,0,-.1,775,.8],['b',-2.35,.72,0,.2,765,1],['b',-3,.05,0,.5,790,1],['b',-2.35,-.72,0,.55,820,1],['b',-1.1,-.42,0,.3,810,.8],['b',0,0,0,.25,795,.42],['b',1.1,.42,0,.3,780,.8],['b',2.35,.72,0,.5,765,1],['b',3,.05,0,.6,740,1],['b',2.35,-.72,0,.5,705,1],['b',1.1,-.42,0,.5,715,.8],['b',.1,-.32,0,.8,735,.5],['b',-.28,.12,0,1.1,735,.5],['b',-.35,.7,0,.9,740,.75],['b',-.85,1.6,0,.6,760,1],['b',-1.25,2.65,0,.4,780,1]];
const LAND=[...HERO_L,['v',.2,.14,0,.3,350],['v',.13,.3,0,.4,310],['v',.165,.46,0,.5,270],['v',.22,1,-.92,.6,225],['v',.35,1,-.55,.7,190],['v',.54,1,-.42,.5,150],['v',.74,1,-.5,.3,110],['v',.9,1,-.3,.4,70],
['d',.955,.05,0,.6,30],['d',.95,.22,0,.8,10],['d',.83,.36,0,.8,-20],['d',.63,.40,0,.5,-60],['d',.47,.31,0,-.2,-100],['d',.49,.155,0,-.5,-140],['d',.65,.10,0,-.5,-175],['d',.80,.19,0,-.5,-190],['d',.94,.36,0,0,-205],['d',1.2,.46,0,.3,-215],
['p',1.25,.02,0,.3,-200],['p',1.0,.1,0,.3,-180],['p',.86,.2,0,.5,-150],['p',.80,.34,0,.6,-110],['p',.885,.47,0,.5,-60],['p',.93,1,-1.05,.5,-10],['p',.84,1,-.62,.6,30],['p',.62,1,-.42,.6,70],['p',.38,1,-.5,.4,110],['p',.17,1,-.3,.5,150],
['m',.115,.12,0,.6,185],['m',.17,.34,0,.6,215],['m',.27,.52,0,.5,250],['m',.2,.72,0,.4,300],['m',.03,.86,0,.3,340],['m',-.25,.95,0,.3,360],['c',-.4,.5,0,.3,360],
['w',-.25,0,.12,.3,370],['w',.02,0,.3,.4,390],['w',.24,0,.52,.6,430],['w',.45,0,.62,.6,470],['w',.63,0,.42,.4,510],['w',.79,0,.38,.4,550],['w',.9,.62,0,.6,590],['w',.83,.86,0,.6,620],
['f',.83,.08,0,.5,650],['f',.93,.22,0,.4,680],['f',.87,.4,0,.5,700],['f',.8,.55,0,.5,690],['f',.9,.72,0,.4,670],['f',.97,.88,0,.4,690],['e',.88,.0,0,.4,705],...BOW];
const PORT=[...HERO_P,['v',-.45,.5,0,.3,380],['v',-.2,1,-.92,.3,400],['v',.1,1,-.78,.5,440],['v',.4,1,-.8,.7,490],['v',.76,1,-.74,.8,540],['v',.93,1,-.5,.8,575],['v',.72,1,-.27,.6,610],['v',.4,1,-.33,0,650],['v',.27,1,-.56,-.4,690],['v',.5,1,-.66,-.5,730],['v',.82,1,-.42,-.3,760],['v',1.25,1,-.2,.2,770],
['d',1.45,.5,0,.3,770],['d',1.25,1,-.86,.3,765],['d',.95,1,-.72,.5,740],['d',.62,1,-.62,.7,700],['d',.32,1,-.42,.6,650],['d',.05,1,-.26,.4,600],['d',-.3,1,-.2,.3,580],
['p',-.45,.5,0,.3,580],['p',-.25,1,-.3,.3,590],['p',.05,1,-.3,.4,610],['p',.42,1,-.28,.7,650],['p',.78,1,-.36,.8,690],['p',.92,1,-.6,.7,725],['p',.68,1,-.8,.3,760],['p',.38,1,-.68,-.4,800],['p',.5,1,-.42,-.5,840],['p',.85,1,-.2,-.2,870],['p',1.25,1,-.12,.2,880],
['m',1.45,.5,0,.3,880],['c',1.45,.5,0,.3,880],['w',1.25,0,.2,.3,890],['w',.95,0,.32,.4,910],['w',.6,0,.38,.7,950],['w',.25,0,.52,.8,990],['w',.12,0,.74,.8,1020],['w',.4,0,.84,.6,1050],['w',.72,0,.68,.2,1090],['w',1.25,0,.6,.2,1110],
['f',1.45,.5,0,.3,1110],['e',1.4,.02,0,.3,1100],...BOW.map(p=>{p=[...p];p[5]+=360;return p})];
const TONES=[[.34,.012,.03],[.50,.20,.19],[.085,.030,.018],[.115,.115,.045],[.17,.235,.27]],RED=TONES[0];
const V=23,ROWS=1300,NV=ROWS*V,DENS=20;
const pos=new Float32Array(NV*3),nor=new Float32Array(NV*3),tan=new Float32Array(NV*3),uv=new Float32Array(NV*2),col=new Float32Array(NV*3),idx=new Uint16Array((ROWS-1)*(V-1)*6);
{let k=0;for(let i=0;i<ROWS-1;i++)for(let j=0;j<V-1;j++){const a=i*V+j,b=a+V;idx.set([a,b,a+1,a+1,b,b+1],k);k+=6}}
let W=1,H=1,VH=1,PH=1,dpr=1,R=100,mw=1,mh=1,top=0,cream=[0,0],hero=1,pin=0,off=0,bow=0,lane=null,tones=[];
let A0=[],A1=[],rest=[],cut=0,to=[],kx=null,kf=1,m=0,was=-1,part=false;

const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp int;'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())console.error(gl.getShaderInfoLog(o));return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));['p','n','t','u','c'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
// свет идёт сверху слева, поэтому тень сдвинута вправо и вниз пропорционально высоте
const LIGHT='const vec2 L=vec2(.42,.62);uniform vec2 S;uniform float R;const float ZR=4.;vec2 lp(vec3 q){vec2 a=q.xy+L*(q.z+R*.75);return (a+R*2.)/(S+R*4.);}';
const TAPS='const vec2 P[16]=vec2[](vec2(-.94,-.4),vec2(.95,-.77),vec2(-.09,-.93),vec2(.34,.29),vec2(-.91,.46),vec2(-.81,-.88),vec2(-.38,.28),vec2(.97,.18),vec2(.44,-.41),vec2(.54,-.85),vec2(-.26,-.42),vec2(.79,.19),vec2(-.24,.97),vec2(-.81,.91),vec2(.2,.79),vec2(.14,-.14));uniform sampler2D D;float dz(vec2 a){return (1.-2.*texture(D,vec2(a.x,1.-a.y)).r)*R*ZR;}';
const TRI='const vec2 q[3]=vec2[](vec2(-1,-1),vec2(3,-1),vec2(-1,3));out vec2 c;';
const DS=1536;let pMap,pSh,pPut,pRib,vao,none,up,tD,tA,tK,fD,fA;
function build(){
pMap=prog('in vec3 p;'+LIGHT+'void main(){vec2 a=lp(p);gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,-p.z/(R*ZR),1.);}','out vec4 o;void main(){o=vec4(1);}');
pSh=prog(TRI+'void main(){vec2 a=q[gl_VertexID];c=vec2(a.x+1.,1.-a.y)*.5;gl_Position=vec4(a,0,1);}',LIGHT+TAPS+'in vec2 c;out vec4 o;void main(){vec2 x=c*S;float g=0.;for(int k=0;k<16;k++){for(int j=1;j<4;j++){vec2 d=mat2(.8,.6,-.6,.8)*P[k]*float(j)/3.;float b=dz(lp(vec3(x+d*R*.30,-R*.7)));g+=step(-R*3.5,b);}}o=vec4(g/48.,0,0,1);}');
pPut=prog(TRI+'void main(){vec2 a=q[gl_VertexID];c=(a+1.)*.5;gl_Position=vec4(a,0,1);}','uniform sampler2D A;uniform vec2 Y;in vec2 c;out vec4 o;void main(){float s=texture(A,c).r,y=1.-c.y,m=step(Y.x,y)*step(y,Y.y);float a=s*mix(.60,.34,m);o=vec4(mix(vec3(.06,0.,.012),vec3(.30,.10,.07),m)*a,a);}');
pRib=prog('in vec3 p,n,t,c;in vec2 u;out vec3 q,N,T,B;out vec2 w;uniform float Z;'+LIGHT+'void main(){q=p;N=n;T=t;w=u;B=c;float k=Z/(Z-p.z);vec2 e=S*.5;vec2 a=vec2(e.x+(p.x-e.x)*k,p.y);gl_Position=vec4(a.x/S.x*2.-1.,1.-a.y/S.y*2.,-p.z/(R*ZR),1.);}',
LIGHT+TAPS+`uniform sampler2D K;uniform vec2 PX,O;in vec3 q,N,T,B;in vec2 w;out vec4 o;
float h1(float x){return fract(sin(x*127.1)*43758.5);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float box(vec3 r,vec3 d,vec3 a,vec2 s,float e){float z=dot(r,d);if(z<.05)return 0.;vec3 b=cross(d,a);vec2 v=abs(vec2(dot(r,a),dot(r,b))/z);return smoothstep(s.x+e,s.x-e,v.x)*smoothstep(s.y+e,s.y-e,v.y);}
vec3 env(vec3 r){
 float k=box(r,normalize(vec3(-.62,.62,.48)),normalize(vec3(.7,.7,0.)),vec2(.95,.34),.26);
 float s=box(r,normalize(vec3(.88,.10,.46)),vec3(0,1,0),vec2(1.3,.16),.16);
 float b=box(r,normalize(vec3(-.1,-.86,.5)),vec3(1,0,0),vec2(1.4,.14),.2);
 return vec3(1.,.90,.84)*k*1.5+vec3(1.,.62,.58)*s*.8+vec3(.9,.32,.34)*b*.5+vec3(.05,.012,.018);}
void main(){
 vec2 s=gl_FragCoord.xy/PX;s.y=1.-s.y;
 vec3 n=normalize(N),t=normalize(T);if(n.z<0.)n=-n;
 t=normalize(t-n*dot(t,n));vec3 b=cross(n,t);
 float th=n1(w.y*150.+n1(w.x*.7)*1.5)-.5;n=normalize(n+b*th*.05);
 vec3 view=vec3(0,0,1),e=vec3(0);float W=0.;
 for(int i=-4;i<=4;i++){float x=float(i)/4.;for(int j=-1;j<=1;j++){float g=exp(-2.2*x*x);vec3 h=normalize(n+t*x*.34+b*float(j)*.07);e+=env(reflect(-view,h))*g;W+=g;}}
 e/=W;float nv=max(n.z,0.),fr=.42+.58*pow(1.-nv,3.);
 vec3 l=normalize(vec3(-.5,.62,.75));float df=max(dot(n,l)*.8+.2,0.);
 float mx=max(B.r,max(B.g,B.b));vec3 tint=B/mx*.72+.07;
 vec3 c=B*(df*.62+.07)+e*mix(tint*mix(.55,1.,smoothstep(.03,.3,mx)),mix(tint,vec3(1.),.55),clamp(e.r*.42,0.,1.))*fr;
 c+=tint*vec3(.62,.4,.5)*pow(1.-nv,2.5)*.32;
 float occ=0.;for(int k=0;k<16;k++){float z=dz(lp(q)+P[k]*R*.09/(S+R*4.));occ+=smoothstep(R*.07,R*.16,z-q.z);}
 c*=1.-.62*occ/16.;
 float ls=0.;vec2 ky=vec2(s.x,(s.y*S.y+O.x)/O.y);if(ky.y<1.2)for(int k=0;k<16;k++)ls+=texture(K,ky+(P[k]*R*.07-vec2(.42,.62)*R*.13)/vec2(S.x,O.y)).a;c*=1.-.5*ls/16.;
 float ed=abs(w.y*2.-1.);c*=1.-.28*smoothstep(.925,.94,ed)*smoothstep(.975,.96,ed);
 c=c/(1.+c*.28);o=vec4(pow(max(c,0.),vec3(1./2.2)),1.);}`);
vao=gl.createVertexArray();none=gl.createVertexArray();gl.bindVertexArray(vao);
const buf=(i,a,n)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,0,0);return r=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferSubData(gl.ARRAY_BUFFER,0,a,0,r*V*n)}};
up=[buf(0,pos,3),buf(1,nor,3),buf(2,tan,3),buf(3,uv,2),buf(4,col,3)];
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
const tex=f=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,f);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);return t};
tD=tex(gl.NEAREST);tA=tex(gl.LINEAR);tK=tex(gl.LINEAR);fD=gl.createFramebuffer();fA=gl.createFramebuffer();
gl.bindTexture(gl.TEXTURE_2D,tD);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,DS,DS,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
gl.bindFramebuffer(gl.FRAMEBUFFER,fD);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tD,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
}
build();

// P: точки [x,y,z,поворот,ширина,сглаживание] в координатах страницы
function strip(P,r,color,old){
 const n=P.length-1,Q=n*70,T=[],L=[0],F=P[0].length;
 for(let a=0;a<=Q;a++){const x=a/Q*n,i=Math.min(n-1,Math.floor(x)),f=x-i,g=k=>P[Math.max(0,Math.min(n,k))],A=g(i-1),B=g(i),D=g(i+1),E=g(i+2),o=[];for(let j=0;j<F;j++)o[j]=.5*(2*B[j]+(D[j]-A[j])*f+(2*A[j]-5*B[j]+4*D[j]-E[j])*f*f+(3*B[j]-A[j]-3*D[j]+E[j])*f*f*f);T.push(o);if(a){const q=T[a-1];L.push(L[a-1]+Math.hypot(o[0]-q[0],o[1]-q[1],o[2]-q[2]))}}
 const N=Math.max(8,Math.floor(L[Q]/r*DENS)),m=new Float32Array(N*F);let c=0;
 for(let i=0;i<N;i++){const s=i*r/DENS;while(c<Q-1&&L[c+1]<s)c++;const f=(s-L[c])/(L[c+1]-L[c]||1);for(let j=0;j<F;j++)m[i*F+j]=T[c][j]+(T[c+1][j]-T[c][j])*f}
 // ровная кривизна без уголков
 const Z=new Float64Array(N+1),o2=new Float32Array(N);
 for(let q=0;q<3;q++)for(let o=0;o<5;o++){for(let i=0;i<N;i++)Z[i+1]=Z[i]+m[i*F+o];for(let i=0;i<N;i++){const e=Math.min(Math.round(DENS*m[i*F+5]),i,N-1-i);o2[i]=(Z[i+e+1]-Z[i-e])/(2*e+1)}for(let i=0;i<N;i++)m[i*F+o]=o2[i]}
 const C0=new Float32Array(N*3),T0=new Float32Array(N),G0=new Float32Array(N),far=new Float32Array(N);let y=-1e9;
 for(let i=0;i<N;i++){C0.set([m[i*F],m[i*F+1],m[i*F+2]],i*3);T0[i]=m[i*F+3]*Math.PI/180;G0[i]=m[i*F+4];y=Math.max(y,C0[i*3+1]);far[i]=y}
 const B=Math.ceil(N/11)+2;
 return{r,color,N,B,C0,T0,G0,far,C:new Float32Array(N*3),K:new Float32Array(N*3),o1:new Float32Array(B*3),vel:new Float32Array(B*3),amp:1,free:0,head:old?Math.min(old.head,1):0,hv:0}
}
function size(){
 const r=main.getBoundingClientRect(),sec={};W=r.width;PH=r.height;VH=innerHeight;H=Math.min(PH,Math.ceil(VH*1.36));
 for(const e of document.querySelectorAll('[data-s]')){const q=e.getBoundingClientRect();sec[e.dataset.s]=[q.top-r.top,q.height]}
 hero=stage.offsetHeight;pin=sec.h[1]-hero;off=Math.max(0,Math.min(pin,scrollY));cream=[sec.d[0],sec.c[0]+sec.c[1]];
 const port=W<=VH,U=Math.min(W*.95,VH*.52);
 dpr=Math.min(devicePixelRatio||1,W<700?2.25:W<1700?2:1.5);const cw=Math.round(W*dpr),ch=Math.round(H*dpr);
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;cv.style.width=W+'px';cv.style.height=H+'px'}
 const fs=parseFloat(getComputedStyle(names[0]).fontSize),bl=names.map(e=>e.offsetTop+e.offsetHeight*.5+fs*.31),y0=bl[0],gap=bl[1]-fs*.70-y0;
 R=port?Math.min(W*.185,gap*.235):Math.min(W*.086,hero*.145);
 bow=sec.e[0]+(port?.40:.41)*VH;const br=R*(port?Math.min(1.02,W*.124/R):Math.min(1.12,VH*.138/R)),even=port?.53:.48;
 const sent=$('form').hidden,road=(port?PORT:LAND).filter(p=>!(sent&&!port&&p[0]==='f'&&p[2]>.1&&p[2]<.85));
 const at=([s,x,f,k,z,d,w=1])=>s==='H'?[x*W,f*hero,z*R,d,w,even]:s==='b'?[W*(port?.485:.5)+x*br,bow+f*br,z*R*(port?.8:1),d,w*(port?.78:1),.2]:[x*W,s==='h'?port?y0+(f-.275)/.39*gap*.94:f*hero:sec[s][0]+f*sec[s][1]+k*U,z*R,d,w,s==='e'?.4:even];
 A0=(port?HERO_P:HERO_L).map(at);A1=(port?RING_P:RING_L).map(at);rest=road.slice(A0.length).map(at);cut=rest[5][1];
 // имена сходятся в одну строку, на телефоне в две
 const E=fs,[wa,wb,wi]=names.map(e=>e.offsetWidth),sp=E*.2,k=port?Math.min(W*.745/(wi+sp+wb),hero*.40/(E*1.75)):Math.min(W*.755/(wa+wi+wb+sp*2),hero*.44/(E*.7));
 {const w=(port?wi+sp+wb:wa+wi+wb+sp*2)*k,x=(W-w)/2,c=hero*.5+E*k*.04,row=E*k*.47;
 to=port?[[x,c-row],[x+(wi+sp)*k,c+row],[x,c+row]]:[[x,c],[x+(wa+wi+sp*2)*k,c],[x+(wa+sp)*k,c]];to=to.map(([x,y],i)=>({x:x-names[i].offsetLeft,y:y-names[i].offsetTop-names[i].offsetHeight/2,k}))}
 const old=lane,end=old&&!part&&old.head>=old.N-2;lane=null;part=false;m=aim();weave();if(old)lane.head=end?lane.N-1:Math.min(lane.N-1,headAt(scrollY+VH*.8));
 const q=hang.getBoundingClientRect(),hx=q.left-r.left,hy=q.top-r.top,n=TONES.length,hr=Math.min(q.width/(port?6.4:7.4),R*1.25);
 const seen=tones.map(t=>t.head/t.N);
 tones=TONES.map((c,i)=>{const x=hx+hr*.5+(q.width-hr)*(i/(n-1)),hh=q.height*[.86,1,.78,.94,.84][i],P=[];for(let k=0;k<=6;k++)P.push([x,hy+hh*k/6,hr*.25,[-14,10,-6,16,-12][i]+k*[7,-8,9,-6,8][i],1,.3]);const s=strip(P,hr,c);s.amp=.75;s.hang=1;s.phase=i*1.7;s.head=(seen[i]||0)*s.N;return s});
 mw=Math.ceil(W/5);mh=Math.ceil(H/5);gl.bindTexture(gl.TEXTURE_2D,tA);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,mw,mh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fA);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tA,0);
 // имена отдельной картинкой: от них на ленту падает лёгкая тень
 kx=document.createElement('canvas').getContext('2d');kx.canvas.width=Math.round(W*.5);kx.canvas.height=Math.round(hero*.5);kf=fs;was=-1;pose();
}
const cl=x=>Math.max(0,Math.min(1,x)),soft=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,f)=>a+(b-a)*f;
const aim=()=>pin?cl((scrollY/pin-.02)/.84):0;
// лента по положению сцены: пока экран стоит, пересчитывается только её начало
function weave(){
 const n=A0.length,P=A0.map((a,i)=>{const f=soft(m*1.3-.3*i/(n-1)),b=A1[i];return a.map((v,j)=>mix(v,b[j],f)+(j===1?off:0))}),old=lane,short=scrollY+VH*1.7<cut;
 const q=strip(short?P.concat(rest.slice(0,9)):P.concat(rest),R,RED);
 if(old){q.head=old.head;q.hv=old.hv;q.free=old.free;const l=Math.min(old.o1.length,q.o1.length);q.o1.set(old.o1.subarray(0,l));q.vel.set(old.vel.subarray(0,l));for(const a of['C'])q[a].set(old[a].subarray(0,Math.min(old[a].length,q[a].length)))}
 lane=q;part=short}
// имена и их тень на ленте
function pose(){
 if(m===was)return;was=m;const f=soft(m),x=kx,w=x.canvas.width,h=x.canvas.height;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.font=kf+'px "Lenta Names"';
 names.forEach((e,i)=>{const t=to[i],last=i===2,g=last?1:f,o=last?soft((m-.52)/.4):1,k=mix(1,t.k,g),X=t.x*g,Y=t.y*g+(last?(1-o)*kf*.12:0);
  e.style.transform=m||last?`translate(${X}px,${Y}px) scale(${k})`:'';if(last)e.style.opacity=o;
  x.globalAlpha=o;x.setTransform(k*.5,0,0,k*.5,(e.offsetLeft+X)*.5,(e.offsetTop+e.offsetHeight/2+Y)*.5);x.fillText(e.textContent,0,kf*.31)});
 notes.forEach((e,i)=>{const o=soft(m/.3);e.style.opacity=1-o;e.style.transform=o?`translateY(${(i||W<=VH?1:-1)*o*.8}em)`:''});
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tK);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,x.canvas)}
const headAt=(y,on)=>{let a=0,b=lane.N-1;while(a<b){const c=(a+b+1)>>1;if(lane.far[c]<=y)a=c;else b=c-1}return a};
let pull=0,pv=0,mx=-1e4,my=0,vx=0,vy=0;
function shape(q,i0,i1,row,t){
 const sin=Math.sin,s0=1/DENS,{N,C,C0,K,T0,G0,o1,B}=q,r=q.r,ph=q.phase||0,pl=q.hang?0:pull+m*7,ht=q.head,Y=12,a0=Math.max(0,i0-26),a1=Math.min(N-1,i1+26);
 for(let i=a0;i<=a1;i++){const s=i*s0,a=i*3,g=s-pl+ph,A=q.amp*(q.hang?.25+1.1*i/N:1)+q.free*Math.exp(-Math.max(0,ht-i)*s0/2.2)*2;
  const x=i/11,k=Math.min(B-2,Math.floor(x)),f=x-k,G=n=>Math.max(0,Math.min(B-1,n))*3,f2=f*f,f3=f2*f,c0=(1-f)*(1-f)*(1-f)/6,c1=(3*f3-6*f2+4)/6,c2=(-3*f3+3*f2+3*f+1)/6,c3=f3/6,O=o=>c0*o1[G(k-1)+o]+c1*o1[G(k)+o]+c2*o1[G(k+1)+o]+c3*o1[G(k+2)+o],w=.35+.65*Math.min(1,G0[i]);
  C[a]=C0[a]+O(0)+r*A*w*(.10*sin(g*.62-t*.62)+.035*sin(g*1.5-t*1.1+1));
  C[a+1]=C0[a+1]+O(1)+r*A*w*(q.hang?.02:1)*(.11*sin(g*.5-t*.55+1.3)+.04*sin(g*1.4-t*.9));
  C[a+2]=C0[a+2]+O(2)+r*A*w*.10*sin(g*.8-t*.7+.6)}
 // кривизна оси: в крутом повороте внутренний край собирается, а не заходит сам в себя
 for(let i=a0;i<=a1;i++){const a=Math.max(a0,i-Y)*3,b=Math.min(a1,i+Y)*3,m=i*3,ax=C[m]-C[a],ay=C[m+1]-C[a+1],az=C[m+2]-C[a+2],bx=C[b]-C[m],by=C[b+1]-C[m+1],bz=C[b+2]-C[m+2],p=Math.hypot(ax,ay,az)||1,z=Math.hypot(bx,by,bz)||1,e=(p+z)/2;K[m]=(bx/z-ax/p)/e;K[m+1]=(by/z-ay/p)/e;K[m+2]=(bz/z-az/p)/e}
 const n=i1-i0+1;
 for(let i=i0;i<=i1;i++){const s=i*s0,g=s-pl+ph,a=Math.max(a0,i-1)*3,b=Math.min(a1,i+1)*3;let tx=C[b]-C[a],ty=C[b+1]-C[a+1],tz=C[b+2]-C[a+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
  let bx=-ty,by=tx;l=Math.hypot(bx,by)||1;bx/=l;by/=l;const ux=-by*tz,uy=bx*tz,uz=by*tx-bx*ty,fr=q.free*Math.exp(-Math.max(0,ht-i)*s0/2.2),W=G0[i];
  const th=T0[i]+q.amp*(.24*sin(g*.7-t*.6+.4)+.12*sin(g*1.7-t*.95))+fr*.9*sin(g*.6-t*2.4),c=Math.cos(th),z=sin(th);
  const wx=c*bx+z*ux,wy=c*by+z*uy,wz=z*uz,nx=ty*wz-tz*wy,ny=tz*wx-tx*wz,nz=tx*wy-ty*wx,e=.5+.5*sin(g*.62-t*.5+2),sq=Math.max(0,.74-W)*1.7;
  let kw=0,ks=0;for(let y=-12;y<=12;y+=3){const m=Math.max(a0,Math.min(a1,i+y))*3,h=14-Math.abs(y);kw+=h*(K[m]*wx+K[m+1]*wy+K[m+2]*wz);ks+=h}kw/=ks;
  for(let j=0;j<V;j++){const v=j/(V-1)*2-1,k=((row+i-i0)*V+j)*3;
   const h=r*(.13*sin(g*.8-t*.5+1)*(v*v-.33)+e*(.034*sin(v*4.2+g*.55-t*.6)+.010*sin(v*8-g*.7+t*.7))+.014*v*v*v*sin(g*1.9-t*.9)+sq*.085*sin(v*13+1)),w0=v*r*.5*W*(1-.07*e),u=Math.max(0,w0*kw)/.62,w=w0/Math.pow(1+u*u*u*u,.25);
   pos[k]=C[i*3]+wx*w+nx*h;pos[k+1]=C[i*3+1]+wy*w+ny*h-top;pos[k+2]=C[i*3+2]+wz*w+nz*h;col[k]=q.color[0];col[k+1]=q.color[1];col[k+2]=q.color[2];
   uv[(k/3)*2]=g;uv[(k/3)*2+1]=j/(V-1)}}
 const at=(i,j,o)=>pos[((row+i)*V+j)*3+o];
 for(let i=0;i<n;i++){const A=Math.max(0,i-1),E=Math.min(n-1,i+1);for(let j=0;j<V;j++){const j0=Math.max(0,j-1),j1=Math.min(V-1,j+1),k=((row+i)*V+j)*3;
  const ax=at(E,j,0)-at(A,j,0),ay=-(at(E,j,1)-at(A,j,1)),az=at(E,j,2)-at(A,j,2),bx=at(i,j1,0)-at(i,j0,0),by=-(at(i,j1,1)-at(i,j0,1)),bz=at(i,j1,2)-at(i,j0,2);
  nor[k]=ay*bz-az*by;nor[k+1]=az*bx-ax*bz;nor[k+2]=ax*by-ay*bx;const l=Math.hypot(nor[k],nor[k+1],nor[k+2])||1;nor[k]/=l;nor[k+1]/=l;nor[k+2]/=l;const m=Math.hypot(ax,ay,az)||1;tan[k]=ax/m;tan[k+1]=ay/m;tan[k+2]=az/m}}
 return n}
function wind(q,dt,i0,i1){
 const r=q.r*1.5,lim=q.r*.9,{B,N,C,C0,o1,vel}=q,f=[0,0,0];
 for(let i=0;i<B;i++){const a=i*3,j=Math.min(N-1,i*11);if(j<i0-30||j>i1+30){o1[a]=o1[a+1]=o1[a+2]=vel[a]=vel[a+1]=vel[a+2]=0;continue}
  const m=j*3,p=Math.max(0,i-1)*3,n=Math.min(B-1,i+1)*3,dx=C[m]-mx,dy=C[m+1]-my,g=Math.exp(-(dx*dx+dy*dy)/(r*r))*(q.hang?Math.min(1,i/2):1);
  f[0]=vx*g*9;f[1]=vy*g*(q.hang?1:9);f[2]=Math.hypot(vx,vy)*g*2.5;
  for(let o=0;o<3;o++){const c=o1[p+o]+o1[n+o]-2*o1[a+o];vel[a+o]+=(f[o]-o1[a+o]*(q.hang?14:24)+c*150-vel[a+o]*(q.hang?2.4:3.6))*dt}}
 for(let i=0;i<B*3;i++)o1[i]=Math.max(-lim,Math.min(lim,o1[i]+vel[i]*dt))}
let runs=[],rows=0;
function gather(t,dt){
 runs=[];rows=0;const lo=top-R*1.6,hi=top+H+R*1.6;
 for(const q of[lane,...tones]){let i0=-1,i1=-1;const e=Math.min(q.N-1,Math.floor(q.head));
  for(let i=0;i<=e;i++){const y=q.C0[i*3+1];if(y>lo&&y<hi){if(i0<0)i0=i;i1=i}}
  if(i0<0||i1-i0<2)continue;i1=Math.min(i1,i0+ROWS-rows-1);if(i1-i0<2)continue;
  if(dt)for(let k=0;k<2;k++)wind(q,dt/2,i0,i1);const n=shape(q,i0,i1,rows,t);runs.push([(n-1)*(V-1)*6,rows*(V-1)*12]);rows+=n}
 vx*=Math.exp(-dt*9);vy*=Math.exp(-dt*9)}
let blank=false;
function draw(){
 if(!runs.length){if(!blank){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}blank=true;return}
 blank=false;up.forEach(f=>f(rows));const strips=()=>{for(const[c,o]of runs)gl.drawElements(gl.TRIANGLES,c,gl.UNSIGNED_SHORT,o)};
 const set=p=>{gl.useProgram(p.p);const u=p.u;if(u.S)gl.uniform2f(u.S,W,H);if(u.R)gl.uniform1f(u.R,R);if(u.Z)gl.uniform1f(u.Z,Math.max(W,VH)*1.9);if(u.PX)gl.uniform2f(u.PX,cv.width,cv.height);if(u.O)gl.uniform2f(u.O,top-off,hero);if(u.Y)gl.uniform2f(u.Y,(cream[0]-top)/H,(cream[1]-top)/H);if(u.D)gl.uniform1i(u.D,0);if(u.A)gl.uniform1i(u.A,1);if(u.K)gl.uniform1i(u.K,2)};
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);
 gl.bindVertexArray(vao);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,fD);gl.viewport(0,0,DS,DS);gl.clear(gl.DEPTH_BUFFER_BIT);set(pMap);strips();
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tD);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tK);
 gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(none);gl.bindFramebuffer(gl.FRAMEBUFFER,fA);gl.viewport(0,0,mw,mh);set(pSh);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tA);set(pPut);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);gl.bindVertexArray(vao);set(pRib);strips()}
const place=()=>{const y=scrollY;off=cl(y/(pin||1))*pin;top=Math.round(Math.min(PH-H,off+Math.max(0,y-off-(H-VH)/2)));cv.style.transform=`translateY(${top-off}px)`;return y};
let last=0,sy=0,clock=4,ready=0;
function frame(now){const real=Math.min(.12,Math.max(0,(now-(last||now))/1000)),dt=Math.min(.033,real);last=now;requestAnimationFrame(frame);if(gl.isContextLost())return;
 clock+=dt;const y0=off,y=place(),dy=y-sy;sy=y;
 // сцена первого экрана догоняет прокрутку мягко, без рывков колеса
 const g=aim();m+=(g-m)*(1-Math.exp(-dt*7));if(Math.abs(g-m)<.0006)m=g;if(m!==was||off!==y0||part&&y+VH*1.7>=cut)weave();pose();const z=y-off;pv+=Math.max(-90,Math.min(90,dy))*.006;pull+=pv*dt;pv*=Math.exp(-dt*2.2);
 // конец ленты бежит вперёд вместе с прокруткой, у банта доходит до самого конца
 if(z>VH*.5){const skip=headAt(y+VH*.3);if(lane.head<skip)lane.head=skip}
 const goal=y+VH*.62>bow||y+VH>PH-4?lane.N-1:headAt(y+VH*(1.12-.2*Math.min(1,z/VH*2))),far=Math.max(0,goal-lane.head)/DENS,v=far>.02?Math.min(far*(z<VH*.3?2.6:6),(z<VH*.3?12:34)+Math.max(0,far-22)*3):0;
 lane.hv+=(v-lane.hv)*Math.min(1,dt*4);lane.head=Math.min(Math.max(lane.head,goal),lane.head+lane.hv*DENS*real);if(lane.head>=goal-DENS)ready=1;if(ready&&y<pin+2&&lane.head<goal)lane.head=goal;lane.free+=(Math.min(.5,lane.hv*.045)-lane.free)*Math.min(1,dt*3);
 const hy=hang.getBoundingClientRect().top;if(hy<VH*.78)tones.forEach((q,i)=>{q.wait=(q.wait||0)+dt;if(q.wait>i*.12)q.head+=(q.N-1-q.head)*Math.min(1,dt*2.6)});
 gather(clock,dt);draw()}
const calm=()=>{for(const q of[lane,...tones])q.head=q.N-1;place();gather(4,0);draw()};
let px=-1e4,py=0;
addEventListener('pointermove',e=>{if(px>-9e3){vx+=(e.clientX-px)*3;vy+=(e.clientY-py)*3}px=e.clientX;py=e.clientY;mx=px;my=py+scrollY},{passive:true});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='mouse')px=-1e4});
const re=()=>{size();if(still)calm()};let tm=0,ow=0,oh=0;
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{build();re()});
const go=()=>{size();new ResizeObserver(()=>{const r=main.getBoundingClientRect();if(Math.abs(r.width-ow)<1&&Math.abs(r.height-oh)<1)return;ow=r.width;oh=r.height;clearTimeout(tm);tm=setTimeout(re,ow===W&&oh===PH?0:140)}).observe(main);
 if(still){calm();addEventListener('scroll',()=>{place();gather(4,0);draw()},{passive:true})}else requestAnimationFrame(frame)};
document.fonts.load('100px "Lenta Names"','ТаяЛев').then(go,go);
})();
