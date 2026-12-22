import * as T from '../../js/lib/Three/three.module.min.js';
import{atmosphere}from'/web/js/lib/Cielo.js';
import{TN1}from'./Tirano.js';
import{MD1,MD2,PZ,LA1,IS1}from'./Modelos.js';
import{DN1}from'./Dino.js';
import{OL,GN,GT,RE,CL,SM,LP,AZ}from'./Mundo.js';
export{MD1,MD2};
const{sin,cos,PI,max,min,hypot,floor}=Math,F=x=>{const s=String(+x.toFixed(6));return/[.e]/.test(s)?s:s+'.';};
export const CO=['#e23b3b','#f2a81d','#38b24a','#9b5de5','#f15bb5','#2f6fde','#ff7b29','#19b5a5'];
const NV=[{r:[72,96],e:0,p:1,a:0,s:0},{r:[112,150],e:384,p:1.35,a:1,s:0},{r:[150,208],e:640,p:1.75,a:1,s:1536}];

const OG=`
uniform sampler2D uAlt;uniform float uF[${OL.length}];uniform float uO,uRv;uniform vec4 uR;uniform vec4 uG;
float altu(vec2 p){return texture2D(uAlt,p*${F((GN-1)/GN/GT)}+.5).r;}
float hoyo(vec2 p){
  float d2=dot(p,p);if(d2>=400.||uR.z<=0.)return 0.;
  float q=sqrt(d2+1e-5),k=atan(p.y,p.x)+2.42*log(.65+q)-.75*uR.w,v=d2/2.43;
  return(1.-smoothstep(11.,20.,q))*(-13.*uR.z*(.67/(1.+d2/12.25)+.33/(1.+v*v*v))+uR.z*smoothstep(.14,1.5,q)*(.3*sin(4.*k+.36*q+.61*uR.w))/(1.+.009*d2));
}
vec3 agua(vec2 p,float al){
  float am=.12+.88*smoothstep(.2,6.,-al),f;vec3 r=vec3(0.);
  ${OL.map((w,i)=>`${w.e?'if(uRv>.01){':''}f=dot(p,vec2(${F(w.x)},${F(w.z)}))-uF[${i}];r+=${F(w.h)}${w.e?'*uRv':''}*vec3(cos(f)*${F(w.x)},sin(f),cos(f)*${F(w.z)});${w.e?'}':''}`).join('\n  ')}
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

const FG=`uniform vec4 uFa[8];uniform int uFn;uniform float uFk;
float faro(vec3 p){float s=0.;for(int i=0;i<8;i++){if(i>=uFn)break;vec2 d=p.xz-uFa[i].xy;float l=length(vec3(d,p.y-1.8))+.01,f=dot(d,uFa[i].zw)/l;s+=smoothstep(.86,.98,f)*(1.-smoothstep(60.,125.,l))/(1.+l*l*.0009)+.2*exp(-l*.28);}return s*uFk;}
const vec3 FAC=vec3(1.75,1.55,1.2);
`;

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

export function VI1(cv,context,nivel,MD){
  const R=new T.WebGLRenderer({canvas:cv,context});
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.shadowMap.type=T.PCFSoftShadowMap;
  const ES=new T.Scene(),C=new T.PerspectiveCamera(60,1,.3,2400),CE=C.clone(),sol=new T.Vector3(-.4,.4,-.8).normalize();
  C.layers.enable(1);ES.fog=new T.FogExp2(0xabbfda,.002);
  const cielo=atmosphere(sol,nivel<2),cu=cielo.material.uniforms;ES.add(cielo);
  const LS=new T.DirectionalLight(0xffefcd,3.2),LH=new T.HemisphereLight(0xc2d6ed,0x8f8468,1.5);ES.add(LS,LS.target,LH);
  const ru=ruidoTex(),alt=new T.DataTexture(new Uint16Array(GN*GN),GN,GN,T.RedFormat,T.HalfFloatType);alt.minFilter=alt.magFilter=T.LinearFilter;
  const U={uAlt:{value:alt},uRv:{value:0},uF:{value:OL.map(()=>0)},uO:{value:1},uR:{value:new T.Vector4()},uG:{value:new T.Vector4()},uN:{value:ru},uT:{value:0},uC:{value:1},uV:{value:.5},uL:{value:0},uS:{value:sol},uSc:{value:new T.Color()},uNc:{value:new T.Color()},uNd:{value:.002},uH:{value:new T.Color()},uZ:{value:new T.Color()},uE:{value:null},uAr:{value:MD.tx.arena},uPi:{value:MD.tx.piedra},uDi:{value:new T.Vector4()},uDk:{value:0},uM:{value:new T.Matrix4()},uY:{value:0},uCam:{value:new T.Vector3()},uFa:{value:Array.from({length:8},()=>new T.Vector4())},uFn:{value:0},uFk:{value:0},uB:{value:1},uQ:{value:MD.tx.espuma}};
  let nv=-1,esc=1,W=1,H=1,M=null,mar,rt=null,sac=0;

  const mAgua=new T.ShaderMaterial({uniforms:U,defines:{ESPEJO:0},vertexShader:OG+`
    varying vec3 vP;varying float vA;
    void main(){vec2 p=position.xz+cameraPosition.xz;float a=altu(p);vA=a;vP=vec3(p.x,agua(p,a).y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader:OG+NG+FG+`
    uniform sampler2D uN,uE,uQ,uAr,uPi;uniform vec4 uDi;uniform mat4 uM;uniform float uDk,uT,uC,uV,uL,uY,uB;uniform vec3 uS,uSc,uH,uZ;
    varying vec3 vP;varying float vA;
    void main(){
      vec2 p=vP.xz;float al=altu(p);vec3 g=agua(p,al);
      vec3 E=cameraPosition-vP;float D=length(E);vec3 V=E/D;
      vec2 w=vec2(.6,.8)*uT;
      vec4 a=texture2D(uN,p*.017+w*.012),b=texture2D(uN,p*.061-w.yx*.021+a.xy*.05),c=texture2D(uN,p*.19+w*vec2(.05,-.03));
      vec2 de=(a.xy-.5)*.5+(b.xy-.5)*.55+(c.xy-.5)*.4*exp(-D*.02);
      if(uL>0.){vec4 l=texture2D(uN,p*.5+fract(floor(uT*14.)*vec2(.37,.71)));de+=(l.xy-.5)*uL*.9*exp(-D*.03);}
      vec3 n=normalize(vec3(-g.x-de.x*(.1+.42*uV),1.,-g.z-de.y*(.1+.42*uV)));
      n=normalize(mix(n,vec3(0.,1.,0.),smoothstep(120.,700.,D)*.75));
      float nv=max(dot(n,V),0.),fr=.02+.98*pow(1.-nv,5.);
      vec3 r=reflect(-V,n);r.y=abs(r.y);
      vec3 ci=mix(uH,uZ,pow(clamp(r.y,0.,1.),.45));
      #if ESPEJO
        vec4 q=uM*vec4(vP.x,min(vP.y,1.5)*.4,vP.z,1.);
        ci=texture2D(uE,clamp(q.xy/q.w+n.xz*vec2(.07,.13),.002,.998)).rgb;
      #endif
      float de2=max(vP.y-al,0.);
      #if ESPEJO
        vec3 rf=refract(-V,n,.75);vec2 pf=p+rf.xz/max(-rf.y,.35)*min(de2,9.);float ry=max(-rf.y,.35),df=max(vP.y-altu(pf),0.)*smoothstep(0.,.6,de2);
      #else
        vec2 pf=p-(V.xz*.75+n.xz*.5)*min(de2,9.);float ry=.75,df=de2;
      #endif
      vec3 ab=vec3(.40,.105,.085)/uC,tr=exp(-ab*df*(1.+.5/ry));
      float lu=max(uS.y,.15);vec3 fa=faro(vP)*FAC,li=uSc*lu*.42+uH*.5+fa;
      
      #if ESPEJO
        vec3 are=mix(texture2D(uAr,pf*.11).rgb*1.5,texture2D(uPi,pf*.09).rgb*1.3,smoothstep(.42,.62,texture2D(uN,pf*.013).z));float ct=texture2D(uN,pf*.075+a.xy*.12+w*.012).a*texture2D(uN,pf.yx*.062+b.xy*.1-w*.01).a;
      #else
        vec3 are=texture2D(uPi,pf*.09).rgb*1.35;float ct=b.a*(.4+.6*a.a);
      #endif
      are*=.8+2.6*ct*ct*max(0.,1.-uL)*uB*(1.-exp(-df*.8));vec3 ho=mix(vec3(.012,.085,.11),vec3(.05,.10,.10),clamp(1.3-uC,0.,1.));
      vec3 co=mix(ho,are,tr)*li;
      if(uDk>.01){vec2 u=p-uDi.xy,o=vec2(dot(u,vec2(uDi.w,-uDi.z)),dot(u,uDi.zw));float cu=length(o*vec2(.36,.17)),pe=length((o-vec2(0.,8.))*vec2(.75,.16)),co2=length((o+vec2(0.,8.))*vec2(1.,.17));co*=1.-.88*uDk*(1.-smoothstep(.6,1.15,min(cu,min(pe,co2))+(b.z-.5)*.3));}
      co+=vec3(.02,.17,.15)*uSc*.35*clamp(g.y*.35+.1,0.,.8)*pow(max(dot(-V,normalize(vec3(uS.x,.1,uS.z))),0.)*.6+.4,2.);
      co=mix(co,ci,fr*(1.-.25*uL))+fa*smoothstep(.5,.85,c.z+(b.z-.5)*.6)*.13;
      vec3 h=normalize(uS+V);co+=uSc*(pow(max(dot(n,h),0.),420.)*7.+pow(max(dot(n,h),0.),60.)*.10)*max(0.,1.-uL)*(.2+.8*uB);
      float f1=texture2D(uQ,p*.05+a.xy*.05+w*.004).r,f2=texture2D(uQ,p.yx*.017-w*.003).r,te=.95*f1+.35*f2;
      float es=(1.-smoothstep(0.,1.5+.6*sin(uT*.9+a.z*9.),de2))*smoothstep(.35,.75,te+.25);
      es=max(es,smoothstep(.62,1.05,g.y/(uO*.8+.3)*.8+te*.55-.28)*smoothstep(.5,1.1,uV)*.75);
      if(uG.w>0.){float d=(dot(p,uG.xy)-uG.z)/12.;es=max(es,uG.w*smoothstep(-.1,.5,d)*(1.-smoothstep(.6,1.3,d))*smoothstep(.3,.7,te+.2));}
      vec2 k=(p-uR.xy)/${F(RE)};float d2=dot(k,k);
      if(uR.z>0.&&d2<400.){
        float s=sqrt(d2)+.01,o=atan(k.y,k.x)+2.42*log(.65+s)-1.5*uR.w,f=uR.z*(1.-smoothstep(9.,19.,s));
        es=max(es,f*smoothstep(.45,1.,.5+.35*sin(3.*o+te*3.)+.3*sin(7.*o-s)+.35*(te-.5))*.8);
        co*=1.-.75*f*(1.-smoothstep(.3,3.,s));es*=smoothstep(.3,1.3,s);
      }
      co=mix(co,(uSc*lu*.36+uH*.75+fa*.6),clamp(es*(.35+1.15*f1),0.,1.)*.9)+uY*vec3(.25,.3,.4)*(.2+fr);
      gl_FragColor=vec4(nebl(co,D),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});

  const mEst=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:OG+`
    attribute vec2 e;varying vec2 vE;varying vec3 vP;
    void main(){vE=e;vec2 p=position.xz;vP=vec3(p.x,agua(p,altu(p)).y+.1,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader:NG+FG+`uniform sampler2D uN,uQ;uniform vec3 uSc,uH;varying vec2 vE;varying vec3 vP;
    void main(){float x=abs(vE.x),t=texture2D(uQ,vP.xz*.11).r*.95+texture2D(uQ,vP.zx*.035).r*.3;
      float a=vE.y*(smoothstep(.55,.85,x)*(1.-smoothstep(.88,1.,x))+.75*(1.-smoothstep(0.,.55,x))*vE.y)*smoothstep(.42,.95,t+vE.y*.4);
      if(a<.01)discard;gl_FragColor=vec4(nebl(uSc*.3+uH*.7+faro(vP)*FAC*.5,distance(cameraPosition,vP)),a*.85);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});

  const mCol=new T.MeshLambertMaterial({vertexColors:true}),IS=IS1(MD,ru,U.uT),LA=LA1(MD,ru,U.uT),DN=DN1(ru);ES.add(IS.Z,DN.m);
  let TR=null;const FA=m=>{
    const f=m.onBeforeCompile,k='fa'+f;
    m.onBeforeCompile=(s,r)=>{f.call(m,s,r);s.uniforms.uFa=U.uFa;s.uniforms.uFn=U.uFn;s.uniforms.uFk=U.uFk;s.fragmentShader=FG+s.fragmentShader.replace('#include <opaque_fragment>','if(uFn>0)outgoingLight+=diffuseColor.rgb*faro(cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)*FAC*(.4+.6*max(dot(normal,normalize(vViewPosition)),0.));\n#include <opaque_fragment>');};
    m.customProgramCacheKey=()=>k;
  };
  const gH=new T.ConeGeometry(6.5,38,20,1,true).translate(0,-19,0).rotateX(-PI/2),mH=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:'varying float vT;varying vec3 vN,vV;void main(){vT=position.z/38.;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader:'uniform float uFk;varying float vT;varying vec3 vN,vV;void main(){float a=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vec3(1.,.9,.7)*uFk*.3*pow(1.-vT,2.)*a*a*smoothstep(0.,2.5,length(vV)*.2),1.);}'});
  const EE=new T.Scene(),ce=new T.Mesh(cielo.geometry,cielo.material),PM=new T.PMREMGenerator(R);EE.add(ce);let am=null,ao=-9,aw=-9,ak=-9,tl=0;

  const N=700,pp=new Float32Array(N*3),pc=new Float32Array(N*4),ps=new Float32Array(N),PT=Array.from({length:N},()=>({t:0}));let ip=0;
  const gP=new T.BufferGeometry();gP.setAttribute('position',new T.BufferAttribute(pp,3));gP.setAttribute('c',new T.BufferAttribute(pc,4));gP.setAttribute('s',new T.BufferAttribute(ps,1));
  const mP=new T.ShaderMaterial({uniforms:{...U,uK:{value:500}},transparent:true,depthWrite:false,vertexShader:`attribute vec4 c;attribute float s;varying vec4 vC;varying float vD;uniform float uK;void main(){vC=c;vec4 p=viewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;gl_PointSize=min(s*uK/max(vD,.5),260.);}`,
    fragmentShader:NG+`uniform float uB;varying vec4 vC;varying float vD;void main(){float r=length(gl_PointCoord-.5);float a=vC.a*(1.-smoothstep(.2,.5,r));if(a<.01)discard;gl_FragColor=vec4(nebl(vC.rgb*(max(vC.r,vC.g)>1.?1.:uB),vD),a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const pts=new T.Points(gP,mP);pts.frustumCulled=false;pts.layers.set(1);pts.renderOrder=95;ES.add(pts);

  const iB=new T.InstancedMesh(new T.BoxGeometry(.1,.1,2.6),new T.MeshBasicMaterial({color:new T.Color(3,2,.7)}),220),iC=new T.InstancedMesh(new T.IcosahedronGeometry(.27,1),new T.MeshLambertMaterial({color:0x16181a}),40);
  [mCol,DN.mat,LA.mat,IS.mT,IS.mR,IS.mH].forEach(FA);
  const gBa=PZ().tubo(.5,.5,1.3,0,0,0,'#d9412b',PI/2,0,12).tubo(.53,.53,.14,0,0,.3,'#f4f4f4',PI/2,0,12).tubo(.53,.53,.14,0,0,-.3,'#f4f4f4',PI/2,0,12).fin(),iF=new T.InstancedMesh(gBa,mCol,16);
  for(const i of[iB,iC,iF]){i.frustumCulled=false;ES.add(i);}iB.layers.set(1);
  const LL=1100,lp=new Float32Array(LL*6),q0=AZ(5);for(let i=0;i<LL;i++){const x=q0()*60,y=q0()*34,z=q0()*60;lp.set([x,y,z,x,y,z],i*6);}
  const la=new Float32Array(LL*2);for(let i=0;i<LL;i++)la[i*2+1]=1;
  const gL2=new T.BufferGeometry();gL2.setAttribute('position',new T.BufferAttribute(lp,3));gL2.setAttribute('k',new T.BufferAttribute(la,1));
  const mL=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute float k;uniform float uT,uV;uniform vec3 uCam;varying float vF;void main(){vec3 v=vec3(6.*uV,-30.,8.*uV),p=position+v*uT;p=mod(p-uCam+vec3(30.,17.,30.),vec3(60.,34.,60.))-vec3(30.,17.,30.)+uCam;p-=v*k*.035;vF=k;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:`uniform float uL;uniform vec3 uH;varying float vF;void main(){gl_FragColor=vec4(uH*1.3+.05,uL*.34*vF);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),llu=new T.LineSegments(gL2,mL);llu.frustumCulled=false;llu.layers.set(1);llu.renderOrder=96;ES.add(llu);

  const m4=new T.Matrix4(),qt=new T.Quaternion(),v3=new T.Vector3(),v4=new T.Vector3(),uno=new T.Vector3(1,1,1),eu=new T.Euler(0,0,0,'YXZ');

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
    R,C,U,ES,IS,get nivel(){return nv;},get escala(){return esc;},info:R.info,
    nivelar(n){
      n=CL(n,0,2);if(n===nv)return;nv=n;const q=NV[n];
      if(rt){rt.dispose();rt=null;}
      if(q.e){rt=new T.WebGLRenderTarget(q.e,q.e,{type:R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')?T.HalfFloatType:T.UnsignedByteType});U.uE.value=rt.texture;}
      mAgua.defines.ESPEJO=q.e?1:0;mAgua.needsUpdate=true;
      const so=q.s>0;if(R.shadowMap.enabled!==so){R.shadowMap.enabled=LS.castShadow=so;ES.traverse(o=>{if(o.material&&o.material.lights!==false)o.material.needsUpdate=true;});}
      if(so){LS.shadow.mapSize.setScalar(q.s);Object.assign(LS.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:10,far:420});LS.shadow.camera.updateProjectionMatrix();LS.shadow.bias=-.0006;LS.shadow.normalBias=.12;}
      malla();if(M)IS.arma(M,nv,q.s>0);tl=0;X.medida();
    },
    escalar(e){esc=CL(e,.5,1);X.medida();},
    medida(w,h){W=w||W;H=h||H;R.setPixelRatio(min(devicePixelRatio||1,NV[max(0,nv)].p)*esc);R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix();mP.uniforms.uK.value=R.domElement.height/(2*Math.tan(C.fov*PI/360));},
    mapa(m){
      M=m;const h=T.DataUtils.toHalfFloat;for(let i=0;i<M.G.length;i++)alt.image.data[i]=h(M.G[i]);alt.needsUpdate=true;IS.arma(M,nv,NV[nv].s>0);tl=0;
    },
    bote(b){
      LA.nueva(b);ES.add(b.m);
      const h=b.gl=new T.Group(),co=new T.Mesh(gH,mH);co.position.set(0,1.3,5);co.rotation.x=.045;co.layers.set(1);co.renderOrder=94;h.add(co);b.m.add(h);
      const n=34,g=new T.BufferGeometry(),ix=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*9),3));g.setAttribute('e',new T.BufferAttribute(new Float32Array(n*6),2));
      for(let i=0;i<n-1;i++)for(let j=0;j<2;j++){const a=i*3+j;ix.push(a,a+3,a+1,a+1,a+3,a+4);}
      g.setIndex(ix);b.es=new T.Mesh(g,mEst);b.es.frustumCulled=false;b.es.layers.set(1);b.es.renderOrder=2;b.et=[];ES.add(b.es);
    },
    tirano(d){TR=TN1(d);FA(TR.mat);FA(TR.mU);TR.mat.envMap=TR.mU.envMap=am&&am.texture;ES.add(TR.m);},
    dino(D,t){U.uDk.value=D.on&&!D.g?D.hu:0;U.uDi.value.set(D.x,D.z,sin(D.yaw),cos(D.yaw));const r=TR&&D.g;DN.m.visible=D.on&&!r;if(TR)TR.m.visible=D.on&&!!r;if(!r)D.ma=null;if(D.on)(r?TR:DN).pose(D,t,hypot(D.x-C.position.x,D.z-C.position.z),nv);},
    nombre:(b,t)=>LA.nombre(b,t),
    quitar(b){ES.remove(b.m,b.es);LA.quita(b);b.es.geometry.dispose();},
    pintar(b,t){
      b.m.position.set(b.x,b.y-.05,b.z);b.gt.rotation.y=b.ay||0;b.gc.rotation.x=-(b.ap||0);LA.lod(b,hypot(b.x-C.position.x,b.z-C.position.z),nv);b.m.rotation.set(b.pi||0,b.yaw,b.ro||0);
      b.m.visible=!b.muerto&&!b.fuera&&(!b.inv||(t*8|0)%2===0);
      b.gl.visible=U.uFk.value>.02;if(b.m.visible)FL.push(b);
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
      U.uF.value=E.f;U.uO.value=E.o;U.uRv.value=E.rv;U.uR.value.set(E.r.x||0,E.r.z||0,E.r.f,E.r.u||0);U.uG.value.set(E.g.x||0,E.g.z||0,E.g.s||0,E.g.f);
      U.uT.value=E.t%TT0;U.uC.value=c.c;U.uV.value=c.v;U.uL.value=c.l;U.uY.value=E.y;
      const y=LP(LP(.46,.15,c.w),.42,oc);sol.set(-.38,y,-.8*(1-.1*c.w)).normalize();
      const h=U.uNc.value.setRGB(.66,.79,.91);h.lerp(co.setRGB(.80,.545,.55),c.w).lerp(co.setRGB(.355,.435,.495),oc);
      U.uH.value.copy(h);U.uZ.value.setRGB(.13,.29,.56).lerp(co.setRGB(.24,.27,.45),c.w).lerp(co.setRGB(.15,.185,.24),oc);
      U.uSc.value.setRGB(3,2.75,2.3).lerp(co.setRGB(3.2,1.55,.7),c.w).multiplyScalar(1-.86*oc).lerp(co.setRGB(.07,.1,.17),c.k);
      h.lerp(co.setRGB(.0075,.0145,.034),c.k);U.uH.value.copy(h);U.uZ.value.lerp(co.setRGB(.003,.007,.02),c.k);cu.night.value=c.k;U.uB.value=1-.94*c.k;
      U.uFk.value=SM(.25,.8,c.k);const cp=C.position;FL.sort((a,b)=>hypot(a.x-cp.x,a.z-cp.z)-hypot(b.x-cp.x,b.z-cp.z));const nf=c.k>.25?min(FL.length,nv?8:4):0;U.uFn.value=nf;for(let i=0;i<nf;i++){const b=FL[i],s=sin(b.yaw),d=cos(b.yaw);U.uFa.value[i].set(b.x+s*4.9,b.z+d*4.9,s,d);}FL.length=0;
      U.uNd.value=.0008;ES.fog.color.copy(h).lerp(co.setRGB(.02,.031,.056),c.k*.95);ES.fog.density=U.uNd.value;
      LS.color.copy(U.uSc.value).multiplyScalar(1.15);LS.intensity=1;LH.intensity=(1.35-.35*oc)*(1-.93*c.k)+E.y*3;LH.color.copy(h).lerp(co.setRGB(1,1,1),.3).lerp(co.setRGB(.5,.68,1),c.k);
      cu.clock.value=E.t%7200;cu.warm.value=Math.round(c.w*50)/50;cu.storm.value=Math.round(oc*50)/50;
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
      for(let i=0;i<N;i++){const p=PT[i];if(p.t<=0){ps[i]=0;pc[i*4+3]=0;continue;}p.t-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const f=max(0,p.t/p.t0);pp[i*3]=p.x;pp[i*3+1]=p.y;pp[i*3+2]=p.z;pc[i*4]=p.c[0];pc[i*4+1]=p.c[1];pc[i*4+2]=p.c[2];pc[i*4+3]=p.a*f;ps[i]=p.s*(1+p.cr*(1-f));}
      gP.attributes.position.needsUpdate=gP.attributes.c.needsUpdate=gP.attributes.s.needsUpdate=true;
      if((tl-=dt)<0){tl=.35;IS.lod(cam.x,cam.z,nv);}
      if(Math.abs(oc-ao)>.22||Math.abs(c.w-aw)>.25||Math.abs(c.k-ak)>.19){ao=oc;aw=c.w;ak=c.k;const v=am;am=PM.fromScene(EE,0,1,3000);if(TR)TR.mat.envMap=TR.mU.envMap=am.texture;DN.mat.envMap=LA.mat.envMap=LA.ban.envMap=LA.vi.envMap=am.texture;if(v)v.dispose();}
      if(rt){
        C.updateMatrixWorld();CE.position.copy(C.position);CE.position.y*=-1;C.getWorldDirection(v3);v3.y*=-1;CE.up.set(0,1,0);CE.lookAt(v4.copy(CE.position).add(v3));CE.updateMatrixWorld();CE.projectionMatrix.copy(C.projectionMatrix);CE.projectionMatrixInverse.copy(C.projectionMatrixInverse);
        U.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(CE.projectionMatrix).multiply(CE.matrixWorldInverse);
        R.clippingPlanes=PL;R.setRenderTarget(rt);const s=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.render(ES,CE);R.shadowMap.autoUpdate=s;R.setRenderTarget(null);R.clippingPlanes=NP;
      }
      R.render(ES,C);
    },
    sacude(k){sac=min(1.4,max(sac,k));},
    pantalla(x,y,z,o){v3.set(x,y,z).project(C);o.x=(v3.x*.5+.5)*W;o.y=(-v3.y*.5+.5)*H;o.v=v3.z<1&&Math.abs(v3.x)<1.1&&Math.abs(v3.y)<1.1;return o;},
    fin(){if(rt)rt.dispose();ES.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.dispose&&o.isInstancedMesh)o.dispose();});IS.fin();LA.fin();DN.fin();if(TR)TR.fin();if(am)am.dispose();PM.dispose();[mAgua,mEst,mCol,mP,mL,mH,cielo.material,ru,alt].forEach(m=>m.dispose());R.setSize(1,1,false);R.dispose();}
  };
  const co=new T.Color(),co3=new T.Vector3(),TT0=600,FL=[],PL=[new T.Plane(new T.Vector3(0,1,0),.4)],NP=[];
  X.nivelar(nivel);
  return X;
}
