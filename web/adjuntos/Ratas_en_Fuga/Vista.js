import*as T from'../../js/lib/Three/three.module.min.js';
import{MD1}from'../Caca/Vista.js';
export{MD1};
const{sin,cos,PI,abs,min,max,floor,hypot,exp,random:RN}=Math,BS='/web/adjuntos/Caca/',C=16,NR=64,V3=T.Vector3;
const MA=[null,['barro','barron',.16],['t3','n3',.12],['t6','n6',.125],['t9','n9',.2]];
const CA=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]];
const TE=[['t4',[1,1,1],[2,1.75,1.5],'t6',.62],['t2',[1,.95,.9],[1.9,1.5,1.2],'t7',.6],['t0',[.75,.8,.82],[1.7,1.6,1.5],'t6',.5],['t8',[1.7,1.6,1.5],[2.2,1.8,1.3],'t7',.7],['t1',[1.2,1.25,1.35],[1.6,1.65,1.7],'t5',.7]];
export function VI1(cv,gl,niv,MO){
  const re=new T.WebGLRenderer({canvas:cv,context:gl});re.setClearColor(0x07090c,1);re.shadowMap.enabled=true;re.shadowMap.type=T.PCFSoftShadowMap;re.toneMapping=T.ACESFilmicToneMapping;re.toneMappingExposure=1.25;
  const es=new T.Scene(),ca=new T.PerspectiveCamera(50,1,.12,220),TL=new T.TextureLoader(),TX=new Map();es.fog=new T.Fog(0x07090c,60,170);
  let W=1,H=1,e1=1,L=null,mu=null,CH=new Map(),su=new Set(),tm=0;
  const tx=(n,s)=>{if(TX.has(n))return TX.get(n);const t=TL.load(BS+n+'.webp');t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(/^m/.test(n))t.flipY=false;if(s)t.colorSpace=T.SRGBColorSpace;TX.set(n,t);return t;};
  const luz=m=>{m.onBeforeCompile=s=>{s.vertexShader='attribute vec3 lu;varying vec3 vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=lu;');s.fragmentShader='varying vec3 vL;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vL*(.55+.45*dot(normal,normalize(vViewPosition)));');};return m;};
  const MT=MA.map(a=>a&&luz(new T.MeshLambertMaterial({map:tx(a[0],1),normalMap:tx(a[1]),vertexColors:true})));MT[1].color.setRGB(2,1.75,1.5);MT[2].color.setRGB(1.25,1.2,1.15);
  const pa=luz(new T.MeshLambertMaterial({map:tx('t4',1),normalMap:tx('n4'),vertexColors:true}));
  const so=new T.DirectionalLight(0xfff0dd,1.5),he=new T.HemisphereLight(0x9fb6d0,0x6a5646,1.25);so.castShadow=true;so.shadow.mapSize.set(1024,1024);so.shadow.bias=-.0012;so.shadow.normalBias=.06;es.add(so,so.target,he);
  const gc=(x,y,z)=>x<0||y<0||z<0||x>=L.W||y>=L.H||z>=L.D?0:L.g[x+L.W*(y+L.H*z)],lib=(x,y,z)=>x<0||z<0||x>=L.W||z>=L.D||y<0?1:gc(x,y,z)?1:0;
  const lz=(x,y,z,nx,ny,nz,o)=>{o[0]=o[1]=o[2]=0;for(const q of L.lu){const dx=q[0]-x,dy=q[1]-y,dz=(q[3]??L.D*.8)-z,d=hypot(dx,dy,dz)||1;if(d>20)continue;const k=max(0,(dx*nx+dy*ny+dz*nz)/d*.8+.2)*(1-d/20)**2*4.2;for(let i=0;i<3;i++)o[i]+=q[2][i]*k;}};
  const tie=(x,y,z)=>{const s=sin(x*12.9+y*78.2+z*37.7)*43758.5;return s-floor(s)-.5;};
  const vert=(x,y,z,o)=>{let du=0,nx=0,ny=0,nz=0;for(let i=0;i<8;i++){const a=i&1,b=i>>1&1,c=i>>2,v=gc(x-a,y-b,z-c);if(v>2)du=1;if(v){nx+=a?1:-1;ny+=b?1:-1;nz+=c?1:-1;}}if(x<=0||y<=0||z<=0||x>=L.W||y>=L.H||z>=L.D)du=1;const l=hypot(nx,ny,nz)||1;o.n=[nx/l,ny/l,nz/l];o.du=du;const k=du?0:.34;o.p=[x+tie(x,y,z)*k,y+tie(y,z,x)*k*.6,z+tie(z,x,y)*k];return o;};
  const troz=(cx,cy,cz)=>{
    const id=cx+','+cy+','+cz,B=[0,1,2,3,4].map(()=>({p:[],n:[],u:[],c:[],l:[],i:[]})),o={},q=[0,0,0];
    for(let z=cz*C;z<min(L.D,cz*C+C);z++)for(let y=cy*C;y<min(L.H,cy*C+C);y++)for(let x=cx*C;x<min(L.W,cx*C+C);x++){
      const v=gc(x,y,z);if(!v)continue;const b=B[v],ma=MA[v];
      for(const[n,a,e]of CA){
        const X=x+n[0],Y=y+n[1],Z=z+n[2];if(gc(X,Y,Z)||Y<0||X<0||X>=L.W||Z<0||L.m&&Z>=L.D)continue;const k=b.p.length/3,ao=[];
        for(let i=0;i<4;i++){const s=i===1||i===2?1:0,t=i>1?1:0,px=x+(n[0]>0?1:0)+a[0]*s+e[0]*t,py=y+(n[1]>0?1:0)+a[1]*s+e[1]*t,pz=z+(n[2]>0?1:0)+a[2]*s+e[2]*t,A=s?1:-1,E=t?1:-1;
          const s1=lib(X+a[0]*A,Y+a[1]*A,Z+a[2]*A),s2=lib(X+e[0]*E,Y+e[1]*E,Z+e[2]*E),s3=lib(X+a[0]*A+e[0]*E,Y+a[1]*A+e[1]*E,Z+a[2]*A+e[2]*E),oc=1-(s1&&s2?3:s1+s2+s3)*.21;ao.push(oc);
          vert(px,py,pz,o);let N=n;if(!o.du&&v<3){N=[n[0]*.45+o.n[0]*.75,n[1]*.45+o.n[1]*.75,n[2]*.45+o.n[2]*.75];const l=hypot(...N)||1;N=N.map(w=>w/l);}
          b.p.push(...o.p);b.n.push(...N);const m=ma[2];b.u.push((n[0]?pz:px)*m,(n[1]?pz:py)*m);b.c.push(oc,oc,oc);lz(...o.p,...N,q);b.l.push(q[0]*oc,q[1]*oc,q[2]*oc);}
        ao[0]+ao[2]>ao[1]+ao[3]?b.i.push(k,k+1,k+2,k,k+2,k+3):b.i.push(k+1,k+2,k+3,k+1,k+3,k);
      }
    }
    const v=CH.get(id);if(v)for(const m of v){mu.remove(m);m.geometry.dispose();}const l=[];B.forEach((b,i)=>{if(!b.i.length)return;const m=new T.Mesh(geo(b),MT[i]);m.castShadow=m.receiveShadow=true;mu.add(m);l.push(m);});CH.set(id,l);
  };
  const geo=b=>{const g=new T.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new T.Float32BufferAttribute(a,s));f('position',b.p,3);f('normal',b.n,3);f('uv',b.u,2);f('color',b.c,3);f('lu',b.l,3);g.setIndex(b.i);return g;};
  const plano=(w,h,P,m,fl)=>{const b={p:[],n:[],u:[],c:[],l:[],i:[]},q=[0,0,0],nx=Math.ceil(w/3),ny=Math.ceil(h/3);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const[p,n]=P(i/nx*w,j/ny*h);b.p.push(...p);b.n.push(...n);b.u.push(i/nx*w*.07,j/ny*h*.07);b.c.push(.62,.62,.62);lz(...p,...n,q);b.l.push(q[0]*.7,q[1]*.7,q[2]*.7);if(i<nx&&j<ny){const k=j*(nx+1)+i,a=k+1,c=k+nx+1,d=c+1;fl?b.i.push(k,c,a,a,c,d):b.i.push(k,a,c,a,d,c);}}const e=new T.Mesh(geo(b),m);e.receiveShadow=true;return e;};
  const me=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.6,...o}),hi=me(0x6d5848,{roughness:.75,side:2,map:tx('t7',1)}),neg=new T.MeshBasicMaterial({color:0x020202}),tra=new T.MeshLambertMaterial({map:tx('m_mousetrap',1)});
  const foc=new T.MeshBasicMaterial({color:0xfff1cc});
  const rg=MO.street_rat.clone();rg.computeBoundingBox();{const q=rg.boundingBox,s=2.9/(q.max.z-q.min.z);rg.scale(s,s,s);rg.translate(0,-q.min.y*s,-.35);}
  const rm=new T.MeshLambertMaterial({map:tx('m_street_rat',1),normalMap:tx('mn_street_rat')});rm.color.setRGB(4.2,3.7,3.3);
  rm.onBeforeCompile=s=>{s.vertexShader='attribute vec3 fa;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;float q=clamp(-position.z*.55-.2,0.,1.);transformed.x+=sin(fa.x+position.z*2.4)*.2*q*(.35+fa.y);float pi=smoothstep(.28,.0,position.y)*(1.-q);transformed.z+=sin(fa.x*2.+(position.z>.35?0.:3.14)+(position.x>0.?0.:2.6))*.3*pi*fa.y;transformed.y+=max(0.,cos(fa.x*2.+(position.z>.35?0.:3.14)+(position.x>0.?0.:2.6)))*.14*pi*fa.y+abs(sin(fa.x*2.))*.05*fa.y;`);};
  const RI=new T.InstancedMesh(rg,rm,NR),FA=new T.InstancedBufferAttribute(new Float32Array(NR*3),3);rg.setAttribute('fa',FA);RI.castShadow=true;RI.frustumCulled=false;RI.setColorAt(0,new T.Color(1,1,1));es.add(RI);
  const pg=new T.SphereGeometry(1.15,16,6,0,PI*2,0,PI*.42),pc=[];for(let i=0;i<pg.attributes.position.count;i++){const a=floor((Math.atan2(pg.attributes.position.getZ(i),pg.attributes.position.getX(i))/PI*4)+8)%2;pc.push(...(a?[.85,.06,.05]:[.95,.95,.92]));}pg.setAttribute('color',new T.Float32BufferAttribute(pc,3));
  const PI1=new T.InstancedMesh(pg,new T.MeshLambertMaterial({vertexColors:true,side:2}),NR),PA2=new T.InstancedMesh(new T.CylinderGeometry(.03,.03,1.3,5),me(0x222222),NR);PI1.frustumCulled=PA2.frustumCulled=false;PI1.castShadow=true;es.add(PI1,PA2);
  const an=new T.Mesh(new T.TorusGeometry(1.25,.09,6,28),new T.MeshBasicMaterial({color:0xffc53d,depthTest:false,transparent:true}));an.renderOrder=5;an.visible=false;es.add(an);
  const cu=new T.Mesh(new T.RingGeometry(.55,.75,20),new T.MeshBasicMaterial({color:0x52c7ff,depthTest:false,transparent:true}));cu.renderOrder=6;cu.visible=false;es.add(cu);
  const NP=500,px=new Float32Array(NP*3),pcx=new Float32Array(NP*3),pv=[],pg1=new T.BufferGeometry();pg1.setAttribute('position',new T.BufferAttribute(px,3));pg1.setAttribute('color',new T.BufferAttribute(pcx,3));const pun=new T.Points(pg1,new T.PointsMaterial({size:.28,vertexColors:true}));pun.frustumCulled=false;es.add(pun);px.fill(-999);let ip=0;
  const ag=new T.Mesh(new T.PlaneGeometry(1,1,48,16),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},vertexShader:'uniform float t;varying vec3 P;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=sin(p.x*.8+t*1.7)*.09+sin(p.z*1.1+t*1.3)*.07;P=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'uniform float t;varying vec3 P;void main(){vec2 q=P.xz;float a=0.;for(int i=0;i<3;i++){float f=float(i);q+=vec2(sin(q.y*1.3+t*.6+f),cos(q.x*1.1-t*.5+f*2.));a+=1./(.06+abs(sin(q.x)+cos(q.y)));}a=pow(a*.07,1.6);gl_FragColor=vec4(vec3(.03,.13,.1)+vec3(.25,.5,.35)*min(a,.9),.86);}'}));ag.rotation.x=-PI/2;es.add(ag);
  const ti=(t,c)=>{const e=document.createElement('canvas');e.width=256;e.height=64;const x=e.getContext('2d');x.font='700 42px sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='#000';x.strokeText(t,128,34);x.fillStyle=c;x.fillText(t,128,34);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(e),transparent:true}));s.scale.set(6,1.5,1);return s;};
  const O=new T.Object3D(),M4=new T.Matrix4(),v1=new V3(),v2=new V3(),ray=new T.Raycaster(),CO=new T.Color();O.rotation.order='YXZ';
  const liq=new T.MeshBasicMaterial({color:0x1c4a36,transparent:true,opacity:.72,depthWrite:false});
  let ex=null,TR=[];
  const V={T,ca,es,
    medida(w,h){W=w;H=h;const r=min(devicePixelRatio||1,niv>1?1.6:niv?1.25:1)*e1;re.setPixelRatio(r);re.setSize(w,h,false);ca.aspect=w/h;ca.updateProjectionMatrix();},
    nivelar(n){niv=n;so.castShadow=n>0;V.medida(W,H);},escalar(k){e1=k;V.medida(W,H);},get niv(){return niv;},get e1(){return e1;},
    nivel1(l,trs){
      L=l;if(mu){es.remove(mu);mu.traverse(o=>{if(o.geometry)o.geometry.dispose();});}mu=new T.Group();es.add(mu);{const q=TE[L.te||0],k=n=>'n'+n.slice(1);pa.map=tx(q[0],1);pa.normalMap=tx(k(q[0]));pa.color.setRGB(...q[1]);MT[1].color.setRGB(...q[2]);MT[3].map=tx(q[3],1);MT[3].normalMap=tx(k(q[3]));MT[3].color.setScalar(q[3]==='t6'?1:1.7);}CH.clear();su.clear();TR=[];px.fill(-999);
      for(let z=0;z*C<L.D;z++)for(let y=0;y*C<L.H;y++)for(let x=0;x*C<L.W;x++)troz(x,y,z);
      mu.add(plano(L.W+50,L.H+50,(a,b)=>[[a-25,b-24,-.3],[0,0,1]],pa));
      if(L.m){mu.add(plano(L.W,L.H+4,(a,b)=>[[a,b,L.D+.05],[0,0,-1]],pa,1));mu.add(plano(L.D+1,L.H+4,(a,b)=>[[-.05,b,a-.3],[1,0,0]],pa,1));mu.add(plano(L.D+1,L.H+4,(a,b)=>[[L.W+.05,b,a-.3],[-1,0,0]],pa));}
      for(const p of L.pz||[]){const w=p[2]-p[0]+1,h=p[3]-p[1]+.75,a=new T.Mesh(ag.geometry.clone(),ag.material);a.rotation.x=-PI/2;a.scale.set(w,L.D,1);a.position.set(p[0]+w/2,p[1]+h,L.D/2);mu.add(a);const b=new T.Mesh(new T.BoxGeometry(w,h,L.D-.1),liq);b.position.set(p[0]+w/2,p[1]+h/2,L.D/2);mu.add(b);}
      ag.scale.set(L.W,L.D,1);ag.position.set(L.W/2,L.ag+.75,L.D/2);
      for(const q of L.lu){const f=new T.Mesh(new T.SphereGeometry(.32,10,8),foc.clone());f.material.color.setRGB(...q[2].map(v=>.4+v));f.position.set(q[0],q[1]+.3,q[3]??.6);mu.add(f);const p=new T.Mesh(new T.ConeGeometry(.75,.6,14,1,true),hi);p.position.set(q[0],q[1]+.75,q[3]??.6);mu.add(p);}
      for(const[x,y,z,d]of L.ins||[L.in]){const g=new T.Group(),c=new T.Mesh(new T.CylinderGeometry(1.5,1.5,7,20,1,true),hi),a=new T.Mesh(new T.TorusGeometry(1.5,.22,8,24),hi);a.rotation.x=PI/2;a.position.y=-3.5;g.add(c,a);g.position.set(x+.5,y+6.4,z+.5);mu.add(g);}
      for(const[x,y,z]of L.ous||[L.ou]){ex=new T.Group();const a=new T.Mesh(new T.TorusGeometry(1.7,.3,10,28),hi),d=new T.Mesh(new T.CircleGeometry(1.6,24),neg),r=new T.Mesh(new T.RingGeometry(1.35,1.6,28),new T.MeshBasicMaterial({color:0x55ff88}));d.position.z=.02;r.position.z=.05;const s=ti('SALIDA','#9dffb8');s.position.y=2.9;ex.add(a,d,r,s);ex.position.set(x+.5,y+1.5,L.m?z+.5:z-1.6);if(L.m)ex.rotation.y=-PI/2;d.material.side=2;mu.add(ex);}
      MO.mousetrap.computeBoundingBox();const bb=MO.mousetrap.boundingBox,s=2/max(bb.max.x-bb.min.x,bb.max.z-bb.min.z);for(const t of L.tr){const m=new T.Mesh(MO.mousetrap,tra);m.scale.setScalar(s);m.position.set(t.x+.5,t.y-bb.min.y*s,t.z+.5);m.castShadow=true;mu.add(m);TR.push(m);}
      so.position.set(L.W/2-18,L.H+30,L.D+(L.m?12:34));
    },
    cambia(o){const r=o[0]===9?[o[1]-o[4],o[2]-o[4],o[3]-o[4],o[1]+o[4],o[2]+o[4],o[3]+o[4]]:[min(o[1],o[4]),min(o[2],o[5]),min(o[3],o[6]),max(o[1],o[4]),max(o[2],o[5]),max(o[3],o[6])];for(let z=max(0,floor((r[2]-1)/C));z*C<=min(L.D-1,r[5]+1);z++)for(let y=max(0,floor((r[1]-1)/C));y*C<=min(L.H-1,r[4]+1);y++)for(let x=max(0,floor((r[0]-1)/C));x*C<=min(L.W-1,r[3]+1);x++)su.add(x+C*8*(y+C*8*z));},
    todo(){for(let z=0;z*C<L.D;z++)for(let y=0;y*C<L.H;y++)for(let x=0;x*C<L.W;x++)su.add(x+C*8*(y+C*8*z));},
    chor(x,y,z,n,v,c,g=14){for(let i=0;i<n;i++){const k=ip=(ip+1)%NP;px[k*3]=x+RN()-.5;px[k*3+1]=y+RN();px[k*3+2]=z+RN()-.5;const q=.6+RN()*.6;pcx[k*3]=c[0]*q;pcx[k*3+1]=c[1]*q;pcx[k*3+2]=c[2]*q;pv[k]={x:(RN()-.5)*v,y:RN()*v,z:(RN()-.5)*v,t:.5+RN()*.7,g};}pg1.attributes.color.needsUpdate=true;},
    ratas(l,dt,se){
      let n=0,m=0;for(const r of l){if(n>=NR)break;const k=r.k||'anda',e=k==='frena'?-1.15:k==='trepa'?-1.45:k==='cava'?1.1:k==='diag'?.65:k==='cae'?(r.pa?-.9:-.25):0;r.ic=(r.ic??e)+(e-(r.ic??e))*min(1,dt*10);r.f=(r.f||r.i*1.7||0)+dt*(k==='anda'?r.vl*1.5:k==='cae'||k==='frena'?3:9);
        const am=k==='anda'?min(1,r.vl*.25):k==='frena'?.15:.8,sc=r.ex?1+.18*abs(sin(r.ex*9)):1;O.position.set(r.x,r.y+(k==='frena'||k==='trepa'?.75:k==='cava'?.9:0),r.z);O.rotation.set(r.ic,r.a+PI/2,0);O.scale.setScalar(sc);O.updateMatrix();RI.setMatrixAt(n,O.matrix);FA.setXYZ(n,r.f,am,0);
        const c=r.c||[1,1,1];CO.setRGB(r.ex?c[0]*(1.6+sin(r.ex*18)):c[0],c[1],c[2]);RI.setColorAt(n,CO);n++;
        if(r.pa&&k==='cae'){O.position.set(r.x,r.y+1.9,r.z);O.rotation.set(sin(tm*2+r.i)*.12,0,cos(tm*1.7+r.i)*.12);O.scale.setScalar(1);O.updateMatrix();PI1.setMatrixAt(m,O.matrix);O.position.y-=.1;O.updateMatrix();PA2.setMatrixAt(m,O.matrix);m++;}}
      RI.count=n;PI1.count=PA2.count=m;RI.instanceMatrix.needsUpdate=PI1.instanceMatrix.needsUpdate=PA2.instanceMatrix.needsUpdate=FA.needsUpdate=true;RI.instanceColor.needsUpdate=true;
      an.visible=!!se;if(se){an.position.set(se.x,se.y+.7,se.z);an.quaternion.copy(ca.quaternion);an.scale.setScalar(1+.08*sin(tm*8));}
    },
    cursor(p){cu.visible=!!p;if(p){cu.position.set(p[0],p[1],L.D+.2);}},
    trampa(i,c){const t=TR[i];if(t)t.rotation.z=c>0?.22:0;},
    pantalla(x,y,z,o){v1.set(x,y,z).project(ca);o.x=(v1.x+1)/2*W;o.y=(1-v1.y)/2*H;o.v=v1.z<1&&abs(v1.x)<1.1&&abs(v1.y)<1.1;return o;},
    plano(x,y,z){v1.set(x/W*2-1,1-y/H*2,.5).unproject(ca).sub(ca.position);const k=(z-ca.position.z)/v1.z;return[ca.position.x+v1.x*k,ca.position.y+v1.y*k];},
    pinta(dt,fo){
      tm+=dt;ag.material.uniforms.t.value=tm;let k=0;for(const i of su){su.delete(i);const x=i%(C*8),y=floor(i/(C*8))%(C*8),z=floor(i/(C*C*64));troz(x,y,z);if(++k>=3)break;}
      let vi=0;for(let i=0;i<NP;i++){const p=pv[i];if(!p)continue;vi=1;if((p.t-=dt)<0){pv[i]=null;px[i*3+1]=-999;continue;}p.y-=p.g*dt;px[i*3]+=p.x*dt;px[i*3+1]+=p.y*dt;px[i*3+2]+=p.z*dt;}if(vi)pg1.attributes.position.needsUpdate=true;
      if(so.castShadow&&fo){const q=L.m?20:fo.r;const c=so.shadow.camera;if(c.right!==q){c.left=c.bottom=-q;c.right=c.top=q;c.far=120;c.updateProjectionMatrix();}const X=Math.round(fo.x),Y=Math.round(fo.y),Z=Math.round(fo.z);so.target.position.set(X,Y,Z);so.position.set(X-14,Y+(L.m?38:26),Z+(L.m?9:34));}
      re.render(es,ca);
    },
    info:()=>({c:re.info.render.calls,t:re.info.render.triangles,su:su.size}),
    fin(){es.traverse(o=>{o.geometry?.dispose();});TX.forEach(t=>t.dispose());re.dispose();}
  };
  V.nivelar(niv);return V;
}
