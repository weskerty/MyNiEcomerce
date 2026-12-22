import*as T from'../../js/lib/Three/three.module.min.js';
import{AZ,HA,SM,GT,GN}from'./Mundo.js';
const{sin,cos,PI,max,min,hypot,sqrt,abs}=Math,U=u=>new URL(u,import.meta.url).href,ES=2.25;

async function CA1(f,L){
  const ld=new T.TextureLoader(),tx={};
  const[b]=await Promise.all([fetch(U(f+'.bin')).then(r=>{if(!r.ok)throw Error('modelos');return r.arrayBuffer();}),...L.map(async([n,s,w])=>{const t=tx[n]=await ld.loadAsync(U(n+'.webp'));if(s)t.colorSpace=T.SRGBColorSpace;if(w)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;})]);
  const n=new DataView(b).getUint32(0,true),g={};
  for(const h of JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))){
    const o=4+n,c=h.c,p=new Uint16Array(b,o+h.p,c*4),q=new Int8Array(b,o+h.q,c*4),k=new Uint8Array(b,o+h.k,c*4),P=new Float32Array(c*3),N=new Float32Array(c*3),C=new Float32Array(c*3),X=new Float32Array(c),e=new T.BufferGeometry();
    for(let i=0;i<c;i++){for(let j=0;j<3;j++){P[i*3+j]=h.m[j]+h.s[j]*p[i*4+j]/65535;N[i*3+j]=q[i*4+j]/127;C[i*3+j]=(k[i*4+j]/255)**2*h.f;}X[i]=k[i*4+3]/(h.u!=null?400:50);}
    for(const[a,v,s]of[['position',P,3],['normal',N,3],['color',C,3],['ex',X,1]])e.setAttribute(a,new T.BufferAttribute(v,s));
    if(h.u!=null)e.setAttribute('uv',new T.BufferAttribute(new Uint16Array(b,o+h.u,c*2),2,true));
    e.setIndex(new T.BufferAttribute(h.w===4?new Uint32Array(b,o+h.i,h.t):new Uint16Array(b,o+h.i,h.t),1));g[h.n]=e;
  }
  return{g,tx};
}
export const MD1=()=>CA1('modelos',[['hojas',1,0],['arena',1,1],['pasto',1,1],['piedra',1,1],['roca',1,1],['pasto_n',0,1],['piedra_n',0,1],['roca_n',0,1],['espuma',0,1]]),MD2=()=>CA1('tirano',[['tirano',1,1],['tirano_n',0,1],['uzi',1,1]]).then(m=>{for(const k in m.tx)m.tx[k].flipY=false;return m;});

export function PZ(){
  const p=[],n=[],c=[],x=[];
  const S={f:.6,
    add(g,m,col){
      g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);
      const a=g.attributes.position,b=g.attributes.normal,k=new T.Color(col);
      for(let i=0;i<a.count;i++){p.push(a.getX(i),a.getY(i),a.getZ(i));n.push(b.getX(i),b.getY(i),b.getZ(i));c.push(k.r,k.g,k.b);x.push(S.f);}
      return S;
    },
    en(g,x,y,z,col,rx=0,ry=0,rz=0){return S.add(g,new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z),col);},
    caja:(w,h,d,x,y,z,col,rx,ry,rz)=>S.en(new T.BoxGeometry(w,h,d),x,y,z,col,rx,ry,rz),
    tubo:(a,b,l,x,y,z,col,rx=0,rz=0,s=12)=>S.en(new T.CylinderGeometry(a,b,l,s),x,y,z,col,rx,0,rz),
    torno:(q,x,y,z,col,rx,ry,rz,s=18)=>S.en(new T.LatheGeometry(q.map(v=>new T.Vector2(v[0],v[1])),s),x,y,z,col,rx,ry,rz),
    fin(){const g=new T.BufferGeometry();for(const[k,v,s]of[['position',p,3],['normal',n,3],['color',c,3],['ex',x,1]])g.setAttribute(k,new T.Float32BufferAttribute(v,s));return g;}
  };
  return S;
}

function torre(col){
  const f='#30363a',S=PZ();S.f=5;
  S.torno([[.46,0],[.46,.07],[.3,.12],[.2,.2],[.2,.42],[0,.42]],0,0,0,f);
  S.f=.45;S.caja(.62,.5,.05,.42,.72,.3,col,-.18,.32).caja(.62,.5,.05,-.42,.72,.3,col,-.18,-.32);
  return S.fin();
}
function canion(){
  const f='#2b3034',S=PZ();S.f=5;
  S.caja(.34,.3,.95,0,.02,-.05,f).caja(.3,.34,.4,.36,-.02,-.05,'#4c5434');
  for(const x of[.11,-.11]){S.torno([[0,0],[.085,0],[.085,.95],[.06,.98],[.05,1.0],[.05,1.55],[.075,1.57],[.075,1.72],[.035,1.72]],x,.05,.38,f,PI/2,0,0,12);for(let i=0;i<6;i++)S.tubo(.1,.1,.035,x,.05,.52+i*.14,'#15181a',PI/2,0,10);}
  S.f=4.3;S.tubo(.045,.045,.4,.2,.1,.05,'#c79a45',0,PI/2,8);return S.fin();
}
function canon(){
  const m='#6d4226',S=PZ();
  for(const l of[1,-1]){
    const R=[0,0,-l*PI/2],b=l>0?0:PI;S.f=5;
    S.torno([[0,-.62],[.06,-.6],[.075,-.55],[.05,-.5],[.2,-.46],[.235,-.42],[.235,-.36],[.21,-.34],[.2,.1],[.215,.12],[.215,.18],[.18,.2],[.15,.95],[.17,.98],[.205,1.06],[.2,1.12],[.115,1.12],[.1,.8],[0,.8]],l*.72,.52,-3.05,'#26292b',0,0,-l*PI/2,20);
    S.f=4.3;for(const[r,x]of[[.222,.15],[.243,-.39],[.17,.72]])S.tubo(r,r,.045,l*(.72+x),.52,-3.05,'#b98d3e',0,PI/2,20);
    S.f=2.4;for(const z of[.25,-.25])S.caja(1.15,.2,.09,l*.55,.32,-3.05+z,m).caja(.5,.16,.09,l*.72,.48,-3.05+z,m);S.caja(1,.07,.5,l*.55,.23,-3.05,m);
    S.f=.8;for(const z of[.33,-.33])for(const x of[.12,.95])S.tubo(.13,.13,.08,l*x,.13,-3.05+z,'#3c2818',PI/2,0,14);
  }
  S.f=4.3;S.tubo(.022,.03,1.7,0,.95,-4.35,'#d5dadc',.12);
  return S.fin();
}
function bandera(col){
  const g=new T.PlaneGeometry(1,1,18,4);g.rotateY(PI/2);const a=g.attributes.position;
  for(let i=0;i<a.count;i++){const t=.5-a.getZ(i),y=a.getY(i);a.setXYZ(i,0,1.45+y*.62*(1-.42*t),-4.44-1.65*t+(t>.7?(t-.7)*1.5*(1-abs(y)*2):0));}
  const S=PZ();S.f=.8;S.add(g,null,col);return S.fin();
}
const POP=(()=>{const g=new T.PlaneGeometry(.74,.139,10,1);g.rotateY(PI);const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i);a.setZ(i,-2.05+.069*(x/.668)**2-.012);}g.translate(0,.222,0);return g;})();

const CL2=c=>'#'+new T.Color(c).multiplyScalar(.55).getHexString();

export function LA1(M,ru,uT){
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,envMapIntensity:.75});
  mat.onBeforeCompile=s=>{
    s.uniforms.uN={value:ru};
    s.vertexShader='attribute float ex;varying float vX;varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvX=ex;vO=position;');
    s.fragmentShader='uniform sampler2D uN;varying float vX;varying vec3 vO;\n'+s.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float mad=step(1.05,vX)*step(vX,4.);
        if(mad>.5){
          bool cu=vX<2.;float q=cu?vO.x*13.:vO.y*17.;float gr=texture2D(uN,vec2(cu?vO.x*2.7:vO.y*3.1,vO.z*.16)).z*.65+texture2D(uN,vec2(cu?vO.x*9.:vO.y*11.,vO.z*.5)).z*.35;
          float li=abs(fract(q)-.5)*2.,an=fwidth(q)*2.;float ju=smoothstep(.93-an,.99,li)*(1.-smoothstep(.3,1.2,an));
          diffuseColor.rgb*=(.62+.8*gr)*(1.+.14*sin(floor(q)*17.3));diffuseColor.rgb=mix(diffuseColor.rgb,cu?vec3(.55,.47,.33):vec3(.05,.022,.012),ju*(cu?.75:.7));
        }`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=vX>4.6?.46:vX>4.?.2:mad>.5?.24:clamp(vX,.18,1.);')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=vX>4.6?.55:vX>4.?.95:0.;');
  };
  const vi=new T.MeshStandardMaterial({color:0x31505a,transparent:true,opacity:.42,roughness:.08,metalness:.1,envMapIntensity:1.4,side:T.DoubleSide,depthWrite:false}),ban=mat.clone();ban.side=T.DoubleSide;ban.onBeforeCompile=s=>{
    mat.onBeforeCompile(s);s.uniforms.uT=uT;
    s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','float fl=clamp((-4.44-position.z)/1.65,0.,1.),fa=fl*7.5-mod(uT,600.)*8.5+position.y*1.6;vec3 objectNormal=normalize(vec3(1.,.25*fl*cos(fa),fl*1.05*cos(fa)));')
      .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=fl*(.23*sin(fa)+.07*sin(fa*2.3+1.));transformed.y-=fl*fl*.16+fl*.05*sin(fa*.6);');
  };
  const cn=canion(),cb=canon(),V={};
  const tin=(g,col)=>{const e=new T.BufferGeometry(),a=g.attributes,c=a.color.array.slice(),k=new T.Color(col);for(let i=0;i<a.position.count;i++)if(a.position.getY(i)<.13&&a.ex.getX(i)>.3&&a.ex.getX(i)<.48){c[i*3]=k.r*.8;c[i*3+1]=k.g*.8;c[i*3+2]=k.b*.8;}for(const n in a)e.setAttribute(n,a[n]);e.setAttribute('color',new T.BufferAttribute(c,3));e.setIndex(g.index);return e;};
  return{mat,vi,ban,
    nueva(b){
      const v=V[b.col]||(V[b.col]={a:tin(M.g.lancha,b.col),b:tin(M.g.lancha2,b.col),t:torre(CL2(b.col)),f:bandera(CL2(b.col))}),G=new T.Group(),h=new T.Mesh(v.b,mat),vd=new T.Mesh(M.g.vidrio,vi),tu=new T.Group(),ca=new T.Mesh(cn,mat);
      h.scale.setScalar(ES);vd.scale.setScalar(ES);tu.position.set(0,.84,2.75);ca.position.y=.55;tu.add(new T.Mesh(v.t,mat),ca);const ab=new T.Mesh(cb,mat);ab.position.y=.8;const fl=new T.Mesh(v.f,ban);fl.position.y=.8;
      G.add(h,tu,ab,fl,vd);G.traverse(m=>{m.castShadow=m.isMesh&&m!==vd;m.receiveShadow=m.isMesh&&m!==vd;});vd.renderOrder=3;const cv=document.createElement('canvas');cv.width=512;cv.height=96;const tn=new T.CanvasTexture(cv);tn.colorSpace=T.SRGBColorSpace;tn.anisotropy=4;const no=new T.Mesh(POP,new T.MeshStandardMaterial({map:tn,emissive:0xffffff,emissiveMap:tn,emissiveIntensity:.16,transparent:true,roughness:.35,metalness:.25,envMapIntensity:.6,polygonOffset:true,polygonOffsetFactor:-2}));no.scale.setScalar(ES);G.add(no);b.gn=no;b.gt0=null;
      G.rotation.order='YXZ';Object.assign(b,{m:G,gt:tu,gc:ca,gh:h,gv:v});
    },
    lod(b,d,n){b.gh.geometry=b.id==='yo'||d<(n>1?60:n?30:0)?b.gv.a:b.gv.b;},
    nombre(b,t){
      if(b.gt0===t)return;b.gt0=t;const x=b.gn.material.map.image.getContext('2d');x.clearRect(0,0,512,96);let z=72;do x.font='700 '+z+'px Georgia,"Times New Roman",serif';while(x.measureText(t).width>490&&(z-=3)>16);
      x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=max(4,z*.13);x.strokeStyle='#2a1208';x.strokeText(t,256,50,500);const g=x.createLinearGradient(0,50-z/2,0,50+z/2);g.addColorStop(0,'#fff3c4');g.addColorStop(.55,'#e9bd62');g.addColorStop(1,'#b98330');x.fillStyle=g;x.fillText(t,256,50,500);b.gn.material.map.needsUpdate=true;
    },
    quita(b){b.gn.material.map.dispose();b.gn.material.dispose();},
    fin(){mat.dispose();vi.dispose();ban.dispose();}
  };
}

const TR=`
vec3 tri(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}
vec3 rel(sampler2D t,vec3 p,vec3 n,vec3 w,float k){vec3 a=texture2D(t,p.zy).xyz*2.-1.,b=texture2D(t,p.xz).xyz*2.-1.,c=texture2D(t,p.xy).xyz*2.-1.;return n+k*(vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,-b.y)*w.y+vec3(c.x,c.y,0.)*w.z);}`;

export function IS1(M,ru,uT){
  const x=M.tx,un={tA:{value:x.arena},tP:{value:x.pasto},tG:{value:x.piedra},tR:{value:x.roca},nP:{value:x.pasto_n},nG:{value:x.piedra_n},nR:{value:x.roca_n},uN:{value:ru}};
  const suelo=roc=>{
    const m=new T.MeshLambertMaterial();m.defines={BAJO:0,ROC:roc};
    m.onBeforeCompile=s=>{
      Object.assign(s.uniforms,un);
      s.vertexShader='varying vec3 vW,vM;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vW=(instanceMatrix*vec4(position,1.)).xyz;vM=mat3(instanceMatrix)*normal;
        #else
          vW=position;vM=normal;
        #endif`);
      s.fragmentShader='varying vec3 vW,vM;uniform sampler2D tA,tP,tG,tR,nP,nG,nR,uN;\n'+TR+'\n'+s.fragmentShader.replace('#include <color_fragment>',`
        vec3 N0=normalize(vM),w3=pow(abs(N0),vec3(4.));w3/=w3.x+w3.y+w3.z;vec3 N1=N0;
        float di=length(vViewPosition),mc=texture2D(uN,vW.xz*.013).z,mf=texture2D(uN,vW.xz*.09).z,ma=1.-smoothstep(40.,150.,di);
        vec3 pr=vW*.105;
        #if BAJO
          vec3 ro=w3.y>.6?texture2D(tR,pr.xz).rgb:w3.x>w3.z?texture2D(tR,pr.zy).rgb:texture2D(tR,pr.xy).rgb;
        #else
          vec3 ro=tri(tR,pr,w3);
        #endif
        ro*=vec3(1.12,1.04,.95)*(.72+.6*mf);
        #if ROC
          diffuseColor.rgb*=ro*(.55+.45*smoothstep(-.3,.9,vW.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.125,.045),smoothstep(.62,.95,N0.y)*smoothstep(1.2,2.6,vW.y)*smoothstep(.35,.6,mf)*.75);
          #if !BAJO
            N1=rel(nR,pr,N0,w3,.9*ma+.15);
          #endif
        #else
          vec3 pa=mix(texture2D(tP,vW.xz*.15).rgb,texture2D(tP,vW.zx*.043).rgb,.45);
          pa*=mix(vec3(.92,1.36,.6),vec3(1.26,1.42,.72),smoothstep(.3,.7,mc))*1.18;
          vec3 ar=texture2D(tA,vW.xz*.13).rgb*vec3(1.42,1.42,1.34),gu=texture2D(tG,vW.xz*.21).rgb*1.25;
          float pe=1.-N0.y,wr=smoothstep(.20,.36,pe+(mf-.5)*.16),wg=smoothstep(1.0,2.1,vW.y+(mf-.5)*1.8),wp=smoothstep(.42,.58,mc+(mf-.5)*.4);
          vec3 pl=mix(ar,gu,wp);
          vec3 su=mix(mix(pl,pa,wg),ro,wr);su=mix(su,vec3(.86,.9,.96),smoothstep(54.,80.,vW.y+(mf-.5)*34.+(mc-.5)*30.)*smoothstep(.42,.72,N0.y));
          diffuseColor.rgb*=su*(.5+.5*smoothstep(-.25,.75,vW.y+(mf-.5)*.4));
          #if !BAJO
            vec3 a=texture2D(nP,vW.xz*.15).xyz*2.-1.,b=texture2D(nG,vW.xz*.21).xyz*2.-1.;vec2 d=mix(b.xy*wp,a.xy,wg);
            N1=mix(N0+vec3(d.x,0.,-d.y)*(.9*ma+.1),rel(nR,pr,N0,w3,1.*ma+.2),wr);
          #endif
        #endif`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
        normal=normalize((viewMatrix*vec4(N1,0.)).xyz);`);
    };
    return m;
  };
  const mT=suelo(0),mR=suelo(1),mH=new T.MeshLambertMaterial({map:x.hojas,alphaTest:.33,side:T.DoubleSide,vertexColors:true});
  mH.onBeforeCompile=s=>{
    s.uniforms.uT=uT;
    s.vertexShader='attribute float ex;uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      {vec3 q=(instanceMatrix*vec4(position,1.)).xyz;float t=mod(uT,600.),a=sin(q.z*.23+q.x*.21-t*1.48),r=sin(q.y*1.41+q.x*2.17-t*3.83);transformed.xz+=ex*2.2*vec2(a+r*.35,r*.44);}`);
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      diffuseColor*=texture2D(map,vMapUv,-.35);float lj=smoothstep(25.,150.,length(vViewPosition));bool ho=vMapUv.x<.9375||vMapUv.y<.6;
      if(ho){diffuseColor.rgb*=inversesqrt(max(.34,diffuseColor.a+lj*.18));diffuseColor.a*=1.12+.8*lj;}`)
      .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')
      .replace('#include <opaque_fragment>',`
      #if NUM_DIR_LIGHTS > 0
        if(ho){float bk=pow(max(0.,dot(-geometryViewDir,directLight.direction)),4.);outgoingLight+=diffuseColor.rgb*directLight.color*vec3(.40,.40,.24)*bk*(1.-.5*lj)+reflectedLight.indirectDiffuse*.2;}
      #endif
      #include <opaque_fragment>`);
  };
  const rG=[1,2,3].map(s=>{
    const q=AZ(s*91),g=new T.IcosahedronGeometry(1,3),a=g.attributes.position,v=new T.Vector3(),P=Array.from({length:13},()=>[new T.Vector3(q()-.5,q()-.5,q()-.5).normalize(),.55+q()*.32]);
    for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);for(const[n,d]of P){const e=v.dot(n);if(e>d)v.addScaledVector(n,(d-e)*.93);}v.multiplyScalar(1+.035*sin(v.x*9+s)*sin(v.y*11)*sin(v.z*8));a.setXYZ(i,v.x,v.y,v.z);}
    g.computeVertexNormals();return g;
  });
  const Z=new T.Group(),m4=new T.Matrix4(),qt=new T.Quaternion(),eu=new T.Euler(),a3=new T.Vector3(),b3=new T.Vector3(),co=new T.Color();let L=[],K={},sh=false,ti=null,tm=null;
  const mal=(n,g,m,c,s)=>{const i=new T.InstancedMesh(g,m,max(1,c));i.frustumCulled=false;i.count=0;i.castShadow=s&&sh;i.receiveShadow=sh;if(/^(roca|mata|arbusto)/.test(n))i.layers.set(1);Z.add(i);return K[n]=i;};
  return{Z,mT,mR,mH,
    arma(W,nv,somb){
      sh=somb;Z.traverse(o=>{if(o.isInstancedMesh)o.dispose();});if(ti)ti.geometry.dispose();Z.clear();K={};L=[];
      mT.defines.BAJO=mR.defines.BAJO=nv?0:1;mT.needsUpdate=mR.needsUpdate=true;
      const p=nv?1:2,n=(GN-1)/p+1,P=GT/(n-1),v=new Float32Array(n*n*3),N=new Float32Array(n*n*3),ix=[],al=(i,j)=>W.G[min(n-1,max(0,i))*p+min(n-1,max(0,j))*p*GN];
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const o=i+j*n,y=al(i,j);v.set([i*P-GT/2,y,j*P-GT/2],o*3);const u=al(i-1,j)-al(i+1,j),w=al(i,j-1)-al(i,j+1),l=hypot(u,2*P,w);N.set([u/l,2*P/l,w/l],o*3);
        if(i<n-1&&j<n-1&&hypot(i*P-GT/2,j*P-GT/2)<317&&max(y,al(i+1,j),al(i,j+1),al(i+1,j+1))>-3.5)ix.push(o,o+n,o+1,o+1,o+n,o+n+1);
      }
      const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setIndex(ix);ti=new T.Mesh(g,mT);ti.receiveShadow=ti.castShadow=sh;Z.add(ti);
      {const a=nv?200:110,m=nv?26:15,p=new Float32Array(a*m*3),q=new Float32Array(a*m*3),ix=[];
      for(let j=0;j<m;j++){const R=j<2?309+7*j:316+760*((j-1)/(m-2))**1.7,h=3+R*.012;for(let i=0;i<a;i++){const w=i/a*2*PI,x=cos(w)*R,z=sin(w)*R,o=i+j*a,u=W.mon(x-h,z)-W.mon(x+h,z),v=W.mon(x,z-h)-W.mon(x,z+h),l=hypot(u,2*h,v);p.set([x,W.mon(x,z)-(j?0:4),z],o*3);q.set([u/l,2*h/l,v/l],o*3);if(j<m-1){const b=j*a+(i+1)%a;ix.push(o,b,o+a,b,b+a,o+a);}}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));g.setIndex(ix);if(tm)tm.geometry.dispose();tm=new T.Mesh(g,mT);tm.frustumCulled=false;Z.add(tm);}
      const r=AZ(HA('arb'+W.sem)),pen=(x,z)=>hypot(W.alt(x+1.2,z)-W.alt(x-1.2,z),W.alt(x,z+1.2)-W.alt(x,z-1.2))/2.4;
      const sitio=(e,f)=>{if(r()<f){const a=r()*2*PI,d=280+r()**1.5*(e<1.1?130:38);return[cos(a)*d,sin(a)*d];}const q=W.islas[r()*W.islas.length|0];if(r()>(q.r/45)**2+.12)return null;const a=r()*2*PI,d=sqrt(r())*q.r*e;return[q.x+cos(a)*d,q.z+sin(a)*d];};
      const C={},pon=(k,f,x,y,z,s,ry,tin,cer,inc=0)=>{const o={k,f,x,z,cer,c:tin,a:new T.Matrix4().compose(a3.set(x,y,z),qt.setFromEuler(eu.set(inc,ry,inc*.6)),b3.setScalar(s))};if(f)o.b=new T.Matrix4().compose(a3.set(x,y,z),qt,b3.setScalar(s*(f==='lejos5'?9.4:17)));L.push(o);C[k]=(C[k]||0)+1;if(f)C[f]=(C[f]||0)+1;};
      const nA=[520,1000,1500][nv],nM=[260,1500,3200][nv],nR=[150,320,460][nv];
      for(let i=0,k=0;i<nA*30&&k<nA;i++){
        const q=sitio(1.05,.6);if(!q)continue;const[x,z]=q,y=W.alt(x,z);if(y<1.25||pen(x,z)>1)continue;
        const h=W.NO(x*.05,z*.05),pin=h>-.12;if(W.NO(x*.03+9,z*.03)<-.34)continue;
        const t=.8+.4*r(),w=r()*.3;
        if(y<2.3&&r()<.3)pon('sauce','lejos5',x,y-.1,z,.75+.5*r(),r()*6.3,[t*.95,t,t*.85],1);
        else if(pin){const j=r()*3|0;pon('pino'+j,'lejos'+[3,1,4][j],x,y-.1,z,.42+.42*r()*r()+.12*(y>5),r()*6.3,[t*(.85+w),t,t*.85],1);}
        else pon('alamo'+(r()*2|0),'lejos5',x,y-.1,z,.7+.6*r(),r()*6.3,[t*(.9+w*1.6),t*1.02,t*.75],1);
        k++;
      }
      for(let i=0,k=0;i<nM*30&&k<nM;i++){
        const q=sitio(1.12,.3);if(!q)continue;const[x,z]=q,y=W.alt(x,z);if(y<.55||pen(x,z)>.75)continue;const c=r(),t=.75+.5*r(),j=c<.2&&y>1.4;
        if(y<1.3&&r()<.55)continue;
        pon(j?'arbusto':'mata'+(y<1.8?+(r()<.4):r()<.09?2:0),0,x,y-.05,z,j?.8+r()*1.1:.75+.7*r(),r()*6.3,[t*(1+.3*r()),t,t*.8],0);k++;
      }
      for(let i=0,k=0;i<nR*60&&k<nR;i++){
        const q=sitio(1.3,.4);if(!q)continue;const[x,z]=q,y=W.alt(x,z),e=pen(x,z);if(y<-.5||(y>1.5&&e<.7)||(y>1.5&&r()<.6))continue;
        const g=W.NO(x*.06,z*.06);if(y<1.5&&g<.05)continue;const s=(.35+1.7*r()*r())*(y>1.5?1.25:1),t=.8+.35*r();
        pon('roca'+(r()*3|0),0,x,y-.12*s,z,s,r()*6.3,[t,t,t],2,(r()-.5)*.8);k++;
      }
      for(const k in C)mal(k,k.startsWith('roca')?rG[k[4]]:M.g[k],k.startsWith('roca')?mR:mH,C[k],!/^mata|^lejos/.test(k)||k.startsWith('lejos')&&nv>1);
    },
    lod(x,z,nv){
      const ce=[34,75,130][nv],ma=[48,85,130][nv];for(const k in K)K[k].count=0;
      for(const o of L){
        const d=hypot(o.x-x,o.z-z);let k=o.k,m=o.a;
        if(o.cer===1){if(d>ce){k=o.f;m=o.b;}}else if(d>(o.cer?170:ma))continue;
        const i=K[k],n=i.count++;i.setMatrixAt(n,m);i.setColorAt(n,co.setRGB(...o.c));
      }
      for(const k in K){const i=K[k];i.visible=i.count>0;i.instanceMatrix.needsUpdate=true;if(i.instanceColor)i.instanceColor.needsUpdate=true;}
    },
    fin(){Z.traverse(o=>{if(o.isInstancedMesh)o.dispose();});[mT,mR,mH,...Object.values(M.tx),...Object.values(M.g),...rG].forEach(o=>o.dispose());if(ti)ti.geometry.dispose();if(tm)tm.geometry.dispose();}
  };
}
