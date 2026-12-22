import*as T from'/web/js/lib/Three/three.module.min.js';
const B='/web/adjuntos/Guerra_Jets/',SZ=23000,N=257,M=129;
export async function CI1(u,ani){
  const lee=n=>fetch(B+n).then(r=>{if(!r.ok)throw Error(n);return r.arrayBuffer();}),tx=async n=>{const t=await new T.TextureLoader().loadAsync(B+n);t.colorSpace=T.SRGBColorSpace;t.anisotropy=ani;t.flipY=false;return t;};
  const[a,e,s,c]=await Promise.all([lee('alto.bin'),lee('edif.bin'),tx('suelo.webp'),tx('centro.webp')]),A=new Uint8Array(a),AL=new Float32Array(M*M),g=new T.Group();
  for(let j=0;j<M;j++)for(let i=0;i<M;i++)AL[j*M+i]=A[j*2*N+i*2]/2;
  const alto=(x,z)=>{const i=Math.min(M-1.001,Math.max(0,(x/SZ+.5)*(M-1))),j=Math.min(M-1.001,Math.max(0,(z/SZ+.5)*(M-1))),k=i|0,l=j|0,f=i-k,h=j-l,q=l*M+k;return(AL[q]*(1-f)+AL[q+1]*f)*(1-h)+(AL[q+M]*(1-f)+AL[q+M+1]*f)*h;};
  const luz=`uniform vec3 uS,uC,uH,uG;uniform vec3 uN;varying vec3 vW;vec3 lz(vec3 n){return uC*max(0.,dot(n,uS))+mix(uG,uH,n.y*.5+.5);}vec3 ve(vec3 c){return mix(uN,c,exp(-distance(vW,cameraPosition)*uV));}`;
  u.uV={value:2.4e-5};u.uN={value:new T.Color(.6,.72,.88)};
  const suelo=new T.PlaneGeometry(SZ,SZ,M-1,M-1);suelo.rotateX(-Math.PI/2);
  for(let i=0;i<M*M;i++)suelo.attributes.position.setY(i,AL[i]);suelo.computeVertexNormals();
  const ms=new T.ShaderMaterial({uniforms:{...u,a:{value:s},b:{value:c}},transparent:true,vertexShader:'varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D a,b;uniform float uV,uT;varying vec3 vN;${luz}
float ha(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract(p.x*p.y*17.);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+1.),f.x),f.y);}
void main(){vec2 p=vW.xz,q=p/${SZ}.+.5,r=(p-vec2(200.,0.))/7200.+.5;vec2 k=smoothstep(vec2(0.),vec2(.03),r)*smoothstep(vec2(0.),vec2(.03),1.-r);
vec3 c=mix(texture2D(a,q).rgb,texture2D(b,r).rgb,k.x*k.y);c*=c*.35+.62;float d=distance(vW,cameraPosition),w=smoothstep(1.5,2.6,c.b/(c.r+.001));
vec3 v=normalize(cameraPosition-vW),n=normalize(vN);
if(w>.01){vec2 o=vec2(no(p*.09+uT*.6),no(p*.09-uT*.5+40.))-.5;vec3 m=normalize(vec3(o.x*.14,1.,o.y*.14));float f=pow(1.-max(0.,dot(m,v)),4.);
vec3 x=mix(c*lz(m)*.55,uH*1.15,f*.8+.06)+uC*pow(max(0.,dot(reflect(-v,m),uS)),180.)*2.;c=mix(c*lz(n),x,w);}
else{float x=exp(-d*.002);c*=lz(n)*(x>.05?1.+(no(p*.35)*.5-.25)*x:1.);}
vec2 e=abs(p)/${SZ/2}.;
#ifdef OP
gl_FragColor=vec4(ve(c),1.);
#else
gl_FragColor=vec4(ve(c),smoothstep(1.,.86,max(e.x,e.y))*smoothstep(15000.,7500.,d));
#endif
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  const dos=m=>{const o=m.clone();o.uniforms=m.uniforms;o.transparent=false;o.defines={OP:1};return[o,m];},SU=dos(ms),PZ=[],Z=16;
  for(let j=0;j<M-1;j+=Z)for(let i=0;i<M-1;i+=Z){const q=new T.BufferGeometry(),x=[];for(let b=j;b<j+Z;b++)for(let a=i;a<i+Z;a++){const k=b*M+a;x.push(k,k+M,k+1,k+1,k+M,k+M+1);}
    for(const n of['position','normal'])q.setAttribute(n,suelo.attributes[n]);q.setIndex(x);const w=SZ/(M-1),X=(i+Z/2)*w-SZ/2,Y=(j+Z/2)*w-SZ/2;q.boundingSphere=new T.Sphere(new T.Vector3(X,40,Y),w*Z*.75);const m=new T.Mesh(q,SU[0]);g.add(m);PZ.push({m,x:X,z:Y});}
  const D=new DataView(e),jl=D.getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,jl))),E=new Uint16Array(e.slice(4+jl)),n=J.n,RE=new Map(),CE=[];
  const bx=new T.BoxGeometry(1,1,1);bx.translate(0,.5,0);const ix=[...bx.index.array];ix.splice(18,6);
  const me=new T.ShaderMaterial({uniforms:u,transparent:true,vertexShader:`attribute vec4 iA,iB;varying vec3 vW,vN,vL;varying vec4 vB;void main(){float c=cos(iA.w),s=sin(iA.w);vec3 p=position*iB.xyz;p.y-=step(position.y,.5)*4.;vL=vec3(normal.x!=0.?p.z:p.x,p.y,normal.y);
vW=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c)+iA.xyz;vN=vec3(normal.x*c-normal.z*s,normal.y,normal.x*s+normal.z*c);vB=iB;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader:`uniform float uV;varying vec3 vN,vL;varying vec4 vB;${luz}
void main(){float s=vB.w,t=fract(s*7.3),h=vB.y;vec3 c=mix(mix(vec3(.62,.57,.47),vec3(.72,.7,.66),t),mix(vec3(.5,.42,.34),vec3(.55,.6,.64),t),fract(s*3.7));
if(vL.z>.5)c=h<11.?mix(vec3(.42,.15,.09),vec3(.5,.48,.45),step(.55,t)):vec3(.36,.36,.35)+t*.12;
else{vec2 q=vec2(vL.x/3.3,vL.y/3.1),f=fract(q),w=fwidth(q);float a=max(w.x,w.y),v=smoothstep(.18,.26,f.x)*smoothstep(.86,.78,f.x)*smoothstep(.25,.33,f.y)*smoothstep(.85,.77,f.y);
v=mix(v,.33,smoothstep(.35,.9,a));vec3 r=mix(vec3(.06,.08,.1),uH*.5,.45);c=mix(c,r,v*step(.1,vL.y)*(h>9.?.9:.6));c*=.72+.28*smoothstep(0.,14.,vL.y);}

#ifdef OP
gl_FragColor=vec4(ve(c*lz(vN)),1.);
#else
gl_FragColor=vec4(ve(c*lz(vN)),smoothstep(7500.,5000.,distance(vW,cameraPosition)));
#endif
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  const F=[],ED=dos(me);
  for(let i=0;i<n;i++){const o=i*7,x=E[o]/5-6000,z=E[o+1]/5-6000;F.push([x,alto(x,z),z,E[o+4]/65535*Math.PI,E[o+2]/50,E[o+5]/100,E[o+3]/50,E[o+6]/251]);}
  J.c.forEach((k,i)=>{
    const L=F.slice(k[2],J.c[i+1]?.[2]??n).sort((a,b)=>b[5]*b[5]*Math.sqrt(b[4]*b[6])-a[5]*a[5]*Math.sqrt(a[4]*a[6])),q=new T.InstancedBufferGeometry(),I=new Float32Array(L.length*8);
    L.forEach((b,i)=>I.set(b,i*8));const ib=new T.InstancedInterleavedBuffer(I,8);
    q.index=new T.Uint16BufferAttribute(ix,1);q.attributes.position=bx.attributes.position;q.attributes.normal=bx.attributes.normal;q.setAttribute('iA',new T.InterleavedBufferAttribute(ib,4,0));q.setAttribute('iB',new T.InterleavedBufferAttribute(ib,4,4));
    const me_=new T.Mesh(q,ED[0]);me_.renderOrder=-1;q.boundingSphere=new T.Sphere(new T.Vector3(k[0]+300,60,k[1]+300),470);g.add(me_);CE.push({m:me_,n:L.length,a:L.findIndex(b=>b[5]<12),x:k[0]+300,z:k[1]+300});
  });
  for(const b of F){const r=Math.hypot(b[4],b[6])/2;for(let i=Math.floor((b[0]-r)/80);i<=Math.floor((b[0]+r)/80);i++)for(let j=Math.floor((b[2]-r)/80);j<=Math.floor((b[2]+r)/80);j++){const k=i*4096+j;RE.has(k)?RE.get(k).push(b):RE.set(k,[b]);}}
  const choca=(x,y,z,r=0)=>{if(y-r<alto(x,z))return 1;if(y>140)return 0;for(const b of RE.get(Math.floor(x/80)*4096+Math.floor(z/80))||[]){if(y-r>b[1]+b[5])continue;const c=Math.cos(b[3]),s=Math.sin(b[3]),X=x-b[0],Z=z-b[2];if(Math.abs(X*c+Z*s)<b[4]/2+r&&Math.abs(Z*c-X*s)<b[6]/2+r)return 2;}return 0;};
  const ver=(p,k)=>{let t=0;for(const c of CE){const d=Math.hypot(p.x-c.x,p.z-c.z,p.y),a=c.a<0?c.n:c.a,f=Math.max(0,Math.min(1,1-(d-900*k)/(2600*k))),n=Math.max(Math.min(c.n,a),Math.ceil(c.n*f*f));c.m.geometry.instanceCount=n;c.m.visible=n>0&&d<7900;const l=d>4500;c.m.material=ED[+l];c.m.renderOrder=l?96:-1;if(c.m.visible)t+=n;}for(const c of PZ){const l=Math.hypot(p.x-c.x,p.z-c.z)>5300||Math.max(Math.abs(c.x),Math.abs(c.z))>8800;c.m.material=SU[+l];c.m.renderOrder=l?95:0;}return t;};
  return{g,alto,choca,ver,F};
}
