export const HA=[['trepar','🧗','Trepar','Sube paredes'],['parag','☂️','Paraguas','Cae sin lastimarse'],['explo','💣','Explotar','Hace un agujero'],['frena','✋','Frenar','Nadie pasa'],['pone','🪜','Puente','Hace una escalera'],['lado','⛏️','Cavar al costado','Tunel derecho'],['diag','↘️','Cavar en diagonal','Tunel que baja'],['cava','🕳️','Cavar abajo','Pozo']];
export const DI=[[1,0],[0,1],[-1,0],[0,-1]],TPS=15,CM=20;
const {floor,abs,min,max,hypot,sign}=Math,TR=new Set(['anda','lado','diag','cava','pone']);
export const SO1=L=>(x,y,z)=>x<0||z<0||x>=L.W||z>=L.D?true:y<0||y>=L.H?false:L.g[x+L.W*(y+L.H*z)]>0;
export const AP=(L,o)=>{
  let n=0;const[c,a,b,d,e,f,h]=o,{W,H,D,g}=L;
  if(c===9){const r=e;for(let z=max(0,d-r);z<=min(D-1,d+r);z++)for(let y=max(0,b-r);y<=min(H-1,b+r);y++)for(let x=max(0,a-r);x<=min(W-1,a+r);x++){if(hypot(x-a,y-b,L.m?z-d:0)>r+.3)continue;const i=x+W*(y+H*z);if(g[i]&&g[i]!==3){g[i]=0;n++;}}return n;}
  for(let z=max(0,min(d,h));z<=min(D-1,max(d,h));z++)for(let y=max(0,min(b,f));y<=min(H-1,max(b,f));y++)for(let x=max(0,min(a,e));x<=min(W-1,max(a,e));x++){const i=x+W*(y+H*z);if(c?!g[i]:g[i]&&g[i]!==3){g[i]=c;n++;}}
  return n;
};
export const vale=(L,o)=>Array.isArray(o)&&o.length===7&&o.every(Number.isInteger)&&(o[0]===0||o[0]===4||o[0]===9)&&o.slice(1).every(v=>v>=-9&&v<=200)&&(o[0]===9?o[4]<=5&&o[4]>0:abs(o[4]-o[1])<=8&&abs(o[5]-o[2])<=8&&abs(o[6]-o[3])<=8);
export function SM1(L,ev=()=>{},op=()=>{}){
  const so=SO1(L),pl=(r,o)=>{const n=AP(L,o);if(n){r.ob=(r.ob||0)+1;op(o);ev('obra',r.x,r.y,r.z,o[0]);}return n;};
  const fr=(x,y,z)=>!so(x,y,z)&&!so(x,y+1,z);
  const caj=(r,x0,x1,y0,y1,c=0)=>{const[dx,dz]=DI[r.d],k=L.m?1:0;if(!L.m)return[c,r.x+dx*x0,r.y+y0,c?r.z-1:0,r.x+dx*x1,r.y+y1,c?r.z+1:L.D-1];
    return dx?[c,r.x+dx*x0,r.y+y0,r.z-k,r.x+dx*x1,r.y+y1,r.z+k]:[c,r.x-k,r.y+y0,r.z+dz*x0,r.x+k,r.y+y1,r.z+dz*x1];};
  const hay=(o,q)=>{for(let z=min(o[3],o[6]);z<=max(o[3],o[6]);z++)for(let y=min(o[2],o[5]);y<=max(o[2],o[5]);y++)for(let x=min(o[1],o[4]);x<=max(o[1],o[4]);x++){if(x<0||z<0||x>=L.W||z>=L.D||y<0||y>=L.H){if(q===3&&(x<0||z<0||x>=L.W||z>=L.D))return true;continue;}const v=L.g[x+L.W*(y+L.H*z)];if(q===3?v===3:v>0)return true;}return false;};
  const S={R:[],T:0,sal:0,mue:0,ha:[...L.ha],vel:L.vel,sp:0,cu:0,nuke:0,ins:L.ins||[L.in],ous:L.ous||[L.ou],pz:L.pz||[],so,tr:L.tr.map(t=>({...t,c:0})),
    nace(o={}){const e=S.ins[S.cu%S.ins.length],r={i:S.R.length,x:e[0],y:e[1],z:e[2],d:e[3],j:'cae',c:0,f:0,tr:0,pa:0,ex:0,n:0,v:1,...o};S.R.push(r);return r;},
    bien(r,h){if(!r||!r.v)return false;if(h===0)return!r.tr;if(h===1)return!r.pa;if(h===2)return!r.ex;const j=HA[h][0];return TR.has(r.j)&&r.j!==j;},
    da(i,h,lib){const r=S.R[i];if(!HA[h]||!S.bien(r,h)||!lib&&!(S.ha[h]>0))return false;if(!lib)S.ha[h]--;if(h===0)r.tr=1;else if(h===1)r.pa=1;else if(h===2)r.ex=TPS*3;else{r.j=HA[h][0];r.c=0;r.n=0;}ev('orden',r.x,r.y,r.z,h);return true;},
    moja(x,y){for(const p of S.pz)if(x>=p[0]&&x<=p[2]&&y+1>=p[1]&&y<=p[3])return true;return false;},
    muere(r,k){if(!r.v)return;r.v=0;r.j=k;S.mue++;ev('muere',r.x,r.y,r.z,k,r);},
    boom(r){S.muere(r,'boom');pl(r,[9,r.x,r.y+1,r.z,4,0,0]);ev('boom',r.x,r.y,r.z);},
    mira(r){if(r.i<0)return;
      if(r.y<=L.ag||S.moja(r.x,r.y)){S.muere(r,'agua');return;}
      for(const u of S.ous)if(abs(r.x-u[0])<=1&&abs(r.y-u[1])<=2&&(!L.m||abs(r.z-u[2])<=1)&&r.j!=='cae'){r.v=0;r.j='sale';S.sal++;ev('sale',r.x,r.y,r.z,0,r);return;}
      for(const t of S.tr)if(!t.c&&r.x===t.x&&abs(r.y-t.y)<=1&&(!L.m||abs(r.z-t.z)<=1)){t.c=TPS*9;ev('trampa',t.x,t.y,t.z);S.muere(r,'trampa');return;}
    },
    unr(r){
      if(!r.v)return;if(r.ex&&!--r.ex)return S.boom(r);
      if(S.guia&&r.i>=0&&r.j==='anda'&&r.c>=2&&S.guia(r)){r.c=0;r.qu=1;return;}r.qu=0;
      const[dx,dz]=DI[r.d],x=r.x,y=r.y,z=r.z,cae=()=>{r.j='cae';r.c=0;r.f=0;};r.c++;
      if(r.j==='anda'){
        if(r.c<3)return;r.c=0;if(!so(x,y-1,z))return cae();const nx=x+dx,nz=z+dz;
        for(const q of S.R)if(q!==r&&q.v&&q.j==='frena'&&abs(q.y-y)<3&&(dx?(q.x-x)*dx>0&&(q.x-x)*dx<=2&&abs(q.z-z)<=1:(q.z-z)*dz>0&&(q.z-z)*dz<=2&&abs(q.x-x)<=1)){r.d^=2;return;}
        if(S.tope&&S.tope(r,nx,nz)){r.d^=2;return;}
        if(fr(nx,y,nz)){r.x=nx;r.z=nz;if(!so(nx,y-1,nz)){if(so(nx,y-2,nz))r.y--;else if(so(nx,y-3,nz))r.y-=2;else cae();}}
        else if(fr(nx,y+1,nz)&&!so(x,y+2,z)){r.x=nx;r.z=nz;r.y++;}
        else if(r.tr&&!so(x,y+2,z)){r.j='trepa';}
        else r.d^=2;
      }else if(r.j==='cae'){
        if(r.pa&&r.f>4&&r.c%3)return;if(so(x,y-1,z)){const f=r.f;r.j='anda';r.c=0;r.f=0;ev('cae',x,y,z,f);if(f>CM&&!r.pa)return S.muere(r,'golpe');return S.mira(r);}
        r.y--;r.f++;if(r.y<=L.ag||S.pz.length&&S.moja(r.x,r.y))return S.muere(r,'agua');
      }else if(r.j==='trepa'){
        if(r.c<3)return;r.c=0;if(so(x,y+2,z)){r.d^=2;return cae();}
        const nx=x+dx,nz=z+dz;if(fr(nx,y+1,nz)){r.x=nx;r.z=nz;r.y=y+1;r.j='anda';}else r.y++;
      }else if(r.j==='cava'){
        if(r.c<5)return;r.c=0;const o=L.m?[0,x-1,y-1,z-1,x+1,y-1,z+1]:[0,x-1,y-1,0,x+1,y-1,L.D-1];
        if(so(x,y-1,z)&&L.g[x+L.W*(y-1+L.H*z)]===3){r.j='anda';ev('duro',x,y,z);return;}if(!so(x,y-1,z))return cae();pl(r,o);r.y--;
      }else if(r.j==='lado'){
        if(r.c<4)return;r.c=0;if(hay(caj(r,1,1,0,1),3)){r.j='anda';ev('duro',x,y,z);return;}
        if(!hay(caj(r,1,4,0,1)))if(++r.n>1||r.k){r.j='anda';r.k=0;return;}
        if(pl(r,caj(r,1,2,0,2)))r.k=1;r.n=0;if(fr(x+dx,y,z+dz)){r.x+=dx;r.z+=dz;}if(!so(r.x,y-1,r.z)){r.k=0;cae();}
      }else if(r.j==='diag'){
        if(r.c<6)return;r.c=0;if(hay(caj(r,0,1,-1,1),3)){r.j='anda';ev('duro',x,y,z);return;}if(!so(x,y-1,z)&&!hay(caj(r,1,2,-2,0)))return cae();
        pl(r,caj(r,0,2,-1,2));if(fr(x+dx,y-1,z+dz)){r.x+=dx;r.z+=dz;r.y--;}if(!so(r.x,r.y-1,r.z))cae();
      }else if(r.j==='pone'){
        if(r.c<8)return;r.c=0;if(!so(x,y-1,z))return cae();
        if(r.n>=12||!fr(x+dx,y+1,z+dz)||so(x,y+2,z)){r.j='anda';ev('listo',x,y,z);return;}
        pl(r,caj(r,1,3,0,0,4));r.n++;const f=fr(x+dx*2,y+1,z+dz*2);r.x+=dx*(f?2:1);r.z+=dz*(f?2:1);r.y++;ev('tabla',x,y,z,r.n);if(!f)r.j='anda';
      }else if(r.j==='frena'){if(!so(x,y-1,z))cae();}
      if(r.v)S.mira(r);
    },
    paso(){S.T++;if(S.cu<L.tot&&S.T>TPS*2&&--S.sp<=0){S.sp=S.vel;S.nace();ev('nace',...S.ins[S.cu%S.ins.length]);S.cu++;}if(S.nuke&&S.T%3===0){const r=S.R.find(r=>r.v&&!r.ex);if(r)r.ex=TPS*3;}for(const t of S.tr)if(t.c)t.c--;for(const r of S.R)S.unr(r);},
    get viv(){return S.R.reduce((a,r)=>a+r.v,0);},get fin(){return S.cu>=L.tot&&!S.viv||S.nuke&&!S.viv;},
    suma(){let h=S.T;for(const r of S.R)h=(h*31+r.x*7+r.y*131+r.z*17+r.v+r.d*3)>>>0;for(let i=0;i<L.g.length;i+=1)if(L.g[i])h=(h*33+i+L.g[i])>>>0;return h;}
  };
  return S;
}
export function CL1(L,log,T,ev){const S=SM1(L,ev);let k=0;while(S.T<T){while(k<log.length&&log[k][0]<=S.T)OR(S,log[k++]);S.paso();}return S;}
export const OR=(S,o)=>{if(o[1]==='h')S.da(o[2],o[3]);else if(o[1]==='v')S.vel=max(4,min(60,S.vel+(o[2]>0?-4:4)));else if(o[1]==='n'){S.nuke=1;S.cu=1e3;}};
export function JU1(L,S,ev=()=>{}){
  const so=S.so,A=.42,AL=1.75;
  const P={x:L.in[0]+.5,y:L.in[1],z:L.in[2]+.5,vx:0,vy:0,vz:0,a:-L.in[3]*Math.PI/2,s:false,tr:0,pa:0,fr:0,ex:0,v:1,h:L.in[1],r:null,tre:0,sa:0,j:'anda',ot:[]};
  const cho=(x,y,z)=>{for(let k=floor(z-A);k<=floor(z+A);k++)for(let j=floor(y+.001);j<=floor(y+AL);j++)for(let i=floor(x-A);i<=floor(x+A);i++)if(so(i,j,k))return true;for(const q of P.ot)if(abs(x-q.x)<A+.7&&abs(z-q.z)<A+.7&&y<q.y+1.9&&y+AL>q.y&&!(abs(P.x-q.x)<A+.6&&abs(P.z-q.z)<A+.6&&P.y<q.y+1.8&&P.y+AL>q.y))return true;return false;};
  P.muere=k=>{if(!P.v)return;P.v=0;P.r=null;P.j=k;ev('muere',floor(P.x),floor(P.y),floor(P.z),k,P);};
  const pie=()=>{const y=floor(P.y+.05);let b=null,m=9;for(let k=floor(P.z-A);k<=floor(P.z+A);k++)for(let i=floor(P.x-A);i<=floor(P.x+A);i++)if(so(i,y-1,k)&&!so(i,y,k)&&!so(i,y+1,k)){const d=hypot(i+.5-P.x,k+.5-P.z);if(d<m){m=d;b=[i,y,k];}}return b;};
  const gasta=h=>ev('gasta',P.x,P.y,P.z,h,P);
  P.usa=h=>{
    if(!P.v||P.r||P.fr&&h!==3)return false;
    if(h<2){const k=h?'pa':'tr',q=!P[k];P.tr=P.pa=P.cu=P.trb=0;if(q)P[k]=1;ev('orden',P.x,P.y,P.z,h);return true;}
    if(h===2){if(P.ex)return false;P.ex=3;gasta(2);}
    else if(h===3){if(!P.fr&&!P.s)return false;P.fr=P.fr?0:1;P.vx=P.vz=0;}
    else{const c=P.s&&pie();if(!c)return false;const d=((Math.round(-P.a/(Math.PI/2))%4)+4)%4;P.r={i:-1,x:c[0],y:c[1],z:c[2],d,j:HA[h][0],h,c:h===4?5:2,f:0,tr:0,pa:0,ex:0,n:0,ob:0,v:1};P.rt=0;P.te=1;}
    P.tr=P.pa=P.cu=P.trb=0;ev('orden',P.x,P.y,P.z,h);return true;};
  P.corta=()=>{if(P.r){P.r=null;P.h=P.y;}};
  P.paso=(dt,I)=>{
    if(!P.v)return;if(P.ex&&(P.ex-=dt)<=0){P.ex=0;const q={x:floor(P.x),y:floor(P.y),z:floor(P.z),v:1};S.boom(q);P.v=0;P.j='boom';P.r=null;return;}
    for(const u of S.ous)if(hypot(P.x-u[0]-.5,P.z-u[2]-.5)<1.7&&abs(P.y-u[1])<2.2){P.v=0;P.j='sale';P.r=null;ev('sale',P.x,P.y,P.z,0,P);return;}
    if(P.y<=L.ag+.4||S.pz.length&&S.moja(floor(P.x),floor(P.y+.3)))return P.muere('agua');
    for(const t of S.tr)if(!t.c&&abs(P.x-t.x-.5)<.8&&abs(P.z-t.z-.5)<1.2&&abs(P.y-t.y)<.6){t.c=TPS*9;ev('trampa',t.x,t.y,t.z,1);return P.muere('trampa');}
    if(P.r){
      const r=P.r,mv=I.s||hypot(I.x,I.z)>.6;if(!mv){P.te=0;P.rt=0;}else if(!P.te&&r.ob&&(P.rt+=dt)>(I.s?0:.25)){P.corta();P.sa=1;return;}
      P.rc=(P.rc||0)+dt*TPS;while(P.rc>=1&&P.r){P.rc--;const o=r.ob;S.unr(r);if(!o&&r.ob)gasta(r.h);if(!r.v||r.j==='anda'||r.j==='cae'){if(!r.ob)ev('vano',P.x,P.y,P.z,r.h,P);P.r=null;P.h=max(P.y,r.y);}}
      const k=1-Math.exp(-9*dt);P.x+=(r.x+.5-P.x)*k;P.y+=(r.y-P.y)*k;P.z+=(r.z+.5-P.z)*k;if(!P.r){P.x=r.x+.5;P.y=r.y;P.z=r.z+.5;}P.a=-r.d*Math.PI/2;P.vx=P.vy=P.vz=0;P.s=true;P.j=r.j==='anda'||r.j==='cae'?'anda':r.j;return;
    }
    if(P.fr){P.vx=P.vz=0;I={x:0,z:0,s:0};}
    const m=hypot(I.x,I.z),VE=7.2,k=1-Math.exp(-(P.s?14:5)*dt);P.vx+=(I.x*VE-P.vx)*k;P.vz+=(I.z*VE-P.vz)*k;if(m>.15&&!P.tre){const t=Math.atan2(-I.z,I.x);let q=t-P.a;q=Math.atan2(Math.sin(q),Math.cos(q));P.a+=q*(1-Math.exp(-14*dt));}
    if(I.s&&P.s&&!P.sa){P.vy=12.4;P.s=false;P.sa=1;ev('salto',P.x,P.y,P.z);}if(!I.s)P.sa=0;
    P.vy-=31*dt;let pared=false,ax='';
    for(const[e,v]of[['x',P.vx*dt],['z',P.vz*dt]]){const q=P[e];P[e]+=v;if(cho(P.x,P.y,P.z)){if(P.s&&!cho(P.x,floor(P.y+.01)+1.001,P.z)&&m>.1){P.y=floor(P.y+.01)+1.001;}else{P[e]=q;pared=true;ax=e;P['v'+e]=0;}}}
    P.tre=max(0,P.tre-dt);if(P.tr&&pared&&m>.3&&!P.fr){if(!P.cu){P.cu=1;gasta(0);}if(!P.trb)P.trb=P.y+.01;P.vy=5.2;P.tre=.18;P.h=P.y;P.ap=ax==='x'?(I.x>0?0:Math.PI):I.z>0?-Math.PI/2:Math.PI/2;}
    if(P.tre){const q=P.ap-P.a;P.a+=Math.atan2(Math.sin(q),Math.cos(q))*(1-Math.exp(-20*dt));}
    if(P.pa&&P.vy<-3.6&&P.h-P.y>3)P.vy=-3.6;
    const n=max(1,Math.ceil(abs(P.vy*dt)/.3));let to=false;for(let i=0;i<n;i++){const q=P.y;P.y+=P.vy*dt/n;if(cho(P.x,P.y,P.z)){to=true;if(P.vy<0){let b=floor(q+.02);P.y=cho(P.x,b+.001,P.z)?q:b+.001;for(const o of P.ot)if(abs(P.x-o.x)<A+.7&&abs(P.z-o.z)<A+.7&&abs(q-o.y-1.9)<.6)P.y=o.y+1.901;}else P.y=q;break;}}
    if(to){if(P.vy<0){const f=P.h-P.y;if(!P.s&&f>1.2)ev('cae',P.x,P.y,P.z,f);P.s=true;P.h=P.y;if(f>CM&&!P.pa)return P.muere('golpe');}P.vy=0;}else{if(P.s&&P.vy<0&&P.y-floor(P.y)<.01&&so(floor(P.x),floor(P.y)-1,floor(P.z)))P.s=true;else P.s=false;if(P.vy>0||P.y>P.h)P.h=max(P.h,P.y);}
    if(P.s){P.tre=0;if(P.trb&&P.y>P.trb+1.2)P.tr=P.cu=P.trb=0;if(P.pa&&P.cu)P.pa=P.cu=0;}
    P.pab=P.pa&&!P.s&&P.vy<-2&&P.h-P.y>3;if(P.pab&&!P.cu){P.cu=1;gasta(1);}P.j=P.fr?'frena':P.tre?'trepa':!P.s?'cae':'anda';
  };
  return P;
}
