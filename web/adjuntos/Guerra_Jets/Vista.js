import*as T from'/web/js/lib/Three/three.module.min.js';
import{atmosphere}from'/web/js/lib/Cielo.js';
import{CI1}from'./Ciudad.js';
import{CL,rota}from'./Vuelo.js';
import{CM1}from'./Clima.js';
const B='/web/adjuntos/Guerra_Jets/',RN=Math.random;
export const CO=['#e8483c','#3c8ce8','#4cc060','#f0b429','#b45ce0','#36c5c0','#f07ab0','#f08030'];
export async function VI1(cv,context,nivel){
  const R=new T.WebGLRenderer({canvas:cv,context}),ES=new T.Scene(),CA=new T.PerspectiveCamera(62,1,1,30000),sol=new T.Vector3(.55,.62,.42).normalize();
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
  const u={uS:{value:sol},uC:{value:new T.Color(2.15,1.98,1.7)},uH:{value:new T.Color(.62,.78,1)},uG:{value:new T.Color(.34,.33,.28)},uT:{value:0},uK:{value:0},uL:{value:0},uP:{value:new T.Vector3()},uW:{value:new T.Vector3()}},ci=atmosphere(sol,nivel<2);ES.add(ci);
  const[C,fb,tx]=await Promise.all([CI1(u,Math.min(4,R.capabilities.getMaxAnisotropy()),nivel),fetch(B+'f16.bin').then(r=>r.arrayBuffer()),new T.TextureLoader().loadAsync(B+'f16.webp')]);ES.add(C.g);
  tx.colorSpace=T.SRGBColorSpace;tx.flipY=false;tx.anisotropy=4;
  const ds=new T.DirectionalLight(0xfff2dc,4.2);ds.position.copy(sol).multiplyScalar(10);const hm=new T.HemisphereLight(0xbcd4ff,0x8d8672,3.4);ES.add(ds,hm);
  const hl=new DataView(fb).getUint32(0,true),K=JSON.parse(new TextDecoder().decode(new Uint8Array(fb,4,hl)));let o=4+hl;
  const P=new Int16Array(fb.slice(o,o+=K.n*6)),Nn=new Int8Array(fb.slice(o,o+=K.n*3));o+=(K.n*9)%2;const U=new Uint16Array(fb.slice(o,o+=K.n*4)),I=new Uint16Array(fb.slice(o,o+K.i*2));
  const pa=new T.BufferAttribute(P,3,true),na=new T.BufferAttribute(Nn,3,true),ua=new T.BufferAttribute(U,2,true),geo=(a,n)=>{const q=new T.BufferGeometry();q.setAttribute('position',pa);q.setAttribute('normal',na);q.setAttribute('uv',ua);q.index=new T.BufferAttribute(I.slice(a,a+n),1);q.boundingSphere=new T.Sphere(new T.Vector3(),1.2);return q;};
  const met=(c,k=1.25)=>{const m=new T.MeshStandardMaterial({map:tx,roughness:.62,side:T.DoubleSide});m.color.set(c).multiplyScalar(k);return m;},mt=met('#fff'),vi=new T.MeshStandardMaterial({color:0x0a0d12,roughness:.1,metalness:.6}),pi=new T.MeshStandardMaterial({color:0x39402f}),GE={},ME=new Map();
  for(const k in K.g)GE[k]=geo(...K.g[k]);const todo=geo(0,K.i),EJ={ad:[-1.8,.15,-3.3],ai:[1.8,.15,-3.3],fd:[-2.2,.15,1.5],fi:[2.2,.15,1.5],pd:[-1.8,0,-8],pi:[1.8,0,-8],timon:[0,2,-8]},color=c=>{if(!ME.has(c))ME.set(c,[met(c,2.6),met(new T.Color(c).lerp(new T.Color('#fff'),.55),1.5)]);return ME.get(c);};
  const gf=new T.ConeGeometry(.62,7,14,1,true);gf.rotateX(-Math.PI/2);gf.translate(0,.1,-3.5);
  const X={C,CA,R,ES,nivel,escala:1};

  X.avion=b=>{
    const A=new T.Group(),c=new T.Group(),Q={},[cc,cl]=color(b.col);
    for(const k in GE){const m=new T.Mesh(GE[k],k==='vidrio'?vi:k==='piloto'?pi:k==='timon'?cc:mt),h=new T.Group(),e=EJ[k]||[0,0,0];m.scale.setScalar(K.r);m.position.set(-e[0],-e[1],-e[2]);h.position.set(...e);h.add(m);c.add(h);Q[k]=h;m.renderOrder=-2;if(GM[k]){const r=m.clone();r.geometry=GM[k];r.visible=false;h.add(r);}}
    const l=new T.Mesh(todo,cl);l.scale.setScalar(K.r);l.renderOrder=-2;
    const f=new T.Mesh(gf,new T.ShaderMaterial({uniforms:{f:{value:0},t:u.uT},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying float z;void main(){z=-position.z/7.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float f,t;varying float z;void main(){float d=.75+.25*sin(z*34.-t*60.);gl_FragColor=vec4(mix(vec3(.5,.6,1.),vec3(1.,.45,.12),z)*d*pow(1.-clamp(z,0.,1.),1.6)*f*1.6,1.);}'}));f.renderOrder=99;f.position.z=-9.8;
    A.add(c,l,f);ES.add(A);b.vs={A,c,l,f,Q};
  };
  X.quitar=b=>{if(!b.vs)return;ES.remove(b.vs.A);b.vs.f.material.dispose();b.vs=null;};
  const AL=[['ala1','ai','fi'],['ala_1','ad','fd']],GM={};for(const k of AL.flat()){const g=GE[k],x=g.index.array,n=[];for(let i=0;i<x.length;i+=3){const c=Math.abs((P[x[i]*3]+P[x[i+1]*3]+P[x[i+2]*3])/98301*K.r);if(c<3.1+.35*((i/3*7|0)%3))n.push(x[i],x[i+1],x[i+2]);}GM[k]=g.clone();GM[k].setIndex(n);GM[k].boundingSphere=g.boundingSphere;}
  X.pintar=(b,ve)=>{
    const s=b.vs,o=b.o,Q=s.Q;s.A.visible=ve;if(!ve)return;s.A.position.set(...o.p);s.A.quaternion.set(...o.q);
    const d=s.A.position.distanceTo(CA.position),ce=d<700;s.c.visible=ce;s.l.visible=!ce;s.A.scale.setScalar(CL(d/900,1,2.2));s.f.material.uniforms.f.value=.12+o.pos*.6;s.f.scale.z=.45+o.pos*.4;
    if(ce){Q.ad.rotation.x=o.s[0]*.35;Q.ai.rotation.x=-o.s[0]*.35;Q.pd.rotation.x=o.s[1]*.3+o.s[0]*.12;Q.pi.rotation.x=o.s[1]*.3-o.s[0]*.12;Q.timon.rotation.y=o.s[2]*.3;Q.fd.rotation.x=Q.fi.rotation.x=CL(o.a,0,.4)*.5;AL.forEach((l,i)=>{const r=b.hp<=30&&b.lr===i;l.forEach(k=>{Q[k].visible=!!o.al[i];Q[k].children[0].visible=!r;Q[k].children[1].visible=r;});});}
  };
  const TZ=[];X.trozo=(b,i)=>{if(!b.vs)return;const g=new T.Group();for(const k of i<2?AL[i]:i>2?[AL[i-3][1]]:['cuerpo','motor']){const m=b.vs.Q[k].clone();m.visible=true;g.add(m);}g.position.set(...b.o.p);g.quaternion.set(...b.o.q);ES.add(g);TZ.push({m:g,v:b.o.v.map(v=>v*(.55+RN()*.3)+RN()*24-12),s:i%3?-1:1,t:9,h:1});};

  const N=700,pp=new Float32Array(N*3).fill(1e9),pc=new Float32Array(N*4),ps=new Float32Array(N),PA=Array.from({length:N},()=>null),pg=new T.BufferGeometry();let pn=0;
  pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('c',new T.BufferAttribute(pc,4));pg.setAttribute('s',new T.BufferAttribute(ps,1));
  const pm=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:700},b:{value:1}},vertexShader:'attribute vec4 c;attribute float s;uniform float h;varying vec4 v;void main(){v=c;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=min(h*.7,h*s/gl_Position.w);}',fragmentShader:`varying vec4 v;uniform float b;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;float n=.75+.25*sin(p.x*17.+v.r*9.)*sin(p.y*15.+v.a*20.);gl_FragColor=vec4(v.rgb*(v.r>1.?1.:b),v.a*smoothstep(1.,.25,d)*n);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),pt=new T.Points(pg,pm);pt.frustumCulled=false;pt.renderOrder=98;ES.add(pt);
  X.humo=(p,v,t,s,c,a=1,cr=0,fr=1)=>{PA[pn]={p:[...p],v:[...v],t,T:t,s,c,a,cr,fr};pn=(pn+1)%N;};
  X.explota=(p,v,k)=>{const w=v.map(a=>a*.25),r=n=>(RN()-.5)*n;for(let i=0;i<(X.nivel?16:9);i++)X.humo(p,w.map(a=>a+r(46*k)),.5+RN()*.5,(9+RN()*10)*k,[4,1.5+RN(),.35],.9,14*k,2);for(let i=0;i<(X.nivel?14:7);i++)X.humo(p,w.map(a=>a+r(30*k)),1.6+RN()*1.6,(10+RN()*12)*k,[.13,.12,.11],.7,9*k,1.6);X.humo(p,[0,0,0],.16,75*k,[7,5,3],1);};
  const cj=new T.BoxGeometry(1,1,1),bm=new T.InstancedMesh(cj,new T.MeshBasicMaterial({color:new T.Color(5,3.2,1)}),260),gm=new T.CylinderGeometry(.16,.2,4.2,7);gm.rotateX(Math.PI/2);
  const mm=new T.InstancedMesh(gm,new T.MeshStandardMaterial({color:0xe8e8e8,roughness:.5}),40),mx=new T.Matrix4(),q1=new T.Quaternion(),z1=new T.Vector3(0,0,1),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3();bm.frustumCulled=mm.frustumCulled=false;bm.count=mm.count=0;ES.add(bm,mm);
  const MG=new T.Group();{const a=new T.MeshStandardMaterial({color:0xf2f2f2,roughness:.5}),r=new T.MeshStandardMaterial({color:0xd0281c,roughness:.6}),p=(g,m,z)=>{const o=new T.Mesh(g,m);o.position.z=z;MG.add(o);};p(gm,a,0);p(new T.ConeGeometry(.17,.7,10).rotateX(Math.PI/2),r,2.4);for(const z of[-1.7,.9]){const k=z<0?1.8:1.2;p(new T.BoxGeometry(k,.07,.6),r,z);p(new T.BoxGeometry(.07,k,.6),r,z);}p(new T.SphereGeometry(.36,10,8).scale(1,1,2),new T.MeshBasicMaterial({color:new T.Color(6,2.6,.6)}),-3);}MG.visible=false;ES.add(MG);
  const pone=(im,i,p,v,w,l)=>{v1.set(...v).normalize();q1.setFromUnitVectors(z1,v1);const d=v2.set(...p).distanceTo(CA.position),a=w*Math.max(1,d/260);im.setMatrixAt(i,mx.compose(v2,q1,v3.set(a,a,l)));};
  const LL=nivel?1500:800,lp=new Float32Array(LL*6),lk=new Float32Array(LL*2);for(let i=0;i<LL;i++){const a=[RN()*70,RN()*44,RN()*70];lp.set([...a,...a],i*6);lk[i*2+1]=1;}
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(lp,3));lg.setAttribute('k',new T.BufferAttribute(lk,1));
  const llu=new T.LineSegments(lg,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:'attribute float k;uniform float uT;uniform vec3 uP,uW;varying float v;void main(){vec3 b=vec3(70.,44.,70.),p=position+vec3(5.,-34.,7.)*uT;p=mod(p-uP+b*.5,b)-b*.5+uP;p-=(vec3(5.,-34.,7.)-uW)*k*.03;v=k;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:`uniform float uL;uniform vec3 uH;varying float v;void main(){gl_FragColor=vec4(uH*1.7+.1,min(.8,uL*.62)*(1.-v*.7));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));llu.frustumCulled=false;llu.renderOrder=99;ES.add(llu);
  const K1=new T.Color(),cu=ci.material.uniforms,tn=(c,a,w,s,k,W,S,K)=>c.setRGB(...a).lerp(K1.setRGB(...W),w).lerp(K1.setRGB(...S),s).lerp(K1.setRGB(...K),k);
  const cm=CM1(ES,u,nivel);
  X.clima=(cl,y,t)=>{
    const[s,l,w,k]=cl;cm.pon(t,cl,y,CA.aspect,R.domElement.height*.8,X.nivel);
    sol.set(.55,.62-.42*w,.42).normalize();ds.position.copy(sol).multiplyScalar(10);
    tn(u.uC.value,[2.15,1.98,1.7],w,s,k,[2.5,1.3,.65],[.4,.43,.47],[.09,.13,.24]);tn(u.uH.value,[.62,.78,1],w,s,k,[.8,.58,.56],[.27,.33,.39],[.03,.05,.105]).addScalar(y*.9);tn(u.uG.value,[.34,.33,.28],w,s,k,[.32,.25,.22],[.2,.21,.21],[.03,.03,.035]);tn(u.uN.value,[.6,.72,.88],w,s,k,[.82,.56,.5],[.27,.33,.385],[.012,.02,.042]);
    u.uV.value=2.4e-5+6.5e-5*l;u.uK.value=k;u.uL.value=l;ds.color.copy(u.uC.value).multiplyScalar(.5);ds.intensity=4.2-1.2*k;hm.intensity=(3.4-1.3*s)*(1-.66*k)+y*4;pm.uniforms.b.value=(1-.45*s)*(1-.86*k);
    cu.clock.value=t%7200;cu.warm.value=Math.round(w*50)/50;cu.storm.value=Math.round(s*50)/50;cu.night.value=k;R.toneMappingExposure=1+y*.6;llu.visible=l>.02;
  };
  X.rayo=h=>cm.rayo(h,CA.position.toArray());
  X.dibuja=(Q,MS,dt,cam,re)=>{
    u.uT.value=(u.uT.value+dt)%3600;CA.position.set(...cam.p);if(X.sa>0){X.sa=Math.max(0,X.sa-dt*1.6);CA.position.add(v1.set(RN()-.5,RN()-.5,RN()-.5).multiplyScalar(X.sa*X.sa*1.6));}
    CA.up.set(...cam.u);CA.lookAt(v1.set(...cam.a));if(Math.abs(CA.fov-cam.fov)>.01){CA.fov=cam.fov;CA.updateProjectionMatrix();}CA.updateMatrixWorld();ci.position.copy(CA.position);u.uP.value.copy(CA.position);u.uW.value.set(...cam.v||[0,0,0]);
    let n=0;for(const q of Q)if(n<260)pone(bm,n++,q.p,q.v,.16,9);bm.count=n;bm.instanceMatrix.needsUpdate=true;n=0;for(const m of MS)if(n<40)pone(mm,n++,m.p,m.v,1,1);mm.count=n;mm.instanceMatrix.needsUpdate=true;
    for(let i=TZ.length-1;i>=0;i--){const r=TZ[i];r.t-=dt;r.v[1]-=9.8*dt;const p=r.m.position;for(const[k,a]of['x','y','z'].entries()){r.v[k]*=1-dt*.35;p[a]+=r.v[k]*dt;}r.m.rotateZ(r.s*4*dt);r.m.rotateX(2.6*dt);if((r.h-=dt)<0){r.h=.06;X.humo(p.toArray(),[0,3,0],1.4,4,[.1,.09,.09],.5,5);}if(r.t<0||p.y<C.alto(p.x,p.z)){ES.remove(r.m);TZ.splice(i,1);}}
    for(let i=0;i<N;i++){const q=PA[i];if(!q)continue;q.t-=dt;if(q.t<=0){PA[i]=null;pp[i*3]=pp[i*3+1]=pp[i*3+2]=1e9;continue;}const f=Math.exp(-q.fr*dt);q.s+=q.cr*dt;for(let k=0;k<3;k++){q.v[k]*=f;q.p[k]+=q.v[k]*dt;pp[i*3+k]=q.p[k];pc[i*4+k]=q.c[k];}pc[i*4+3]=q.a*Math.min(1,q.t/q.T*1.5);ps[i]=q.s;}
    for(const k in pg.attributes)pg.attributes[k].needsUpdate=true;X.vis=C.ver(CA.position,X.escala<.7?.8:1);R.render(ES,CA);
    if(re){
      C2.position.set(...re.p);C2.up.set(...re.u);C2.lookAt(v1.set(...re.a));C2.fov=re.f;C2.aspect=re.w/re.h;C2.updateProjectionMatrix();C2.updateMatrixWorld();ci.position.copy(C2.position);const l=llu.visible,h=pm.uniforms.h.value;llu.visible=false;cm.limpio(false);pm.uniforms.h.value=re.h*R.getPixelRatio()*.8;
      const nm=mm.count,cg=C.g.visible;C.g.visible=cm.g.visible=false;ci.visible=false;R.setClearColor(u.uK.value>.5?0x3a5a80:0x86b4e0);mm.count=0;const oc=[...re.O,pt,bm,...TZ.map(r=>r.m)];for(const o of oc)o.visible=false;{MG.visible=true;MG.children[MG.children.length-1].visible=!!re.m.e;MG.position.set(...re.m.p);MG.scale.set(re.s,re.s,re.s*.4);MG.quaternion.setFromUnitVectors(z1,v1.set(...re.m.v).normalize());MG.rotateZ(.6);}R.setScissorTest(true);R.setScissor(re.x,H-re.y-re.h,re.w,re.h);R.setViewport(re.x,H-re.y-re.h,re.w,re.h);R.render(ES,C2);R.setScissorTest(false);R.setViewport(0,0,W,H);llu.visible=l;pm.uniforms.h.value=h;C.g.visible=cg;cm.g.visible=ci.visible=true;R.setClearColor(0);mm.count=nm;MG.visible=false;for(const o of oc)o.visible=true;
    }
  };
  X.pantalla=(p,s)=>{v1.set(...p).project(CA);v2.set(...p).sub(CA.position);s.a=v2.dot(CA.getWorldDirection(v3))>0;s.x=(v1.x*.5+.5)*W;s.y=(.5-v1.y*.5)*H;s.v=s.a&&Math.abs(v1.x)<.97&&Math.abs(v1.y)<.95;if(!s.v){v1.set(...p).applyMatrix4(CA.matrixWorldInverse);const n=Math.hypot(v1.x,v1.y)||1;s.dx=v1.x/n;s.dy=-v1.y/n;}return s;};
  X.sacude=k=>{X.sa=Math.min(1.2,Math.max(X.sa||0,k));};
  const C2=new T.PerspectiveCamera(50,1.7,1,20000);let W=1,H=1;X.medida=(w=W,h=H)=>{W=w;H=h;R.setPixelRatio(Math.min(devicePixelRatio,[1,1.25,1.75][X.nivel])*X.escala);R.setSize(w,h,false);CA.aspect=w/h;CA.updateProjectionMatrix();pm.uniforms.h.value=R.domElement.height*.8;};
  X.nivelar=n=>{X.nivel=n;C.nivelar(n);X.medida();};X.escalar=e=>{X.escala=CL(e,.5,1);X.medida();};
  X.fin=()=>{cm.fin();R.dispose();};X.mapa=C.s.image;return X;
}
