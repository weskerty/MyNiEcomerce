import*as T from'../../js/lib/Three/three.module.min.js';
import{SM,CL,LP}from'./Mundo.js';
const{sin,cos,PI,max,min,abs,floor}=Math;
const ZB=[-8.2,-5.6,-3,0,3.6,4.7,5.8,6.9,8,9.1,10.1,11];
const CU=[[-11.4,.02,.02,.02],[-10,.14,.22,.18],[-8.4,.32,.42,.34],[-5.5,.78,.82,.68],[-3,1.5,1.4,1.15],[0,2.15,1.85,1.6],[2.4,1.75,1.6,1.4],[4,1.05,1.12,1.05],[6,.68,.74,.7],[8,.54,.6,.56],[10,.5,.55,.5],[10.8,.64,.62,.5],[11.5,.74,.66,.2],[12.3,.56,.44,.13],[13.2,.42,.3,.12],[13.9,.3,.22,.1],[14.15,.02,.05,.02]];
const MA=[[10.6,.3,.02,.2],[11.1,.6,.04,.4],[11.8,.62,.05,.32],[12.7,.46,.05,.24],[13.6,.33,.05,.18],[13.95,.02,.02,.04]];
const perf=(K,z)=>{let i=0;while(i<K.length-2&&z>K[i+1][0])i++;const a=K[max(0,i-1)],b=K[i],c=K[i+1],d=K[min(K.length-1,i+2)],t=CL((z-b[0])/(c[0]-b[0]),0,1);return[1,2,3].map(j=>{const m=(c[j]-a[j])/(c[0]-a[0])*(c[0]-b[0]),n=(d[j]-b[j])/(d[0]-b[0])*(c[0]-b[0]),u=t*t,v=u*t;return max(.01,(2*v-3*u+1)*b[j]+(v-2*u+t)*m+(3*u-2*v)*c[j]+(v-u)*n);});};

export function DN1(ru){
  const p=[],c=[],si=[],sw=[],ix=[],H=11,Q=12;
  const pe=z=>{let i=0;while(i<ZB.length-2&&z>ZB[i+1])i++;const t=CL((z-ZB[i])/(ZB[i+1]-ZB[i]),0,1);return[i,i+1,1-t,t];};
  const V=(x,y,z,k,w)=>{p.push(x,y,z);c.push(...k);si.push(w[0],w[1],0,0);sw.push(w[2],w[3],0,0);return p.length/3-1;};
  const tubo=(K,n,m,w,col)=>{
    const a=K[0][0],b=K.at(-1)[0],o=p.length/3;
    for(let i=0;i<=n;i++){const z=LP(a,b,i/n),[x,u,d]=perf(K,z);for(let j=0;j<=m;j++){const g=j/m*2*PI,s=sin(g),k=cos(g);V(x*s,k>0?u*k:d*k,z,col(z,k,abs(s)),w(z));}}
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=o+i*(m+1)+j,r=q+m+1;ix.push(q,r,q+1,q+1,r,r+1);}
  };
  const lomo=[.028,.062,.07],panza=[.42,.43,.34],roja=[.3,.05,.05];
  const piel=k=>{const t=SM(-.4,-.85,k);return lomo.map((v,i)=>LP(v,panza[i],t));};
  tubo(CU,74,18,pe,(z,k)=>z>11.5&&k<-.3?roja:piel(k));
  tubo(MA,18,10,z=>[H,Q,SM(11.3,10.6,z),1-SM(11.3,10.6,z)],(z,k)=>k>.2?roja:piel(k-.5));
  const cono=(x,y,z,r,h,d,k,w,ap=1)=>{const o=p.length/3;for(let i=0;i<6;i++){const a=i/6*2*PI;V(x+cos(a)*r*ap,y,z+sin(a)*r,k,w);}const t=V(x+d[0]*h,y+d[1]*h,z+d[2]*h,k,w);for(let i=0;i<6;i++)d[1]>0?ix.push(o+i,t,o+(i+1)%6):ix.push(o+i,o+(i+1)%6,t);};
  const di=[.85,.82,.68];
  for(const l of[1,-1])for(let i=0;i<10;i++){const z=11.85+i*.215,u=perf(CU,z),d=perf(MA,z-.1);cono(l*u[0]*.86,-u[2]*.45,z,.055,.3+.16*(i%3===1),[l*.12,-1,0],di,[H,H,1,0]);if(i<9)cono(l*d[0]*.86,0,z-.1,.05,.28+.14*(i%3===0),[l*.12,1,0],di,[Q,Q,1,0]);}
  for(let z=-9.6;z<10;z+=.62){const u=perf(CU,z)[1];cono(0,u*.93,z,.1+u*.16,.16+u*.24,[0,1,-.5],[.02,.04,.045],pe(z),.35);}
  for(const l of[1,-1]){
    const g=new T.SphereGeometry(.1,10,8).toNonIndexed().attributes.position,w=[H,H,1,0];for(let i=0;i<g.count;i++){const x=g.getX(i);ix.push(V(l*.53+x,.36+g.getY(i),11.75+g.getZ(i),x*l>.074?[.01,.01,.01]:[.75,.32,.03],w));}
    for(const[f,z,e,b]of[[0,2.3,1,13],[1,-2.3,.82,15]]){
      const o=p.length/3,B=b+(l<0?1:0),n=8,m=8;
      for(let i=0;i<=n;i++){const s=i/n,h=(1.05*(1-s)**.35*(.72+.75*s))*e+.02,x=1.3+5*s*e,g=.34*(1-s)**.8+.02,r=SM(0,.2,s);for(let j=0;j<=m;j++){const a=j/m*2*PI;V(l*x,-.45-.25*s+sin(a)*g*(1-.4*max(0,-cos(a))),z-2.4*s*s*e+cos(a)*h,piel(sin(a)*.7+.1),[3,B,1-r,r]);}}
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=o+i*(m+1)+j,r=q+m+1;l>0?ix.push(q,r,q+1,q+1,r,r+1):ix.push(q,q+1,r,q+1,r+1,r);}
    }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));g.setIndex(ix);g.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:0,envMapIntensity:.9});
  mat.onBeforeCompile=s=>{
    s.uniforms.uN={value:ru};s.vertexShader='varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
    s.fragmentShader='uniform sampler2D uN;varying vec3 vO;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 dq=vec2(vO.z,vO.y+abs(vO.x)*.7);vec4 d1=texture2D(uN,dq*.045),d2=texture2D(uN,dq*.42);float dk=step(dot(vColor,vec3(1.)),2.);
      if(dk>.5){diffuseColor.rgb*=(.5+1.1*d1.z)*(.72+.45*smoothstep(.55,.95,d2.w));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.27,.2),smoothstep(.5,.62,d1.z+.1*sin(vO.z*2.6+d1.x*5.))*.55);}`)
      .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(normal+vec3(d2.xy-.5,0.)*.75*dk);');
  };
  const h=ZB.map(()=>new T.Bone()),PA=[1,2,3,-1,3,4,5,6,7,8,9,10];
  PA.forEach((a,i)=>{h[i].position.z=a<0?0:ZB[i]-ZB[a];if(a>=0)h[a].add(h[i]);});
  const mb=new T.Bone();mb.position.set(0,-.12,-.1);h[H].add(mb);h.push(mb);
  for(const[z,l]of[[2.3,1],[2.3,-1],[-2.3,1],[-2.3,-1]]){const b=new T.Bone();b.position.set(l*1.3,-.45,z);h[3].add(b);h.push(b);}
  h.forEach(b=>{b.rotation.order='YXZ';});
  const m=new T.SkinnedMesh(g,mat);m.add(h[3]);m.updateMatrixWorld(true);m.bind(new T.Skeleton(h));m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.scale.setScalar(1.12);m.rotation.order='YXZ';m.visible=false;
  const v=new T.Vector3(),PT=[[0,3.1,3],[2,2.3,3],[4,1.7],[6,1.4],[8,1.3],[10,1.2],[11,1.7]];
  return{m,mat,
    pose(D,t){
      const s=min(1,abs(D.v)/12),a=D.mb,q=a>0?SM(0,.45,a)*(1-SM(.5,.68,a))*D.mk:0,e=a>0?SM(.5,.68,a)*(1-SM(.85,1.35,a))*D.mk:0,r=t*(1.6+s*1.5),mu=D.mu||0;
      m.position.set(D.x,D.y,D.z);m.rotation.set(-.06*sin(r*.5)+mu*.25-D.sb,D.yaw,.05*sin(r*.7)-D.gi*.16+mu*1.5);
      for(let i=4;i<=10;i++){const j=i-4,su=j<4?-.4+j*.04:.24+.04*(j-4),x=su-(j<4?.1:-.12)*q;h[i].rotation.set(LP(x,j<2?-.17:j<4?.1:.02,e)+.025*sin(r*.8-j*.6)-mu*(x-.1),D.ca/7+.035*sin(r*.6-j*.5),0);}
      h[H].rotation.set(.42+.25*q-.36*e-mu*.4,D.ca*.1,.06*sin(r*.4));mb.rotation.x=.06+.04*sin(r*.5)+.75*q+.55*e*(1-SM(.68,.8,a))+mu*.5;
      for(let i=0;i<3;i++)h[i].rotation.set(0,(.1+.12*s)*sin(r-(2-i)*.8+PI)+D.gi*.14,0);
      for(let i=0;i<4;i++){const l=i%2?-1:1,f=r*1.1+(i>1?1.6:0);h[13+i].rotation.set(.35*cos(f)*(.4+s),l*(.1+.1*s),l*(-.12+(.2+.35*s)*sin(f)));}
      m.updateMatrixWorld(true);D.pt=PT.map(([b,R,k],i)=>{v.setFromMatrixPosition(h[b===0?3:b===2?4:b===11?H:b+1].matrixWorld);if(i===0)v.y+=0;return[v.x,v.y+(i===6?.2:0),v.z,R,i<2];});
      const w=h[1];v.setFromMatrixPosition(w.matrixWorld);D.pt.push([v.x,v.y,v.z,1.6,true]);
    },
    fin(){g.dispose();mat.dispose();m.skeleton.dispose();}
  };
}
