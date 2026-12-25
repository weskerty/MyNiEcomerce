import*as T from'../../js/lib/Three/three.module.min.js';
import{PU,PO,CL,LP,HA}from'./Mapa.js';
const{sin,cos,PI,min,max,abs,hypot,exp,random:RN}=Math,U=u=>new URL(u,import.meta.url).href,X1=new T.Vector3(1,0,0),Y1=new T.Vector3(0,1,0),Z1=new T.Vector3(0,0,1);
export const CO=['#c0392b','#2e86de','#27ae60','#e1a325','#8e44ad','#16a085','#d35495','#8a9aa5'];
const abre=async u=>{const r=await fetch(U(u));if(!r.ok)throw Error(u);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();};
const cabe=b=>{const n=new DataView(b).getUint32(0,true);return[JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),4+n];};
export async function CA1(av){
  let n=0;const p=x=>x.then(r=>(av(++n/4),r)),[a,e,...g]=await Promise.all(['mapa','obj','pers','gente'].map(x=>p(abre(x+'.bin')))),[c,o]=cabe(a);return{c,o,a,e,P:g.map(b=>[...cabe(b),b])};
}
const geo=(b,o,h)=>{
  const c=h.c,p=new Uint16Array(b,o+h.p,c*3),u=new Uint16Array(b,o+h.u,c*2),P=new Float32Array(c*3),V=new Float32Array(c*2),g=new T.BufferGeometry();
  for(let i=0;i<c*3;i++)P[i]=h.m[i%3]+h.s[i%3]*p[i]/65535;for(let i=0;i<c*2;i++)V[i]=h.um[i%2]+h.us[i%2]*u[i]/65535;
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(b,o+h.q,c*3),3,true));g.setAttribute('uv',new T.BufferAttribute(V,2));
  if(h.j!=null){g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(b,o+h.j,c*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(b,o+h.k,c*4),4,true));}
  g.setIndex(new T.BufferAttribute(h.w===4?new Uint32Array(b,o+h.i,h.t):new Uint16Array(b,o+h.i,h.t),1));return g;
};

export function VI1(cv,gl,niv,D){
  const R=new T.WebGLRenderer({canvas:cv,context:gl,antialias:false,powerPreference:'high-performance'}),E=new T.Scene(),C=new T.PerspectiveCamera(72,1,.05,90),TX=new Map(),ld=new T.TextureLoader(),basura=[];
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;R.shadowMap.type=T.PCFSoftShadowMap;
  E.background=new T.Color(0x04060a);E.fog=new T.FogExp2(0x04060a,.05);E.add(C);
  let nivel=niv,esc=1,W=1,H=1,luzA=0,pend=0,kp=null,TI=null;const zonas=[],mallas=[];
  const tx=(n,s)=>{if(!n)return null;const k=n+(s?'s':'');if(TX.has(k))return TX.get(k);pend++;const t=ld.load(U(n+'.webp'),()=>{pend--;},undefined,()=>{pend--;});t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=nivel?4:1;if(s)t.colorSpace=T.SRGBColorSpace;TX.set(k,t);return t;};
  const MT=new Map(),mat=(m,k,ex)=>{
    const q=k+'|'+nivel;if(MT.has(q))return MT.get(q);
    const o={map:tx(m.map,1),color:new T.Color(...(m.col||[1,1,1])),side:m.al?T.DoubleSide:T.FrontSide};
    if(m.al===2){o.transparent=true;o.opacity=m.col?.[3]??1;o.depthWrite=false;}if(m.al===1||/Foliage|Cicek/.test(m.n)){o.alphaTest=.4;o.transparent=false;o.side=T.DoubleSide;}
    if(m.emi){o.emissive=new T.Color(...m.emi);o.emissiveIntensity=/_flame/.test(m.n)?2.5:.9;if(o.map)o.emissiveMap=o.map;}
    Object.assign(o,ex);const r=nivel>1?new T.MeshStandardMaterial({...o,normalMap:tx(m.nor),roughness:CL(m.ru??.9,.35,1),metalness:min(.35,m.me??0)}):new T.MeshLambertMaterial(nivel?{...o,normalMap:tx(m.nor)}:o);
    MT.set(q,r);return r;
  };
  const[OH,OO]=cabe(D.e),SU=[],OB=(n,e=1)=>{const g=new T.Group();for(const[i,h]of OH.ob[n].entries()){const x=new T.Mesh(OB[n+i]??=geo(D.e,OO,h));x.mm=h.ma;x.kk='o'+n+h.ma.n;x.castShadow=x.receiveShadow=true;x.material=mat(x.mm,x.kk);SU.push(x);g.add(x);}g.scale.setScalar(e);return g;};
  const lienzo=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const m=new T.CanvasTexture(k);m.colorSpace=T.SRGBColorSpace;return m;},redondo=(...p)=>lienzo(128,128,(q)=>{const g=q.createRadialGradient(64,64,0,64,64,64);p.forEach(([a,b])=>g.addColorStop(a,b));q.fillStyle=g;q.fillRect(0,0,128,128);});
  const LAM=/Ceiling_Lamp|^Lamp$|Lamp_Glow/,{c,o,a}=D;
  for(const z in c.zo){const g=new T.Group(),b=new T.Box3();for(const h of c.zo[z]){const m=c.ma[h.mt],e=geo(a,o,h),x=new T.Mesh(e);x.k=h.mt+(LAM.test(m.n)&&z[0]!=='c'?'i':'');x.mm=m;x.lam=LAM.test(m.n)&&z[0]!=='c';x.receiveShadow=true;x.castShadow=!m.al&&!/Asphalt|Ground|Ceiling|Moquette|Zemin/.test(m.n);x.matrixAutoUpdate=false;e.computeBoundingBox();b.union(e.boundingBox);g.add(x);mallas.push(x);}E.add(g);zonas.push({z,g,b});}
  const viste=()=>{for(const x of mallas)x.material=mat(x.mm,'m'+x.k,x.lam?{emissive:new T.Color(1,.82,.55),emissiveIntensity:0}:x.mm.n==='Window_Lit'?{emissive:new T.Color(1,.6,.25),emissiveIntensity:.5}:{});for(const x of SU)x.material=mat(x.mm,x.kk);};

  const cie=new T.HemisphereLight(0x8fa6c8,0x2a2420,.12);E.add(cie);
  const lin=new T.SpotLight(0xfff0d2,0,32,.66,.55,1.25);lin.target=new T.Object3D();lin.shadow.mapSize.set(512,512);lin.shadow.camera.near=.25;lin.shadow.camera.far=18;lin.shadow.bias=-.004;E.add(lin,lin.target);lin.map=lienzo(256,256,q=>{q.fillStyle='#000';q.fillRect(0,0,256,256);const g=q.createRadialGradient(128,128,0,128,128,128);for(const[a,b]of[[0,'#fff'],[.16,'#f0f0f0'],[.32,'#b4b4b4'],[.43,'#858585'],[.48,'#7d7d7d'],[.58,'#5a5a5a'],[.76,'#343434'],[.95,'#0e0e0e'],[1,'#000']])g.addColorStop(a,b);q.fillStyle=g;q.fillRect(0,0,256,256);q.globalAlpha=.035;q.strokeStyle='#000';for(let i=0;i<9;i++){q.lineWidth=6+RN()*9;q.beginPath();q.arc(128+RN()*30-15,128+RN()*30-15,20+i*11,RN()*6,RN()*6+2);q.stroke();}});
  const cer=new T.PointLight(0xffe2b8,0,9,1.5);E.add(cer);
  const OT=[0,1].map(()=>{const s=new T.SpotLight(0xfff0d2,0,20,.5,.6,1.5);s.target=new T.Object3D();E.add(s,s.target);return s;}),PT=[0,1,2,3].map(()=>{const p=new T.PointLight(0xffffff,0,13,1.4);E.add(p);return p;}),fog=new T.PointLight(0xffb060,0,12,1.5);E.add(fog);
  const LU=c.lu.map(l=>({z:l[0],x:l[1],y:l[2],w:l[3],c:new T.Color(...l[4]),f:RN()*9,cal:l[0][0]==='c',k:l[5]||0}));

  const caja=(w,h,d,m,x=0,y=0,z=0)=>{const g=new T.Mesh(new T.BoxGeometry(w,h,d),m);g.position.set(x,y,z);g.castShadow=g.receiveShadow=true;return g;},ma=(col,e)=>{const m=new T.MeshLambertMaterial({color:col});if(e){m.emissive.set(e);m.emissiveIntensity=.8;}return m;};
  const hie=c.ma.find(m=>m.n==='Metal_Rusty'),mad=c.ma.find(m=>m.n==='Wood_Dark'),mH=new T.MeshLambertMaterial({map:tx(hie?.map,1),color:0xb9b2a8}),mW=new T.MeshLambertMaterial({map:tx(mad?.map,1)}),neg=ma(0x15181a),roj=ma(0xa02018),ama=ma(0xc8a020),gri=ma(0x6d757a);
  const PG=PU.map(p=>{const g=new T.Group(),m=p.t?mH:mW,b=caja(p.w,p.h,.1,m,0,p.h/2,0);g.add(b);for(const s of[1,-1])g.add(caja(.05,.16,.05,neg,p.w/2-.18,1.05,s*.08));if(p.t)for(const y of[.5,1.2,1.9])g.add(caja(p.w,.09,.15,neg,0,y,0));g.rotation.y=p.ej==='x'?0:PI/2;g.position.set(p.x,0,p.z);g.cd=caja(.2,.24,.2,ama,p.w/2-.2,1.25,0);g.add(g.cd);E.add(g);return Object.assign(g,{p,a:0});});
  const letra=(t,x,y,z,ry,an=1.7)=>{const k=document.createElement('canvas');k.width=512;k.height=96;const q=k.getContext('2d');q.fillStyle='#1d3a2c';q.fillRect(0,0,512,96);q.strokeStyle='#cfd8c8';q.lineWidth=5;q.strokeRect(6,6,500,84);q.fillStyle='#e8efe0';q.font='bold 46px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(t,256,51,470);const m=new T.CanvasTexture(k);m.colorSpace=T.SRGBColorSpace;const s=new T.Mesh(new T.PlaneGeometry(an,an*.19),new T.MeshLambertMaterial({map:m,emissive:0xffffff,emissiveMap:m,emissiveIntensity:.12}));s.position.set(x,y,z);s.rotation.y=ry;E.add(s);};
  letra('BACKROOMS',-6.86,2.55,28,PI/2);letra('DEPARTAMENTOS',6.86,2.5,28.1,-PI/2);letra('CASONA',0,2.5,33.86,PI);letra('SALIDA',0,2.65,22.14,0);letra('TUNEL',-4.55,2.45,37.9,PI/2,1.2);letra('PASILLO',5,2.45,37.9,-PI/2,1.2);letra('CASONA',-5.2,2.42,37.3,-PI/2,1);letra('BACKROOMS',-30.55,2.42,36.8,PI/2,1.1);letra('DEPARTAMENTO 1',12.3,2.45,29.08,PI,1.7);letra('DEPARTAMENTO 2',19.4,2.45,29.08,PI,1.7);letra('HOSPITAL',-12,2.42,38.55,PI,1.2);letra('HOSPITAL',-27.5,2.42,38.55,PI,1.2);letra('CARCEL',14,2.42,38.75,PI,1.2);letra('CARCEL',23.2,2.42,38.75,PI,1.2);letra('BOVEDA',-68.45,2.45,18.9,PI/2,1.1);
  const valv=(p,ry)=>{const g=new T.Group(),r=new T.Mesh(new T.TorusGeometry(.24,.035,8,20),roj);g.r=new T.Group();g.r.add(r,caja(.46,.04,.04,roj),caja(.04,.46,.04,roj));g.r.position.z=.16;g.add(caja(.16,1.4,.12,gri,0,-.35,0),g.r);g.l=caja(.09,.09,.05,ma(0x301010,0x801010),0,.48,.05);g.add(g.l);g.position.set(p[0],1.15,p[1]);g.rotation.y=ry;E.add(g);return g;};
  const VA=[valv([PO.valA[0],18.42],0),valv([PO.valB[0],37.78],PI)];
  const pan=new T.Group();pan.add(caja(.7,.9,.14,gri),caja(.6,.8,.02,neg,0,0,.08));['#e33','#3a6','#38f','#fd3'].forEach((k,i)=>pan.add(caja(.04,.62,.03,ma(k),-.2+i*.13,0,.1)));pan.l=caja(.1,.1,.04,ma(0x301010,0x901010),.22,.36,.1);pan.add(pan.l);pan.position.set(PO.panel[0],1.35,PO.panel[1]);E.add(pan);
  const gen=new T.Group();{const g=OB('gen',1.55);g.position.y=.12;gen.add(g,caja(1.35,.12,.95,neg,0,.06,0),caja(.24,.42,.06,neg,.72,.55,.44),caja(.03,.5,.03,gri,.72,.25,.44));}gen.l=caja(.08,.08,.05,ma(0x301010,0x901010),.72,.84,.46);gen.f=caja(.11,.28,.1,ama,.72,.56,.5);gen.add(gen.l,gen.f);gen.rotation.y=PI/2;gen.position.set(-6.45,0,30.6);E.add(gen);
  const pal=new T.Group();pal.add(caja(.24,.4,.12,gri));pal.b=caja(.05,.4,.05,roj,0,.16,.1);pal.add(pal.b);pal.add(caja(.22,.32,.06,neg,.42,.02,-.02),caja(.16,.06,.02,pal.k=ma(0x103018,0x20c050),.42,.13,.02));for(let i=0;i<9;i++)pal.add(caja(.036,.036,.02,gri,.37+(i%3)*.05,.05-(i/3|0)*.055,.02));pal.position.set(PO.pal[0],1.2,22.16);E.add(pal);
  const fus=new T.Group();fus.add(caja(.16,.5,.16,ama),caja(.18,.08,.18,neg,0,.25,0),caja(.18,.08,.18,neg,0,-.25,0));fus.b=new T.PointLight(0xffc040,0,3,1.6);E.add(fus);
  

  const tS=redondo([0,'rgba(0,0,0,.85)'],[.45,'rgba(0,0,0,.5)'],[1,'rgba(0,0,0,0)']),mancha=r=>{const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),mancha.m??=new T.MeshBasicMaterial({map:tS,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-PI/2;m.position.y=.035;m.renderOrder=1;return m;};
  const sangre=(t,n)=>lienzo(512,256,(q,w,h)=>{q.fillStyle=q.strokeStyle='#8c100b';q.textAlign='center';q.textBaseline='middle';q.lineCap='round';const z=n?190:min(120,860/t.length);q.font=`900 ${z}px Impact,"Arial Narrow",sans-serif`;for(let i=0;i<4;i++){q.globalAlpha=.45;q.fillText(t,w/2+RN()*7-3,h*.42+RN()*7-3,500);}q.globalAlpha=.8;const a=q.measureText(t).width/2;for(let i=0;i<9;i++){const x=w/2+(RN()*2-1)*min(a,240)*.85,y=h*.5+z*.1;q.lineWidth=2+RN()*5;q.beginPath();q.moveTo(x,y);q.lineTo(x+RN()*4-2,y+z*.3+RN()*70);q.stroke();}if(n)for(let i=0;i<n;i++){q.lineWidth=9;q.beginPath();q.moveTo(330+i*26,150+RN()*8);q.lineTo(326+i*26,196+RN()*10);q.stroke();}}),PI3=[];
  const pared=(r,t,n,w)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w/2),new T.MeshLambertMaterial({map:sangre(t,n),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));m.position.set(r[0],r[1],r[2]);m.rotation.y=r[3];m.renderOrder=2;E.add(m);PI3.push(m);};
  const cielo=new T.Mesh(new T.SphereGeometry(80,20,12),new T.MeshBasicMaterial({side:T.BackSide,fog:false,depthWrite:false,map:lienzo(512,256,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);[[0,'#05070d'],[.3,'#0b1220'],[.47,'#1b2636'],[.52,'#141c28'],[1,'#05070a']].forEach(([a,b])=>g.addColorStop(a,b));q.fillStyle=g;q.fillRect(0,0,w,h);for(let i=0;i<90;i++){const x=RN()*w,y=20+RN()*95,r=18+RN()*46;for(const o of[-w,0,w]){const c=q.createRadialGradient(x+o,y,0,x+o,y,r);c.addColorStop(0,RN()<.5?'rgba(58,72,96,.13)':'rgba(3,5,9,.2)');c.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=c;q.fillRect(x+o-r,y-r*.5,r*2,r);}}})}));cielo.renderOrder=-2;cielo.frustumCulled=false;E.add(cielo);
  const luna=new T.Sprite(new T.SpriteMaterial({fog:false,depthWrite:false,transparent:true,map:redondo([0,'#fff8e4'],[.2,'#efe6cc'],[.235,'rgba(190,200,220,.32)'],[1,'rgba(120,140,180,0)'])}));luna.scale.setScalar(30);luna.renderOrder=-1;E.add(luna);
  const nube=(n,k,a,b,c)=>{const p=new Float32Array(n*3),e=new Float32Array(n);for(let i=0;i<n*3;i++)p[i]=RN();if(k)for(let i=1;i<n;i+=2){p.copyWithin(i*3,i*3-3,i*3);e[i]=1;}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('e',new T.BufferAttribute(e,1));const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},c:{value:new T.Vector3()},f:{value:new T.Vector3(0,0,1)},l:{value:0},h:{value:1}},vertexShader:a,fragmentShader:b}),x=new(k?T.LineSegments:T.Points)(g,m);x.frustumCulled=false;x.renderOrder=5;E.add(x);return x;};
  const polvo=nube(240,0,`uniform float t,l,h;uniform vec3 c,f;varying float a;void main(){vec3 b=vec3(5.,3.,5.),p=mod(position*b+vec3(sin(t*.13+position.y*20.),-t*.035,cos(t*.11+position.x*20.))*.6-c,b)-b*.5,q=p;float d=length(q);a=l*smoothstep(.8,.97,dot(q/d,f))*smoothstep(2.5,1.,d)*smoothstep(.15,.5,d)*(.3+.7*position.z);vec4 m=viewMatrix*vec4(c+p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(7.,h*.0045*(.5+position.x)/-m.z);}`,`varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.9,.72)*a*smoothstep(.5,.1,r)*.5,1.);}`);
  const lluvia=nube(1100,1,`attribute float e;uniform float t,l;uniform vec3 c;varying float a;void main(){vec3 b=vec3(18.,11.,18.),s=vec3(0.,t*(12.+position.x*4.),0.),p=mod(position*b-s-c,b)-b*.5;a=(1.-e*.8)*l*smoothstep(9.,3.,length(p.xz));p.y+=e*.42;p.x+=e*.03;gl_Position=projectionMatrix*viewMatrix*vec4(c+p,1.);}`,`varying float a;void main(){gl_FragColor=vec4(vec3(.6,.72,.9)*a*.2,1.);}`);
  const mano=new T.Group(),mB=OB('botella',1);
  {const h=new T.Group(),i=new T.Group(),f=OB('foco',.8);f.rotation.y=PI;f.position.set(0,.03,-.02);h.add(f);mano.d=h;mano.i=i;mB.position.set(0,-.1,-.01);i.add(mB);mano.add(h,i);C.add(mano);mano.traverse(o=>{o.castShadow=false;o.frustumCulled=false;});}
  const abanico=(r,a)=>{const g=new T.CircleGeometry(r,20,-a,a*2),n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++)c[i*3]=i?0:1;g.setAttribute('color',new T.BufferAttribute(c,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.3,side:T.DoubleSide}));m.rotation.order='YXZ';m.rotation.x=-PI/2;m.renderOrder=3;E.add(m);return m;};
  const IO=[],LA=[],IB={b:0xff5a4a,v:0x5ad08a},NI={b:['botiquin',.8],v:['botella',1]};

  const q0=new T.Quaternion(),q1=new T.Quaternion(),q2=new T.Quaternion(),v0=new T.Vector3(),m4=new T.Matrix4();
  const SK={};for(const[d,q,b]of D.P)for(const p of d.pe){const L=[[],[]],hu=p.hu,ib=new Float32Array(b.slice(q+p.ib,q+p.ib+hu.length*64));for(const h of p.L)L[h.l].push([geo(b,q,h),p.ma[h.ma]||p.ma[0]]);SK[p.n]={p,L,inv:hu.map((_,i)=>new T.Matrix4().fromArray(ib,i*16)),cl:p.cl&&new Float32Array(b.slice(q+p.cl.o,q+p.cl.o+p.cl.f*hu.length*28))};}
  const bicho=n=>{
    const s=SK[n],g=new T.Group(),h=s.p.hu.map(()=>new T.Bone()),I={};s.p.hu.forEach((q,i)=>{m4.fromArray(q.m).decompose(h[i].position,h[i].quaternion,h[i].scale);h[i].r=h[i].quaternion.clone();h[i].o=h[i].position.clone();q.p<0?g.add(h[i]):h[q.p].add(h[i]);I[q.n]=h[i];h[i].pa=q.p<0?null:h[q.p];});
    const sk=new T.Skeleton(h,s.inv),N=s.L.map(l=>l.map(([e,m])=>{const x=new T.SkinnedMesh(e);x.mm=m;x.kk='p'+n+m.map;x.bind(sk,new T.Matrix4());x.frustumCulled=false;x.castShadow=true;x.receiveShadow=true;g.add(x);return x;}));E.add(g);
    const B={g,h,I,n,N,clip(t){const p=s.p.cl;if(!p)return;const f=t/p.d*p.f,a=Math.floor(f)%p.f,b=(a+1)%p.f,u=f%1,k=h.length;for(let i=0;i<k;i++){const x=(a*k+i)*7,y=(b*k+i)*7,c=s.cl;h[i].quaternion.set(c[x],c[x+1],c[x+2],c[x+3]).slerp(q0.set(c[y],c[y+1],c[y+2],c[y+3]),u);h[i].position.set(LP(c[x+4],c[y+4],u),LP(c[x+5],c[y+5],u),LP(c[x+6],c[y+6],u));if(s.p.hu[i].p<0)h[i].position.copy(h[i].o),h[i].quaternion.copy(h[i].r);}},
      base(){for(const b of h){b.quaternion.copy(b.r);b.position.copy(b.o);}},
      gira(k,e,an){const b=I[k];if(!b)return;q1.identity();for(let p=b.pa;p;p=p.pa)q1.premultiply(p.quaternion);q2.setFromAxisAngle(e,an);b.quaternion.premultiply(q0.copy(q1).invert().multiply(q2).multiply(q1));}};return B;
  };
  const VC=()=>new T.Vector3(),vA=VC(),vB=VC(),vC=VC(),vD=VC(),vE=VC(),vF=VC(),qA=new T.Quaternion(),qB=new T.Quaternion(),qC=new T.Quaternion(),qD=new T.Quaternion();
  const mP=(b,o)=>{o.copy(b.position);for(let p=b.parent;p?.isBone;p=p.parent)o.multiply(p.scale).applyQuaternion(p.quaternion).add(p.position);return o;},mQ=(b,o)=>{o.copy(b.quaternion);for(let p=b.parent;p?.isBone;p=p.parent)o.premultiply(p.quaternion);return o;};
  const gM=(b,q)=>{qB.identity();for(let p=b.parent;p?.isBone;p=p.parent)qB.premultiply(p.quaternion);b.quaternion.premultiply(qC.copy(qB).invert().multiply(q).multiply(qB));},dM=(b,c,v)=>{mP(c,vE).sub(mP(b,vF)).normalize();gM(b,qA.setFromUnitVectors(vE,vF.copy(v).normalize()));};
  const pata=(h,k,f,o,z,y,x=0)=>{
    mQ(f,qD);const H=mP(h,vA),K=mP(k,vB),F=mP(f,vC),a=H.distanceTo(K),b=K.distanceTo(F);vD.subVectors(F,H);const u=vB.sub(H);u.addScaledVector(vD,-u.dot(vD)/vD.lengthSq());if(u.lengthSq()<1e-8)u.set(0,0,1);const me=u.normalize().clone();
    const D=new T.Vector3(o.x+x,o.y+y,o.z+z).sub(H),l=CL(D.length(),abs(a-b)*1.02+1e-4,(a+b)*.997);D.normalize();me.addScaledVector(D,-me.dot(D)).normalize();const c=CL((a*a+l*l-b*b)/(2*a*l),-1,1),S=Math.sqrt(1-c*c),kx=D.clone().multiplyScalar(a*c).addScaledVector(me,a*S),fx=D.multiplyScalar(l);
    dM(h,k,kx);dM(k,f,fx.sub(kx));qB.identity();for(let p=f.parent;p?.isBone;p=p.parent)qB.premultiply(p.quaternion);f.quaternion.copy(qB.invert().multiply(qD));
  };
  const PT0={luison:[.44,.45,.16,4],risa:[.3,.52,.1,3],guardia:[.36,.56,.13,1.8],jefe:[.42,.6,.16,1.2],kp:[1.75,.6,.55,2.6]};
  const pie=(m,o,k=1)=>{const[S,d,h]=PT0[m.t],u=(((m.ph||0)+o)%1+1)%1,A=S*m.am*k;if(u<d)return[A-2*A*u/d,0];const q=(u-d)/(1-d),e=q*q*(3-2*q);return[-A+2*A*e,h*m.wa*sin(PI*q)];};
  PT0.ciego=PT0.risa;
  const anda=(m,dt)=>{
    const d=min(.5,hypot(m.x-(m.lx??m.x),m.z-(m.lz??m.z)));m.lx=m.x;m.lz=m.z;m.va=LP(m.va||0,dt>0?d/dt:0,min(1,dt*7));m.fa=(m.fa||0)+d;const P=PT0[m.t];if(!P)return;m.wa=LP(m.wa||0,min(1,m.va/.45),min(1,dt*8));m.am=m.wa*LP(.55,1,min(1,m.va/P[3]));const C=2*P[0]*(m.t==='kp'?m.es:1)*LP(.55,1,min(1,m.va/P[3]))/P[1];m.ph=(((m.ph||0)+d/C*(m.sg||1))%1+1)%1;
  };
  const rep=(b,...L)=>{if(!b.re){b.re={};for(const n of L)b.re[n]=mP(b.I[n],VC());}return b.re;},onda=(m,o=0)=>sin(((m.ph||0)+o)*PI*2);
  const PSE={
    risa(b,m,t){b.clip(0);const R=rep(b,'Hand.L','Hand.R','foot.L','foot.R'),I=b.I,y=-.03+.018*abs(onda(m))*m.wa,at=m.at>0?sin(m.at/.6*PI):0;
      b.gira('spinebase',Y1,.09*onda(m)*m.wa);b.gira('chest',Y1,-.16*onda(m)*m.wa);b.gira('chest',X1,-.45*at+.03*sin(t*2.1));b.gira('neck',X1,-.12*at);b.gira('head',Y1,.22*sin(t*1.3)*(1-m.wa));b.gira('head',Z1,.2*sin(t*.7));b.gira('jaw',X1,.45*at+.05*(1+sin(t*3)));
      for(const[a,c,f,o]of[['Arm.L','Forearm.L','Hand.L',0],['Arm.R','Forearm.R','Hand.R',.5],['leg.L','sheen.L','foot.L',.55],['leg.R','sheen.R','foot.R',.05]]){const[z,h]=pie(m,o),g=at&&f[0]==='H';pata(I[a],I[c],I[f],R[f],z-(f[0]==='H'?.1:0)+(g?.25*at:0),h-y+(g?.5*at:0));}return y;},
    ciego(b,m,t){const y=PSE.risa(b,m,t);b.gira('head',X1,-.35+.1*sin(t*.5));b.gira('head',Y1,.5*sin(t*.8)*(1-m.wa));if(sin(t*.9)>.8)b.gira('head',Z1,.35*sin(t*31));return y;},
    dama(b,m,t){b.base();const I=b.I,c=m.ob||m.obv?1:0,at=m.at>0?sin(m.at/.6*PI):0,k=b.ca=LP(b.ca||0,c,.08),v=min(1,(m.va||0)/3),in0=.1*v+.12*k;
      b.gira('Hips',X1,in0);b.gira('Spine01',X1,.12+.1*k+.03*sin(t*1.4));b.gira('neck',X1,.25-.35*k);b.gira('Head',Z1,.28*sin(t*.6)*(1-k)+.06*sin(t*9)*k);b.gira('Head',Y1,.12*sin(t*.9));
      for(const[n,x]of[['Left',1],['Right',-1]]){const w=.05*sin(t*1.7+x),a=LP(-.98,-.12,k),z=LP(.12,1,k);dM(I[n+'Arm'],I[n+'ForeArm'],vD.set(x*(.3-.12*k)+w,a-.25*k+.5*at,z));dM(I[n+'ForeArm'],I[n+'Hand'],vD.set(x*(.1-.12*k),LP(-.95,.12,k)+w+.4*at,LP(.35,1,k)));}
      return .1+.045*sin(t*1.5);},
    guardia(b,m,t){b.clip(0);const R=rep(b,'Bip001 L Foot','Bip001 R Foot'),I=b.I,y=-.07+.022*abs(onda(m))*m.wa,ti=m.ap1>.05,k=b.ti=LP(b.ti||0,ti?1:0,.16);
      b.gira('Bip001 Spine1',Y1,(ti?0:.12*onda(m)*m.wa));b.gira('Bip001 Spine1',X1,.05*m.wa+(m.fi?.02*RN():0));if(!ti)b.gira('Bip001 Head',Y1,.35*sin(t*.8)*(1-m.wa));
      for(const[l,x,o]of[['L',1,0],['R',-1,.5]]){const[z,h]=pie(m,o),B='Bip001 '+l+' ';pata(I[B+'Thigh'],I[B+'Calf'],I[B+'Foot'],R[B+'Foot'],z,h-y);const w=onda(m,o+.5)*m.wa*.45,A=I[B+'UpperArm'],F=I[B+'Forearm'],H=I[B+'Hand'];dM(A,F,vD.set(x*.22*(1-k)+x*.05*k,LP(-1,-.55,k),LP(w,.8,k)));dM(F,H,vD.set(x*.05*(1-k)-x*.12*k,LP(-.8,m.ap+.02,k),LP(.45+w*.6,1,k)));}return y;},
    luison(b,m,t){b.base();const R=rep(b,'mun0','mun1','tob0','tob1'),I=b.I,ga=min(1,m.va/3.6),y=-.05+(.05*abs(onda(m))*ga+.012*abs(onda(m)))*m.wa+.006*sin(t*2.4),at=m.at>0?sin(m.at/.6*PI):0;
      b.gira('raiz',X1,.07*onda(m,.1)*ga-.1*at);b.gira('cuello',X1,-.06*onda(m,.1)*ga+.1*sin(t*1.3)*(1-m.wa)-.2*at);b.gira('cabeza',Y1,.3*sin(t*.7)*(1-m.wa));b.gira('boca',X1,at?.5*at:m.ob||m.obv?-.05:-.22+.06*sin(t*5));b.gira('cola1',Y1,.3*sin(t*2.2));b.gira('cola2',Y1,.4*sin(t*2.2-.8));
      const g=LP(.25,.42,ga);for(const[q,o]of[['0',0],['1',.5]]){const a=LP(o,o*.24,ga);let[z,h]=pie(m,a);pata(I['hom'+q],I['cod'+q],I['mun'+q],R['mun'+q],z+.3*at,h-y+.35*at);[z,h]=pie(m,a+g+(ga<.5?.25:.08));pata(I['cad'+q],I['rod'+q],I['tob'+q],R['tob'+q],z*.9,h-y);}return y;},
    mani(b,m,t){b.base();const I=b.I,R=rep(b,'L_Foot','R_Foot'),k=((Math.floor(m.x*1.7)*7+Math.floor(m.z*1.7)*13)%6+6)%6,c=m.ob||m.obv?1:0,W=[[-1,-1,0,0,0],[.9,-.9,.3,.2,.4],[.05,.05,.45,.1,-.3],[1.2,.5,.15,-.35,.2],[-.4,1.1,.25,.4,-.5],[.3,.3,.6,0,0]][c?[1,2,3,5][k%4]:k],y=-.02-.16*W[2]*2*(k%2);b.gira('Spine',X1,W[2]*.55);b.gira('Spine2',Y1,W[3]);b.gira('Head',Y1,W[4]);b.gira('Head',Z1,W[3]*.8);
      for(const[q,x,i]of[['L',1,0],['R',-1,1]]){const u=W[i];dM(I[q+'_UpperArm'],I[q+'_Forearm'],vD.set(x*.3,u,u<-.5?.05:.9));dM(I[q+'_Forearm'],I[q+'_Hand'],vD.set(x*(u<-.5?.08:-.1),u<-.5?-1:u+.35,u<-.5?.2:.8));pata(I[q+'_Thigh'],I[q+'_Calf'],I[q+'_Foot'],R[q+'_Foot'],x*(k%3)*.13,-y);}return y;},
    jefe(b,m,t){b.base();const R=rep(b,'pie0','pie1'),I=b.I,y=-.09+.03*abs(onda(m))*m.wa;b.gira('torso',Z1,.025*onda(m)*m.wa);b.gira('torso',X1,m.fi?.025*RN():0);for(const[q,o]of[['0',0],['1',.5]]){const[z,h]=pie(m,o);pata(I['cad'+q],I['rod'+q],I['pie'+q],R['pie'+q],z,h-y);}return y;}
  };
  Object.assign(PT0,{anda:[.36,.6,.11,2.2],corre:[.52,.42,.24,4.6]});
  const PE=new Map(),fG=new T.MeshBasicMaterial({color:0xfff4d8});
  const pint=(id,o,t,dt)=>{
    let b=PE.get(id);if(!b){b=bicho('g'+(o.pj??HA(id))%8);b.m={};b.s=mancha(.6);b.fo=OB('foco',1.1);b.br=new T.Mesh(new T.SphereGeometry(.03,8,6),fG);b.br.position.z=.13;b.fo.add(b.br);b.g.add(b.fo);E.add(b.s);PE.set(id,b);}
    const m=b.m,I=b.I,ve=b.g.visible=b.s.visible=!o.oculto&&!o.esc&&hypot(o.x-C.position.x,o.z-C.position.z)<40,co=(m.va||0)>(m.t==='corre'?2.9:3.3);m.t=co?'corre':'anda';m.dx=o.x-(m.x??o.x);m.dz=o.z-(m.z??o.z);m.x=o.x;m.z=o.z;if(m.dx*sin(o.yaw)+m.dz*cos(o.yaw)<-.001)m.sg=-1;else if(m.dx||m.dz)m.sg=1;anda(m,dt);if(!ve)return;
    const l=nivel>0&&hypot(o.x-C.position.x,o.z-C.position.z)<11?0:1;if(b.l!==l+'|'+nivel){b.l=l+'|'+nivel;b.N.forEach((L,k)=>L.forEach(x=>{x.visible=k===l;x.material=mat(x.mm,x.kk);}));}
    b.base();const R=rep(b,'L_Foot','R_Foot'),ag=b.ag=LP(b.ag||0,o.agacha&&!o.muerto?1:0,min(1,dt*9)),ca=b.ca=LP(b.ca||0,o.muerto?1:0,min(1,dt*5)),lu=b.lu=LP(b.lu||0,(o.luz||o.fus)&&!o.muerto?1:0,min(1,dt*9)),wa=m.wa,cr=co?1:0,on=onda(m)*wa,pi=o.pitch||0,y=-.02-.4*ag+(co?.05:.022)*abs(on)-.03*cr;
    b.s.position.set(o.x,o.y+.035,o.z);b.fo.visible=!!o.luz&&!o.fus&&ca<.5;
    if(ca>.02){
      const f=(o.fa||0)*7+sin(t*1.3)*.12;b.gira('Neck',X1,-.55);b.gira('Head',X1,-.35);b.gira('Spine1',Z1,.1*sin(f));
      for(const[q,x,o1]of[['L',1,0],['R',-1,PI]]){const w=sin(f+o1);dM(I[q+'_UpperArm'],I[q+'_Forearm'],vD.set(x*.55,.75+.3*w,.12));dM(I[q+'_Forearm'],I[q+'_Hand'],vD.set(-x*.2,.9,.28));dM(I[q+'_Thigh'],I[q+'_Calf'],vD.set(x*(.12+.18*max(0,-w)),-1,.1*max(0,-w)));}
    }else{
      b.gira('Pelvis',Y1,.1*on);b.gira('Spine',X1,.5*ag+.16*cr*wa+.02*sin(t*1.6));b.gira('Spine2',Y1,-.2*on);b.gira('Neck',X1,-.3*ag-.08*cr);b.gira('Head',X1,-pi*.55);
      for(const[q,x,o1]of[['L',1,0],['R',-1,.5]]){const[z,h]=pie(m,o1);pata(I[q+'_Thigh'],I[q+'_Calf'],I[q+'_Foot'],R[q+'_Foot'],z+.06*ag*x,h-y);
        const w=onda(m,o1+.5)*wa,k=x<0||o.fus?lu:0,at=x<0&&o.at>0?sin(min(1,o.at)*PI):0;dM(I[q+'_UpperArm'],I[q+'_Forearm'],vD.set(x*LP(.2,.28,k),LP(-1,-.95+pi*.4,k)+1.1*at,LP(w*(.35+.35*cr),.35,k)+.6*at));dM(I[q+'_Forearm'],I[q+'_Hand'],vD.set(x*LP(.06,-.12,k),LP(LP(-1,.1,cr*wa),pi,k)+.3*at,LP(.22+w*.3+.7*cr*wa,1,k)+at));}
      if(b.fo.visible){mP(I.R_Hand,b.fo.position).add(vD.set(.02,.02,.1));b.fo.rotation.set(-pi,0,0);}
    }
    b.g.position.set(o.x-sin(o.yaw)*1.15*ca,o.y+LP(y,.14,ca),o.z-cos(o.yaw)*1.15*ca);b.g.rotation.set(PI/2*ca,o.yaw,0,'YXZ');
  };
  const MB=[];
  const kpp=(m,t,f,dt)=>{
    if(!kp)return;const h=kp.m.skeleton.bones,k=m.es,s=min(1,abs(m.v)/2.2),a=m.at>0?1-m.at/.6:0,q=a?sin(a*PI):0,R=(i,x,y=0,z=0)=>h[i].rotation.set(x,y,z),ti=m.ap1>.05;kp.m.scale.setScalar(k);kp.m.geometry=nivel?kp.g[0]:kp.g[1];
    const by=(-.35+.18*abs(onda(m))*m.wa)*k;kp.m.position.set(m.x,m.y+kp.alto*k+by,m.z);kp.m.rotation.set(.1*q,m.yaw,.035*onda(m)*m.wa);kp.ca=LP(kp.ca||0,CL(m.gv||0,-.5,.5),.08);
    if(!kp.re){for(const i of[10,11,12,14,15,16])h[i].rotation.set(0,0,0);kp.re=[mP(h[12],VC()),mP(h[16],VC())];}
    R(4,0,.03*onda(m)*m.wa);R(5,-.04,kp.ca*.4+.03*onda(m)*m.wa);R(6,.02-.2*q,kp.ca*.5+.1*sin(t*.6)*(1-s));R(7,.05,kp.ca*.4);R(8,.12+.25*q,kp.ca*.3+.15*sin(t*.6)*(1-s));R(9,m.at>0?.65*q:m.ob||m.obv?.2:.04+.03*sin(t*2));for(let i=0;i<4;i++)R(i,.02,.06*sin(t*1.1-(3-i)*.6)+.07*onda(m,-(3-i)*.1)*m.wa-kp.ca*.35);
    for(const[o,p,l]of[[10,0,0],[14,.5,1]]){R(o,0);R(o+1,0);R(o+2,0);const[z,y]=pie(m,p);pata(h[o],h[o+1],h[o+2],kp.re[l],z,y-by/k);R(o+3,ti?-.5:-.1+.05*sin(t));}
    kp.m.updateMatrixWorld(true);m.bo=kp.uz.map(g=>{g.parent.getWorldQuaternion(q0);q1.setFromEuler(new T.Euler(ti?-m.ap*.6:.5,m.yaw,0,'YXZ'));g.quaternion.copy(q0.invert()).multiply(q1);g.updateMatrixWorld(true);v0.set(0,.2,1.95).applyMatrix4(g.matrixWorld);return[v0.x,v0.y,v0.z];});
  };
  const ojo=new T.SpriteMaterial({color:0xff2a18,transparent:true,blending:T.AdditiveBlending,depthWrite:false,map:(()=>{const k=document.createElement('canvas');k.width=k.height=32;const q=k.getContext('2d'),g=q.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff9');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,32,32);return new T.CanvasTexture(k);})()});
  for(const k in IB)IB[k]=new T.SpriteMaterial({color:IB[k],transparent:true,blending:T.AdditiveBlending,depthWrite:false,map:ojo.map,opacity:.4});
  const ll=new T.SpriteMaterial({color:0xff9a3c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,map:ojo.map,opacity:.55}),VE=LU.filter(l=>l.k===1).map(l=>{const s=new T.Sprite(ll);s.position.set(l.x,l.y-.04,l.w);s.f=l.f;E.add(s);return s;});
  const monstruo=(m,i,t,dt)=>{
    const d=hypot(m.x-C.position.x,m.z-C.position.z);let b=MB[i];anda(m,dt);{const g=((m.yaw-(m.ly??m.yaw)+PI*3)%(PI*2))-PI;m.ly=m.yaw;m.gv=LP(m.gv||0,dt>0?g/dt*.35:0,min(1,dt*5));}const ve=m.st!==3&&d<48;
    if(m.t==='kp'){if(kp){kp.s??=(()=>{const s=mancha(2.4);E.add(s);return s;})();kp.s.visible=kp.m.visible=ve;kp.s.position.set(m.x,m.y+.035,m.z);kp.s.scale.setScalar(m.es*2);if(ve)kpp(m,t,m.fa,dt);}return;}
    if(!b){b=MB[i]=bicho(m.T.ma?'g'+(i%2?2:4):m.T.mo||m.t);if(m.T.ma)b.N.forEach(L=>L.length>2&&b.g.remove(L.pop()));b.s=mancha(m.t==='jefe'?1.5:m.t==='luison'?1:.75);E.add(b.s);if(m.T.ro){b.a=abanico(m.T.ve*.5,.64);b.o=new T.Sprite(ojo);b.o.scale.setScalar(m.t==='jefe'?.4:.26);E.add(b.o);}}
    b.g.visible=b.s.visible=ve;if(b.a)b.a.visible=ve&&m.st<4;if(b.o)b.o.visible=ve&&m.st!==4;if(!ve)return;const l=nivel>0&&d<22?0:1;if(b.l!==l+'|'+nivel){b.l=l+'|'+nivel;b.N.forEach((L,k)=>L.forEach(x=>{x.visible=k===l;x.material=mat(x.mm,x.kk+(m.T.ci?'c':m.T.ma?'q':''),{side:T.DoubleSide,...(m.T.ma?{map:null,color:new T.Color(.3,.27,.23),emissive:new T.Color(.004,.004,.003)}:{}),...(m.T.ci?{color:new T.Color(1.5,1.45,1.2),emissive:new T.Color(.02,.03,.02)}:{})});}));}b.s.position.set(m.x,m.y+.035,m.z);if(b.a){b.a.position.set(m.x,m.y+.06,m.z);b.a.rotation.y=m.yaw-PI/2;b.a.material.opacity=m.ap1>.05?.5:.15+.04*sin(t*5);}
    const y=PSE[m.t](b,m,t+i*3,m.fa);m.ca=LP(m.ca||0,m.st===4?1:0,min(1,dt*2.5));b.g.position.set(m.x,m.y+y+m.ca*.22,m.z);b.g.rotation.set(-m.ca*1.5,m.yaw,0,'YXZ');
    if(b.o){const a=m.t==='jefe'?1.78:1.78,q=m.t==='jefe'?.62:.2;b.o.position.set(m.x+sin(m.yaw)*q,m.y+a,m.z+cos(m.yaw)*q);m.bo=m.t==='jefe'?[[m.x+sin(m.yaw)+cos(m.yaw)*.9,m.y+1.6,m.z+cos(m.yaw)-sin(m.yaw)*.9],[m.x+sin(m.yaw)-cos(m.yaw)*.9,m.y+1.6,m.z+cos(m.yaw)+sin(m.yaw)*.9]]:[[m.x+sin(m.yaw)*.55-cos(m.yaw)*.2,m.y+1.35,m.z+cos(m.yaw)*.55+sin(m.yaw)*.2]];}
  };
  const vK=new T.Color(),TZ=[],lm=new T.LineBasicMaterial({color:0xffc070,transparent:true,blending:T.AdditiveBlending}),piG=new T.IcosahedronGeometry(.07,0),PI2=[];
  const V={PE,
    get nivel(){return nivel;},get escala(){return esc;},get cargando(){return pend;},C,R,E,zonas,get lamparas(){return luzA;},
    nivelar(n){nivel=n;const s=n>1;lin.castShadow=s;R.shadowMap.enabled=s;OT[1].visible=s;PT[2].visible=PT[3].visible=s;cer.visible=n>0;polvo.visible=n>0;viste();[...MB,...PE.values()].forEach(b=>b&&(b.l=''));V.medida(W,H);},
    escalar(e){esc=e;V.medida(W,H);},
    medida(w,h){W=w;H=h;R.setPixelRatio(min(devicePixelRatio||1,nivel>1?1.5:nivel?1.15:.85)*esc);R.setSize(w,h,false);C.aspect=w/h;C.fov=h>w?84:70;C.updateProjectionMatrix();},
    kp(M,z){const g=[M.g.tirano,M.g.tirano2];M.g.tirano.computeBoundingBox();kp={m:z.m,uz:[],g,alto:-M.g.tirano.boundingBox.min.y};for(const i of[13,17])kp.uz.push(z.m.skeleton.bones[i].children.find(c=>c.isMesh));for(const x of[z.mat,z.mU])x.envMapIntensity=0;E.add(z.m);V.kpf=z;},
    tiro(m,x,y,z){const b=m.bo&&m.bo[RN()*m.bo.length|0]||[m.x,m.y+1.3,m.z],g=new T.BufferGeometry().setFromPoints([new T.Vector3(...b),new T.Vector3(x+(RN()-.5)*.6,y+(RN()-.5)*.5,z+(RN()-.5)*.6)]),l=new T.Line(g,lm);l.t=.06;E.add(l);TZ.push(l);fog.position.set(...b);fog.intensity=14;fog.mt=0;},
    piedra(x,y,z,vx,vy,vz,b){const p=b?OB('botella',.9):new T.Mesh(piG,gri);if(b)p.rotation.z=1;p.position.set(x,y,z);Object.assign(p,{vx,vy,vz,t:4});E.add(p);PI2.push(p);p.b=b;return p;},
    objetos(c,ES,co){for(const g of[...IO,...LA])E.remove(g);IO.length=LA.length=0;for(const{t,p}of c.it){const[n,e]=NI[t],g=OB(n,e);g.position.set(p[0],p[2],p[1]);g.rotation.y=p[0]*7;g.t=t;{const s=new T.Sprite(IB[t]);s.scale.setScalar(.55/e);s.position.y=.1/e;g.add(s);}E.add(g);IO.push(g);}for(const l of c.la){const g=OB('lata',1);E.add(g);LA.push(g);}for(const m of PI3){E.remove(m);m.material.map.dispose();m.material.dispose();m.geometry.dispose();}PI3.length=0;const W=['MIRAME','NO MIRES','TE ESCUCHA','SILENCIO','NADIE SALE','ES UNO DE USTEDES','CORRE','REZA'];let k=0;co.forEach((L,z)=>L.forEach((r,i)=>i===ES.cp[z]?pared(r,String(ES.co[z]),z+1,1.5):pared(r,z===1&&i<2?'TE ESCUCHA':W[k++%W.length],0,1.7)));R.compile(E,C);},
    saca(id){const b=PE.get(id);if(b){E.remove(b.g,b.s);PE.delete(id);}},
    pantalla(x,y,z,o){v0.set(x,y,z).project(C);o.v=v0.z<1&&abs(v0.x)<1.1&&abs(v0.y)<1.1;o.x=(v0.x+1)/2*W;o.y=(1-v0.y)/2*H;return o;},
    dibuja(s,dt){
      const c=s.cam,t=s.t,ES=s.es,cal=c.z<20.4&&c.x>-25,fue=cal&&c.z>-73&&abs(c.x)<7.6,ra=s.ra||0,x=c.x,z=c.z;C.position.set(x,c.y,z);C.rotation.set(c.pitch,c.yaw+PI,c.ro||0,'YXZ');C.updateMatrixWorld();
      luzA=LP(luzA,ES.luz?1:0,min(1,dt*(ES.luz?1.2:9)));const pa=ES.luz&&luzA<.93?(RN()<.4?.2:1):1;
      for(const q of zonas){const b=q.b,d=hypot(max(b.min.x-x,0,x-b.max.x),max(b.min.z-z,0,z-b.max.z));q.g.visible=d<(cal===(q.z[0]==='c')?cal?58:34:cal?14:ES.pu[0]?0:46);}
      const am=cal?.95:LP(.15,.62,luzA*pa);cie.intensity=LP(cie.intensity,am+(s.ve||0),min(1,dt*4));if(cal&&ra)cie.intensity=.95+ra*5;cie.color.set(cal?0x7f9cd0:0xc9c2b0);cielo.visible=luna.visible=cal;cielo.position.set(x,0,z);luna.position.set(x+26,34,z-56);cielo.material.color.setScalar(1+ra*7);E.fog.color.lerp(vK.set(cal?0x101722:luzA>.5?0x0b0c0c:0x04060a),min(1,dt*3));E.background.copy(E.fog.color);lluvia.visible=fue;polvo.visible=nivel>0&&!fue;for(const n of[polvo,lluvia]){const u=n.material.uniforms;u.t.value=t;u.c.value.copy(C.position);u.h.value=H*R.getPixelRatio();}lluvia.material.uniforms.l.value=1+ra*4;E.fog.density=LP(E.fog.density,cal?.026:LP(.062,.03,luzA),min(1,dt*3));
      for(const m of mallas)if(m.lam)m.material.emissiveIntensity=luzA*pa*1.1;
      const f=[sin(c.yaw)*cos(c.pitch),sin(c.pitch),cos(c.yaw)*cos(c.pitch)],l=s.luz;{const k=min(.55,(s.al??8)*.45);lin.position.set(x-cos(c.yaw)*.12+f[0]*k,c.y-.1+f[1]*k,z+sin(c.yaw)*.12+f[2]*k);}lin.target.position.set(x+f[0]*8,c.y+f[1]*8,z+f[2]*8);lin.intensity=l*LP(lin.k??30,lin.k=CL((s.al??8)*6.2,7,46),.15);polvo.material.uniforms.f.value.set(...f);polvo.material.uniforms.l.value=l;{const a=min(7,s.al??5)*.62;cer.position.set(x+f[0]*a,max(.35,c.y+f[1]*a),z+f[2]*a);cer.intensity=l*CL(a*.75,.35,2.2);}
      const ot=s.gente.filter(o=>o.luz&&!o.muerto&&!o.oculto&&!o.esc&&hypot(o.x-x,o.z-z)<34).sort((a,b)=>hypot(a.x-x,a.z-z)-hypot(b.x-x,b.z-z));
      OT.forEach((L,i)=>{const o=ot[i];if(!o){L.intensity=0;return;}const g=cos(o.pitch);L.intensity=40;L.position.set(o.x+sin(o.yaw)*.5-cos(o.yaw)*.25,o.y+1.25,o.z+cos(o.yaw)*.5+sin(o.yaw)*.25);L.target.position.set(o.x+sin(o.yaw)*g*8,o.y+1.4+sin(o.pitch)*8,o.z+cos(o.yaw)*g*8);});
      if(s.nl!==s.nl0||!s.li||t-s.lt>.25){s.lt=t;s.li=LU.filter(q=>q.k===1?q.cal===cal:q.k===2?!cal&&luzA<.4:q.cal?cal||!ES.pu[0]:luzA>.02&&!cal).map(q=>[q,hypot(q.x-x,q.w-z)-(((q.x-x)*f[0]+(q.w-z)*f[2])>0?2:0)]).sort((a,b)=>a[1]-b[1]).slice(0,4);}
      PT.forEach((p,i)=>{const q=s.li[i]?.[0];if(!q||s.li[i][1]>30){p.intensity=0;return;}p.position.set(q.x,q.y-(q.k===1?-.1:.12),q.w);p.color.copy(q.c);if(q.k){p.intensity=q.k===1?3.4*(.84+.1*sin(t*9+q.f)+.06*sin(t*23+q.f*3)):5*(.45+.55*sin(t*2.4+q.f)**2)*(1-luzA);p.distance=q.k===1?8:7;return;}p.intensity=(q.cal?16:9*luzA*pa)*(sin(t*13+q.f*7)*sin(t*7.1+q.f)>.86&&q.f>6||s.mi>.55&&RN()<.12?.25:1);p.distance=q.cal?17:11;});
      if(!fog.mt||!cal)fog.intensity*=exp(-dt*28);
      PG.forEach((g,i)=>{const o=ES.pu[i]?0:1;g.a=LP(g.a,o,min(1,dt*(g.p.t?1.6:7)));if(g.p.t)g.position.y=-g.a*(g.p.h+.06);else{const k=g.p.w/2,a=g.a*1.5;g.position.set(g.p.x,0,g.p.z);if(g.p.ej==='x'){g.position.x+=-k+cos(a)*k;g.position.z+=sin(a)*k;g.rotation.y=-a;}else{g.position.z+=k-cos(a)*k;g.position.x+=sin(a)*k;g.rotation.y=PI/2-a;}}g.visible=!g.p.t||g.a<.98;g.cd.visible=ES.pu[i]>1;});
      VA.forEach((g,i)=>{const a=ES.bov||ES.va[i]>s.T;g.r.rotation.z=LP(g.r.rotation.z,a?5:0,min(1,dt*3))+(s.gira===i?dt*4:0);g.l.material.emissive.set(a?0x20ff40:0x801010);});
      pan.l.material.emissive.set(ES.luz?0x20ff40:0x901010);gen.l.material.emissive.set(ES.fu.e===2?0x20ff40:0x901010);gen.f.visible=ES.fu.e===2;pal.b.rotation.x=ES.pu[0]?0:1.1;pal.k.emissive.set(ES.ki?0x20ff40:0xc02010);if(fog.intensity<.5&&cal&&ES.sal&&z<-50){fog.position.set(-1,3,-74.5);fog.intensity=26;fog.mt=1;}else if(fog.mt&&z>=-50){fog.intensity=0;fog.mt=0;}
      fus.visible=ES.fu.e===0||ES.fu.e===1&&ES.fu.p===s.yo;if(ES.fu.e===0){fus.position.set(ES.fu.x,.42+.04*sin(t*2),ES.fu.z);fus.rotation.set(0,t*.6,.25);}else fus.position.set(x+f[0]*.55-cos(c.yaw)*-.22,c.y-.33,z+f[2]*.55-sin(c.yaw)*.22);
      VE.forEach(v=>{const d=hypot(v.position.x-x,v.position.z-z);v.visible=d<(cal?60:24);v.scale.setScalar((.34+.03*sin(t*11+v.f)+.03*sin(t*27+v.f))*(1+d*.02));});for(const k in IB)IB[k].opacity=.3+.16*sin(t*2.6);IO.forEach((g,i)=>{g.visible=!ES.it?.[i]&&hypot(g.position.x-x,g.position.z-z)<22;});(s.la||[]).forEach((l,i)=>{const g=LA[i];if(!g)return;g.visible=hypot(l.x-x,l.z-z)<18;const v=hypot(l.vx,l.vz);g.position.set(l.x,l.y+(l.tu?.06:.01),l.z);if(l.tu){g.rotation.set(l.ro,Math.atan2(l.vx||.01,l.vz||.01)+PI/2*0,PI/2,'YXZ');l.ro+=v*dt*14;}});
      {const h=s.h;mano.visible=!!h;if(h){mano.l=LP(mano.l||0,h.luz?1:0,min(1,dt*9));mano.b=LP(mano.b||0,h.bo?1:0,min(1,dt*9));const w=min(1,h.v/3),a=h.fa*(h.co?5.4:7.6)*.5;mano.gx=LP(mano.gx||0,CL(c.yaw-(mano.ya??c.yaw),-.1,.1),min(1,dt*10));mano.ya=c.yaw;const e=W<H?.62:1;mano.d.position.set((.24+sin(a)*.012*w)*e+mano.gx*.5,-.2-.3*(1-mano.l)+abs(cos(a))*.014*w,-.31);mano.d.rotation.set(.12,.1+mano.gx,.02);mano.i.position.set(-.27*e+mano.gx*.5,-.25-.35*(1-mano.b)+abs(sin(a))*.014*w,-.48);mano.d.visible=mano.l>.02;mano.i.visible=mano.b>.02;}}
      for(const o of s.gente)pint(o.id,o,t,dt);s.mon.forEach((m,i)=>monstruo(m,i,t,dt));
      for(let i=TZ.length;i--;){const q=TZ[i];q.t-=dt;if(q.t<0){E.remove(q);q.geometry.dispose();TZ.splice(i,1);}}
      for(let i=PI2.length;i--;){const p=PI2[i];p.t-=dt;p.vy-=9.8*dt;p.position.x+=p.vx*dt;p.position.y+=p.vy*dt;p.position.z+=p.vz*dt;if(p.position.y<.07){p.position.y=.07;p.vy=abs(p.vy)*.3;if(p.b)p.t=0;p.vx*=.4;p.vz*=.4;}p.rotation.x+=p.vz*dt*5;if(p.t<0){E.remove(p);PI2.splice(i,1);}}
      R.render(E,C);
    },
    fin(){E.traverse(o=>{o.geometry?.dispose();});TX.forEach(t=>t.dispose());MT.forEach(m=>m.dispose());V.kpf?.fin();R.dispose();}
  };
  V.nivelar(niv);return V;
}
