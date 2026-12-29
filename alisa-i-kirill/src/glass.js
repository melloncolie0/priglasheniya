import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,LatheGeometry,PlaneGeometry,MeshBasicMaterial,ShaderMaterial,Points,BufferGeometry,Float32BufferAttribute,CatmullRomCurve3,Vector2,Vector3,Color,CanvasTexture,DataTexture,SRGBColorSpace,AdditiveBlending,DoubleSide,BackSide,FrontSide,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping,HalfFloatType,WebGLRenderTarget,NoBlending,NoToneMapping} from 'three';
// тёмная студия с узкими световыми окнами: их отражает стекло
function studio(){const w=1024,h=512,f=new Float32Array(w*h*3).fill(.012),ss=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
const box=(X,Y,bw,bh,c,b)=>{for(let y=Math.max(0,Y-b|0);y<Math.min(h,Y+bh+b);y++)for(let x=Math.max(0,X-b|0);x<Math.min(w,X+bw+b);x++){const k=ss((Math.min(x-X,X+bw-x)+b)/(2*b))*ss((Math.min(y-Y,Y+bh-y)+b)/(2*b)),i=((h-1-y)*w+x)*3;for(let j=0;j<3;j++)f[i+j]=Math.max(f[i+j],c[j]/255*k)}};
box(70,60,34,330,[255,255,255],7);box(150,40,90,150,[143,169,201],36);box(300,70,120,210,[244,248,255],11);box(452,120,16,280,[255,233,207],6);box(560,30,60,120,[200,216,238],22);box(640,80,30,320,[255,255,255],7);box(742,150,130,90,[111,134,168],34);box(905,60,56,290,[238,244,255],10);box(200,420,560,30,[57,68,90],26);
const d=new Uint8Array(w*h*4);for(let i=0;i<w*h;i++){for(let j=0;j<3;j++)d[i*4+j]=f[i*3+j]*255;d[i*4+3]=255}
const t=new DataTexture(d,w,h);t.colorSpace=SRGBColorSpace;t.magFilter=LinearFilter;t.needsUpdate=true;return t}
const curve=(p,n)=>new CatmullRomCurve3(p.map(a=>new Vector3(a[0],a[1],0)),false,'centripetal').getPoints(n).map(v=>new Vector2(Math.max(v.x,0),v.y));
// чаша-креманка: ножка, подошва, тонкая стенка. высота 1.62, ноль у подошвы
const OUT=[[.41,.012],[.405,.026],[.3,.04],[.16,.062],[.075,.11],[.04,.2],[.031,.4],[.03,.62],[.036,.8],[.07,.905],[.17,.975],[.34,1.06],[.49,1.18],[.578,1.33],[.607,1.48],[.612,1.6]];
const IN=[[.6,1.6],[.595,1.48],[.566,1.335],[.48,1.195],[.33,1.078],[.17,1.0],[.06,.965],[0,.96]];
// solid: 1 у ножки и подошвы (сплошное стекло), 0 у тонкой чаши
const lathe=(p,seg)=>{const g=new LatheGeometry(p,seg);g.translate(0,-.8,0);return g};
const outer=()=>lathe([new Vector2(0,0),new Vector2(.4,0),...curve(OUT,110),new Vector2(.609,1.606)],128);
const inner=()=>lathe([new Vector2(.609,1.606),...curve(IN,60)],128);
const drink=()=>lathe(curve(IN.map(p=>[p[0]*.988,p[1]+.004]),46).reverse(),96);
export function glass(canvas){
const R=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});R.toneMapping=NoToneMapping;R.setClearColor(0,0);
const S=new Scene(),C=new PerspectiveCamera(20,1,10,20000);
const env=studio();env.generateMipmaps=true;env.minFilter=LinearMipmapLinearFilter;env.wrapS=RepeatWrapping;
const rt=new WebGLRenderTarget(4,4,{type:HalfFloatType,depthBuffer:true}),px=new Vector2(1,1);
const GO=outer(),GI=inner(),GD=drink();
const VS=`varying vec3 w,n,l;void main(){l=position;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`;
const COM=`uniform sampler2D env,scr;uniform vec2 px;uniform vec3 lv,up,bg;uniform float r,solid,fd;varying vec3 w,n,l;
vec3 E(vec3 d,float b){vec2 u=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);return textureLod(env,u,b).rgb;}
vec3 film(float x){return .5+.5*cos(6.2831*(x*1.6+vec3(0.,.33,.67)));}`;
// дальняя стенка: только блики поверх фона
const far=side=>new ShaderMaterial({uniforms:{env:{value:env},fd:{value:1}},side,blending:AdditiveBlending,premultipliedAlpha:true,depthWrite:false,depthTest:false,vertexShader:VS,fragmentShader:COM+`void main(){vec3 v=normalize(cameraPosition-w),m=normalize(n);if(dot(m,v)<0.)m=-m;float f=1.-dot(m,v);vec3 o=E(reflect(-v,m),1.)*(.03+.5*pow(f,3.))+vec3(.62,.70,.80)*pow(f,7.)*.34;o+=smoothstep(.785,.803,l.y)*(.16+.7*E(reflect(-v,m),2.));o*=mix(vec3(1.),film(f+l.y*.35)*1.700,.22);gl_FragColor=vec4(o*fd,1.);
#include <colorspace_fragment>
gl_FragColor.a=0.;}`});
// ближняя стенка: преломляет всё, что за ней
const near=()=>new ShaderMaterial({uniforms:{env:{value:env},scr:{value:rt.texture},px:{value:px},lv:{value:new Vector3()},up:{value:new Vector3(0,1,0)},bg:{value:new Color('#0e0d0f')},r:{value:1},solid:{value:1},k:{value:1},fd:{value:1}},side:FrontSide,blending:NoBlending,vertexShader:VS,fragmentShader:COM+`uniform float k;void main(){vec3 v=normalize(cameraPosition-w),m=normalize(n);float nv=clamp(dot(m,v),0.,1.),f=1.-nv;
float stem=1.-smoothstep(.02,.2,l.y),wet=k*(1.-smoothstep(-.012,.012,dot(w-lv,up)/r))*(1.-stem);
float A=(.012+.10*pow(f,3.))*(1.-wet)*(1.-stem)+wet*(.075+.20*f*f)*smoothstep(.13,.34,l.y)+stem*(.03+.13*f*f);
vec2 u=gl_FragCoord.xy/px,d=-(viewMatrix*vec4(m,0.)).xy*A*r/px*DPR_;float c=.03+.045*wet+.06*stem+.10*f;
vec3 o=vec3(0.),sw=vec3(0.);for(int i=0;i<9;i++){float t=float(i)/4.-1.;vec3 q=max(vec3(0.),1.-abs(t-vec3(-.55,0.,.55))*1.25);o+=q*texture2D(scr,u+d*(1.+t*c*1.500)).rgb;sw+=q;}o/=sw;
o*=1.-.55*pow(f,4.);
vec3 R=E(reflect(-v,m),.6),T=E(refract(-v,m,.69),2.2);float F=.045+.955*pow(f,4.);
vec3 g=R*F*1.150+T*(pow(f,2.4)*.26*(1.-.62*stem)+stem*.035+.008)+vec3(.72,.80,.90)*pow(f,9.)*.40;
g*=mix(vec3(1.),film(f*1.150+l.y*.4)*1.700,.17);
float rim=smoothstep(.785,.803,l.y);g+=rim*(.10+.8*E(reflect(-v,m),2.));
gl_FragColor=vec4(o+g*fd,1.);
#include <colorspace_fragment>
vec3 q=linearToOutputTexel(vec4(o,1.)).rgb,h=linearToOutputTexel(vec4(g*fd,1.)).rgb;gl_FragColor.rgb+=bg2*solid;gl_FragColor.a=mix(clamp(max(max(q.r,q.g),max(q.b,max(h.r,max(h.g,h.b)))),0.,1.),1.,solid);}`.replace('DPR_','1.').replace('uniform float k;','uniform float k;const vec3 bg2=vec3(.0549,.0510,.0588);')});
const wine=()=>new ShaderMaterial({uniforms:{c:{value:new Color('#e9c66b')},lv:{value:new Vector3()},up:{value:new Vector3(0,1,0)},r:{value:1},k:{value:1}},blending:AdditiveBlending,premultipliedAlpha:true,depthWrite:false,side:DoubleSide,
vertexShader:`varying vec3 w,n;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:`uniform vec3 c,lv,up;uniform float r,k;varying vec3 w,n;void main(){float d=dot(w-lv,up)/r;if(d>0.)discard;vec3 v=normalize(cameraPosition-w),m=normalize(n);float f=1.-abs(dot(m,v));bool back=dot(m,v)*(gl_FrontFacing?1.:1.)<0.;float edge=smoothstep(-.03,0.,d);
vec3 o=back?c*(.27+.34*pow(f,2.)+edge*.40):c*(.25+.80*pow(f,2.6)+edge*.60+.16*smoothstep(-.5,0.,d));gl_FragColor=vec4(o*k,1.);
#include <colorspace_fragment>
gl_FragColor.a=0.;}`});
const gl=[0,1,2,3,4,5].map(i=>{const up=new Vector3(0,1,0),g=new Group(),d=new Mesh(GD,wine()),s=new Mesh(GO,near()),a1=new Mesh(GO,far(BackSide)),a2=new Mesh(GI,far(BackSide));d.renderOrder=5;a1.renderOrder=3;a2.renderOrder=4;s.renderOrder=10+i;d.material.uniforms.up.value=up;s.material.uniforms.up.value=up;s.material.uniforms.lv=d.material.uniforms.lv;s.material.uniforms.r=d.material.uniforms.r;
// пузырьки поднимаются по чаше
const n=46,p=[],q=[];for(let j=0;j<n;j++){const a=j*2.4,rr=Math.sqrt((j*.618)%1)*.42;p.push(Math.cos(a)*rr,0,Math.sin(a)*rr);q.push((j*.377)%1,rr)}
const bg=new BufferGeometry();bg.setAttribute('position',new Float32BufferAttribute(p,3));bg.setAttribute('q',new Float32BufferAttribute(q,2));
const b=new Points(bg,new ShaderMaterial({uniforms:{t:{value:0},s:{value:4},o:{value:1},lv:d.material.uniforms.lv,up:{value:up},c:{value:new Color('#fff3d6')}},blending:AdditiveBlending,premultipliedAlpha:true,depthWrite:false,
vertexShader:`attribute vec2 q;uniform float t,s;uniform vec3 lv,up;varying float a;void main(){float h=fract(q.x+t*(.10+q.x*.08));float y0=.17+q.y*q.y*1.150;vec3 l=vec3(position.x+sin(t*2.+q.x*40.)*.006,mix(y0,.66,h),position.z);vec4 p=modelMatrix*vec4(l,1.);a=dot(p.xyz-lv,up)>0.?0.:smoothstep(0.,.1,h);gl_Position=projectionMatrix*viewMatrix*p;gl_PointSize=s*(.5+q.x);}`,
fragmentShader:`uniform vec3 c;uniform float o;varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5||a<=0.)discard;gl_FragColor=vec4(c*a*o*(.35+.5*smoothstep(.2,.42,d))*(1.-smoothstep(.42,.5,d)),0.);}`}));b.renderOrder=6;b.frustumCulled=false;
g.add(a1,a2,d,b,s);g.rotation.order='XZY';S.add(g);return{g,d,b,s,up,a1,a2}});
const flat=new PlaneGeometry(1,1),words=[];let W=1,H=1,DPR=1,PAD=0,was=true;
const api={size(w,h,pad=0){W=w;H=h;PAD=pad;DPR=Math.min(devicePixelRatio||1,2);R.setPixelRatio(DPR);R.setSize(w,h,false);C.aspect=w/h;C.position.z=h/2/Math.tan(10*Math.PI/180);C.updateProjectionMatrix();rt.setSize(w*DPR,h*DPR);px.set(w*DPR,h*DPR)},
// слово рисуем текстурой, чтобы стекло могло его преломлять
word(el){const cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),r=el.getBoundingClientRect(),pad=fs*.6,k=Math.min(DPR,4096/(r.width+pad*2)),c=document.createElement('canvas');c.width=Math.ceil((r.width+pad*2)*k);c.height=Math.ceil((r.height+pad*2)*k);const x=c.getContext('2d',{willReadFrequently:true});x.scale(k,k);x.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;x.fillStyle=cs.getPropertyValue('--ink').trim()||'#f1ece3';const m=x.measureText(el.textContent),A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent;x.fillText(el.textContent,pad,pad+(r.height-A-D)/2+A);
const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.generateMipmaps=false;t.minFilter=LinearFilter;let o=words.find(q=>q.el===el);if(!o){o={el,m:new Mesh(flat,new MeshBasicMaterial({blending:AdditiveBlending,depthWrite:false,depthTest:false,toneMapped:false}))};o.m.renderOrder=1;S.add(o.m);words.push(o)}else o.m.material.map?.dispose();o.m.material.map=t;o.m.material.needsUpdate=true;o.p=pad;o.w=r.width;o.h=r.height},
draw(p,t){let any=p.length>0;for(const o of words){const r=o.el.getBoundingClientRect(),a=+(o.el.dataset.a??1);o.m.visible=a>0&&r.bottom>-o.p&&r.top<H+o.p;any=any||o.m.visible;if(o.m.visible){o.m.position.set(r.left+r.width/2-W/2,H/2-PAD-r.top-r.height/2,-600);const z=(C.position.z+600)/C.position.z;o.m.position.x*=z;o.m.position.y*=z;o.m.scale.set((o.w+o.p*2)*z,(o.h+o.p*2)*z,1);o.m.material.color.setScalar(a)}}
if(!any&&!was)return;was=any;gl.forEach((q,i)=>{const v=p[i];q.g.visible=!!v;if(!v)return;const h=v.h/1.620;q.g.position.set(v.x-W/2,H/2-PAD-v.y,v.z||0);q.g.scale.setScalar(h);q.g.rotation.set(.2+(v.p||0),0,v.r||0);q.g.updateMatrixWorld();
const sl=v.s||0;q.up.set(Math.sin(sl),Math.cos(sl)*Math.cos(.2),Math.cos(sl)*Math.sin(.2));const u=q.d.material.uniforms;u.c.value.setRGB(v.c[0]/255,v.c[1]/255,v.c[2]/255,SRGBColorSpace);u.r.value=h;const fd=v.a??1;u.k.value=fd;for(const m of[q.s,q.a1,q.a2])m.material.uniforms.fd.value=fd;u.lv.value.set(0,.16+.52*v.l,0).applyMatrix4(q.g.matrixWorld);q.d.visible=v.l>.01;q.s.material.uniforms.k.value=v.l>.01?1:0;q.s.material.uniforms.solid.value=v.o??1;q.b.visible=(v.f||0)>.02&&v.l>.05;q.b.material.uniforms.t.value=t/1000;q.b.material.uniforms.o.value=(v.f||0)*fd;q.b.material.uniforms.s.value=Math.max(1.6,h*.0095)*DPR});
for(const q of gl)q.s.visible=false;R.setRenderTarget(rt);R.clear();R.render(S,C);R.setRenderTarget(null);for(const q of gl)q.s.visible=true;R.render(S,C)}};
// после сброса видеокарты буквы рисуем заново
canvas.addEventListener('webglcontextrestored',()=>words.slice().forEach(o=>api.word(o.el)));return api}
