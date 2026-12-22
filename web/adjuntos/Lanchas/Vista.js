import * as T from '../../js/lib/Three/three.module.min.js';
import{atmosphere}from'./Cielo.js';
import{OL,GN,GT,TM,RE,CL,SM,LP,AZ,HA}from'./Mundo.js';
const{sin,cos,PI,max,min,hypot,floor}=Math,F=x=>{const s=String(+x.toFixed(6));return/[.e]/.test(s)?s:s+'.';};
export const CO=['#e23b3b','#f2a81d','#38b24a','#9b5de5','#f15bb5','#2f6fde','#ff7b29','#19b5a5'];
const NV=[{r:[72,96],e:0,p:1,a:0,s:0},{r:[112,150],e:384,p:1.35,a:1,s:0},{r:[150,208],e:640,p:1.75,a:1,s:1536}];

const OG=`
uniform sampler2D uAlt;uniform float uF[5];uniform float uO;uniform vec4 uR;uniform vec4 uG;
float altu(vec2 p){return texture2D(uAlt,p*${F((GN-1)/GN/GT)}+.5).r;}
float hoyo(vec2 p){
  float d2=dot(p,p);if(d2>=400.||uR.z<=0.)return 0.;
  float q=sqrt(d2+1e-5),k=atan(p.y,p.x)+2.42*log(.65+q)-.75*uR.w,v=d2/2.43;
  return(1.-smoothstep(11.,20.,q))*(-13.*uR.z*(.67/(1.+d2/12.25)+.33/(1.+v*v*v))+uR.z*smoothstep(.14,1.5,q)*(.3*sin(4.*k+.36*q+.61*uR.w))/(1.+.009*d2));
}
vec3 agua(vec2 p,float al){
  float am=.12+.88*smoothstep(.2,6.,-al),f;vec3 r=vec3(0.);
  ${OL.map((w,i)=>`f=dot(p,vec2(${F(w.x)},${F(w.z)}))-uF[${i}];r+=${F(w.h)}*vec3(cos(f)*${F(w.x)},sin(f),cos(f)*${F(w.z)});`).join('\n  ')}
  r*=uO*am;
  if(uG.w>0.){float d=(dot(p,uG.xy)-uG.z)/12.;float e=uG.w*6.5*am*exp(-d*d);r.y+=e;r.xz-=uG.xy*e*d/6.;}
  vec2 c=(p-uR.xy)/${F(RE)};
  if(uR.z>0.&&dot(c,c)<400.){
    float k=(1.-smoothstep(11.,20.,length(c)))*uR.z,h=hoyo(c);r*=1.-.7*k;
    r.y+=h;r.xz+=vec2(hoyo(c+vec2(.05,0.))-h,hoyo(c+vec2(0.,.05))-h)/${F(.05*RE)};
  }
  return r;
}`;
const NG=`uniform vec3 uNc;uniform float uNd;vec3 nebl(vec3 c,float d){float f=d*uNd;return mix(uNc,c,exp(-f*f));}`;

function ruidoTex(){
  const n=256,q=AZ(77),b=Float32Array.from({length:n*n},()=>q()),h=new Float32Array(n*n),d=new Uint8Array(n*n*4);
  const V=(x,y,s)=>{x=x/n*s;y=y/n*s;const i=floor(x),j=floor(y);let a=x-i,c=y-j;a=a*a*(3-2*a);c=c*c*(3-2*c);const g=(u,v)=>b[(u%s)+(v%s)*n+s*7%n];return LP(LP(g(i,j),g(i+1,j),a),LP(g(i,j+1),g(i+1,j+1),a),c);};
  const pt=Array.from({length:100},()=>[q()*n,q()*n]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)h[x+y*n]=.5*V(x,y,8)+.28*V(x,y,16)+.15*V(x,y,32)+.07*V(x,y,64);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const k=4*(x+y*n),dx=h[(x+1)%n+y*n]-h[(x+n-1)%n+y*n],dy=h[x+(y+1)%n*n]-h[x+(y+n-1)%n*n];
    let m=1e9,m2=1e9;for(const[u,v]of pt){let e=Math.abs(u-x),f=Math.abs(v-y);e=min(e,n-e);f=min(f,n-f);const w=e*e+f*f;if(w<m){m2=m;m=w;}else if(w<m2)m2=w;}
    d[k]=CL(128+dx*1500,0,255);d[k+1]=CL(128+dy*1500,0,255);d[k+2]=h[x+y*n]*255;d[k+3]=CL(255-(Math.sqrt(m2)-Math.sqrt(m))*30,0,255);
  }
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}

function PZ(){
  const p=[],n=[],c=[];
  const S={
    add(g,m,col){
      g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);
      const a=g.attributes.position,b=g.attributes.normal,k=new T.Color(col);
      for(let i=0;i<a.count;i++){p.push(a.getX(i),a.getY(i),a.getZ(i));n.push(b.getX(i),b.getY(i),b.getZ(i));c.push(k.r,k.g,k.b);}
      return S;
    },
    caja:(w,h,d,x,y,z,col,rx=0,ry=0)=>S.add(new T.BoxGeometry(w,h,d),new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,0)).setPosition(x,y,z),col),
    tubo:(a,b,l,x,y,z,col,rx=0,rz=0,s=9)=>S.add(new T.CylinderGeometry(a,b,l,s),new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz)).setPosition(x,y,z),col),
    fin(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g;}
  };
  return S;
}

function casco(col){
  const s=[[-4.3,1.35,-.55,.95],[-2.5,1.5,-.62,.95],[0,1.55,-.62,1],[2,1.36,-.5,1.12],[3.5,.86,-.2,1.3],[4.5,.34,.35,1.46],[5,.03,1.1,1.55]];
  const P=s.map(([z,w,k,c])=>[[0,k,z],[w*.8,k+.42,z],[w,c*.55,z],[w*1.04,c,z],[w*.9,c-.04,z],[0,c-.04,z]]);
  const q=['#7c1f1f','#f3f5f6',col,'#2b3136','#8f989c'],S=PZ();
  const cara=(a,b,c,d,k)=>{const g=new T.BufferGeometry().setFromPoints([a,c,b,a,d,c].map(v=>new T.Vector3(...v)));g.computeVertexNormals();S.add(g,null,k);};
  const E=v=>[-v[0],v[1],v[2]];
  for(let i=0;i<P.length-1;i++)for(let j=0;j<5;j++){const a=P[i],b=P[i+1];cara(a[j],b[j],b[j+1],a[j+1],q[j]);cara(E(a[j+1]),E(b[j+1]),E(b[j]),E(a[j]),q[j]);}
  for(let j=0;j<5;j++){const a=P[0];cara(a[j],a[j+1],E(a[j+1]),E(a[j]),'#dfe3e5');}
  return S;
}
function lancha(col){
  const S=casco(col),g='#3a4248',b='#eef1f2',m='#6b4526',f='#24282b';
  S.caja(1.9,.95,2.1,0,1.4,-.5,b).caja(1.98,.42,1.2,0,1.62,-.3,'#1c3440').caja(1.8,.62,.08,0,2.02,.66,'#26485a',-.5).caja(2.05,.12,2,0,2.38,-.65,b).caja(.08,.6,.08,.9,2.05,-1.5,g).caja(.08,.6,.08,-.9,2.05,-1.5,g);
  S.caja(.5,.16,.24,.3,2.52,-.4,'#d22').caja(.5,.16,.24,-.3,2.52,-.4,'#25d').tubo(.03,.03,1.3,0,3,-1.4,g);
  S.tubo(.34,.42,.4,0,1.35,2.35,g).caja(.7,.34,.6,0,1.7,2.35,f).tubo(.07,.07,1.5,.18,1.74,3.2,f,PI/2).tubo(.07,.07,1.5,-.18,1.74,3.2,f,PI/2);
  for(const x of[1,-1]){
    S.caja(.7,.3,.62,x*.95,1.14,-2.45,m).tubo(.17,.25,1.55,x*1.35,1.42,-2.45,f,0,x>0?-PI/2:PI/2,12).tubo(.23,.23,.14,x*2.06,1.42,-2.45,'#b08a3a',0,PI/2,12);
    S.tubo(.17,.17,.12,x*.95,1.02,-2.05,m,0,PI/2).tubo(.17,.17,.12,x*.95,1.02,-2.85,m,0,PI/2);
    S.caja(.5,.8,.55,x*.62,1.05,-4.45,f).caja(.54,.2,.6,x*.62,1.4,-4.45,col).tubo(.09,.09,1,x*.62,.3,-4.6,g);
  }
  return S.fin();
}
const pino=()=>PZ().tubo(.16,.26,1.8,0,.7,0,'#5b4030',0,0,5).add(new T.ConeGeometry(1.55,2.6,7),new T.Matrix4().setPosition(0,2.5,0),'#264d2d').add(new T.ConeGeometry(1.2,2.2,7),new T.Matrix4().setPosition(0,3.9,0),'#2f5f36').add(new T.ConeGeometry(.75,1.9,7),new T.Matrix4().setPosition(0,5.2,0),'#3b7242').fin();
function palma(){
  const S=PZ();let x=0,y=0;
  for(let i=0;i<4;i++){S.tubo(.15-.015*i,.18-.015*i,1.3,x+.1*i,y+.6,0,'#80664a',0,-.1*i,5);x+=.12*i;y+=1.2;}
  for(let i=0;i<8;i++){const a=i*PI/4,g=new T.ConeGeometry(.36,2.7,4);g.scale(1,1,.22);g.translate(0,1.3,0);S.add(g,new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeRotationX(1.75+.15*(i%2))).setPosition(x+.1,y,0),i%2?'#4f8a3a':'#3f7a34');}
  return S.fin();
}

export function VI1(cv,context,nivel){
  const R=new T.WebGLRenderer({canvas:cv,context});
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.type=T.PCFSoftShadowMap;
  const ES=new T.Scene(),C=new T.PerspectiveCamera(60,1,.3,2400),CE=C.clone(),sol=new T.Vector3(-.4,.4,-.8).normalize();
  C.layers.enable(1);ES.fog=new T.FogExp2(0xabbfda,.002);
  const cielo=atmosphere(sol,nivel<2),cu=cielo.material.uniforms;ES.add(cielo);
  const LS=new T.DirectionalLight(0xffefcd,3.2),LH=new T.HemisphereLight(0xc2d6ed,0x8f8468,1.5);ES.add(LS,LS.target,LH);
  const ru=ruidoTex(),alt=new T.DataTexture(new Uint16Array(GN*GN),GN,GN,T.RedFormat,T.HalfFloatType);alt.minFilter=alt.magFilter=T.LinearFilter;
  const U={uAlt:{value:alt},uF:{value:[0,0,0,0,0]},uO:{value:1},uR:{value:new T.Vector4()},uG:{value:new T.Vector4()},uN:{value:ru},uT:{value:0},uC:{value:1},uV:{value:.5},uL:{value:0},uS:{value:sol},uSc:{value:new T.Color()},uNc:{value:new T.Color()},uNd:{value:.002},uH:{value:new T.Color()},uZ:{value:new T.Color()},uE:{value:null},uM:{value:new T.Matrix4()},uY:{value:0},uCam:{value:new T.Vector3()}};
  let nv=-1,esc=1,W=1,H=1,M=null,mar,rt=null,sac=0,tie,arb=[];

  const mAgua=new T.ShaderMaterial({uniforms:U,defines:{ESPEJO:0},vertexShader:OG+`
    varying vec3 vP;varying float vA;
    void main(){vec2 p=position.xz+cameraPosition.xz;float a=altu(p);vA=a;vP=vec3(p.x,agua(p,a).y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader:OG+NG+`
    uniform sampler2D uN,uE;uniform mat4 uM;uniform float uT,uC,uV,uL,uY;uniform vec3 uS,uSc,uH,uZ;
    varying vec3 vP;varying float vA;
    void main(){
      vec2 p=vP.xz;float al=altu(p);vec3 g=agua(p,al);
      vec3 E=cameraPosition-vP;float D=length(E);vec3 V=E/D;
      vec2 w=vec2(.6,.8)*uT;
      vec4 a=texture2D(uN,p*.017+w*.012),b=texture2D(uN,p*.061-w.yx*.021+a.xy*.05),c=texture2D(uN,p*.19+w*vec2(.05,-.03));
      vec2 de=(a.xy-.5)*.5+(b.xy-.5)*.55+(c.xy-.5)*.4*exp(-D*.02);
      if(uL>0.){vec4 l=texture2D(uN,p*.5+fract(floor(uT*14.)*vec2(.37,.71)));de+=(l.xy-.5)*uL*.9*exp(-D*.03);}
      vec3 n=normalize(vec3(-g.x-de.x*(.22+.3*uV),1.,-g.z-de.y*(.22+.3*uV)));
      n=normalize(mix(n,vec3(0.,1.,0.),smoothstep(120.,700.,D)*.75));
      float nv=max(dot(n,V),0.),fr=.02+.98*pow(1.-nv,5.);
      vec3 r=reflect(-V,n);r.y=abs(r.y);
      vec3 ci=mix(uH,uZ,pow(clamp(r.y,0.,1.),.45));
      #if ESPEJO
        vec4 q=uM*vec4(vP.x,min(vP.y,1.5)*.4,vP.z,1.);
        ci=texture2D(uE,clamp(q.xy/q.w+n.xz*vec2(.07,.13),.002,.998)).rgb;
      #endif
      float de2=max(vP.y-al,0.);
      vec3 ab=vec3(.40,.105,.085)/uC,tr=exp(-ab*de2*(1.+.5/max(V.y,.25)));
      float lu=max(uS.y,.15);vec3 li=uSc*lu*.42+uH*.5;
      vec3 are=vec3(.62,.52,.36)*(.75+.5*b.z),ho=mix(vec3(.012,.085,.11),vec3(.05,.10,.10),clamp(1.3-uC,0.,1.));
      vec3 co=mix(ho,are,tr)*li;
      co+=vec3(.02,.17,.15)*uSc*.35*clamp(g.y*.35+.1,0.,.8)*pow(max(dot(-V,normalize(vec3(uS.x,.1,uS.z))),0.)*.6+.4,2.);
      co=mix(co,ci,fr*(1.-.25*uL));
      vec3 h=normalize(uS+V);co+=uSc*(pow(max(dot(n,h),0.),420.)*7.+pow(max(dot(n,h),0.),60.)*.10)*(1.-uL);
      float te=.6*a.w+.7*b.w*c.w+.2*b.z;
      float es=(1.-smoothstep(0.,1.5+.6*sin(uT*.9+a.z*9.),de2))*smoothstep(.35,.75,te+.25);
      es=max(es,smoothstep(.62,1.05,g.y/(uO*.8+.3)*.8+te*.55-.28)*smoothstep(.5,1.1,uV)*.75);
      if(uG.w>0.){float d=(dot(p,uG.xy)-uG.z)/12.;es=max(es,uG.w*smoothstep(-.1,.5,d)*(1.-smoothstep(.6,1.3,d))*smoothstep(.3,.7,te+.2));}
      vec2 k=(p-uR.xy)/${F(RE)};float d2=dot(k,k);
      if(uR.z>0.&&d2<400.){
        float s=sqrt(d2)+.01,o=atan(k.y,k.x)+2.42*log(.65+s)-1.5*uR.w,f=uR.z*(1.-smoothstep(9.,19.,s));
        es=max(es,f*smoothstep(.45,1.,.5+.35*sin(3.*o+te*3.)+.3*sin(7.*o-s)+.35*(te-.5))*.8);
        co*=1.-.75*f*(1.-smoothstep(.3,3.,s));es*=smoothstep(.3,1.3,s);
      }
      co=mix(co,(uSc*lu*.36+uH*.75),clamp(es,0.,1.)*.88)+uY*vec3(.25,.3,.4)*(.2+fr);
      gl_FragColor=vec4(nebl(co,D),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});

  const mEst=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:OG+`
    attribute vec2 e;varying vec2 vE;varying vec3 vP;
    void main(){vE=e;vec2 p=position.xz;vP=vec3(p.x,agua(p,altu(p)).y+.1,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader:NG+`uniform sampler2D uN;uniform vec3 uSc,uH;varying vec2 vE;varying vec3 vP;
    void main(){float x=abs(vE.x),t=texture2D(uN,vP.xz*.16).w*.6+texture2D(uN,vP.xz*.05).z*.6;
      float a=vE.y*(smoothstep(.55,.85,x)*(1.-smoothstep(.88,1.,x))+.75*(1.-smoothstep(0.,.55,x))*vE.y)*smoothstep(.3,.75,t+vE.y*.35);
      if(a<.01)discard;gl_FragColor=vec4(nebl(uSc*.3+uH*.7,distance(cameraPosition,vP)),a*.85);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});

  const ld=new T.TextureLoader(),tx=u=>{const t=ld.load(new URL(u,import.meta.url).href);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};
  const ar=tx('arena.webp'),pa=tx('pasto.webp'),mTie=new T.MeshLambertMaterial({vertexColors:true});
  mTie.onBeforeCompile=s=>{
    s.uniforms.tA={value:ar};s.uniforms.tP={value:pa};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D tA,tP;').replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 a=texture2D(tA,vW.xz*.12).rgb*1.9,b=texture2D(tP,vW.xz*.07).rgb*2.6;diffuseColor.rgb*=mix(a,b,smoothstep(1.2,2.8,vW.y));diffuseColor.rgb*=.55+.45*smoothstep(-.4,.7,vW.y);}`);
  };
  const mCol=new T.MeshLambertMaterial({vertexColors:true}),mLan=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.12});
  const gPi=pino(),gPa=palma(),gL={};

  const N=700,pp=new Float32Array(N*3),pc=new Float32Array(N*4),ps=new Float32Array(N),PT=Array.from({length:N},()=>({t:0}));let ip=0;
  const gP=new T.BufferGeometry();gP.setAttribute('position',new T.BufferAttribute(pp,3));gP.setAttribute('c',new T.BufferAttribute(pc,4));gP.setAttribute('s',new T.BufferAttribute(ps,1));
  const mP=new T.ShaderMaterial({uniforms:{...U,uK:{value:500}},transparent:true,depthWrite:false,vertexShader:`attribute vec4 c;attribute float s;varying vec4 vC;varying float vD;uniform float uK;void main(){vC=c;vec4 p=viewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;gl_PointSize=min(s*uK/max(vD,.5),260.);}`,
    fragmentShader:NG+`varying vec4 vC;varying float vD;void main(){float r=length(gl_PointCoord-.5);float a=vC.a*(1.-smoothstep(.2,.5,r));if(a<.01)discard;gl_FragColor=vec4(nebl(vC.rgb,vD),a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const pts=new T.Points(gP,mP);pts.frustumCulled=false;pts.layers.set(1);pts.renderOrder=95;ES.add(pts);

  const iB=new T.InstancedMesh(new T.BoxGeometry(.1,.1,2.6),new T.MeshBasicMaterial({color:new T.Color(3,2,.7)}),220),iC=new T.InstancedMesh(new T.IcosahedronGeometry(.27,1),new T.MeshLambertMaterial({color:0x16181a}),40);
  const gBa=PZ().tubo(.5,.5,1.3,0,0,0,'#d9412b',PI/2,0,12).tubo(.53,.53,.14,0,0,.3,'#f4f4f4',PI/2,0,12).tubo(.53,.53,.14,0,0,-.3,'#f4f4f4',PI/2,0,12).fin(),iF=new T.InstancedMesh(gBa,mCol,12);
  const gBo=PZ().tubo(.5,.7,1,0,.2,0,'#e4572e',0,0,8).tubo(.1,.3,1.6,0,1.4,0,'#f5f5f5',0,0,6).fin(),nB=48,iO=new T.InstancedMesh(gBo,mCol,nB);
  for(const i of[iB,iC,iF,iO]){i.frustumCulled=false;ES.add(i);}iB.layers.set(1);
  const LL=1100,lp=new Float32Array(LL*6),q0=AZ(5);for(let i=0;i<LL;i++){const x=q0()*60,y=q0()*34,z=q0()*60;lp.set([x,y,z,x,y,z],i*6);}
  const la=new Float32Array(LL*2);for(let i=0;i<LL;i++)la[i*2+1]=1;
  const gL2=new T.BufferGeometry();gL2.setAttribute('position',new T.BufferAttribute(lp,3));gL2.setAttribute('k',new T.BufferAttribute(la,1));
  const mL=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute float k;uniform float uT,uV;uniform vec3 uCam;varying float vF;void main(){vec3 v=vec3(6.*uV,-30.,8.*uV),p=position+v*uT;p=mod(p-uCam+vec3(30.,17.,30.),vec3(60.,34.,60.))-vec3(30.,17.,30.)+uCam;p-=v*k*.035;vF=k;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:`uniform float uL;uniform vec3 uH;varying float vF;void main(){gl_FragColor=vec4(uH*1.3+.05,uL*.34*vF);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),llu=new T.LineSegments(gL2,mL);llu.frustumCulled=false;llu.layers.set(1);llu.renderOrder=96;ES.add(llu);

  const m4=new T.Matrix4(),qt=new T.Quaternion(),v3=new T.Vector3(),v4=new T.Vector3(),uno=new T.Vector3(1,1,1),eu=new T.Euler(0,0,0,'YXZ');

  function arboles(){
    arb.forEach(a=>{ES.remove(a);a.dispose();});arb=[];
    const r=AZ(HA('arb'+M.sem)),L=[[],[]],n=nv?620:260;
    for(let i=0;i<n*14&&L[0].length+L[1].length<n;i++){
      const q=M.islas[r()*M.islas.length|0],a=r()*2*PI,d=Math.sqrt(r())*q.r*1.05,x=q.x+cos(a)*d,z=q.z+sin(a)*d,y=M.alt(x,z);
      if(y<1.1)continue;
      const pe=hypot(M.alt(x+2,z)-y,M.alt(x,z+2)-y);if(pe>1.9)continue;
      const p=y<2.6;if(!p&&M.NO(x*.07,z*.07)<-.15)continue;if(p&&r()>.35)continue;
      L[+p].push([x,y-.1,z,r()*6.3,.75+r()*.65]);
    }
    L.forEach((l,k)=>{const im=new T.InstancedMesh(k?gPa:gPi,mCol,max(1,l.length));im.count=l.length;l.forEach((e,i)=>{eu.set(0,e[3],0);im.setMatrixAt(i,m4.compose(v3.set(e[0],e[1],e[2]),qt.setFromEuler(eu),v4.setScalar(e[4])));});im.castShadow=NV[nv].s>0;ES.add(im);arb.push(im);});
  }
  function tierra(){
    if(tie){ES.remove(tie);tie.geometry.dispose();}
    const p=nv?1:2,n=(GN-1)/p+1,P=GT/(n-1),v=new Float32Array(n*n*3),c=new Float32Array(n*n*3),ix=[];
    const a=new T.Color('#e8d7a8'),b=new T.Color('#6f8f45'),d=new T.Color('#8a8378'),k=new T.Color();
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const o=i+j*n,x=i*P-GT/2,z=j*P-GT/2,y=M.G[i*p+j*p*GN];v.set([x,y,z],o*3);
      const pe=hypot(M.alt(x+1.5,z)-M.alt(x-1.5,z),M.alt(x,z+1.5)-M.alt(x,z-1.5))/3;
      k.copy(a).lerp(b,SM(1.2,2.8,y+M.NO(x*.2,z*.2)*.6)).lerp(d,SM(.55,.95,pe)*SM(1,3,y));c.set([k.r,k.g,k.b],o*3);
      if(i<n-1&&j<n-1&&max(y,M.G[(i+1)*p+j*p*GN],M.G[i*p+(j+1)*p*GN],M.G[(i+1)*p+(j+1)*p*GN])>-3.5)ix.push(o,o+n,o+1,o+1,o+n,o+n+1);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
    tie=new T.Mesh(g,mTie);tie.receiveShadow=true;tie.castShadow=NV[nv].s>0;ES.add(tie);
  }
  function malla(){
    if(mar){ES.remove(mar);mar.geometry.dispose();}
    const[n,s]=NV[nv].r,v=[0,0,0],ix=[];
    for(let i=0;i<n;i++){const r=1.1*i/6+1500*(Math.exp(7*(i+1)/n)-1)/(Math.exp(7)-1);for(let j=0;j<s;j++){const a=(j+.5*(i%2))/s*2*PI;v.push(sin(a)*r,0,cos(a)*r);}}
    for(let j=0;j<s;j++)ix.push(0,1+j,1+(j+1)%s);
    for(let i=0;i<n-1;i++)for(let j=0;j<s;j++){const a=1+i*s+j,b=1+i*s+(j+1)%s,c=a+s,d=b+s;i%2?ix.push(a,c,d,a,d,b):ix.push(a,c,b,b,c,d);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);
    mar=new T.Mesh(g,mAgua);mar.frustumCulled=false;mar.layers.set(1);ES.add(mar);
  }
  const X={
    R,C,U,get nivel(){return nv;},get escala(){return esc;},info:R.info,
    nivelar(n){
      n=CL(n,0,2);if(n===nv)return;nv=n;const q=NV[n];
      if(rt){rt.dispose();rt=null;}
      if(q.e){rt=new T.WebGLRenderTarget(q.e,q.e,{type:R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')?T.HalfFloatType:T.UnsignedByteType});U.uE.value=rt.texture;}
      mAgua.defines.ESPEJO=q.e?1:0;mAgua.needsUpdate=true;
      const so=q.s>0;if(R.shadowMap.enabled!==so){R.shadowMap.enabled=LS.castShadow=so;ES.traverse(o=>{if(o.material&&o.material.lights!==false)o.material.needsUpdate=true;});}
      if(so){LS.shadow.mapSize.setScalar(q.s);Object.assign(LS.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:10,far:420});LS.shadow.camera.updateProjectionMatrix();LS.shadow.bias=-.0006;LS.shadow.normalBias=.12;}
      malla();if(M){tierra();arboles();}X.medida();
    },
    escalar(e){esc=CL(e,.5,1);X.medida();},
    medida(w,h){W=w||W;H=h||H;R.setPixelRatio(min(devicePixelRatio||1,NV[max(0,nv)].p)*esc);R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix();mP.uniforms.uK.value=R.domElement.height/(2*Math.tan(C.fov*PI/360));},
    mapa(m){
      M=m;const h=T.DataUtils.toHalfFloat;for(let i=0;i<M.G.length;i++)alt.image.data[i]=h(M.G[i]);alt.needsUpdate=true;tierra();arboles();
    },
    bote(b){
      const k=b.col;b.m=new T.Mesh(gL[k]||(gL[k]=lancha(k)),mLan);b.m.rotation.order='YXZ';b.m.castShadow=true;ES.add(b.m);
      const n=34,g=new T.BufferGeometry(),ix=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*9),3));g.setAttribute('e',new T.BufferAttribute(new Float32Array(n*6),2));
      for(let i=0;i<n-1;i++)for(let j=0;j<2;j++){const a=i*3+j;ix.push(a,a+3,a+1,a+1,a+3,a+4);}
      g.setIndex(ix);b.es=new T.Mesh(g,mEst);b.es.frustumCulled=false;b.es.layers.set(1);b.es.renderOrder=2;b.et=[];ES.add(b.es);
    },
    quitar(b){ES.remove(b.m,b.es);b.es.geometry.dispose();},
    pintar(b,t){
      b.m.position.set(b.x,b.y,b.z);b.m.rotation.set(b.pi||0,b.yaw,b.ro||0);
      b.m.visible=!b.muerto&&!b.fuera&&(!b.inv||(t*8|0)%2===0);
      const L=b.et,s=sin(b.yaw),c=cos(b.yaw),x=b.x-s*3.6,z=b.z-c*3.6,u=L[0];
      if(b.muerto||b.fuera)L.length=0;
      else if(!u||hypot(u.x-x,u.z-z)>1.7){L.unshift({x,z,s,c,t,w:CL(Math.abs(b.v)/11,0,1.6)});if(L.length>33)L.pop();}
      const p=b.es.geometry.attributes.position,e=b.es.geometry.attributes.e;b.es.visible=L.length>1;
      for(let i=0;i<34;i++){
        const o=i?L[min(i-1,L.length-1)]:{x,z,s,c,t,w:CL(Math.abs(b.v)/11,0,1.6)};if(!o)break;
        const a=t-o.t,w=1.3+a*1.9*(.4+o.w),f=o.w*max(0,1-a/3.6)*(i>=L.length?0:1);
        for(let j=0;j<3;j++){const k=j-1;p.setXYZ(i*3+j,o.x-o.c*w*k,0,o.z+o.s*w*k);e.setXY(i*3+j,k,f);}
      }
      p.needsUpdate=e.needsUpdate=true;
    },
    chispa(x,y,z,vx,vy,vz,t,s,c,a=1,g=9,cr=0){const p=PT[ip];ip=(ip+1)%N;Object.assign(p,{x,y,z,vx,vy,vz,t,t0:t,s,c,a,g,cr});},
    explota(x,y,z,k=1){
      const r=Math.random,n=(nv?34:18)*k|0;
      for(let i=0;i<n;i++){const a=r()*2*PI,v=(3+r()*9)*k;X.chispa(x,y+.5,z,cos(a)*v,2+r()*9*k,sin(a)*v,.35+r()*.5,1.2+r()*1.6*k,[2.6,1+r()*.9,.2],1,3,2);}
      for(let i=0;i<n*.6;i++){const a=r()*2*PI;X.chispa(x,y+1,z,cos(a)*2.5,1.5+r()*3,sin(a)*2.5,1+r()*1.4,2+r()*2.5*k,[.09,.09,.1],.75,-1,1.6);}
    },
    salpica(x,y,z,k=1){for(let i=0,n=(nv?14:8)*k;i<n;i++){const a=Math.random()*2*PI,v=Math.random()*2.6*k;X.chispa(x,y,z,cos(a)*v,3+Math.random()*5*k,sin(a)*v,.5+Math.random()*.4,.5+Math.random()*.7*k,[.85,.93,1],.75);}},
    dibuja(E,B,Q,dt,cam){
      const c=E.c,oc=X.oc=LP(X.oc??c.s,c.s,min(1,dt*2));
      U.uF.value=E.f;U.uO.value=E.o;U.uR.value.set(E.r.x||0,E.r.z||0,E.r.f,E.r.u||0);U.uG.value.set(E.g.x||0,E.g.z||0,E.g.s||0,E.g.f);
      U.uT.value=E.t%TT0;U.uC.value=c.c;U.uV.value=c.v;U.uL.value=c.l;U.uY.value=E.y;
      const y=LP(LP(.46,.15,c.w),.42,oc);sol.set(-.38,y,-.8*(1-.1*c.w)).normalize();
      const h=U.uNc.value.setRGB(.66,.79,.91);h.lerp(co.setRGB(.80,.545,.55),c.w).lerp(co.setRGB(.355,.435,.495),oc).lerp(co.setRGB(.70,.75,.78),c.n*.6*(1-oc*.5));
      U.uH.value.copy(h);U.uZ.value.setRGB(.13,.29,.56).lerp(co.setRGB(.24,.27,.45),c.w).lerp(co.setRGB(.15,.185,.24),oc);
      U.uSc.value.setRGB(3,2.75,2.3).lerp(co.setRGB(3.2,1.55,.7),c.w).multiplyScalar(1-.86*oc);
      U.uNd.value=.0017+.0105*c.n**1.3+.0022*c.l;ES.fog.color.copy(h);ES.fog.density=U.uNd.value;
      LS.color.copy(U.uSc.value).multiplyScalar(1.15);LS.intensity=1;LH.intensity=1.35-.35*oc+E.y*3;LH.color.copy(h).lerp(co.setRGB(1,1,1),.3);
      cu.clock.value=E.t%7200;cu.warm.value=Math.round(c.w*50)/50;cu.storm.value=Math.round(oc*50)/50;cu.haze.value=Math.round((1+c.n)*20)/20;
      R.toneMappingExposure=1+E.y*.8;
      sac=max(0,sac-dt*1.6);const j=sac*sac;
      C.position.set(cam.x+(Math.random()-.5)*j,cam.y+(Math.random()-.5)*j,cam.z+(Math.random()-.5)*j);C.lookAt(cam.ax,cam.ay,cam.az);
      if(Math.abs(C.fov-cam.fov)>.05){C.fov=cam.fov;C.updateProjectionMatrix();}
      U.uCam.value.copy(C.position);llu.visible=c.l>.02;gL2.setDrawRange(0,nv?LL*2:LL);
      LS.target.position.set(cam.ax,0,cam.az);LS.position.copy(sol).multiplyScalar(200).add(LS.target.position);
      let a=0,b=0;
      for(const q of Q){v3.set(q.x,q.y,q.z);if(q.k){if(b<40)iC.setMatrixAt(b++,m4.makeTranslation(q.x,q.y,q.z));}else if(a<220){qt.setFromUnitVectors(v4.set(0,0,1),co3.set(q.vx,q.vy,q.vz).normalize());iB.setMatrixAt(a++,m4.compose(v3,qt,uno));}}
      iB.count=a;iC.count=b;iB.instanceMatrix.needsUpdate=iC.instanceMatrix.needsUpdate=true;
      B.forEach((o,i)=>{const y=M.agua(o.x,o.z,E);eu.set(.2*sin(E.t%600*1.7+i),i,.25*sin(E.t%600*1.3+i*2));iF.setMatrixAt(i,m4.compose(v3.set(o.x,y+.15,o.z),qt.setFromEuler(eu),v4.setScalar(o.v?1.25:0)));});iF.count=B.length;iF.instanceMatrix.needsUpdate=true;
      for(let i=0;i<nB;i++){const w=i/nB*2*PI,x=cos(w)*(TM-10),z=sin(w)*(TM-10);iO.setMatrixAt(i,m4.makeTranslation(x,M.agua(x,z,E),z));}iO.instanceMatrix.needsUpdate=true;
      for(let i=0;i<N;i++){const p=PT[i];if(p.t<=0){ps[i]=0;pc[i*4+3]=0;continue;}p.t-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const f=max(0,p.t/p.t0);pp[i*3]=p.x;pp[i*3+1]=p.y;pp[i*3+2]=p.z;pc[i*4]=p.c[0];pc[i*4+1]=p.c[1];pc[i*4+2]=p.c[2];pc[i*4+3]=p.a*f;ps[i]=p.s*(1+p.cr*(1-f));}
      gP.attributes.position.needsUpdate=gP.attributes.c.needsUpdate=gP.attributes.s.needsUpdate=true;
      if(rt){
        C.updateMatrixWorld();CE.position.copy(C.position);CE.position.y*=-1;C.getWorldDirection(v3);v3.y*=-1;CE.up.set(0,1,0);CE.lookAt(v4.copy(CE.position).add(v3));CE.updateMatrixWorld();CE.projectionMatrix.copy(C.projectionMatrix);CE.projectionMatrixInverse.copy(C.projectionMatrixInverse);
        U.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(CE.projectionMatrix).multiply(CE.matrixWorldInverse);
        R.clippingPlanes=PL;R.setRenderTarget(rt);const s=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.render(ES,CE);R.shadowMap.autoUpdate=s;R.setRenderTarget(null);R.clippingPlanes=NP;
      }
      R.render(ES,C);
    },
    sacude(k){sac=min(1.4,max(sac,k));},
    pantalla(x,y,z,o){v3.set(x,y,z).project(C);o.x=(v3.x*.5+.5)*W;o.y=(-v3.y*.5+.5)*H;o.v=v3.z<1&&Math.abs(v3.x)<1.1&&Math.abs(v3.y)<1.1;return o;},
    fin(){if(rt)rt.dispose();ES.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.dispose&&o.isInstancedMesh)o.dispose();});[mAgua,mEst,mTie,mCol,mLan,mP,mL,cielo.material,ru,alt,ar,pa].forEach(m=>m.dispose());R.setSize(1,1,false);R.dispose();}
  };
  const co=new T.Color(),co3=new T.Vector3(),TT0=600,PL=[new T.Plane(new T.Vector3(0,1,0),.4)],NP=[];
  X.nivelar(nivel);
  return X;
}
