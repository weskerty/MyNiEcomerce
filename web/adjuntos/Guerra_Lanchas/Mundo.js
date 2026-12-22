const {sin,cos,sqrt,exp,log,atan2,min,max,floor,abs,PI,round,hypot}=Math;
export const TM=300,GN=385,GT=640,RE=4.5,TT=600,DT=150;
export const CL=(x,a,b)=>min(b,max(a,x));
export const SM=(a,b,x)=>{const t=CL((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export const LP=(a,b,t)=>a+(b-a)*t;
export const HA=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;};
export const AZ=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};
export const AN=a=>atan2(sin(a),cos(a));

export const OL=[[.3,46,.42],[-.45,31,.28],[.95,19,.16],[-1.2,12,.09],[1.9,7.3,.05],[2.5,27,.3,1],[-2.15,17,.24,1],[1.45,10.5,.13,1]].map(([a,l,h,e])=>{
  const k=2*PI/l,w=round(sqrt(9.8*k)*TT/(2*PI))*2*PI/TT;
  return{x:sin(a)*k,z:cos(a)*k,w,h,e};
});

const TI={
  despejado:{v:.35,c:1.5,s:0,l:0,n:0,w:0,k:0},
  viento:{v:.85,c:1.1,s:.15,l:0,n:.05,w:0,k:0},
  atardecer:{v:.3,c:1.25,s:0,l:0,n:.1,w:1,k:0},
  lluvia:{v:.7,c:.8,s:.62,l:.65,n:.3,w:0,k:0,r:.15},
  tormenta:{v:1.4,c:.5,s:1,l:1,n:.35,w:0,k:0,r:.45},
  temporal:{v:1.65,c:.5,s:1,l:1.25,n:.3,w:0,k:.8,r:1},
  niebla:{v:.12,c:.95,s:.3,l:0,n:1,w:0,k:0},
  noche:{v:.3,c:.9,s:.12,l:0,n:.12,w:0,k:1}
};
const TN=['despejado','viento','despejado','atardecer','lluvia','tormenta','niebla','noche','temporal'];

export function MU1(sem){
  const r=AZ(HA('mapa'+sem)),ruido=Float32Array.from({length:4096},()=>r()*2-1);
  const NO=(x,z)=>{
    const i=floor(x),j=floor(z);x-=i;z-=j;x=x*x*(3-2*x);z=z*z*(3-2*z);
    const a=i&63,b=i+1&63,c=(j&63)<<6,d=(j+1&63)<<6;
    return LP(LP(ruido[a+c],ruido[b+c],x),LP(ruido[a+d],ruido[b+d],x),z);
  };
  const islas=[];
  for(let i=0;i<900&&islas.length<17;i++){
    const ch=islas.length>10||i>350,R=ch?9+r()*7:26+r()*34,ga=r()*2*PI,gd=sqrt(r())*(TM-R-32),x=cos(ga)*gd,z=sin(ga)*gd;
    if(islas.every(q=>hypot(q.x-x,q.z-z)>q.r+R+(ch?26:44)))islas.push({x,z,r:R,h:ch?2.5+r()*3:9+r()*18,f:r()*99,c:!ch&&r()<.5});
  }
  const G=new Float32Array(GN*GN),P=GT/(GN-1),PL=y=>y*(.22+.78*SM(0,6,abs(y)));
  const borde=(x,z)=>{
    const e=hypot(x,z)-TM+6-15*NO(x*.021+7,z*.021);if(e<-32)return-99;if(e<0)return e*.46;
    const c=1-abs(NO(x*.011,z*.011)),k=1-abs(NO(x*.034+5,z*.034));
    return e*.1+SM(4,60,e)*(9+15*k*k+5*NO(x*.09,z*.09))+SM(35,330,e)*(20+84*c*c*(.7+.5*NO(x*.005+3,z*.005))+17*k*k);
  };
  for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){
    const x=i*P-GT/2,z=j*P-GT/2;
    const b=-15+3*NO(x*.02,z*.02);let y=b;
    for(const q of islas){
      const dx=x-q.x,dz=z-q.z,d0=hypot(dx,dz)/q.r;
      if(d0>1.9)continue;
      const d=d0*(1+.3*NO(x/q.r*1.6+q.f,z/q.r*1.6)+.12*NO(x/q.r*4+q.f,z/q.r*4));
      let f=SM(1.45,.08,d);
      if(q.c)f=f*.55+.45*SM(.86,.6,d+.16*NO(x*.11+q.f,z*.11));
      const e=1-abs(NO(x*.055+q.f,z*.055));
      y=max(y,b+(q.h-b)*f+f*q.h*(.16*NO(x*.09,z*.09)+.26*(e*e-.4)+.05*NO(x*.23,z*.23)));
    }
    G[i+j*GN]=PL(max(y,borde(x,z)));
  }
  const mon=(x,z)=>PL(max(-15,borde(x,z)));
  const alt=(x,z)=>{
    if(abs(x)>GT/2-2||abs(z)>GT/2-2)return mon(x,z);
    x=CL((x+GT/2)/P,0,GN-1.001);z=CL((z+GT/2)/P,0,GN-1.001);
    const i=x|0,j=z|0,k=i+j*GN;x-=i;z-=j;
    return LP(LP(G[k],G[k+1],x),LP(G[k+GN],G[k+GN+1],x),z);
  };
  const hondo=(x,z,R,m)=>{for(let i=0;i<10;i++){const a=i*PI/5;if(alt(x+cos(a)*R,z+sin(a)*R)>m)return false;}return alt(x,z)<m;};
  const M={sem,G,islas,alt,mon,hondo,NO};

  const bl=k=>{
    const q=AZ(HA(sem+'c'+k)),t=TN[floor(q()*TN.length)],o=TI[t];
    return{t,v:o.v*(.75+.5*q()),c:o.c*(.8+.4*q()),s:o.s,l:o.l,n:o.n*(.8+.3*q()),w:o.w,k:o.k,r:o.r||0};
  };
  M.clima=t=>{
    const k=floor(t/80),f=SM(0,22,t-k*80),a=bl(k-1),b=bl(k),o={t:b.t};
    for(const i of 'vcslnwkr')o[i]=LP(a[i],b[i],f);
    return o;
  };
  const RC=new Map();
  const rem=k=>{
    if(RC.has(k))return RC.get(k);
    const q=AZ(HA(sem+'r'+k));let o=null;
    if(q()<.8){
      const i=15+q()*50;
      for(let n=0;n<60&&!o;n++){const x=(q()*2-1)*215,z=(q()*2-1)*215;if(hondo(x,z,24,-6)&&hondo(x,z,44,-1.5))o={i:k*140+i,x,z};}
    }
    RC.set(k,o);return o;
  };
  const ola=k=>{const q=AZ(HA(sem+'o'+k));return q()<.55?{i:k*230+20+q()*150,a:q()*2*PI}:null;};
  const DC=new Map(),din=k=>{
    if(DC.has(k))return DC.get(k);
    const q=AZ(HA(sem+'d'+k));let o=null;for(let n=0;n<200&&!o;n++){const x=(q()*2-1)*200,z=(q()*2-1)*200,R=n<120?28:18;if(hondo(x,z,R,-6)&&hondo(x,z,R/2,-6))o={x,z};}
    if(o){o.i=k*600+30+q()*400;o.a=q()*2*PI;o.g=(k+HA(sem))&1;}DC.set(k,o);return o;
  };
  M.estado=(t,o)=>{
    o=o||{f:[],r:{},g:{},d:{}};
    o.t=t;o.c=M.clima(t);
    o.o=.22+1.25*o.c.v**1.15;o.rv=o.c.r*(.72+.28*sin(t*.31)*sin(t*.173+1));
    OL.forEach((w,i)=>{o.f[i]=(w.w*(t%TT))%(2*PI);});
    const r=o.r,q=rem(floor(t/140)),u=q?t-q.i:-99;
    r.f=0;r.av=false;
    if(q&&u>-6&&u<62){r.x=q.x;r.z=q.z;r.u=max(0,u);r.f=SM(0,9,u)*(1-SM(53,62,u));r.av=u<9;r.k=q.i;}
    const d=o.d,h=din(floor(t/600)),e=h?t-h.i:-99;
    d.k=0;d.f=0;if(h&&e>-7&&e<DT){d.k=h.i;d.x=h.x;d.z=h.z;d.a=h.a;d.g=h.g;d.u=e;d.f=SM(0,5,e)*(1-SM(DT-6,DT,e));}
    const g=o.g,w=ola(floor(t/230)),v=w?t-w.i:-99;
    g.f=0;g.av=false;
    if(w&&v>-6&&v<42){g.x=sin(w.a);g.z=cos(w.a);g.s=-420+20*max(0,v);g.f=SM(0,3,v)*(1-SM(38,42,v));g.av=v<9;g.k=w.i;}
    const n=floor(t/2.5),z=AZ(HA(sem+'y'+n));
    o.y=0;if(o.c.s>.8&&z()<.38){const e=t-n*2.5-z()*1.5;if(e>0)o.y=exp(-e*5)*(.6+.4*sin(e*60));o.yk=n;}
    return o;
  };
  M.agua=(x,z,E)=>{
    const p=alt(x,z),am=.12+.88*SM(.2,6,-p);let y=0;
    for(let i=0;i<OL.length;i++){const w=OL[i];y+=(w.e?w.h*E.rv:w.h)*sin(x*w.x+z*w.z-E.f[i]);}
    y*=E.o*am;
    const g=E.g;if(g.f>0){const d=(x*g.x+z*g.z-g.s)/12;y+=g.f*6.5*exp(-d*d)*am;}
    const r=E.r;
    if(r.f>0){
      const dx=(x-r.x)/RE,dz=(z-r.z)/RE,d2=dx*dx+dz*dz;
      if(d2<400){
        const q=sqrt(d2+1e-5),fa=1-SM(11,20,q),k=atan2(dz,dx)+2.42*log(.65+q)-.75*r.u,v=d2/2.43;
        y=LP(y,y*.3,fa*r.f)+fa*(-13*r.f*(.67/(1+d2/12.25)+.33/(1+v*v*v))+r.f*SM(.14,1.5,q)*(.3*sin(4*k+.36*q+.61*r.u))/(1+.009*d2));
      }
    }
    return y;
  };
  M.corr=(x,z,E,o)=>{
    o.x=o.z=o.g=0;o.m=false;o.q=99;
    const r=E.r;
    if(r.f>0){
      const dx=(x-r.x)/RE,dz=(z-r.z)/RE,d2=dx*dx+dz*dz,q=sqrt(d2);
      o.q=q;
      if(q<20){
        const f=r.f*(1-SM(11,20,q))/(d2+4.35),a=(21+60*exp(-d2/30))*f,b=25.5*f;
        o.x=-a*dx-b*dz;o.z=-a*dz+b*dx;o.g=-b/RE*1.6;o.m=q<1.05&&r.f>.35;
      }
    }
    const g=E.g;
    if(g.f>0){const d=(x*g.x+z*g.z-g.s-5)/13,p=9*g.f*exp(-d*d);o.x+=g.x*p;o.z+=g.z*p;}
    const d=hypot(x,z);
    if(d>TM+12){const p=min(26,(d-TM-12)*.9);o.x-=x/d*p;o.z-=z/d*p;}
  };
  M.lugar=(q,ev,E)=>{
    let m=null,b=-1;
    for(let i=0;i<40;i++){
      const a=q()*2*PI,d=sqrt(q())*(TM-45),x=cos(a)*d,z=sin(a)*d;
      if(!hondo(x,z,14,-2.5))continue;
      if(E&&E.r.f>0&&hypot(x-E.r.x,z-E.r.z)<100)continue;
      let n=90;ev.forEach(e=>{n=min(n,hypot(e.x-x,e.z-z));});
      if(n>b){b=n;m={x,z};}
    }
    return m||{x:0,z:0};
  };
  return M;
}
