import*as T from'../../js/lib/Three/three.module.min.js';
import{SM,CL}from'./Mundo.js';
const{sin,cos,PI,min,abs}=Math,K=.08;
const EJ=[-115,-80,-45,-10,20,62,98,112,126],HU=[[1,-115,27],[2,-80,26],[3,-45,25],[4,-10,24],[-1,20,22],[4,62,28],[5,98,36],[6,112,38],[7,126,38],[8,134,27],...[1,-1].flatMap(l=>[[4,22,8,18*l],[l>0?10:14,30,-14,20*l],[l>0?11:15,6,-42,20*l],[5,90,9,14*l]])];

export function TN1(M){
  for(const k of['tirano','tirano2']){
    const g=M.g[k],p=g.attributes.position,n=p.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);
    for(let i=0;i<n;i++){
      const x=p.getX(i)/K,h=p.getY(i)/K,f=p.getZ(i)/K,ax=abs(x),q=x>0?0:4;let e=0;while(e<EJ.length-2&&f>EJ[e+1])e++;const t=CL((f-EJ[e])/(EJ[e+1]-EJ[e]),0,1);
      let a=0,A=0,B=0,w=0;const L=f>-9?SM(10,-8,h)*SM(5,10,ax)*SM(46,40,f):0,R=f<108?SM(10,3,h)*SM(9,11,ax)*SM(84,87,f):0;
      if(L>0){a=L;const s=SM(-8,-22,h),u=SM(-38,-47,h);if(u>0){A=11+q;B=12+q;w=u;}else{A=10+q;B=11+q;w=s;}}
      else if(R>0){a=R;A=B=13+q;}
      else if(f>124){const y=f<145?26.5+(145-f)*.15:26.5-(f-145)*.6;a=SM(124,136,f)*SM(y+(f<145?3:.3),y-(f<145?3:.3),h);A=B=9;}
      si.set([e,e+1,A,B],i*4);sw.set([(1-t)*(1-a),t*(1-a),a*(1-w),a*w],i*4);
    }
    g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
  }
  const mat=new T.MeshStandardMaterial({map:M.tx.tirano,normalMap:M.tx.tirano_n,vertexColors:true,roughness:.55,metalness:0,envMapIntensity:.8,side:T.DoubleSide});
  mat.onBeforeCompile=s=>{
    s.vertexShader='attribute float ex;varying float vX;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvX=ex;');
    s.fragmentShader='varying float vX;\n'+s.fragmentShader.replace('#include <map_fragment>','if(vX<.25){\n#include <map_fragment>\n}');
  };
  const mU=new T.MeshStandardMaterial({map:M.tx.uzi,roughness:.4,metalness:.55,envMapIntensity:1.1});
  const h=HU.map(()=>new T.Bone());HU.forEach(([a,f,y,x=0],i)=>{const o=a<0?[0,0,0]:HU[a];h[i].position.set((x-(o[3]||0))*K,(y-o[2])*K,(f-o[1])*K);h[i].rotation.order='YXZ';if(a>=0)h[a].add(h[i]);});
  const m=new T.SkinnedMesh(M.g.tirano,mat);m.add(h[4]);m.updateMatrixWorld(true);m.bind(new T.Skeleton(h));m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.rotation.order='YXZ';m.visible=false;
  const uz=[13,17].map(i=>{const g=new T.Mesh(M.g.uzi,mU);g.position.set(0,-1.02,.72);g.castShadow=true;g.frustumCulled=false;h[i].add(g);return g;});
  const v=new T.Vector3(),q0=new T.Quaternion(),eu=new T.Euler(0,0,0,'YXZ'),PT=[[4,2.3,1],[5,2.3,1],[6,1.6],[8,1.7],[3,1.6,1]];
  return{m,mat,mU,
    pose(D,t,d,nv){
      m.geometry=d<(nv?70:35)?M.g.tirano:M.g.tirano2;
      const s=min(1,abs(D.v)/12),a=D.mb,q=a>0?SM(0,.45,a)*(1-SM(.5,.68,a))*D.mk:0,e=a>0?SM(.5,.68,a)*(1-SM(.85,1.35,a))*D.mk:0,r=t*(1.7+s*1.8),mu=D.mu||0,R=(i,x,y=0,z=0)=>h[i].rotation.set(x,y,z);
      m.position.set(D.x,D.y+.75,D.z);m.rotation.set(-.6+.12*s+.05*sin(r*.5)+.25*e+mu*.9,D.yaw,.05*sin(r*.6)-D.gi*.18+mu*1.3);
      R(5,-.08*q+.1*e+.02*sin(r*.5),D.ca*.42,-D.ca*.1);
      R(6,.12-.3*q+.18*e,D.ca*.2);R(7,.14-.22*q+.12*e,D.ca*.2+.04*sin(r*.4));R(8,.2+.2*q-.05*e+.04*sin(r*.45),D.ca*.18);
      R(9,-.42+.04*sin(r*.5)+.5*q+.42*e*(1-SM(.68,.78,a))-.1*SM(.68,.78,a)*e+(D.fi?.25:0)+mu*.35);
      for(let i=0;i<4;i++)R(i,.13,(.1+.1*s)*sin(r-(3-i)*.8+PI)+D.gi*.12-D.ca*.08);
      for(const[o,l]of[[10,1],[14,-1]]){const f=r*1.15+(l>0?0:PI);R(o,.35+.5*sin(f),0,l*.08);R(o+1,.45+.45*sin(f-1.1));R(o+2,.5+.3*sin(f-1.8));R(o+3,-.55+.05*sin(r+l)-.5*D.al-(D.fi?Math.random()*.06:0),l*.12,l*.32);}
      m.updateMatrixWorld(true);
      D.ma=uz.map((g,i)=>{g.parent.getWorldQuaternion(q0);eu.set(-(D.ap||0)+(mu?.9:0)-(D.fi?Math.random()*.05:0),D.yaw+D.ay+(i?-.03:.03),0);g.quaternion.copy(q0.invert()).multiply(new T.Quaternion().setFromEuler(eu));g.updateMatrixWorld(true);v.set(0,.2,1.95).applyMatrix4(g.matrixWorld);return[v.x,v.y,v.z];});
      D.pt=PT.map(([b,k,c])=>{v.setFromMatrixPosition(h[b].matrixWorld);return[v.x,v.y,v.z,k,!!c];});
      v.set(0,-.2,2.2).applyMatrix4(h[8].matrixWorld);D.pt.push([v.x,v.y,v.z,1.4]);
    },
    fin(){for(const k in M.g)M.g[k].dispose();for(const k in M.tx)M.tx[k].dispose();mat.dispose();mU.dispose();m.skeleton.dispose();}
  };
}
