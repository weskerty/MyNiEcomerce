export const CL=(x,a,b)=>x<a?a:x>b?b:x;
const G=9.81,AM=.42,VS=50,GM=18,SU=.62,SG=.5;
export const rota=(q,x,y,z)=>{const[a,b,c,w]=q,i=w*x+b*z-c*y,j=w*y+c*x-a*z,k=w*z+a*y-b*x,l=-a*x-b*y-c*z;return[i*w-l*a-j*c+k*b,j*w-l*b-k*a+i*c,k*w-l*c-i*b+j*a];};
export const inv=q=>[-q[0],-q[1],-q[2],q[3]];
export const aire=h=>Math.exp(-Math.max(0,h)/3300);
export const nuevo=(x,y,z,g,v=230)=>({p:[x,y,z],q:[0,Math.sin(g/2),0,Math.cos(g/2)],v:[Math.sin(g)*v,0,Math.cos(g)*v],w:[0,0,0],al:[1,1],a:0,n:1,V:v,pe:0,mo:.7,pos:0,st:0,at:0,s:[0,0,0]});
export function sigue(o,D,m){
  const d=rota(inv(o.q),...D),e=Math.acos(CL(d[2],-1,1)),u=rota(o.q,0,1,0),r=rota(o.q,-1,0,0),de=Math.hypot(d[0],d[1])||1,ab=CL((-d[1]/de-.45)/.3,0,1)*CL((1.4-e)/.2,0,1)*CL(u[1]*3,0,1),f=CL((e-.05)/.16,0,1)*(1-ab),b=Math.atan2(-d[0],d[1]),ni=Math.atan2(r[1],u[1]);
  const ro=f*CL(b*2.6,-1,1)+(1-f)*CL((ni+CL(-d[0]*6,-1,1))*1.3,-1,1);
  m.x=CL(ro-o.w[2]*.2,-1,1);
  m.y=CL(f*Math.cos(b)*Math.min(1,e*4.2)+(1-f)*(d[1]*11+o.w[0]*.25),-1,1);
  m.z=CL(-d[0]*7,-1,1)*(1-f*.8);
}
export function paso(o,m,dt){
  const fr=m.f&&o.V>80,l=rota(inv(o.q),...o.v),V=Math.hypot(...o.v),r=aire(o.p[1]),A=r*V*V/(VS*VS),al=Math.atan2(-l[1],l[2])+.022,be=Math.atan2(l[0],Math.max(1,Math.abs(l[2]))),u=rota(o.q,0,1,0),
    au=CL(r*V*V/8100,.12,1),li=fr&&V<190?1.25:AM*Math.min(1,GM/Math.max(A,.01)),sa=(o.al[0]+o.al[1])/2;
  let q=Math.abs(al)/AM,c=(q<1?q:Math.max(.45,1-(q-1)*.55))*Math.sign(al),L=CL(A*c,-GM*.6,GM*1.15)*sa;
  const ne=CL(u[1]/Math.max(A,.2)*AM,-AM,AM),ob=m.y>=0?ne+(li-ne)*m.y:ne+(li*.6+ne)*m.y,wx=CL((ob-al)*3.4,-1.5,1.5)*au+(L-u[1])*G/Math.max(V,45);
  o.s[0]+=(m.x-o.s[0])*Math.min(1,dt*14);o.s[1]+=(m.y-o.s[1])*Math.min(1,dt*14);o.s[2]+=(m.z-o.s[2])*Math.min(1,dt*14);
  const cai=o.al[0]-o.al[1],k=Math.min(1,dt*7);
  o.w[0]+=(-CL(wx,-2.4,2.4)*sa-o.w[0])*k;
  o.w[2]+=(o.s[0]*4.1*au*sa+cai*(3.2+au*3)-o.w[2])*Math.min(1,dt*8);
  o.w[1]+=((-o.s[2]*.75+be*3.2)*au-o.w[2]*Math.sin(CL(al,-.6,.6))-o.w[1])*Math.min(1,dt*16);
  const na=rota(o.q,0,0,1)[1];
  if(!o.st){if(A<.75){o.st=dt;o.at=na>.3?1:0;}}else{o.st+=dt;if(A>2.1&&na<-.2)o.st=0;}
  if(o.st){
    const t=rota(inv(o.q),0,-1,0),k=Math.hypot(t[0],t[1])||1,R=Math.min(1.9,Math.acos(CL(t[2],-1,1))*1.6),z=CL(A/2.4,0,1);if(na<0)o.at=0;
    const x=o.at?-R:-t[1]/k*R,y=o.at?0:t[0]/k*R,e=Math.min(1,dt*3.5);
    o.w[0]+=(x-o.s[1]*.3*z-o.w[0])*e;o.w[1]+=(y-o.w[1])*e;o.w[2]+=(Math.sin(o.st*2.3)*.55+o.s[0]*z-o.w[2])*e;
  }
  const[a,b,g]=o.w,h=dt/2,[x,y,z,w]=o.q;
  const n=[x+h*(a*w+g*y-b*z),y+h*(b*w+a*z-g*x),z+h*(g*w+b*x-a*y),w-h*(a*x+b*y+g*z)],N=Math.hypot(...n);o.q=n.map(i=>i/N);
  o.pos+=((o.st||m.a?0:+m.t)-o.pos)*Math.min(1,dt*2.5);o.mo+=((m.a?0:m.t?1:fr?.1:.62)-o.mo)*Math.min(1,dt*2);
  const T=(fr?2:11+o.pos*15)*Math.pow(r,1.4)*(sa<1?.6:1)*(m.a?.06:o.st?.35:1)*(1-SU*CL(o.v[1]/Math.max(V,1),0,1)**2),dr=r*V*V*(3e-4+4.4e-4*c*c+(fr?5e-4:0)+(1-sa)*4e-4),f=rota(o.q,0,0,1),s=rota(o.q,1,0,0),i=V>1?1/V:0;
  const d=o.v.map(q=>q*i),un=u[0]*d[0]+u[1]*d[1]+u[2]*d[2],up=u.map((q,j)=>q-d[j]*un),ul=Math.hypot(...up)||1,si=-CL(be*A*3,-6,6)*G;
  for(let j=0;j<3;j++){o.v[j]+=(f[j]*T-d[j]*dr+up[j]/ul*L*G+s[j]*si-(j===1?G*(1+SG*CL(o.v[1]/Math.max(V,1),0,1)):0))*dt;o.p[j]+=o.v[j]*dt;}
  o.a=al;o.n=L;o.V=V;o.pe+=((A<1.15||Math.abs(al)>AM*1.25?1:0)-o.pe)*Math.min(1,dt*4);
}

export const SU1=.45;
export function guia(m,o,dt){
  if(m.t<SU1){m.t+=dt;m.v[1]-=9.8*dt;for(let i=0;i<3;i++)m.p[i]+=m.v[i]*dt;return;}
  const V=Math.hypot(...m.v);let d=m.v.map(a=>a/V),v=m.t<7?Math.min(450,V+380*dt):Math.max(170,V-26*dt);m.t+=dt;
  if(o){
    const r=o.p.map((a,i)=>a-m.p[i]),L=Math.hypot(...r)||1,t=Math.min(3,L/Math.max(120,V)),a=r.map((q,i)=>q+o.v[i]*t*.85),A=Math.hypot(...a)||1,q=a.map(x=>x/A),c=CL(d[0]*q[0]+d[1]*q[1]+d[2]*q[2],-1,1),an=Math.acos(c),g=Math.min(an,(.24*Math.min(1,(m.t-SU1)/.3+.2))*CL(V/300,.4,1)*dt);
    m.L=L;if(d[0]*r[0]+d[1]*r[1]+d[2]*r[2]<L*.3&&m.t>1)m.o=null;
    if(an>1e-4){const s=Math.sin(an),x=Math.sin(an-g)/s,y=Math.sin(g)/s;d=d.map((e,i)=>e*x+q[i]*y);}
  }
  for(let i=0;i<3;i++){m.v[i]=d[i]*v;m.p[i]+=m.v[i]*dt;}
}
