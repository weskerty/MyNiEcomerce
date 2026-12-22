import*as T from'/web/js/lib/Three/three.module.min.js';
const B='/web/adjuntos/Guerra_Jets/',SZ=23000,N=257,M=129,PS=SZ/(M-1),TS=PS*4;
const NV=[{k:.55},{k:.85,px:512,r:850,n:9,a:900},{k:1.2,px:1024,r:1150,n:14,a:1900}];
const LUZ=`uniform vec3 uS,uC,uH,uG,uN;uniform float uV,uK;varying vec3 vW;vec3 lz(vec3 n){return uC*max(0.,dot(n,uS))+mix(uG,uH,n.y*.5+.5);}vec3 ve(vec3 c){return mix(uN,c,exp(-distance(vW,cameraPosition)*uV));}
float ha(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract(p.x*p.y*17.);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+1.),f.x),f.y);}`,
SAL=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export async function CI1(u,ani,nivel){
  const lee=n=>fetch(B+n).then(r=>{if(!r.ok)throw Error(n);return r.arrayBuffer();}),tx=async n=>{const t=await new T.TextureLoader().loadAsync(B+n);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ani;t.flipY=false;return t;},cab=e=>{const l=new DataView(e).getUint32(0,true);return[JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,l))),4+l];};
  const[a,e,s,c]=await Promise.all([lee('alto.bin'),lee('edif.bin'),tx('suelo.webp'),tx('centro.webp')]),A=new Uint8Array(a),AL=new Float32Array(M*M),g=new T.Group();
  for(let j=0;j<M;j++)for(let i=0;i<M;i++)AL[j*M+i]=A[j*2*N+i*2]/2;
  const alto=(x,z)=>{const i=Math.min(M-1.001,Math.max(0,x/PS+(M-1)/2)),j=Math.min(M-1.001,Math.max(0,z/PS+(M-1)/2)),k=i|0,l=j|0,f=i-k,h=j-l,q=l*M+k,b=AL[q+1],c=AL[q+M];return f+h<=1?AL[q]+(b-AL[q])*f+(c-AL[q])*h:AL[q+M+1]+(c-AL[q+M+1])*(1-f)+(b-AL[q+M+1])*(1-h);};
  u.uV={value:2.4e-5};u.uN={value:new T.Color(.6,.72,.88)};
  const suelo=new T.PlaneGeometry(SZ,SZ,M-1,M-1);suelo.rotateX(-Math.PI/2);for(let i=0;i<M*M;i++)suelo.attributes.position.setY(i,AL[i]);suelo.computeVertexNormals();
  const trozo=(i,j,n)=>{const q=new T.BufferGeometry(),x=[];for(let b=j;b<j+n;b++)for(let a=i;a<i+n;a++){const k=b*M+a;x.push(k,k+M,k+1,k+1,k+M,k+M+1);}for(const n of['position','normal'])q.setAttribute(n,suelo.attributes[n]);q.setIndex(x);q.boundingSphere=new T.Sphere(new T.Vector3((i+n/2)*PS-SZ/2,40,(j+n/2)*PS-SZ/2),PS*n*.75);return q;};
  const ms=new T.ShaderMaterial({uniforms:{...u,a:{value:s},b:{value:c}},transparent:true,vertexShader:'varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D a,b;uniform float uT;uniform vec2 uO;varying vec3 vN;${LUZ}
void main(){vec2 p=vW.xz;
#ifdef TI
vec3 c=texture2D(a,(p-uO)/${TS.toFixed(3)}).rgb;
#else
vec2 q=p/${SZ}.+.5,r=(p-vec2(200.,0.))/7200.+.5;vec2 k=smoothstep(vec2(0.),vec2(.03),r)*smoothstep(vec2(0.),vec2(.03),1.-r);
vec3 c=mix(texture2D(a,q).rgb,texture2D(b,r).rgb,k.x*k.y);
#endif
c*=c*.35+.62;float d=distance(vW,cameraPosition),w=smoothstep(1.5,2.6,c.b/(c.r+.001));
vec3 v=normalize(cameraPosition-vW),n=normalize(vN);
if(w>.01){vec2 o=vec2(no(p*.09+uT*.6),no(p*.09-uT*.5+40.))-.5;vec3 m=normalize(vec3(o.x*.14,1.,o.y*.14));float f=pow(1.-max(0.,dot(m,v)),4.);
vec3 x=mix(c*lz(m)*.55,uH*1.15,f*.8+.06)+uC*pow(max(0.,dot(reflect(-v,m),uS)),180.)*2.;c=mix(c*lz(n),x,w);}
else{float x=exp(-d*.002);c*=lz(n)*(x>.05?1.+(no(p*.35)*.5-.25)*x:1.);
#ifdef TI
c*=1.+(no(p*2.3)*.4-.2)*exp(-d*.006);
#endif
}
vec2 e=abs(p)/${SZ/2}.;
#ifdef OP
gl_FragColor=vec4(ve(c),1.);
#else
gl_FragColor=vec4(ve(c),smoothstep(1.,.86,max(e.x,e.y))*smoothstep(15000.,7500.,d));
#endif${SAL}`});
  const dos=m=>{const o=m.clone();o.uniforms=m.uniforms;o.transparent=false;o.defines={OP:1};return[o,m];},SU=dos(ms),PZ=[],Z=16;
  for(let j=0;j<M-1;j+=Z)for(let i=0;i<M-1;i+=Z){const m=new T.Mesh(trozo(i,j,Z),SU[0]);g.add(m);PZ.push({m,x:(i+Z/2)*PS-SZ/2,z:(j+Z/2)*PS-SZ/2});}

  const[J,eo]=cab(e),E=new Uint16Array(e.slice(eo)),n=J.n,RE=new Map(),CE=[],F=[],TB=new Map(),mete=(m,k,b)=>{const l=m.get(k);l?l.push(b):m.set(k,[b]);};
  const po=[],no_=[],ix=[],cara=(v,n)=>{const k=po.length/3;v.forEach(q=>{po.push(...q);no_.push(...n);});for(let i=1;i<v.length-1;i++)ix.push(k,k+i,k+i+1);};
  for(const[x,z,r]of[[0,1,0],[1,0,1],[0,-1,0],[-1,0,1]]){const a=r?[x*.5,0,x*.5]:[-z*.5,0,z*.5],b=r?[x*.5,0,-x*.5]:[z*.5,0,z*.5];cara([a,b,[b[0],1,b[2]],[a[0],1,a[2]]],[x,0,z]);}
  cara([[-.5,1,.5],[.5,1,.5],[.5,2,0],[-.5,2,0]],[0,1,1]);cara([[.5,1,-.5],[-.5,1,-.5],[-.5,2,0],[.5,2,0]],[0,1,-1]);cara([[.5,1,.5],[.5,1,-.5],[.5,2,0]],[1,0,0]);cara([[-.5,1,-.5],[-.5,1,.5],[-.5,2,0]],[-1,0,0]);
  const Pp=new T.Float32BufferAttribute(po,3),Pn=new T.Float32BufferAttribute(no_,3),Pi=new T.Uint16BufferAttribute(ix,1);
  const me=new T.ShaderMaterial({uniforms:u,transparent:true,vertexShader:`attribute vec4 iA,iB;varying vec3 vW,vN,vL;varying vec4 vB;varying float vR;void main(){float c=cos(iA.w),s=sin(iA.w),t=fract(iB.w*7.3),r=iB.y<10.5&&t>.42&&iB.z<17.?iB.z*.27:0.;vec3 p=vec3(position.x*iB.x,position.y>1.5?iB.y+r:position.y*iB.y,position.z*iB.z),n=normal;p.y-=step(position.y,.5)*4.;
if(n.y>.5)n=normalize(vec3(0.,iB.z*.5,n.z*r));vL=vec3(n.y>.3?p.x:(normal.x!=0.?p.z:p.x),n.y>.3?p.z:p.y,n.y);vR=r;
vW=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c)+iA.xyz;vN=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);vB=iB;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader:`varying vec3 vN,vL;varying vec4 vB;varying float vR;${LUZ}
void main(){float s=vB.w,t=fract(s*7.3),h=vB.y,g=fract(s*11.7);vec3 em=vec3(0.),b=(fract(s*3.7)<.5?mix(vec3(.5,.43,.33),vec3(.56,.54,.5),t):mix(vec3(.42,.31,.23),vec3(.4,.46,.5),t))*(.72+.3*g),c=b,n=normalize(vN),v=normalize(cameraPosition-vW);
if(vL.z>.3){vec2 q=vL.xy;float w=max(fwidth(q.x),fwidth(q.y));
if(vR>0.){c=t>.62?mix(vec3(.4,.14,.08),vec3(.5,.22,.13),g):mix(vec3(.27,.28,.29),vec3(.4,.38,.35),g);
#ifdef HQ
c*=1.+(sin(q.x*(t>.62?17.:9.))*.13)*smoothstep(.22,.05,w);c*=.86+.28*no(q*.5+s*90.);
#endif
}else{c=h<11.?mix(vec3(.36,.35,.33)*(.7+.5*g),vec3(.36,.2,.14),step(.8,g)):vec3(.33,.33,.32)+t*.12;
#ifdef HQ
vec2 d=vB.xz*.5-abs(q);float e=min(d.x,d.y);c*=mix(1.,mix(1.35,.72,smoothstep(.35,.45,e)),step(e,1.3)*smoothstep(1.2,.3,w));c*=.85+.3*no(q*.4+s*70.);
vec2 k=floor(q/4.5),f=fract(q/4.5);float o=step(.86,ha(k+s*50.))*step(3.,e);vec2 i=smoothstep(vec2(.2),vec2(.24),f)*smoothstep(vec2(.76),vec2(.72),f);c=mix(c,vec3(.62,.63,.64)*(.6+.5*f.y),o*i.x*i.y*smoothstep(3.,1.,w));
#endif
}}
else{vec2 q=vec2(vL.x/3.3,vL.y/3.1),f=fract(q),w=fwidth(q),k=floor(q);float a=max(w.x,w.y),l=smoothstep(.35,.95,a),fr=pow(1.-abs(dot(n,v)),3.);
vec3 r=mix(vec3(.05,.07,.09),uH*.55,.28+.6*fr);float z=step(.1,vL.y);
#ifdef HQ
float al=ha(k+s*31.);r=mix(r,vec3(.55,.5,.42),step(.72,al)*.55);
if(h>19.&&g<.34){vec3 m=mix(vec3(.08,.13,.17),uH*.75,.3+.6*fr)*(.85+.3*al);float j=max(smoothstep(.06,.02,min(f.x,1.-f.x)),smoothstep(.09,.04,min(f.y,1.-f.y)));c=mix(mix(m,b*.55,j),m*.86,l);}
else if(h>13.&&g<.72){float p=smoothstep(.36,.32,f.y),x=smoothstep(.06,.1,f.x)*smoothstep(.94,.9,f.x)*step(.36,f.y)*smoothstep(.95,.9,f.y);vec3 m=mix(b*.62,r,x);m=mix(m,b*1.16*(.75+.25*smoothstep(.0,.2,f.y)),p);c=mix(m,mix(b,r,.42),l);}
else{float x=smoothstep(.2,.23,f.x)*smoothstep(.8,.77,f.x),y=smoothstep(.27,.3,f.y)*smoothstep(.84,.81,f.y),m=smoothstep(.14,.17,f.x)*smoothstep(.86,.83,f.x)*smoothstep(.2,.23,f.y)*smoothstep(.9,.87,f.y),i=smoothstep(.03,.015,abs(f.x-.5));
float ex=step(.18,ha(k+s*17.));vec3 d=mix(b,mix(b*1.22,mix(r,b*.9,i),x*y),m*ex);d*=1.-.25*smoothstep(.2,.14,f.y)*smoothstep(.08,.14,f.y)*x;c=mix(d,mix(b,r,.3),l);}
if(vL.y<3.3&&h>5.&&ha(vec2(s*80.,vN.x>0.?1.:2.))>.35){float x=smoothstep(.03,.07,f.x)*smoothstep(.97,.93,f.x);vec3 m=mix(b*.7,mix(vec3(.07,.08,.09),uH*.4,.25),x*step(vL.y,2.5));m=mix(m,.22+.26*cos(6.28*(ha(vec2(floor(q.x/3.),s*60.))+vec3(0.,.33,.67))),step(2.5,vL.y)*.7);c=mix(m,c,l);}
c*=.9+.2*no(vec2(vL.x*.7,vL.y*.12)+s*40.);
#else
float x=smoothstep(.18,.26,f.x)*smoothstep(.86,.78,f.x)*smoothstep(.25,.33,f.y)*smoothstep(.85,.77,f.y);x=mix(x,.33,l);c=mix(c,r,x*z*(h>9.?.9:.6));
#endif
c*=.66+.34*smoothstep(0.,12.,vL.y);
if(uK>.01&&h>3.5){float lu=step(h>13.?.52:.66,ha(k+floor(s*97.)+3.)),re=smoothstep(.16,.24,f.x)*smoothstep(.84,.76,f.x)*smoothstep(.27,.33,f.y)*smoothstep(.86,.8,f.y);em=mix(vec3(1.5,.95,.42),vec3(1.,1.15,1.3),step(.8,fract(s*23.)))*uK*mix(lu*re,.055,l)*z;}}
#ifdef OP
gl_FragColor=vec4(ve(c*lz(n)),1.);
#else
gl_FragColor=vec4(ve(c*lz(n)),smoothstep(7500.,5000.,distance(vW,cameraPosition)));
#endif${SAL}`});
  me.fragmentShader=me.fragmentShader.replaceAll('ve(c*lz(n))','ve(c*lz(n)+em)');const ED=dos(me);
  for(let i=0;i<n;i++){const o=i*7,x=E[o]/5-6000,z=E[o+1]/5-6000;let w=E[o+2]/50,d=E[o+3]/50,t=E[o+4]/65535*Math.PI;if(d>w){[w,d]=[d,w];t+=Math.PI/2;}F.push([x,alto(x,z),z,t,w,E[o+5]/100,d,E[o+6]/251]);}
  const celdas=(C,L,f)=>C.forEach((k,i)=>f(k,L.slice(k[2],C[i+1]?.[2]??L.length)));
  const inst=(I,w,idx,p,n,k)=>{const q=new T.InstancedBufferGeometry(),ib=new T.InstancedInterleavedBuffer(I,w);q.index=idx;q.attributes.position=p;q.attributes.normal=n;q.setAttribute('iA',new T.InterleavedBufferAttribute(ib,4,0));q.setAttribute('iB',new T.InterleavedBufferAttribute(ib,w-4,4));q.boundingSphere=new T.Sphere(new T.Vector3(k[0]+300,60,k[1]+300),470);return q;};
  celdas(J.c,F,(k,L)=>{L.sort((a,b)=>b[5]*b[5]*Math.sqrt(b[4]*b[6])-a[5]*a[5]*Math.sqrt(a[4]*a[6]));const I=new Float32Array(L.length*8);L.forEach((b,i)=>I.set(b,i*8));const m=new T.Mesh(inst(I,8,Pi,Pp,Pn,k),ED[0]);g.add(m);CE.push({m,n:L.length,a:L.findIndex(b=>b[5]<12),x:k[0]+300,z:k[1]+300});});
  const iT=v=>Math.floor((v+SZ/2)/TS),SX=-u.uS.value.x/u.uS.value.y,SY=-u.uS.value.z/u.uS.value.y;
  for(const b of F){const r=Math.hypot(b[4],b[6])/2;for(let i=Math.floor((b[0]-r)/80);i<=Math.floor((b[0]+r)/80);i++)for(let j=Math.floor((b[2]-r)/80);j<=Math.floor((b[2]+r)/80);j++)mete(RE,i*4096+j,b);
    const sx=SX*b[5],sy=SY*b[5];for(let i=iT(b[0]-r+Math.min(0,sx));i<=iT(b[0]+r+Math.max(0,sx));i++)for(let j=iT(b[2]-r+Math.min(0,sy));j<=iT(b[2]+r+Math.max(0,sy));j++)mete(TB,i*64+j,b);}
  const choca=(x,y,z,r=0)=>{if(y-r<alto(x,z))return 1;if(y>140)return 0;for(const b of RE.get(Math.floor(x/80)*4096+Math.floor(z/80))||[]){if(y-r>b[1]+b[5])continue;const c=Math.cos(b[3]),s=Math.sin(b[3]),X=x-b[0],Z=z-b[2];if(Math.abs(X*c+Z*s)<b[4]/2+r&&Math.abs(Z*c-X*s)<b[6]/2+r)return 2;}return 0;};

  let nv=0,piso=null,TR=[],RO=new Map(),TA=new Map(),TL=[],cu=0,cargo=null,ruido=null;
  const bola=d=>{const q=new T.IcosahedronGeometry(1,d),p=q.attributes.position,a=[],b=[],x=[];const h=(x,y,z)=>{const v=Math.sin(x*12.9+y*78.2+z*37.7)*43758.5;return v-Math.floor(v);};for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),r=.8+.34*h(X.toFixed(2)*1,Y.toFixed(2)*1,Z.toFixed(2)*1);a.push(X*.46*r,.64+Y*.36*r,Z*.46*r);b.push(X,Y,Z);x.push(i);}for(let i=0;i<3;i++){const k=a.length/3,A=i*2.094,C=A+2.094;for(const[w,y]of[[A,0],[C,0],[C,.5],[A,.5]]){a.push(Math.cos(w)*.045,y,Math.sin(w)*.045);b.push(Math.cos(w)*2,0,Math.sin(w)*2);}x.push(k,k+2,k+1,k,k+3,k+2);}return[new T.Uint16BufferAttribute(x,1),new T.Float32BufferAttribute(a,3),new T.Float32BufferAttribute(b,3)];};
  const ma=new T.ShaderMaterial({uniforms:u,vertexShader:`attribute vec4 iA;attribute float iB;varying vec3 vW,vN,vC;void main(){float r=fract(iA.x*.37+iA.z*.73),c=cos(r*6.28),s=sin(r*6.28);vec3 p=position*iA.w;p=vec3(p.x*c-p.z*s,p.y*(.85+r*.4),p.x*s+p.z*c);vec3 n=normal;float k=step(1.5,length(n));n=normalize(n);vN=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);vW=p+iA.xyz;
vC=k>.5?vec3(.16,.11,.07):(iB>1.5?vec3(.68,.5,.05):iB>.5?vec3(.62,.2,.38):mix(vec3(.07,.13,.035),vec3(.15,.2,.05),r))*(.5+.65*smoothstep(.3,1.,position.y));gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader:`varying vec3 vN,vC;${LUZ}void main(){vec3 n=normalize(vN);gl_FragColor=vec4(ve(vC*(.75+.5*no(vW.xz*1.7+vW.y*1.3))*lz(n)),1.);${SAL}`});
  let cl=null,lam=null;const calles=()=>cl||(cl=lee('calles.bin').then(b=>new Uint16Array(b)));
  const faroles=async()=>{
    lam=1;try{const C=await calles(),p=[];let r=0;for(let i=0;i<C.length;){const n=C[i++];i++;let a=null;for(let k=0;k<n;k++){const x=C[i++]/5-6550,z=C[i++]/5-6550;if(a){const L=Math.hypot(x-a[0],z-a[1]);for(;r<L;r+=48){const X=a[0]+(x-a[0])*r/L,Z=a[1]+(z-a[1])*r/L;p.push(X,alto(X,Z)+7,Z);}r-=L;}a=[x,z];}}
    const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));lam=new T.Points(q,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'uniform float uK;varying vec3 vC;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);float d=gl_Position.w,r=fract(position.x*.137);gl_PointSize=clamp(2600./max(d,1.),1.6,16.);vC=mix(vec3(1.5,.78,.28),vec3(1.1,1.2,1.3),step(.72,r))*uK*clamp(1.5-d/5200.,.12,1.);}',fragmentShader:'varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*pow(max(0.,1.-d),1.6),1.);\n#include <colorspace_fragment>\n}'}));lam.frustumCulled=false;lam.renderOrder=97;g.add(lam);}catch(e){lam=cl=null;}
  };
  const carga=()=>cargo||(cargo=(async()=>{
    const[im,C,ar]=await Promise.all([fetch(B+'piso.webp').then(r=>r.blob()).then(createImageBitmap),calles(),lee('arboles.bin')]);
    for(let i=0;i<C.length;){const n=C[i++],w=C[i++],p=[];let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let k=0;k<n;k++){const x=C[i++]/5-6550,z=C[i++]/5-6550;p.push(x,z);a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,z);d=Math.max(d,z);}for(let k=iT(a-15);k<=iT(b+15);k++)for(let l=iT(c-15);l<=iT(d+15);l++)mete(RO,k*64+l,{w,p});}
    const[K,o]=cab(ar),D=new DataView(ar,o),L=[];for(let i=0;i<K.n;i++){const x=D.getUint16(i*6,true)/5-6000,z=D.getUint16(i*6+2,true)/5-6000,t=[x,alto(x,z)-.3,z,D.getUint8(i*6+4)/10,D.getUint8(i*6+5)];L.push(t);mete(TA,iT(x)*64+iT(z),t);}
    const G=[bola(0),bola(1)];celdas(K.c,L,(k,L)=>{const I=new Float32Array(L.length*5);L.sort((a,b)=>(a[0]*7.3%1)-(b[0]*7.3%1)).forEach((b,i)=>I.set(b,i*5));const q=G.map(x=>inst(I,5,...x,k)),m=new T.Mesh(q[0],ma);m.visible=false;g.add(m);TR.push({m,q,n:L.length,x:k[0]+300,z:k[1]+300});});
    ruido=document.createElement('canvas');ruido.width=ruido.height=128;const x=ruido.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<16384;i++){const v=Math.random();d.data.set(v<.5?[40,44,18,(.5-v)*130]:[214,196,150,(v-.5)*90],i*4);}x.putImageData(d,0,0);piso=im;
  })().catch(()=>{cargo=null;}));
  const dibuja=(q,i,j)=>{
    const c=q.c,S=c.width,x=c.getContext('2d'),X=i*TS-SZ/2,Y=j*TS-SZ/2,s=S/TS,k=2048/13000,id=i*64+j;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.drawImage(piso,(X+6500)*k,(Y+6500)*k,TS*k,TS*k,0,0,S,S);x.fillStyle=x.createPattern(ruido,'repeat');x.fillRect(0,0,S,S);
    x.setTransform(s,0,0,s,-X*s,-Y*s);x.lineCap=x.lineJoin='round';const bs=TB.get(id)||[],rs=RO.get(id)||[];
    const caja=(b,m)=>{const c=Math.cos(b[3]),n=Math.sin(b[3]),w=b[4]/2+m,d=b[6]/2+m;return[[-w,-d],[w,-d],[w,d],[-w,d]].map(([p,q])=>[b[0]+p*c-q*n,b[2]+p*n+q*c]);},va=p=>{p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();};
    x.fillStyle='rgba(158,148,130,.5)';x.beginPath();for(const b of bs)va(caja(b,3));x.fill();
    const li=(r,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(let i=0;i<r.p.length;i+=2)i?x.lineTo(r.p[i],r.p[i+1]):x.moveTo(r.p[i],r.p[i+1]);x.stroke();};
    for(const r of rs)li(r,r.w+4.4,'#a29c90');for(const r of rs)if(r.w<9)li(r,r.w,'#6c665e');for(const r of rs)if(r.w>9)li(r,r.w,'#504f4f');
    x.lineCap='butt';const m=Math.max(.3,.8/s);for(const r of rs)if(r.w>9){x.setLineDash([4,5]);li(r,m,'rgba(240,236,220,.75)');if(r.w>13){x.setLineDash([]);li(r,m*.8,'rgba(226,190,80,.8)');}x.setLineDash([]);}
    x.fillStyle='rgba(16,20,34,.46)';x.beginPath();for(const b of bs){const p=caja(b,0),dx=SX*b[5],dy=SY*b[5],q=p.map(a=>[a[0]+dx,a[1]+dy]);va(q);for(let i=0;i<4;i++){const a=p[i],c=p[(i+1)%4],r=[a,c,q[(i+1)%4],q[i]],ar=(c[0]-a[0])*dy-(c[1]-a[1])*dx;va(ar>0?r:r.reverse());}}x.fill();
    if(S>600){x.beginPath();for(const t of TA.get(id)||[]){const X=t[0]+SX*t[3]*.6,Y=t[2]+SY*t[3]*.6;x.moveTo(X+t[3]*.42,Y);x.arc(X,Y,t[3]*.42,0,6.3);}x.fill();}
    q.t.needsUpdate=true;q.m.geometry.dispose();q.m.geometry=trozo(i*4,j*4,4);q.m.material.uniforms.uO.value.set(X,Y);q.k=id;q.x=X+TS/2;q.z=Y+TS/2;q.m.visible=true;
  };
  const teselas=p=>{
    const v=NV[nv];if(!v.px||!piso)return;if(cu++%3)return;const Q=[],r=Math.ceil(v.r/TS);
    const a=iT(p.x),b=iT(p.z);for(let i=a-r;i<=a+r;i++)for(let j=b-r;j<=b+r;j++){if(i<7||j<7||i>24||j>24)continue;const d=Math.hypot(Math.max(0,Math.abs((i+.5)*TS-SZ/2-p.x)-TS/2),Math.max(0,Math.abs((j+.5)*TS-SZ/2-p.z)-TS/2));if(d<v.r)Q.push([d,i,j]);}
    Q.sort((a,b)=>a[0]-b[0]);const S=new Set(Q.slice(0,v.n).map(q=>q[1]*64+q[2]));
    for(const[,i,j]of Q.slice(0,v.n)){if(TL.some(t=>t.k===i*64+j))continue;let t=TL.length<v.n?null:TL.find(t=>!S.has(t.k));
      if(!t){if(TL.length>=v.n)return;const c=document.createElement('canvas');c.width=c.height=v.px;const tx=new T.CanvasTexture(c);tx.flipY=false;tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=ani*2;const m=ms.clone();m.uniforms={...u,a:{value:tx},b:{value:c.t},uO:{value:new T.Vector2()}};m.transparent=false;m.defines={OP:1,TI:1};m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-2;t={c,t:tx,m:new T.Mesh(trozo(0,0,1),m)};t.m.renderOrder=-.5;g.add(t.m);TL.push(t);}
      dibuja(t,i,j);return;}
  };
  const nivelar=n=>{nv=n;for(const t of TL){g.remove(t.m);t.t.dispose();t.m.geometry.dispose();t.m.material.dispose();}TL=[];for(const m of ED){m.defines={...(m===ED[0]?{OP:1}:{}),...(n?{HQ:1}:{})};m.needsUpdate=true;}for(const t of TR)t.m.visible=false;if(n)carga();};
  const ver=(p,e=1)=>{let t=0;if(u.uK.value>.15&&!lam)faroles();if(lam&&lam.visible!==undefined)lam.visible=u.uK.value>.02;const v=NV[nv],k=v.k*e;for(const c of CE){const d=Math.hypot(p.x-c.x,p.z-c.z,p.y),a=c.a<0?c.n:c.a,f=Math.max(0,Math.min(1,1-(d-900*k)/(2600*k))),n=Math.max(Math.min(c.n,a),Math.ceil(c.n*f*f));c.m.geometry.instanceCount=n;c.m.visible=n>0&&d<7900;const l=d>4500;c.m.material=ED[+l];c.m.renderOrder=l?96:-1;if(c.m.visible)t+=n;}
    for(const c of PZ){const l=Math.hypot(p.x-c.x,p.z-c.z)>5300||Math.max(Math.abs(c.x),Math.abs(c.z))>8800;c.m.material=SU[+l];c.m.renderOrder=l?95:0;}
    if(v.a)for(const c of TR){const d=Math.hypot(p.x-c.x,p.z-c.z,p.y)-300,f=1-Math.max(0,d-v.a*.35)/(v.a*.65);c.m.visible=f>0;if(f>0){const q=c.q[nv>1&&d<350?1:0];if(c.m.geometry!==q)c.m.geometry=q;q.instanceCount=Math.ceil(c.n*Math.min(1,f));}}
    teselas(p);return t;};
  nivelar(nivel);
  return{g,alto,choca,ver,F,nivelar,s,get listo(){return!NV[nv].px||!!piso&&TL.length>3;}};
}
