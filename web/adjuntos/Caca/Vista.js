import*as T from'../../js/lib/Three/three.module.min.js';
import{NP,RA,CL}from'./Fisica.js';
const{sin,cos,PI,abs,min,max,hypot,atan2,exp,sqrt,floor,sign,random:RN}=Math,V3=T.Vector3,Z0=-2.3,Z1=1.25,BS='/web/adjuntos/Caca/',SU=(a,b,k)=>a+(b-a)*k;
const TE={b:[1,0,[.62,.68,.74],1.1],c:[8,7,[.6,.5,.4],1],k:[3,2,[.42,.5,.44],1],p:[10,5,[.5,.55,.62],1],o:[3,4,[.36,.46,.34],1],f:[2,3,[.6,.5,.42],1.05]};
const LC=[[1,.74,.42],[.42,1,.5],[.45,.72,1],[.9,.97,1]];
export const PJ=[
 {e:'💩',n:'Caca',c:[.33,.135,.045],s:[.55,.26,.1],r:.3,t:1,g:[.35,.14,.05]},
 {e:'💧',n:'Agua',c:[.05,.3,.62],s:[.35,.8,1],r:.06,t:2,g:[.3,.6,.9],a:.72},
 {e:'🌋',n:'Lava',c:[.1,.035,.02],s:[1,.36,.06],r:.7,t:3,g:[1,.35,.05]},
 {e:'🟢',n:'Moco',c:[.2,.5,.05],s:[.6,1,.2],r:.1,t:4,g:[.4,.8,.15],a:.84},
 {e:'⚙️',n:'Mercurio',c:[.72,.75,.8],s:[1,1,1],r:.04,t:5,g:[.7,.75,.8]}];
const CO=`precision highp float;precision highp sampler2D;
uniform sampler2D uL,uD;uniform vec2 uW;uniform vec3 uA,uC;uniform vec4 uO[4],uS[3];uniform vec3 uT[3];uniform float uH;
vec3 tono(vec3 c){c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec4 lz(vec2 p){return texture(uL,p/uW);}
vec3 luz(vec3 P,vec3 N,vec3 V,vec3 c,float r,float me,float oc){
 vec4 l=lz(P.xy);vec2 d=texture(uD,P.xy/uW).xy;vec3 D=normalize(vec3(d,.55)),H=normalize(D+V);
 for(int i=0;i<4;i++){vec3 q=uO[i].xyz-P;float m=dot(q,q);oc*=1.-clamp(max(0.,dot(N,q)/sqrt(m))*uO[i].w*uO[i].w/m,0.,.85);}
 float a=l.a*oc,nl=max(dot(N,D),0.),e=exp2(10.*(1.-r)+1.);vec3 f0=mix(vec3(.05),c,me),F=f0+(1.-f0)*pow(1.-max(dot(N,V),0.),5.)*(1.-r);
 vec3 o=c*(1.-me)*(l.rgb*(nl*1.05+.22)*oc+uA*a*(.75+.35*N.y));
 o+=l.rgb*F*pow(max(dot(N,H),0.),e)*(e+8.)*.026*oc;
 for(int i=0;i<3;i++){vec3 q=uS[i].xyz-P;float m=dot(q,q)+.3;vec3 s=q/sqrt(m);float k=uS[i].w/m;o+=uT[i]*k*(c*(1.-me)*max(dot(N,s),0.)+F*pow(max(dot(N,normalize(s+V)),0.),e)*(e+8.)*.04);}
 vec3 R=reflect(-V,N);vec3 rl=lz(P.xy+R.xy*2.6/(.45+abs(R.z))).rgb;o+=(rl*.9+uA*(.5+.5*R.y))*F*(1.-r)*a;return o;}
vec3 niebla(vec3 c,vec3 P){return c+uA*.05*max(0.,-P.z);}`;
const VS=`varying vec3 P,N;varying vec2 U;varying vec4 K;
#ifdef TINTE
attribute vec4 tinte;
#endif
#ifdef RATA
uniform float uF;
#endif
void main(){vec3 p=position,n=normal;K=vec4(1);
#ifdef RATA
float k=clamp(-p.z*8.,0.,1.);p.x+=sin(uF*7.+p.z*30.)*.012*k;p.y+=abs(sin(uF*7.+p.z*14.))*.007*step(p.y,.05);
#endif
#ifdef USE_INSTANCING
mat4 m=modelMatrix*instanceMatrix;
#else
mat4 m=modelMatrix;
#endif
#ifdef TINTE
K=tinte;
#endif
vec4 w=m*vec4(p,1);P=w.xyz;N=mat3(m)*n;U=uv;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=CO+`varying vec3 P,N;varying vec2 U;varying vec4 K;uniform sampler2D uB,uN;uniform vec3 uK;uniform float uR,uM,uG,uE,uX,uAl;
void main(){
 vec3 n=normalize(N),V=normalize(cameraPosition-P);if(!gl_FrontFacing&&uX>.5)n=-n;
 vec4 b=vec4(1);float r=uR,oc=1.;
#ifdef TEX
 b=texture(uB,U);
#endif
#ifdef NOR
 vec3 t=texture(uN,U).rgb;vec2 q=t.xy*2.-1.;r=clamp(t.b*uR,.05,1.);vec3 pa=dFdx(P),pc=dFdy(P);vec2 d=dFdx(U),e=dFdy(U);vec3 T1=cross(pc,n)*d.x+cross(n,pa)*e.x,B1=cross(pc,n)*d.y+cross(n,pa)*e.y;float iv=inversesqrt(max(max(dot(T1,T1),dot(B1,B1)),1e-12));n=normalize(T1*iv*q.x+B1*iv*q.y+n*1.1);
#endif
 vec3 c=b.rgb*uK*K.rgb;float me=uM;
#ifdef MURO
 float s=ns(P.xy*vec2(1.7,.23)+P.z)*ns(P.xy*.6+9.),g=smoothstep(.22,.6,s);c*=mix(1.,.42,g*uG);r=mix(r,.16,g*uG*.8);
 c=mix(c,c*vec3(.55,.8,.38),smoothstep(.45,.8,ns(P.xz*.7+P.y*.4))*uG*smoothstep(.25,.75,N.y+.7*ns(P.xy*1.3)));
 #ifdef FRENTE
 float z=lz(P.xy).a;c*=mix(.12,.9,smoothstep(.0,.5,z));
 #endif
#endif
#ifdef GRIETA
 vec2 v=P.xy+P.z*.7;float g1=1.;for(int i=0;i<3;i++){float w=abs(ns(v*(1.4+float(i))+float(i)*7.)-.5);g1=min(g1,w*(5.+float(i)*3.));}c=mix(c*vec3(1.25,.95,.75),vec3(.01),1.-smoothstep(.08,.3,g1));r=.9;
#endif
#ifdef JABON
 c=mix(vec3(1.,.36,.68),vec3(1.,.62,.84),ns(P.xy*1.5+P.z*2.));vec2 bu=P.xy*2.3+P.z*1.7,bi=floor(bu);float bd=length(fract(bu)-.5-.25*(vec2(hs(bi),hs(bi+7.))-.5));c=mix(c,vec3(1.,.93,.97),smoothstep(.06,.0,abs(bd-.12-.2*hs(bi+3.)))*.8);r=.05;n=normalize(n+.12*vec3(ns(P.xy*9.)-.5,ns(P.yx*9.+3.)-.5,0.));
#endif
 vec3 o=luz(P,n,V,c,r,me,oc)+uK*K.rgb*uE*b.rgb;gl_FragColor=vec4(tono(niebla(o,P)),K.a*uAl);}`;
const PVS=`attribute vec2 loc;varying vec3 P,N;varying vec2 L;void main(){P=(modelMatrix*vec4(position,1)).xyz;N=normal;L=loc;gl_Position=projectionMatrix*viewMatrix*vec4(P,1);}`;
const PFS=CO+`varying vec3 P,N;varying vec2 L;uniform sampler2D uB,uN,uJ;uniform vec3 uK,uZ;uniform vec4 uP;uniform float uR,uQ,uAl,uDa,uTi;uniform int uTp;
void main(){
 vec3 n=normalize(N),V=normalize(cameraPosition-P);float c0=cos(uP.w),s0=sin(uP.w);vec2 u=vec2(L.x*c0+L.y*s0,L.y*c0-L.x*s0);vec2 v=u*.42+.5;
 vec3 t=texture(uN,v).xyz*2.-1.;float me=0.,r=uR,al=uAl,fr=pow(1.-max(dot(n,V),0.),3.);vec3 c=uK,ex=vec3(0);vec2 g=vec2(t.x*c0-t.y*s0,t.x*s0+t.y*c0);
 if(uTp==1){float b=texture(uB,v).g;n=normalize(n+vec3(g*.55,0.));c=mix(uK*.55,uZ,b*b*1.5)*(.85+.3*ns(u*7.));r=mix(.2,.42,ns(u*5.));ex=uZ*lz(P.xy).rgb*fr*.35;}
 else if(uTp==3){vec3 l=texture(uB,v+vec2(uTi*.006,0.)).rgb,e=texture(uJ,v+vec2(uTi*.006,0.)).rgb;n=normalize(n+vec3(g*.9,0.));c=l*.5;ex=e*vec3(3.4,1.5,.7)*(1.1+.35*sin(uTi*2.3+u.x*4.))+vec3(.9,.16,.01)*fr;r=.85;}
 else if(uTp==5){me=1.;c=uK;n=normalize(n+vec3(ns(u*3.+uTi*.3)-.5,ns(u.yx*3.-uTi*.3)-.5,0.)*.16);}
 else{float w=ns(u*4.+uTi*.5);n=normalize(n+vec3(g*.18,0.)+vec3(w-.5,ns(u*4.-uTi*.4+5.)-.5,0.)*(uTp==2?.3:.2));vec3 lo=lz(P.xy-n.xy*.9).rgb;c=mix(uK,uZ,.25*w);ex=uZ*(lo*.34+uA*.35)*(.45+.55*(1.-n.z));al=mix(al,1.,fr);float b=smoothstep(.79,.83,ns(u*6.+vec2(0.,-uTi*.25)));ex+=uZ*b*.12*(lo+uA);}
 if(uQ>0.){c=mix(c,c*.7+.04,uQ);r=mix(r,.8,uQ);n=normalize(mix(n,normalize(n+vec3(g,0.)),uQ));}
 vec3 o=luz(P,n,V,c,r,me,1.)+ex;
 vec3 R=reflect(-V,n);float so=smoothstep(.62,.8,R.y)*smoothstep(.75,.45,abs(R.x+.12));o+=(lz(P.xy).rgb*.5+uA*1.2)*so*(1.-r)*(uTp==5?.9:.34);
 if(uTp==5){float h=R.y*.5+.5;o+=(uA*2.+lz(P.xy+R.xy*3.).rgb)*(smoothstep(.44,.56,h)*.55+.08);}
 o=mix(o,vec3(1.4,.12,.05),uDa*.55);gl_FragColor=vec4(tono(o),al);}`;
const AVS=`varying vec3 P;varying vec2 U;uniform float uH,uY,uO1;void main(){P=(modelMatrix*vec4(position,1)).xyz;U=uv;if(uv.x>.5)P.y+=(sin(P.x*1.3+uH*2.1)+sin(P.x*2.7-uH*1.7+P.z))*.05*uO1;gl_Position=projectionMatrix*viewMatrix*vec4(P,1);}`;
const AFS=CO+`varying vec3 P;varying vec2 U;uniform vec3 uK;uniform float uAl;uniform int uTp;void main(){vec3 V=normalize(cameraPosition-P);float w1=ns(P.xy*vec2(1.2,2.)+vec2(uH*.4,uH*.2)+P.z),w2=ns(P.xz*2.2+vec2(-uH*.5,uH*.3));
 if(U.y>.5){vec3 n=normalize(vec3((w1-.5)*.5,1.,(w2-.5)*.5)),R=reflect(-V,n);float f=.05+.5*pow(1.-max(dot(n,V),0.),4.);vec3 r=lz(P.xy+vec2(R.x*3.,1.4)).rgb;vec3 c=uK*(lz(P.xy+vec2(0.,.4)).rgb*.8+uA)+r*f*mix(vec3(.6),uK*6.,.5)+r*pow(w2,9.)*1.2;gl_FragColor=vec4(tono(c),mix(uAl,.96,f));}
 else{float c=pow(1.-abs(ns(P.xy*1.6+uH*.35)-ns(P.xy*1.6-uH*.3+4.)),9.);vec3 l=lz(P.xy).rgb+uA*1.2;vec3 o=uK*l*(.8+.7*c)+(uTp==1?vec3(.25,.42,.04)*(.35+.5*w1):vec3(0));gl_FragColor=vec4(tono(o),uAl*(.8+.2*w1));}}`;
const GVS=`attribute vec4 dat;attribute vec3 col;varying vec4 C;varying float R;uniform float uPx;uniform sampler2D uL;uniform vec2 uW;uniform vec3 uA;void main(){vec4 m=viewMatrix*vec4(position,1);gl_Position=projectionMatrix*m;gl_PointSize=dat.x*uPx/-m.z;vec3 l=texture(uL,position.xy/uW).rgb*.8+uA;C=vec4(col*mix(l,vec3(1),dat.z),dat.y);R=dat.w;}`;
const GFS=`precision highp float;varying vec4 C;varying float R;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float a=R>.5?pow(1.-d,1.6):smoothstep(1.,.7,d);vec3 c=C.rgb;if(R<.5)c*=.75+.7*max(0.,1.-length(p-vec2(-.3,-.35)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),C.a*a);}`;
const BVS=`varying vec2 U;varying vec3 P;void main(){U=uv;P=(modelMatrix*vec4(position,1)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1);}`;
const CFS=`precision highp float;varying vec2 U;varying vec3 P;uniform float uH;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=P.xy;float y=(p.y-4.)/34.;vec3 c=mix(vec3(1.,.72,.42),vec3(.28,.56,.86),smoothstep(-.05,.75,y));vec2 s=p-vec2(34.,19.);float d=length(s);c+=vec3(1.,.75,.4)*(smoothstep(2.7,2.4,d)+.55*exp(-d*.16));float k=n(p*vec2(.09,.2)+uH*.03)*.6+n(p*vec2(.2,.45)+uH*.05)*.4;c=mix(c,vec3(1.,.95,.9),smoothstep(.52,.8,k)*.75*smoothstep(.1,.5,y));
float a=7.5+3.*sin(p.x*.09+1.)+1.4*sin(p.x*.23),b=5.4+1.8*sin(p.x*.13+3.)+.5*n(vec2(p.x*1.6,1.));c=mix(c,mix(vec3(.3,.45,.42),vec3(.42,.6,.5),y),smoothstep(.15,-.15,p.y-a));c=mix(c,vec3(.13,.3,.12)*(.8+.5*n(p*1.8)),smoothstep(.12,-.12,p.y-b));gl_FragColor=vec4(c,1.);}`;
const HFS=`precision highp float;varying vec2 U;varying vec3 P;uniform vec3 uK;uniform float uE;uniform int uTp;void main(){vec2 p=U*2.-1.;float a=uTp==0?pow(max(0.,1.-length(p)),2.4):smoothstep(1.,0.,abs(p.x)/(.14+.86*(1.-U.y)))*pow(U.y,1.5)*.5;gl_FragColor=vec4(uK*a*uE,1.);}`;

const NOM=['street_rat','plunger','rubber_duck_toy','bleach_bottle','drain_cleaner','barrel_03','industrial_wall_lamp','trashbag','mousetrap','old_tyre','can_rusted'];
export async function MD1(){
  const b=await fetch(BS+'mod.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,M={};
  for(const m of h){const g=new T.BufferGeometry(),q=new Uint16Array(b,o+m.p,m.c*4),p=new Float32Array(m.c*3),k=new Int8Array(b,o+m.q,m.c*4),N=new Float32Array(m.c*3);for(let i=0;i<m.c;i++)for(let j=0;j<3;j++){p[i*3+j]=q[i*4+j]/65535*(m.s[j]??m.s)+m.m[j];N[i*3+j]=k[i*4+j]/127;}
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(b,o+m.u,m.c*2),2));g.setIndex(new T.BufferAttribute(new Uint16Array(b,o+m.i,m.t),1));M[m.n]=g;}
  return M;
}
export function VI1(cv,gl,niv,MO){
  const re=new T.WebGLRenderer({canvas:cv,context:gl,antialias:false});re.outputColorSpace=T.LinearSRGBColorSpace;re.setClearColor(0x020304,1);re.info.autoReset=true;
  const es=new T.Scene(),ca=new T.PerspectiveCamera(38,1,.5,90),TL=new T.TextureLoader(),TX=new Map();let W=1,H=1,es1=1,F=null,L=null,G=null,te='b';
  const an=min(4,re.capabilities.getMaxAnisotropy());
  const tx=(n,s=1)=>{if(TX.has(n))return TX.get(n);const t=TL.load(BS+n+'.webp');t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=an;if(n[0]==='m')t.flipY=false;if(s)t.colorSpace=T.SRGBColorSpace;TX.set(n,t);return t;};
  const vac=()=>{const t=new T.DataTexture(new Uint16Array(8),2,1,T.RGBAFormat,T.HalfFloatType);t.needsUpdate=true;return t;};
  const UC={uL:{value:vac()},uD:{value:vac()},uW:{value:new T.Vector2(1,1)},uA:{value:new V3(.1,.1,.1)},uC:{value:new V3()},uO:{value:[0,1,2,3].map(()=>new T.Vector4(0,-99,0,.1))},uS:{value:[0,1,2].map(()=>new T.Vector4(0,-99,0,0))},uT:{value:[0,1,2].map(()=>new V3())},uH:{value:0}};
  const MT=[];
  const ma=(o={})=>{const d={};if(o.t!=null)d.TEX=1;if(o.n!=null)d.NOR=1;for(const k of o.d||[])d[k]=1;const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,defines:d,transparent:!!o.tr,side:o.s?T.DoubleSide:T.FrontSide,uniforms:{...UC,uB:{value:o.t!=null?tx(o.t):null},uN:{value:o.n!=null?tx(o.n,0):null},uK:{value:new V3(...(o.c||[1,1,1]))},uR:{value:o.r??1},uM:{value:o.m||0},uG:{value:o.g??1},uE:{value:o.e||0},uAl:{value:o.al??1},uX:{value:o.s?1:0},uF:{value:0}}});if(o.n!=null)MT.push(m);m.nor=o.n!=null;return m;};
  const mm={};for(const n of NOM)mm[n]=()=>ma({t:'m_'+n,n:n==='street_rat'||n==='plunger'?'mn_'+n:null,r:n==='rubber_duck_toy'?.25:n==='plunger'?.7:.5});
  const cM={};const mod=(n,e=1)=>{const m=new T.Mesh(MO[n],cM[n]=cM[n]||mm[n]());m.scale.setScalar(e);return m;};
  const GE={c:new T.BoxGeometry(1,1,1),e:new T.SphereGeometry(1,16,12),z:new T.CylinderGeometry(1,1,1,20),q:new T.PlaneGeometry(1,1),k:new T.CapsuleGeometry(.5,1,3,8)};
  const bx=(w,h,d,b=.08)=>{const s=new T.Shape(),x=w/2-b,y=h/2-b;s.moveTo(-x,-h/2);s.lineTo(x,-h/2);s.lineTo(w/2,-y);s.lineTo(w/2,y);s.lineTo(x,h/2);s.lineTo(-x,h/2);s.lineTo(-w/2,y);s.lineTo(-w/2,-y);const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelThickness:b,bevelSize:0,bevelSegments:1,curveSegments:1});g.translate(0,0,-d/2+b);return g;};
  const uvm=(g,k=.4)=>{const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const a=abs(n.getX(i)),b=abs(n.getY(i)),c=abs(n.getZ(i));u[i*2]=(a>b&&a>c?p.getZ(i):p.getX(i))*k+.5;u[i*2+1]=(b>a&&b>c?p.getZ(i):p.getY(i))*k+.5;}g.setAttribute('uv',new T.BufferAttribute(u,2));return g;};
  const MM={caja:ma({t:'t9',n:'n9',c:[1.05,.92,.75]}),metal:ma({t:'t7',n:'n7',c:[1.1,1.05,1],r:.9}),reja:ma({t:'t6',n:'n6',c:[1.2,1.1,1]}),chapa:ma({t:'t5',n:'n5',c:[.8,.85,.9]}),rojo:ma({c:[.75,.06,.03],r:.3}),verde:ma({c:[.05,.55,.12],r:.3,e:.4}),amar:ma({c:[.95,.62,.04],r:.35}),bl:ma({c:[.92,.92,.9],r:.95}),neg:ma({c:[.012,.012,.014],r:.3}),marr:ma({c:[.16,.055,.02],r:.18}),marr2:ma({c:[.3,.12,.04],r:.3}),car:ma({c:[.5,.36,.2],r:.9}),ojo:ma({c:[.95,.95,.95],r:.08}),pup:ma({c:[.01,.008,.008],r:.04}),mosc:ma({c:[.03,.05,.07],r:.18}),mosr:ma({c:[.6,.03,.02],r:.15,e:.3}),ala:ma({c:[.6,.7,.8],r:.1,tr:1,s:1,al:.45}),luz:ma({c:[1,.85,.6],e:2.4}),mai:ma({c:[1,.66,.05],r:.22,e:.16}),cano:ma({t:'t7',n:'n7',c:[.7,.62,.55]}),pvc:ma({c:[.16,.17,.15],r:.5}),pin:ma({c:[.62,.6,.56],r:.25,m:.7}),pelo:ma({c:[.13,.075,.04],r:.75}),gus:ma({c:[.72,.28,.3],r:.18}),oro:ma({c:[1,.72,.15],r:.2,m:.8})};

  const mz=new T.Group();es.add(mz);
  const quita=o=>{o.traverse(x=>{if(x.geometry&&x.geometry.pr)x.geometry.dispose();if(x.material?.pr){x.material.map?.dispose();x.material.dispose();}if(x.isInstancedMesh)x.dispose();});o.removeFromParent();};
  const geo=(p,n,u)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));const q=p.length/12,i=new Uint32Array(q*6);for(let k=0;k<q;k++)i.set([k*4,k*4+1,k*4+2,k*4,k*4+2,k*4+3],k*6);g.setIndex(new T.BufferAttribute(i,1));g.pr=1;return g;};
  const solido=c=>c>0&&c<5;
  const GPI=new T.ConeGeometry(.2,.52,6),Oa=new T.Object3D();let mur=null,lum=null;
  const muros=()=>{
    if(mur)quita(mur);mur=new T.Group();es.add(mur);const w=L.w,h=L.h,g=F.g,B={f:[[],[],[]],m:[[],[],[]],g:[[],[],[]],j:[[],[],[]],a:[[],[],[]]},k=.25,D=Uint8Array.from(L.g,()=>9);
    const pin=[],q=(b,a,n,U)=>{for(const v of a)b[0].push(...v);for(let i=0;i<4;i++)b[1].push(...n);b[2].push(...U);};
    const co=[];for(let i=0;i<w*h;i++)if(!solido(F.G[i])){D[i]=0;co.push(i);}for(let z=0;z<co.length;z++){const i=co[z],x=i%w,y=i/w|0,d=D[i]+1;if(d>5)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<w&&Y<h&&D[X+Y*w]>d){D[X+Y*w]=d;co.push(X+Y*w);}}}
    for(let y=-3;y<h+3;y++)for(let x=-3;x<w+3;x++){
      const en=x>=0&&y>=0&&x<w&&y<h,c=g(x,y),d=en?D[x+y*w]:9;
      if(solido(c)){if(d>5)continue;const b=c===2?B.g:c===3?B.j:B.f,s=c===2?B.g:c===3?B.j:B.m;if(c===4)for(const[a,e,r]of[[0,1,0],[0,-1,PI],[1,0,-PI/2],[-1,0,PI/2]])if(!solido(g(x+a,y+e))&&g(x+a,y+e)<6)for(let i=0;i<2;i++)for(let j=0;j<3;j++)pin.push([x+.5+a*.72+(a?0:i*.5-.25),y+.5+e*.72+(a?i*.5-.25:0),Z0+.65+j*1.1,r]);
        q(b,[[x,y,Z1],[x+1,y,Z1],[x+1,y+1,Z1],[x,y+1,Z1]],[0,0,1],[x*k,y*k,(x+1)*k,y*k,(x+1)*k,(y+1)*k,x*k,(y+1)*k]);
        if(!solido(g(x,y+1)))q(s,[[x,y+1,Z1],[x+1,y+1,Z1],[x+1,y+1,Z0],[x,y+1,Z0]],[0,1,0],[x*k,0,(x+1)*k,0,(x+1)*k,.9,x*k,.9]);
        if(!solido(g(x,y-1)))q(s,[[x,y,Z0],[x+1,y,Z0],[x+1,y,Z1],[x,y,Z1]],[0,-1,0],[x*k,0,(x+1)*k,0,(x+1)*k,.9,x*k,.9]);
        if(!solido(g(x+1,y)))q(s,[[x+1,y,Z1],[x+1,y,Z0],[x+1,y+1,Z0],[x+1,y+1,Z1]],[1,0,0],[0,y*k,.9,y*k,.9,(y+1)*k,0,(y+1)*k]);
        if(!solido(g(x-1,y)))q(s,[[x,y,Z0],[x,y,Z1],[x,y+1,Z1],[x,y+1,Z0]],[-1,0,0],[0,y*k,.9,y*k,.9,(y+1)*k,0,(y+1)*k]);
      }else{
        if(!L.cielo)q(B.a,[[x,y,Z0],[x+1,y,Z0],[x+1,y+1,Z0],[x,y+1,Z0]],[0,0,1],[x*k,y*k,(x+1)*k,y*k,(x+1)*k,(y+1)*k,x*k,(y+1)*k]);
        if(c>5){const s=.7071,t=c>9?c-4:c,ja=c>9,S=t===6||t===8,a=S?y:y+1,b=S?y+1:y,up=t<8,z=up?[Z1,Z0]:[Z0,Z1];q(ja?B.j:B.m,[[x,a,z[0]],[x+1,b,z[0]],[x+1,b,z[1]],[x,a,z[1]]],[(t===6||t===9)?-s:s,up?s:-s,0],[x*k,0,(x+1)*k,0,(x+1)*k,.9,x*k,.9]);const v=t===6?[[x,y,Z1],[x+1,y,Z1],[x+1,y+1,Z1],[x,y,Z1]]:t===7?[[x,y,Z1],[x+1,y,Z1],[x,y+1,Z1],[x,y+1,Z1]]:t===8?[[x,y,Z1],[x+1,y+1,Z1],[x,y+1,Z1],[x,y+1,Z1]]:[[x+1,y,Z1],[x+1,y+1,Z1],[x,y+1,Z1],[x,y+1,Z1]];q(ja?B.j:B.f,v,[0,0,1],v.flatMap(p=>[p[0]*k,p[1]*k]));}
      }
    }
    for(const z in B)if(B[z][0].length){const m=new T.Mesh(geo(...B[z]),G[z]);m.frustumCulled=false;mur.add(m);}
    if(pin.length){const m=new T.InstancedMesh(GPI,MM.pin,pin.length);m.frustumCulled=false;pin.forEach(([a,b,c,r],i)=>{Oa.position.set(a,b,c);Oa.rotation.set(0,0,r);Oa.scale.set(1,1,1);Oa.updateMatrix();m.setMatrixAt(i,Oa.matrix);});mur.add(m);}
  };
  const luces=(x0=0,x1=1e9,y0=0,y1=1e9)=>{
    const R=niv>1?4:3,w=L.w*R,h=L.h*R;if(!lum||lum.w!==w||lum.h!==h){lum={w,h,a:new Uint16Array(w*h*4).fill(0),b:new Uint16Array(w*h*4).fill(0)};for(const[k,n]of[['uL','a'],['uD','b']]){UC[k].value.dispose();const t=new T.DataTexture(lum[n],w,h,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;UC[k].value=t;}UC.uW.value.set(L.w,L.h);}
    const hf=T.DataUtils.toHalfFloat,S=new Float32Array(L.w*L.h);for(let i=0;i<S.length;i++)S[i]=solido(F.G[i])?1:0;const so=(x,y)=>x<0||y<0||x>=L.w||y>=L.h?1:S[(x|0)+(y|0)*L.w];
    const sb=(x,y)=>{x-=.5;y-=.5;const i=floor(x),j=floor(y),u=x-i,v=y-j;return SU(SU(so(i,j),so(i+1,j),u),SU(so(i,j+1),so(i+1,j+1),u),v);};
    for(let j=max(0,floor(y0*R));j<min(h,y1*R);j++)for(let i=max(0,floor(x0*R));i<min(w,x1*R);i++){
      const x=(i+.5)/R,y=(j+.5)/R;let r=0,g=0,b=0,dx=0,dy=0,s=0;
      for(const[lx,ly,f,c]of L.lu){const X=lx-x,Y=ly-y,d=hypot(X,Y);if(d>15)continue;let m=0;const n=max(1,d*2|0);for(let k=0;k<n;k++){const t=(k+.5)/n;m+=so(x+X*t,y+Y*t);if(m>9)break;}
        const v=f*2.6*exp(-.72*m*d/n)/(1+d*d*.085)*(1-d/15);if(v<.002)continue;const C=LC[c];r+=v*C[0];g+=v*C[1];b+=v*C[2];dx+=X/(d+.6)*v;dy+=Y/(d+.6)*v;s+=v;}
      const o=(i+j*w)*4,q=s||1;let a=0;for(const[u,v]of[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7],[1.4,1.2],[-1.4,1.2],[1.4,-1.2],[-1.4,-1.2]])a+=1-sb(x+u,y+v);a/=9;
      lum.a[o]=hf(r);lum.a[o+1]=hf(g);lum.a[o+2]=hf(b);lum.a[o+3]=hf(min(1,a*1.25));lum.b[o]=hf(dx/q);lum.b[o+1]=hf(dy/q);
    }
    UC.uL.value.needsUpdate=UC.uD.value.needsUpdate=true;
  };
  const sig=(t,w=512,h=192,f=44)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';const l=t.split('\n');x.font=`700 ${f}px system-ui,"Fluent Emoji Color",sans-serif`;l.forEach((s,i)=>{x.lineWidth=9;x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.7)';const y=h/2+(i-(l.length-1)/2)*f*1.2;x.strokeText(s,w/2,y,w-14);x.fillStyle='#ffe9b8';x.fillText(s,w/2,y,w-14);});const m=new T.CanvasTexture(c);m.colorSpace=T.NoColorSpace;return m;};
  const cart=(t,x,y,w,z=Z0+1.05,h=192,f=44)=>{const m=new T.Mesh(GE.q,new T.MeshBasicMaterial({map:sig(t,512,h,f),transparent:true,depthWrite:false}));m.material.pr=1;m.scale.set(w,w*h/512,1);m.position.set(x,y,z);return m;};
  const halo=(x,y,z,s,c,e=1,tp=0)=>{const m=new T.Mesh(GE.q,new T.ShaderMaterial({vertexShader:BVS,fragmentShader:HFS,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uK:{value:new V3(...c)},uE:{value:e},uTp:{value:tp}}}));m.material.pr=1;m.position.set(x,y,z);m.scale.set(s,tp?s*1.25:s,1);return m;};

  const MAX=420,gp=new Float32Array(MAX*3),gd=new Float32Array(MAX*4),gc=new Float32Array(MAX*3),PA=[],gg=new T.BufferGeometry();for(const[n,a,k]of[['position',gp,3],['dat',gd,4],['col',gc,3]])gg.setAttribute(n,new T.BufferAttribute(a,k).setUsage(T.DynamicDrawUsage));
  const gm=new T.Points(gg,new T.ShaderMaterial({vertexShader:GVS,fragmentShader:GFS,transparent:true,depthWrite:false,uniforms:{...UC,uPx:{value:600}}}));gm.frustumCulled=false;gm.renderOrder=6;es.add(gm);
  const pt=(x,y,z,vx,vy,vz,s,v,c,o={})=>{if(PA.length>=(niv?MAX:170))PA.shift();PA.push({x,y,z,vx,vy,vz,s,v,v0:v,c,g:o.g??18,h:o.h||0,l:o.l||0,a:o.a??1,k:o.k||0,f:o.f||0});};
  const chor=(x,y,n,v,c,o={})=>{n=niv?n:n>>1;for(let i=0;i<n;i++){const a=RN()*2*PI,q=v*(.35+RN()*.8);pt(x+cos(a)*.4,y+sin(a)*.3,RN()*.9-.1,cos(a)*q,sin(a)*q+v*.4,(RN()-.35)*v*.4,(o.s||.16)*(.5+RN()),(o.v||.7)*(.6+RN()*.6),c,o);}};

  const NC=56,NR=9,NV0=NC*NR+1;
  const cuerpo=(k,yo)=>{
    const p=PJ[k]||PJ[0],g=new T.BufferGeometry(),P=new Float32Array(NV0*3),N=new Float32Array(NV0*3),Q=new Float32Array(NV0*2),I=[];
    for(let r=0;r<NR-1;r++)for(let i=0;i<NC;i++){const j=(i+1)%NC,a=r*NC+i,b=r*NC+j;I.push(a,b,b+NC,a,b+NC,a+NC);}for(let i=0;i<NC;i++)I.push((NR-1)*NC+i,(NR-1)*NC+(i+1)%NC,NV0-1);
    g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(N,3).setUsage(T.DynamicDrawUsage));g.setAttribute('loc',new T.BufferAttribute(Q,2).setUsage(T.DynamicDrawUsage));g.setIndex(I);g.pr=1;
    const al=yo?p.a||1:.5,m=new T.ShaderMaterial({vertexShader:PVS,fragmentShader:PFS,transparent:al<1,uniforms:{...UC,uB:{value:tx(p.t===3?'lava':'barro')},uJ:{value:p.t===3?tx('lavae'):null},uN:{value:tx('barron',0)},uK:{value:new V3(...p.c)},uZ:{value:new V3(...p.s)},uP:{value:new T.Vector4()},uR:{value:p.r},uQ:{value:0},uAl:{value:al},uDa:{value:0},uTi:UC.uH,uTp:{value:p.t}}});
    const o=new T.Group(),me=new T.Mesh(g,m);me.frustumCulled=false;me.renderOrder=yo?4:3;o.add(me);
    const oj=[-1,1].map(s=>{const e=new T.Group(),a=new T.Mesh(GE.e,MM.ojo),b=new T.Mesh(GE.e,MM.pup),c=new T.Mesh(GE.e,MM.luz);a.scale.set(.2,.24,.12);b.scale.set(.1,.125,.06);b.position.z=.09;c.scale.setScalar(.03);c.position.set(-.035,.05,.155);e.add(a,b,c);e.renderOrder=5;for(const q of[a,b,c])q.renderOrder=5;o.add(e);return e;});
    const bo=new T.Mesh(new T.TorusGeometry(.17,.035,6,14,PI),MM.pup);bo.geometry.pr=1;bo.rotation.z=PI;bo.renderOrder=5;o.add(bo);es.add(o);
    return{k,p,o,me,m,P,N,Q,g,oj,bo,mx:0,my:0,pa:0,du:0,pu:0,ux:0,uy:1,CX:new Float64Array(NC),CY:new Float64Array(NC)};
  };
  const forma=(C,X,Y,x,y,E,dt)=>{
    const cx=C.CX,cy=C.CY,P=C.P,N=C.N,Q=C.Q,tp=C.p.t,en=E.e==='d'?1:0;C.du+=(en-C.du)*min(1,dt*12);
    const k=min(1,dt*7);C.ux+=((E.sue?E.nx:0)-C.ux)*k;C.uy+=((E.sue?E.ny:1)-C.uy)*k;const ul=hypot(C.ux,C.uy)||1,ux=C.ux/ul,uy=C.uy/ul;
    let li=tp===1?.62:tp===2?.34:0;if(li&&F){let q=0;for(;q<1.7;q+=.17){const a=x+ux*(q+.55),b=y+uy*(q+.55);if(solido(F.g(floor(a),floor(b))))break;}li*=CL((q-.55)/1.1,0,1);if(E.e==='r')li*=.5;}C.pu+=(li-C.pu)*k;
    for(let i=0;i<NC;i++){const t=i/NC*NP,j=floor(t),f=t-j,a=(j+NP-1)%NP,b=j%NP,c=(j+1)%NP,d=(j+2)%NP,f2=f*f,f3=f2*f,A=(1-3*f+3*f2-f3)/6,B=(4-6*f2+3*f3)/6,D=(1+3*f+3*f2-3*f3)/6,G=f3/6;let u=(X[a]*A+X[b]*B+X[c]*D+X[d]*G-x)*1.035,v=(Y[a]*A+Y[b]*B+Y[c]*D+Y[d]*G-y)*1.035;
      const r=hypot(u,v)||1,q=max(0,(u*ux+v*uy)/r);if(C.pu>.01){const z=q**9*C.pu*(1-.25*C.du);u+=ux*z;v+=uy*z;const w=(u*ux+v*uy);if(tp===1){const an=1-.1*C.pu*smooth(w)+.07*sin(w*9-1)*min(1,C.pu*2);const lx=u-ux*w,ly=v-uy*w;u=ux*w+lx*an;v=uy*w+ly*an;}}
      cx[i]=u;cy[i]=v;}
    let ar=0;for(let i=0;i<NC;i++){const j=(i+1)%NC;ar+=cx[i]*cy[j]-cx[j]*cy[i];}const R=sqrt(abs(ar)/2/PI)*.92;
    for(let r=0;r<NR;r++){const s=cos(r/NR*PI/2),z=sin(r/NR*PI/2)*R;for(let i=0;i<NC;i++){const o=(r*NC+i),u=cx[i]*s,v=cy[i]*s;let zz=z;if(tp===1){const w=u*ux+v*uy;zz*=1+.1*sin(w*9-1)*C.pu*1.6;}P[o*3]=x+u;P[o*3+1]=y+v;P[o*3+2]=zz;Q[o*2]=u;Q[o*2+1]=v;}}
    P[NV0*3-3]=x;P[NV0*3-2]=y;P[NV0*3-1]=R;Q[NV0*2-2]=Q[NV0*2-1]=0;
    for(let r=0;r<NR;r++)for(let i=0;i<NC;i++){const o=r*NC+i,a=(r*NC+(i+1)%NC)*3,b=(r*NC+(i+NC-1)%NC)*3,c=(r<NR-1?o+NC:NV0-1)*3,d=(r?o-NC:o)*3;const ax=P[a]-P[b],ay=P[a+1]-P[b+1],az=P[a+2]-P[b+2],bx=P[c]-P[d],by=P[c+1]-P[d+1],bz=P[c+2]-P[d+2];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const l=hypot(nx,ny,nz)||1;N[o*3]=nx/l;N[o*3+1]=ny/l;N[o*3+2]=nz/l;}
    N[NV0*3-3]=N[NV0*3-2]=0;N[NV0*3-1]=1;for(const n of['position','normal','loc'])C.g.attributes[n].needsUpdate=true;
    C.m.uniforms.uP.value.set(x,y,0,E.th||0);C.m.uniforms.uQ.value=C.du;C.m.uniforms.uDa.value=max(0,(C.da=(C.da||0)-dt*3));
    const tx0=CL(E.vx*.05+(E.mira||1)*.13,-.3,.3),ty0=CL(E.vy*.03,-.22,.25);C.mx+=(tx0-C.mx)*min(1,dt*9);C.my+=(ty0-C.my)*min(1,dt*9);C.pa-=dt;if(C.pa<-.14)C.pa=1.5+RN()*4;
    let x0=9,x1=-9,y0=9,y1=-9;for(let i=0;i<NC;i++){x0=min(x0,cx[i]);x1=max(x1,cx[i]);y0=min(y0,cy[i]);y1=max(y1,cy[i]);}const aw=min(1.15,(x1-x0)/1.6),ah=min(1.15,(y1-y0)/1.6),ox=(x0+x1)/2*.4,oy=(y0+y1)/2*.4,ce=E.mu?1:0,q=min(1,aw,ah)*.4+.6*min(aw,ah);
    C.oj.forEach((e,i)=>{const s=i?1:-1;e.position.set(x+ox+C.mx+s*.25*aw,y+oy+.17*ah+C.my,R*.93-abs(C.mx)*.1);e.scale.set(q,q*(C.pa<0||ce?.12:E.e==='d'?.72:1),q);e.children[1].position.set(CL(E.vx*.012+(E.mira||1)*.03,-.08,.08),CL(E.vy*.008,-.07,.07),.09);e.children[2].position.set(e.children[1].position.x-.035,e.children[1].position.y+.05,.155);});
    C.bo.position.set(x+ox+C.mx*1.05,y+oy-.13*ah+C.my,R*.99);C.bo.scale.set(q*(E.e==='d'?.7:1),q*(E.e==='d'?.12:E.mu?-.6:.75),1);
  },smooth=w=>CL((w+.2)/1.2,0,1);

  const cuca=()=>{const g=new T.Group(),a=new T.Mesh(GE.e,MM.marr),b=new T.Mesh(GE.e,MM.marr2),c=new T.Mesh(GE.e,MM.marr);a.scale.set(.62,.22,.36);b.scale.set(.2,.17,.24);b.position.set(.58,-.02,0);c.scale.set(.5,.14,.05);c.position.set(-.08,.12,0);g.add(a,b,c);g.p=[];for(let i=0;i<6;i++){const l=new T.Mesh(GE.k,MM.marr2),s=i%2?1:-1;l.scale.set(.05,.24,.05);l.position.set((floor(i/2)-1)*.3,-.18,s*.33);l.rotation.x=s*-.9;l.s=s;g.add(l);g.p.push(l);}for(const s of[-1,1]){const l=new T.Mesh(GE.k,MM.marr2);l.scale.set(.025,.42,.025);l.position.set(.98,.2,s*.13);l.rotation.z=-1;l.rotation.x=s*.3;g.add(l);const e=new T.Mesh(GE.e,MM.ojo);e.scale.setScalar(.07);e.position.set(.68,.08,s*.13);g.add(e);const p=new T.Mesh(GE.e,MM.pup);p.scale.setScalar(.04);p.position.set(.73,.09,s*.15);g.add(p);}return g;};
  const mosca=()=>{const g=new T.Group(),a=new T.Mesh(GE.e,MM.mosc),b=new T.Mesh(GE.e,MM.mosc);a.scale.set(.32,.22,.22);a.rotation.z=.25;b.scale.setScalar(.17);b.position.set(.33,.03,0);g.add(a,b);for(const s of[-1,1]){const e=new T.Mesh(GE.e,MM.mosr);e.scale.set(.1,.13,.1);e.position.set(.4,.07,s*.12);g.add(e);}g.p=[-1,1].map(s=>{const w=new T.Mesh(GE.e,MM.ala);w.scale.set(.18,.015,.38);w.geometry=GE.e;w.s=s;w.position.set(-.05,.2,s*.36);w.renderOrder=5;g.add(w);return w;});for(let i=0;i<4;i++){const l=new T.Mesh(GE.k,MM.mosc);l.scale.set(.025,.12,.025);l.position.set(-.12+(i>>1)*.24,-.24,i%2?.12:-.12);g.add(l);}return g;};
  const ani=[],ejY=new V3(0,1,0);
  const pon=o=>{
    let m=null,f=null;const A=(...a)=>{m=new T.Group();m.add(...a);return m;},P1=(g,t,s,p)=>{const x=new T.Mesh(g,t);s&&x.scale.set(...s);p&&x.position.set(...p);return x;},pg=(g,t)=>{g.pr=1;return new T.Mesh(g,t);};
    const sig=()=>{m.position.set(o.x,o.y,m.position.z);m.rotation.z=o.a||0;};
    if(o.k==='caja'){A(pg(uvm(bx(o.w,o.h,min(2.2,o.w)),.55),MM.caja));for(const s of[-1,1]){m.add(P1(GE.c,MM.metal,[o.w+.04,.12,min(2.2,o.w)+.04],[0,s*o.h*.37,0]));}f=sig;}
    else if(o.k==='colg'||o.k==='carro'){A(pg(uvm(bx(o.w,o.h,2.4),.5),MM.caja));for(const s of[-1,1])m.add(P1(GE.c,MM.metal,[.18,o.h+.06,2.46],[s*(o.w/2-.2),0,0]));f=sig;}
    else if(o.k==='gira'||o.k==='noria'){A(pg(uvm(bx(o.w,o.h,2.6),.4),MM.reja));for(const s of[-1,1])m.add(P1(GE.c,MM.amar,[.3,o.h+.05,2.65],[s*(o.w/2-.16),0,0]));const z=P1(GE.z,MM.metal,[.5,2.9,.5]);z.rotation.x=PI/2;m.add(z);f=sig;}
    else if(o.k==='rueda2'){const b=mod('old_tyre',2);const g=new T.Group();g.add(b);for(const z of[-.9,.9]){const c=b.clone();c.position.z=z;g.add(c);}b.visible=false;A(g);f=sig;}
    else if(o.k==='pelota'){A(P1(GE.e,MM.bl,[.95,.95,.95]));for(let i=0;i<12;i++){const a=i*2.4,y=1-(i+.5)/6,r=sqrt(max(0,1-y*y));m.add(P1(GE.e,MM.neg,[.24,.24,.24],[cos(a)*r*.78,y*.78,sin(a)*r*.78]));}f=sig;}
    else if(o.k==='barril'){const b=mod('barrel_03',2.26);b.position.y=-1.05;A(b);f=sig;}
    else if(o.k==='rueda'){const b=mod('old_tyre',3);A(b);f=sig;}
    else if(o.k==='puerta'){A(pg(uvm(bx(o.w,o.h,2.6),.35),MM.metal));for(const y of[-.35,.35])m.add(P1(GE.c,MM.amar,[o.w+.05,.16,2.65],[0,y*o.h,0]));f=sig;}
    else if(o.k==='lanza'){const r=P1(GE.z,MM.pvc,[.3,3,.3],[0,-1.7,0]);A(pg(uvm(bx(o.w,o.h,2.6),.4),MM.metal),P1(GE.c,MM.rojo,[o.w*.8,.14,2],[0,o.h/2,0]),r);f=sig;}
    else if(o.k==='plat'){A(pg(uvm(bx(o.w,o.h,2.8),.4),MM.reja),P1(GE.c,MM.amar,[o.w+.04,.1,2.84],[0,.28,0]));f=sig;}
    else if(o.k==='pison'){A(pg(uvm(bx(o.w,.8,2.8),.4),MM.metal));m.children[0].position.y=-o.h/2+.4;m.add(P1(GE.c,MM.amar,[o.w+.06,.14,2.86],[0,-o.h/2+.75,0]),P1(GE.z,MM.pvc,[.32,o.h,.32],[0,.5,0]));f=sig;}
    else if(o.k==='boton'){const b=P1(GE.c,o.p>1?MM.rojo:MM.amar,[1.6,.36,1.4],[0,.2,0]);A(b,P1(GE.c,MM.metal,[2,.14,1.8],[0,.05,0]));m.position.set(o.x,o.y,0);m.rotation.z=-(o.r||0)*PI/2;f=()=>{b.position.y=.24-o.ap*.18;b.material=o.on?MM.verde:o.p>1?MM.rojo:MM.amar;};}
    else if(o.k==='trampa'){const b=mod('mousetrap',1);MO.mousetrap.computeBoundingBox();const q=MO.mousetrap.boundingBox,s=q.getSize(new V3()),e=2.2/max(s.x,s.z);b.scale.setScalar(e);b.rotation.y=s.z>s.x?PI/2:0;b.position.y=-q.min.y*e;A(b);m.position.set(o.x,o.y,0);f=()=>{b.rotation.z=o.ce>1.2?(1.4-o.ce)*3:0;};}
    else if(o.k==='papel'){const a=P1(GE.z,MM.bl,[.62,.95,.62],[0,.48,0]),b=P1(GE.z,MM.car,[.24,.97,.24],[0,.48,0]),c=P1(GE.c,MM.bl,[.03,.7,.94],[.61,.4,0]);c.rotation.x=0;c.scale.set(.03,.6,.6);A(a,b,c);m.position.set(o.x,o.y,-.5);const h=halo(0,.6,.7,3.4,[.4,1,.5],0);m.add(h);f=dt=>{h.material.uniforms.uE.value=o.on?.42:.12;m.scale.y=1+(o.on&&(o.zz=(o.zz||1)-dt*2)>0?sin(o.zz*12)*.18*o.zz:0);};}
    else if(o.k==='pato'){const b=mod('rubber_duck_toy',1);MO.rubber_duck_toy.computeBoundingBox();const q=MO.rubber_duck_toy.boundingBox,s=q.getSize(new V3()),e=.95/s.y;b.scale.setScalar(e);b.position.y=-q.min.y*e;const g=new T.Group();g.add(b);A(g,halo(0,.5,.9,2.4,[1,.8,.2],.35));f=()=>{m.visible=!o.no;m.position.set(o.x,o.y+.12+sin(UC.uH.value*2.4)*.1,.2);g.rotation.y=UC.uH.value*1.4;};}
    else if(o.k==='salida'){const a=pg(new T.TorusGeometry(1.25,.24,10,28),MM.metal),b=pg(new T.CircleGeometry(1.2,28),MM.neg);uvm(a.geometry,.5);if(o.a)a.material=MM.oro;A(a,b,halo(0,0,.2,4.6,o.a?[1,.8,.2]:[.5,1,.65],.55));m.position.set(o.x,o.y+1.4,Z0+.3);f=()=>{if(RN()<.25)pt(o.x+(RN()-.5)*2,o.y+1.4+(RN()-.5)*2,Z0+.6,0,.4,.8,.08,1,[.4,1,.55],{g:-.5,l:1,h:1});};}
    else if(o.k==='vapor'){const a=P1(GE.z,MM.metal,[o.w*.42,.3,1.1],[0,.12,0]);A(a);m.position.set(o.x,o.y-o.h/2,0);let n=0;f=dt=>{n+=dt*(o.on?niv?38:18:3);while(n>1){n--;pt(o.x+(RN()-.5)*o.w*.6,o.y-o.h/2+.3,RN()-.6,(RN()-.5)*1.4,o.on?10+RN()*6:1.5,0,o.on?1.3:.5,o.on?1.1:.8,[.8,.85,.9],{g:-1,h:1,a:.24,k:1.8});}};}
    else if(o.k==='gotera'){A(P1(GE.z,MM.cano,[.3,.5,.3],[0,.1,0]));m.position.set(o.x,o.y,0);const p=[0,1,2,3].map(()=>{const g=P1(GE.e,gotM,[.16,.24,.16]);g.renderOrder=5;mz.add(g);return g;});f=()=>p.forEach((g,i)=>{const q=o.g[i];g.visible=!!q;if(q)g.position.set(q.x,q.y,0);});}
    else return;
    m.userData.o=o;mz.add(m);if(f){f(0);ani.push({f,o,m});}
  };
  const gotM=ma({c:[.5,.75,.12],r:.05,e:.45});
  const bicho=e=>{
    let m,f;
    if(e.t==='cuca'){m=cuca();f=dt=>{m.position.set(e.x,e.y+.02,.1);m.rotation.y=e.d>0?0:PI;m.p.forEach((l,i)=>{l.rotation.z=sin(e.an*7+i*2.1)*.6;});if(e.mu){m.position.y-=.2;m.scale.set(1.15,max(.12,m.scale.y-dt*6),1.15);}};}
    else if(e.t==='mosca'){m=mosca();f=dt=>{if(e.mu){e.vy=(e.vy||0)-20*dt;e.y+=e.vy*dt;m.rotation.z+=dt*9;}m.position.set(e.x,e.y,.2);m.rotation.y=atan2(-.35,e.vx||1)*1+(e.vx<0?0:0);m.rotation.y=e.vx<0?PI-.35:.35;m.p.forEach(w=>{w.rotation.x=w.s*sin(UC.uH.value*70+(w.s>0?0:0))*.7;});};}
    else if(e.t==='rata'){m=new T.Group();const mt=ma({t:'m_street_rat',n:'mn_street_rat',d:['RATA'],r:.7,c:[2.5,2.1,1.9]}),b=new T.Mesh(MO.street_rat,mt);b.scale.setScalar(1);MO.street_rat.computeBoundingBox();const q=MO.street_rat.boundingBox,s=3.5/(q.max.z-q.min.z);b.scale.setScalar(s);b.position.set(0,-q.min.y*s-.45,0);m.add(b);const es=new T.Group();for(let i=0;i<3;i++){const x=new T.Mesh(GE.e,MM.amar);x.scale.setScalar(.09);x.position.set(cos(i*2.1)*.5,0,sin(i*2.1)*.5);es.add(x);}es.position.set(0,1.15,1);m.add(es);let gi=e.d*PI/2;
      f=dt=>{gi+=(e.d*PI/2-gi)*min(1,dt*10);m.position.set(e.x,e.y,0);m.rotation.y=gi;mt.uniforms.uF.value=e.an*1.5+UC.uH.value*.3;es.visible=e.st==='mareo'&&!e.mu;es.rotation.y+=dt*5;const c=e.st==='avisa'?.35:0;b.rotation.x=-c+(e.v>3?sin(e.an*3)*.07:0);mt.uniforms.uE.value=e.gol>.3?.5:0;if(e.mu){m.scale.set(1.2,max(.1,m.scale.y-dt*5),1.2);m.position.y-=.2;}};}
    else if(e.t==='pelusa'){m=new T.Group();const g=new T.SphereGeometry(1,24,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),a=atan2(p.getZ(i),p.getX(i)),k=.86+.34*((sin(a*7+y*9)*43758.5)%1+1)%.34;p.setXYZ(i,p.getX(i)*k,y*k,p.getZ(i)*k);}g.computeVertexNormals();g.pr=1;const b=new T.Mesh(g,MM.pelo),q=new T.Group();q.add(b);const N=e.jefe?46:22;for(let i=0;i<N;i++){const h=new T.Mesh(GPI,MM.pelo),y=1-(i+.5)*2/N,a=i*2.4,r=sqrt(1-y*y);h.position.set(cos(a)*r,y,sin(a)*r);h.quaternion.setFromUnitVectors(ejY,h.position.clone().normalize());h.scale.set(.55,.9,.55);q.add(h);}m.add(q);m.scale.setScalar(e.r);
      const o1=[-1,1].map(k=>{const o=new T.Group(),a=new T.Mesh(GE.e,MM.ojo),p=new T.Mesh(GE.e,MM.pup);a.scale.set(.24,.28,.16);p.scale.set(.11,.13,.08);p.position.z=.13;o.add(a,p);o.position.set(k*.33,.22,.95);o.p=p;const c=new T.Mesh(GE.c,MM.neg);c.scale.set(.42,.09,.12);c.position.set(0,.27,.1);c.rotation.z=-k*.45;o.add(c);m.add(o);return o;}),h=halo(0,0,1.3,4,[1,.2,.1],0);m.add(h);
      f=dt=>{m.position.set(e.x,e.y,0);q.rotation.z=e.an;const j=F.j;for(const o of o1){o.p.position.x=CL((j.x-e.x)*.03,-.09,.09);o.p.position.y=CL((j.y-e.y)*.03,-.1,.1);}h.material.uniforms.uE.value=e.go>0?e.go:0;if(e.mu)m.scale.y=max(.05,m.scale.y-dt*4);};}
    else if(e.t==='lombriz'){m=new T.Group();const a=-(e.r||0)*PI/2,g=new T.Group(),S=[...Array(8)].map((_,i)=>{const s=new T.Mesh(GE.e,MM.gus);s.scale.setScalar(.42-(i>5?(i-5)*.05:0));g.add(s);return s;}),ho=new T.Mesh(GE.z,MM.neg);ho.scale.set(.62,.05,.62);m.add(ho,g);const o1=[-1,1].map(k=>{const o=new T.Mesh(GE.e,MM.ojo),p=new T.Mesh(GE.e,MM.pup);o.scale.setScalar(.12);p.scale.setScalar(.07);g.add(o,p);return[o,p,k];});m.rotation.z=a;
      f=dt=>{m.position.set(e.x,e.y,0);const l=(e.l||2.4)*e.k,t=UC.uH.value;g.visible=e.k>.02;S.forEach((s,i)=>{const u=i/7;s.position.set(sin(t*5+i*.8)*.13*u*e.k,l*u-.35,0);});const q=S[7].position;for(const[o,p,k]of o1){o.position.set(q.x+k*.13,q.y+.08,.26);p.position.set(q.x+k*.13,q.y+.08,.34);}if(e.mu)m.scale.y=max(.05,m.scale.y-dt*4);};}
    else if(e.t==='jefe'){m=new T.Group();MO.plunger.computeBoundingBox();const q=MO.plunger.boundingBox,s=5.4/(q.max.y-q.min.y),b=mod('plunger',s);b.position.y=-q.min.y*s;const g=new T.Group();g.add(b);m.add(g);const o1=[-1,1].map(k=>{const o=new T.Group(),a=new T.Mesh(GE.e,MM.ojo),p=new T.Mesh(GE.e,MM.pup),c=new T.Mesh(GE.c,MM.neg);a.scale.set(.34,.4,.2);p.scale.set(.15,.18,.1);p.position.z=.15;c.scale.set(.6,.13,.16);c.position.set(0,.36,.12);c.rotation.z=-k*.42;o.add(a,p,c);o.position.set(k*.42,1.25,1.3);g.add(o);o.p=p;return o;}),h=halo(0,.4,1.6,7,[1,.2,.1],0);m.add(h);const ll=[...Array(10)].map(()=>{const x=new T.Mesh(GE.e,gotM);x.scale.set(.16,.26,.16);mz.add(x);return x;});let ap=1;
      f=dt=>{m.position.set(e.x,e.y,0);const t=e.st==='pegada'?.86+sin(UC.uH.value*22)*.03:e.st==='alza'?1.12:e.st==='chupa'?1.06+sin(UC.uH.value*40)*.02:1;ap+=(t-ap)*min(1,dt*16);g.scale.set(2-ap,ap,2-ap);g.rotation.z=e.st==='sigue'?sin(UC.uH.value*5)*.07:e.st==='pegada'?sin(UC.uH.value*18)*.05:e.a?min(1.5,e.a):0;h.material.uniforms.uE.value=e.go>0?1.3*e.go:e.st==='alza'?.7:0;m.visible=!e.mu;const p=F.j;for(const o of o1){o.p.position.x=CL((p.x-e.x)*.05,-.13,.13);o.p.position.y=CL((p.y-e.y-1)*.05,-.15,.15);}ll.forEach((x,i)=>{const q=e.ll[i];x.visible=!!q;if(q)x.position.set(q.x,q.y,0);});
        if(e.st==='chupa'&&RN()<.7){const s=RN()<.5?-1:1,d=2+RN()*6;pt(e.x+s*d,e.y-.5+RN()*2.5,.3,-s*(9+d),0,0,.1,.4,[.7,.75,.6],{g:0,h:1,a:.6});}};}
    mz.add(m);ani.push({f,o:e,m,mu:0});return m;
  };
  let CMa=null,CMg=null;const maiz=l=>{CMg=CMg||(()=>{const g=new T.SphereGeometry(.24,10,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)*(y<0?1+y*1.9:1));p.setZ(i,p.getZ(i)*.7);p.setY(i,y*1.25);}g.computeVertexNormals();return g;})();CMa=new T.InstancedMesh(CMg,MM.mai,max(1,l.length));CMa.frustumCulled=false;CMa.l=l;mz.add(CMa);};

  let CDm=null;const cade=()=>{const l=F.C.filter(c=>c.c===1);CDm=null;if(!l.length)return;const g=new T.TorusGeometry(.13,.045,5,10);g.scale(.8,1.35,1);g.pr=1;CDm=new T.InstancedMesh(g,MM.metal,900);CDm.frustumCulled=false;CDm.l=l;mz.add(CDm);};
  const cade1=c=>{let n=0;for(const k of CDm.l){const p=F.pu(k.a,k.ax,k.ay),q=F.pu(k.b,k.bx,k.by),d=hypot(q[0]-p[0],q[1]-p[1]);if(abs(p[0]-c.x)>30||abs(p[1]-c.y)>34)continue;const m=max(1,Math.round(d/.3)),a=atan2(q[0]-p[0],q[1]-p[1]);for(let i=0;i<=m&&n<900;i++){const u=i/m;Oa.position.set(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,-.2);Oa.rotation.set(0,i%2*PI/2,-a,'ZYX');Oa.scale.set(1,1,1);Oa.updateMatrix();CDm.setMatrixAt(n++,Oa.matrix);}}Oa.rotation.order='XYZ';CDm.count=n;CDm.instanceMatrix.needsUpdate=true;};
  const cielo=()=>{const m=new T.Mesh(GE.q,new T.ShaderMaterial({vertexShader:BVS,fragmentShader:CFS,uniforms:{uH:UC.uH}}));m.material.pr=1;m.scale.set(130,64,1);m.position.set(20,16,-26);mz.add(m);const t=pg1(new T.TorusGeometry(1.15,.24,10,28),MM.metal);t.rotation.y=PI/2;t.position.set(9.2,13,-.3);mz.add(t);};
  const pg1=(g,t)=>{uvm(g,.5);g.pr=1;return new T.Mesh(g,t);};
  let agu=[],lej=null;
  const agua=()=>{
    agu.forEach(quita);agu=[];lej=null;const mk=(k,t,al)=>new T.ShaderMaterial({vertexShader:AVS,fragmentShader:AFS,transparent:true,depthWrite:false,uniforms:{...UC,uK:{value:new V3(...k)},uAl:{value:al},uTp:{value:t},uY:{value:0},uO1:{value:1}}});
    for(const t of[1,2]){const p=[],n=[],u=[];for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++)if(L.a[x+y*L.w]===t){const s=L.a[x+(y+1)*L.w]!==t&&!solido(F.G[x+(y+1)*L.w]),h=s?.82:1;p.push(x,y,Z1-.05,x+1,y,Z1-.05,x+1,y+h,Z1-.05,x,y+h,Z1-.05);u.push(0,0,0,0,s?1:0,0,s?1:0,0);n.push(0,0,1,0,0,1,0,0,1,0,0,1);if(s){p.push(x,y+h,Z1-.05,x+1,y+h,Z1-.05,x+1,y+h,Z0,x,y+h,Z0);u.push(1,1,1,1,1,1,1,1);n.push(0,1,0,0,1,0,0,1,0,0,1,0);}}
      if(p.length){const m=new T.Mesh(geo(p,n,u),mk(t===2?[.3,.45,.03]:L.te==='k'?[.09,.13,.07]:[.06,.12,.13],t===2?1:0,t===2?.72:.55));m.material.pr=1;m.renderOrder=7;m.frustumCulled=false;es.add(m);agu.push(m);}}
    if(L.sube){const w=L.w,p=[],n=[],u=[];for(let x=0;x<w;x++){p.push(x,-40,Z1-.05,x+1,-40,Z1-.05,x+1,0,Z1-.05,x,0,Z1-.05,x,0,Z1-.05,x+1,0,Z1-.05,x+1,0,Z0,x,0,Z0);u.push(0,0,0,0,1,0,1,0,1,1,1,1,1,1,1,1);for(let i=0;i<8;i++)n.push(0,1,0);}lej=new T.Mesh(geo(p,n,u),mk([.16,.1,.035],0,.9));lej.material.pr=1;lej.material.uniforms.uO1.value=3;lej.renderOrder=7;lej.frustumCulled=false;es.add(lej);agu.push(lej);}
  };
  const adorno=()=>{
    if(L.cielo)return cielo();let s=L.w*7+L.h;const r=()=>(s=(s*16807)%2147483647)/2147483647,so=(x,y)=>solido(F.g(x,y));
    const cil=(x,y,l,v,R,z,m)=>{const g=new T.CylinderGeometry(R,R,l,12,1);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*R*4,u.getY(i)*l*.25);g.pr=1;const c=new T.Mesh(g,m);if(!v)c.rotation.z=PI/2;c.position.set(x,y,z);mz.add(c);for(const k of[-.5,.5]){const a=new T.Mesh(GE.z,MM.metal);a.scale.set(R*1.28,.22,R*1.28);if(!v)a.rotation.z=PI/2;a.position.set(x+(v?0:k*(l-.3)),y+(v?k*(l-.3):0),z);mz.add(a);}};
    for(let n=0;n<L.w*L.h/70;n++){const x=1+r()*(L.w-2)|0,y=1+r()*(L.h-2)|0;if(so(x,y))continue;const v=r()<.4;let a=0,b=0;if(v){while(!so(x,y+a)&&a<22)a++;while(!so(x,y-b)&&b<22)b++;}else{while(!so(x+a,y)&&a<30)a++;while(!so(x-b,y)&&b<30)b++;}const l=a+b-1;if(l<4||l>32)continue;const R=.14+r()*.24;cil(v?x+.5:x+(a-b+1)/2,v?y+(a-b+1)/2:y+.5,l+.4,v,R,Z0+R+.06+r()*.2,r()<.6?MM.cano:MM.pvc);}
    for(const[x,y,f,c]of L.lu){const C=LC[c].map(v=>v*min(1.2,f));if(c===3){mz.add(halo(x,y,Z0+.3,9,C,1.1),halo(x,y-4,Z0+.5,9,C,.5,1));continue;}const m=mod('industrial_wall_lamp',2.6);m.position.set(x,y-.2,Z0);mz.add(m,halo(x,y,Z0+.6,1.8,[1,1,.9].map((v,i)=>v*C[i]),1.6),halo(x,y,Z0+.7,8,C,.26));if(niv)mz.add(halo(x,y-3,-.9,5,C,.3,1));}
    for(const[k,x,y,e,ro]of L.de){if(!MO[k])continue;MO[k].computeBoundingBox();const q=MO[k].boundingBox,al={bleach_bottle:2.1,trashbag:1.7,drain_cleaner:2,old_tyre:1.8,can_rusted:.8,barrel_03:2.1}[k]||1.5,s=al/(q.max.y-q.min.y),m=mod(k,s);m.position.set(x,y-q.min.y*s,-1.35);m.rotation.y=r()*6;mz.add(m);}
  };
  const V={
    get nivel(){return niv;},get escala(){return es1;},cam:ca,
    nivel1(f,tex){
      F=f;L=f.L;ani.length=0;PA.length=0;[...mz.children].forEach(quita);const t=TE[L.te];te=L.te;
      if(!G||G.te!==te){G=null;const A=(n,d,c)=>ma({t:'t'+n,n:'n'+n,d:['MURO',...d],c,g:te==='b'?.75:1});G={te,f:A(t[0],['FRENTE'],[.8,.8,.8]),m:A(t[0],[],[1,1,1]),a:A(t[1],[],te==='b'?[.62,.66,.66]:[.62,.62,.62]),g:ma({t:'t'+t[0],n:'n'+t[0],d:['MURO','GRIETA']}),j:ma({d:['JABON'],r:.05})};}
      for(const o of niv?[]:[G])for(const k in o)if(o[k].isShaderMaterial&&o[k].defines.NOR){delete o[k].defines.NOR;o[k].needsUpdate=true;}
      UC.uA.value.set(...t[2]).multiplyScalar(L.cielo?.62:te==='b'?.24:te==='o'?.2:.14);luces();muros();agua();adorno();
      for(const b of F.B)pon(b);for(const o of F.ob)if(!F.B.includes(o)&&o.k!=='maiz')pon(o);maiz(F.ob.filter(o=>o.k==='maiz'));cade();for(const e of F.en)bicho(e);if(F.jefe)bicho(F.jefe);
      for(const[x,y,s]of tex)mz.add(cart(s,x+1,y+3.1,6.4));
    },
    mapa(x,y){muros();luces(x-15,x+16,y-15,y+16);},
    cuerpo,forma,chor,pt,
    tira(C){quita(C.o);C.m.dispose();},
    zona(x1,y1,x2,y2,c,e=.5){const m=new T.Mesh(GE.q,new T.MeshBasicMaterial({color:new T.Color(...c),transparent:true,opacity:e*.5,depthWrite:false,blending:T.AdditiveBlending}));m.material.pr=1;m.position.set((x1+x2)/2,(y1+y2)/2,Z0+.4);m.scale.set(x2-x1,y2-y1,1);mz.add(m);return m;},letra:(t,x,y,w)=>{const m=cart(t,x,y,w,Z0+.6,192,130);mz.add(m);return m;},
    marca(x,y,t){const m=cart(t,x,y,2.2,Z0+.85,256,110);m.scale.set(2.2,1.1,1);mz.add(m);return m;},quita,
    dibuja(dt,c,som,lu){
      UC.uH.value+=dt;const t=UC.uH.value;
      for(let i=ani.length;i--;){const a=ani[i];if(a.o.mu){a.mu+=dt;if(a.mu>1.4&&a.o.t!=='jefe'){quita(a.m);ani.splice(i,1);continue;}}if(a.o.t||a.o.k==='puerta'||a.o.k==='pison'||abs(a.o.x-c.x)<30)a.f(dt);a.m.visible=a.o.k==='pato'?!a.o.no:a.o.t==='jefe'?!a.o.mu:a.o.k==='gotera'||abs(a.m.position.x-c.x)<32&&abs(a.m.position.y-c.y)<30;}
      if(CMa){let n=0;for(const o of CMa.l){if(o.no||abs(o.x-c.x)>26||abs(o.y-c.y)>22)continue;Oa.position.set(o.x,o.y+sin(t*3+o.x)*.08,.1);Oa.rotation.set(0,t*2+o.x,.15);Oa.updateMatrix();CMa.setMatrixAt(n++,Oa.matrix);}CMa.count=n;CMa.instanceMatrix.needsUpdate=true;}
      if(CDm)cade1(c);if(lej)lej.position.y=F.leja;
      for(let i=PA.length;i--;){const p=PA[i];p.v-=dt;if(p.v<=0||p.f){PA.splice(i,1);continue;}p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.h&&p.k){p.vx*=1-dt;p.vy*=1-1.1*dt;p.s+=p.k*dt;}if(!p.h&&F&&solido(F.g(floor(p.x),floor(p.y)))){p.vx*=.2;p.vy*=-.12;p.y-=p.vy*dt*2;p.v-=dt*2;}}
      PA.forEach((p,i)=>{gp.set([p.x,p.y,p.z],i*3);gd.set([p.s,p.a*min(1,p.v/p.v0*2.2),p.l,p.h],i*4);gc.set(p.c,i*3);});gg.setDrawRange(0,PA.length);for(const n in gg.attributes)gg.attributes[n].needsUpdate=true;
      for(let i=0;i<4;i++){const s=som[i];UC.uO.value[i].set(s?s[0]:0,s?s[1]:-99,s?s[2]:0,s?s[3]:.1);}for(let i=0;i<3;i++){const s=lu[i];UC.uS.value[i].set(s?s[0]:0,s?s[1]:-99,s?s[2]:0,s?s[3]:0);if(s)UC.uT.value[i].set(...s[4]);}
      ca.position.set(c.x+(c.sx||0),c.y+1.1+(c.sy||0),c.z);ca.lookAt(c.x+(c.sx||0),c.y+(c.sy||0),0);re.render(es,ca);
    },
    pantalla(x,y,z,o){vv.set(x,y,z).project(ca);o.x=(vv.x*.5+.5)*W;o.y=(.5-vv.y*.5)*H;o.v=abs(vv.x)<1.05&&abs(vv.y)<1.05;return o;},
    medida(w,h){W=w;H=h;const d=min(devicePixelRatio||1,niv===0?1:niv===1?1.5:2)*es1;re.setPixelRatio(d);re.setSize(w,h,false);ca.aspect=w/h;ca.updateProjectionMatrix();gm.material.uniforms.uPx.value=h*d/(2*Math.tan(ca.fov*PI/360));},
    escalar(e){es1=e;V.medida(W,H);},
    nivelar(n){if(n===niv)return;const a=niv>0,b=n>0;niv=n;if(a!==b){for(const m of MT){if(b)m.defines.NOR=1;else delete m.defines.NOR;m.needsUpdate=true;}}V.medida(W,H);},
    async listo(){await Promise.race([Promise.all([...TX.values()].map(t=>t.image?.complete===false||!t.image?new Promise(r=>{const k=setInterval(()=>{if(t.image){clearInterval(k);r();}},60);setTimeout(()=>{clearInterval(k);r();},9000);}):0)),new Promise(r=>setTimeout(r,9000))]);},
    info:()=>({...re.info.render,p:re.info.programs?.length,n:niv,e:es1,pa:PA.length}),
    fin(){es.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.();});TX.forEach(t=>t.dispose());UC.uL.value.dispose();UC.uD.value.dispose();re.dispose();}
  },vv=new V3();
  if(!niv)for(const m of MT)delete m.defines.NOR;
  V.nivel1=V.nivel1.bind(V);return V;
}
