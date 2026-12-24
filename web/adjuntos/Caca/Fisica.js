const{sin,cos,PI,abs,min,max,hypot,atan2,sqrt,sign,floor}=Math;
export const NP=22,RA=.8,DT=1/120,GR=27;
export const CL=(v,a,b)=>v<a?a:v>b?b:v;
const AR=NP/2*RA*RA*sin(2*PI/NP),LA=2*RA*sin(PI/NP),SO=s=>s>0&&s<5,Q7=.70710678,RP={6:[-Q7,Q7],7:[Q7,Q7],8:[Q7,-Q7],9:[-Q7,-Q7]};
export const MO={n:{k:.6,a:.5,f:.1,v:7.2,m:1},p:{k:.5,a:.45,f:.035,v:4.6,m:1},r:{k:.1,a:.12,f:.0008,v:9.5,m:1},d:{k:.9,a:.8,f:.45,v:3.8,m:5}};

export function FI1(L,ev=()=>{}){
  const W=L.w,H=L.h,G=Uint8Array.from(L.g),A=L.a,B=[],F={t:0,G,B,L,ev,en:[],ob:[],pr:{},id:{},hp:100,mu:0,inv:0,maiz:0,pat:[0,0,0],cp:null,fin:false,golpes:0};
  const g=(x,y)=>x<0||x>=W||y>=H?1:G[x+(y<0?0:y)*W],ag=(x,y)=>x<0||x>=W||y<0||y>=H?0:A[x+y*W];
  F.g=g;F.ag=ag;
  const X=new Float64Array(NP),Y=new Float64Array(NP),PX=new Float64Array(NP),PY=new Float64Array(NP),VX=new Float64Array(NP),VY=new Float64Array(NP),CN=[...Array(NP)].map(()=>({c:0,nx:0,ny:0,b:null,s:0,x:0,y:0}));
  const J=F.j={X,Y,VX,VY,CN,x:0,y:0,vx:0,vy:0,e:'n',th:0,sue:0,sa:0,co:0,nx:0,ny:1,ar:1,agua:0,sj:0,pt:0,mira:1,pes:0,imp:0};
  const R={x:0,y:0,nx:0,ny:0,b:null,s:0,d:0};
  const rej=(x,y,ox,oy)=>{
    const i=floor(x),j=floor(y),c=g(i,j);if(!c)return false;const fx=x-i,fy=y-j;
    if(c>5){const t=c>9?c-4:c,d=t===6?fx-fy:t===7?1-fx-fy:t===8?fy-fx:fx+fy-1;if(d<=0)return false;[R.nx,R.ny]=RP[t];R.x=x+R.nx*d*Q7;R.y=y+R.ny*d*Q7;R.d=d*Q7;R.s=c>9?3:c;return true;}
    let m=9,k=-1;const a=g(i-1,j),b=g(i+1,j),e=g(i,j-1),f=g(i,j+1);
    if(!a&&fx<m){m=fx;k=0;}if(!b&&1-fx<m){m=1-fx;k=1;}if(!SO(e)&&fy<m){m=fy;k=2;}if(!SO(f)&&1-fy<m){m=1-fy;k=3;}
    if(ox!==undefined&&!SO(g(floor(ox),floor(oy)))){let q=9,z=-1;if(ox<i&&!a&&fx<q){q=fx;z=0;}if(ox>i+1&&!b&&1-fx<q){q=1-fx;z=1;}if(oy<j&&!SO(e)&&fy<q){q=fy;z=2;}if(oy>j+1&&!SO(f)&&1-fy<q){q=1-fy;z=3;}if(z>=0){k=z;m=q;}}
    R.s=c;if(k<0){R.nx=0;R.ny=0;R.x=x;R.y=y;R.d=9;return true;}
    R.nx=k===0?-1:k===1?1:0;R.ny=k===2?-1:k===3?1:0;R.x=x+R.nx*m;R.y=y+R.ny*m;R.d=m;return true;
  };
  const enB=(b,x,y,k=J)=>{
    if(b.no)return false;const dx=x-b.x,dy=y-b.y;
    if(b.r){const d=hypot(dx,dy);if(d>=b.r)return false;const q=d||1;R.nx=dx/q;R.ny=dy/q;R.d=b.r-d;R.x=x+R.nx*R.d;R.y=y+R.ny*R.d;R.s=9;return true;}
    if(abs(dx)>b.q||abs(dy)>b.q)return false;
    const c=cos(b.a),s=sin(b.a),u=dx*c+dy*s,v=-dx*s+dy*c,p=b.w/2-abs(u),q=b.h/2-abs(v);if(p<=0||q<=0)return false;
    let nu=0,nv=0;if(b.h<1.2&&!b.im&&!b.gi&&abs(k.x-b.x)<b.w/2-.1){nv=k.y>b.y?1:-1;const e=b.h/2-v*nv;R.nx=0;R.ny=nv;R.d=e;R.x=x;R.y=y+nv*e;R.s=9;return true;}if(p<q)nu=u<0?-1:1;else nv=v<0?-1:1;R.d=min(p,q);R.nx=nu*c-nv*s;R.ny=nu*s+nv*c;R.x=x+R.nx*R.d;R.y=y+R.ny*R.d;R.s=9;return true;
  };
  const emp=(b,x,y,nx,ny,d)=>{if(!b.im)return;const rx=x-b.x,ry=y-b.y,k=rx*ny-ry*nx;b.x+=nx*d*b.im;b.y+=ny*d*b.im;b.a+=k*d*b.ii;};
  const wp=(b,x,y,nx,ny)=>{if(!b.im)return 0;const k=(x-b.x)*ny-(y-b.y)*nx;return b.im+k*k*b.ii;};

  F.cuerpo=o=>{const b={a:0,vx:0,vy:0,va:0,px:o.x,py:o.y,pa:0,im:0,ii:0,sx:0,sy:0,...o};if(b.m){b.im=1/b.m;b.ii=b.r?2/(b.m*b.r*b.r):12/(b.m*(b.w*b.w+b.h*b.h));}b.q=b.r||hypot(b.w,b.h)/2;b.pa=b.a;b.ix=b.x;b.iy=b.y;b.ia=b.a;b.co=[];B.push(b);return b;};
  F.nace=(x,y)=>{for(let i=0;i<NP;i++){const a=i/NP*2*PI;X[i]=PX[i]=x+cos(a)*RA*.95;Y[i]=PY[i]=y+sin(a)*RA*.95;VX[i]=VY[i]=0;CN[i].c=0;}Object.assign(J,{x,y,vx:0,vy:0,e:'n',th:0,sue:0,sa:0,sj:0,ar:1,nx:0,ny:1,co:0});};

  const forma=q=>{
    let cx=0,cy=0,s=0,c=0;for(let i=0;i<NP;i++){cx+=X[i];cy+=Y[i];}cx/=NP;cy/=NP;
    for(let i=0;i<NP;i++){const a=i/NP*2*PI,x=X[i]-cx,y=Y[i]-cy,u=cos(a),v=sin(a);c+=u*x+v*y;s+=u*y-v*x;}
    const t=atan2(s,c);J.th=t;for(let i=0;i<NP;i++){const a=i/NP*2*PI+t;X[i]+=(cx+cos(a)*RA-X[i])*q;Y[i]+=(cy+sin(a)*RA-Y[i])*q;}
    J.x=cx;J.y=cy;
  };
  const lazo=m=>{
    for(let i=0;i<NP;i++){const j=(i+1)%NP,dx=X[j]-X[i],dy=Y[j]-Y[i],d=hypot(dx,dy)||1e-6,q=(d-LA)/d*.5*(d>LA*1.9?max(.5,m.k):m.k);X[i]+=dx*q;Y[i]+=dy*q;X[j]-=dx*q;Y[j]-=dy*q;}
    let a=0;for(let i=0;i<NP;i++){const j=(i+1)%NP;a+=X[i]*Y[j]-X[j]*Y[i];}a/=2;J.ar=a/AR;
    let p=0;for(let i=0;i<NP;i++){const j=(i+1)%NP;p+=hypot(X[j]-X[i],Y[j]-Y[i]);}
    const e=CL((AR-a)/p,-.12,.12)*(J.ar<.55?max(.4,m.a):m.a);
    for(let i=0;i<NP;i++){const h=(i+NP-1)%NP,j=(i+1)%NP,nx=Y[j]-Y[h],ny=X[h]-X[j],d=hypot(nx,ny)||1;PQ[i]=nx/d*e;PQ[i+NP]=ny/d*e;}
    for(let i=0;i<NP;i++){X[i]+=PQ[i];Y[i]+=PQ[i+NP];}
  },PQ=new Float64Array(NP*2);

  const toca=(m,pg,ix,iy)=>{
    for(let i=0;i<NP;i++){
      const c=CN[i];let h=false;
      if(rej(X[i],Y[i],PX[i],PY[i])){
        if(R.d>2){const dx=J.x-X[i],dy=J.y-Y[i],d=hypot(dx,dy)||1;X[i]+=dx/d*.12;Y[i]+=dy/d*.12;}
        else{X[i]=R.x;Y[i]=R.y;c.c=1;c.nx=R.nx;c.ny=R.ny;c.b=null;c.s=R.s;h=true;}
      }
      for(const b of B)if(abs(X[i]-b.x)<b.q&&abs(Y[i]-b.y)<b.q&&enB(b,X[i],Y[i])){
        if(b.pj){const q=min(.5,b.ma/(b.ma+m.m)*.6);X[i]+=R.nx*R.d*q;Y[i]+=R.ny*R.d*q;b.to=1;if(!c.c){c.c=1;c.nx=R.nx;c.ny=R.ny;c.b=b;c.s=20;}h=true;continue;}
        const w1=1/(m.m*.1),w2=wp(b,X[i],Y[i],R.nx,R.ny),q=w1/(w1+w2),d=R.d;X[i]+=R.nx*d*q;Y[i]+=R.ny*d*q;emp(b,X[i],Y[i],R.nx,R.ny,-d/(w1+w2));if(b.im)b.des=1;
        c.c=1;c.nx=R.nx;c.ny=R.ny;c.b=b;c.s=9;h=true;
      }
      if(!h&&pg&&c.c===1&&c.s!==3&&c.s!==20&&ix*c.nx+iy*c.ny<.35){
        const qx=X[i]-c.nx*.16,qy=Y[i]-c.ny*.16;let ok=false;
        if(c.b){if(enB(c.b,qx,qy)&&R.nx*c.nx+R.ny*c.ny>.7){ok=true;const w1=10,w2=wp(c.b,qx,qy,c.nx,c.ny),dx=R.x-X[i],dy=R.y-Y[i],q=w1/(w1+w2);X[i]+=dx*.8*q;Y[i]+=dy*.8*q;const d=dx*c.nx+dy*c.ny;emp(c.b,X[i],Y[i],c.nx,c.ny,-d*.8/(w1+w2));}}
        else if(rej(qx,qy)&&R.d<2&&R.nx*c.nx+R.ny*c.ny>.7){ok=true;X[i]+=(R.x-X[i])*.8;Y[i]+=(R.y-Y[i])*.8;}
        if(!ok)c.c=0;
      }else if(!h)c.c=0;
    }
  };

  const esq=(x,y)=>{const a=SO(g(x-1,y-1)),b=SO(g(x,y-1)),c=SO(g(x-1,y)),d=SO(g(x,y));return a+b+c+d===1||a+b+c+d>0&&a+b+c+d<4&&!(a&&b&&!c&&!d)&&!(c&&d&&!a&&!b)&&!(a&&c&&!b&&!d)&&!(b&&d&&!a&&!c);};
  const mues=b=>{const o=[];if(b.r){for(let i=0;i<12;i++)o.push([cos(i/6*PI)*b.r,sin(i/6*PI)*b.r]);return o;}const w=b.w/2,h=b.h/2,n=max(1,Math.round(b.w)),k=max(1,Math.round(b.h));for(let i=0;i<=n;i++)o.push([-w+b.w*i/n,-h],[-w+b.w*i/n,h]);for(let i=1;i<k;i++)o.push([-w,-h+b.h*i/k],[w,-h+b.h*i/k]);return o;};
  const cb=(b,x,y,nx,ny,o)=>{if(b.co.length<14)b.co.push([x,y,nx,ny,o||null]);};
  const solB=b=>{
    b.mu=b.mu||mues(b);const c=cos(b.a),s=sin(b.a);
    for(const p of b.mu){const x=b.x+p[0]*c-p[1]*s,y=b.y+p[0]*s+p[1]*c;if(rej(x,y)&&R.d<1.2){const nx=R.nx,ny=R.ny,w=wp(b,x,y,nx,ny);emp(b,x,y,nx,ny,R.d/w);cb(b,x,y,nx,ny);}}
    for(let i=floor(b.x-b.q);i<=b.x+b.q+1;i++)for(let j=floor(b.y-b.q);j<=b.y+b.q+1;j++)if(esq(i,j)&&enB(b,i,j)){const nx=-R.nx,ny=-R.ny,w=wp(b,i,j,nx,ny);emp(b,i,j,nx,ny,R.d/w);cb(b,i,j,nx,ny);}
    for(const o of B)if(o!==b&&!o.pj&&!(b.gr&&b.gr===o.gr)&&hypot(o.x-b.x,o.y-b.y)<o.q+b.q){const C=cos(b.a),S=sin(b.a);for(const p of b.mu){const x=b.x+p[0]*C-p[1]*S,y=b.y+p[0]*S+p[1]*C;if(enB(o,x,y,b)){const nx=R.nx,ny=R.ny,d=R.d,w1=wp(b,x,y,nx,ny),w2=wp(o,x,y,nx,ny);emp(b,x,y,nx,ny,d/(w1+w2));emp(o,x,y,nx,ny,-d/(w1+w2));cb(b,x,y,nx,ny,o);if(o.im)cb(o,x,y,-nx,-ny,b);}}}
  };

  F.C=[];F.di=1;
  const pu=(b,x,y)=>{if(!b)return[x,y];const c=cos(b.a),s=sin(b.a);return[b.x+x*c-y*s,b.y+x*s+y*c];};F.pu=pu;
  const jun=()=>{for(const k of F.C){if(k.a.du&&(!k.b||k.b.du))continue;const p=pu(k.a,k.ax,k.ay),q=pu(k.b,k.bx,k.by),dx=q[0]-p[0],dy=q[1]-p[1],d=hypot(dx,dy);if(d<1e-6||k.l&&d<=k.l)continue;const nx=dx/d,ny=dy/d,w1=wp(k.a,p[0],p[1],nx,ny),w2=k.b?wp(k.b,q[0],q[1],nx,ny):0,e=(d-k.l)/(w1+w2);emp(k.a,p[0],p[1],nx,ny,e);if(k.b)emp(k.b,q[0],q[1],nx,ny,-e);}};
  F.dano=(d,x,y,k)=>{d*=F.di;if(F.mu||F.fin||F.inv>0&&k!=='c')return;F.hp-=d;if(k!=='c'){F.inv=.9;const a=atan2(J.y-y+.4,J.x-x);for(let i=0;i<NP;i++){VX[i]+=cos(a)*6;VY[i]+=max(3,sin(a)*7);}ev('dano',J.x,J.y,d);}if(F.hp<=0){F.hp=0;F.mu=1.6;F.golpes++;ev('muere',J.x,J.y);}};
  F.revive=()=>{const c=F.cp||L.ini;F.nace(c[0],c[1]);F.hp=100;F.mu=0;F.inv=1.5;for(const b of B)if(b.m&&(b.y<-3||hypot(b.x-c[0],b.y-c[1])>3)){Object.assign(b,{x:b.ix,y:b.iy,a:b.ia,px:b.ix,py:b.iy,pa:b.ia,vx:0,vy:0,va:0});}F.jefe&&F.jefe.reinicia();ev('revive');};
  const salta=()=>{
    const m=J.e==='d'?.5:1;if(J.agua>.3&&J.sue<=0){for(let i=0;i<NP;i++)VY[i]=max(VY[i],12.5*m);ev('nada');J.sa=.1;return true;}
    if(J.sue<=0)return false;const nx=J.nx,ny=J.ny,ri=J.re>0?J.fi:0,v=15.1*m*(1+ri*.24);if(ri>.35)ev('ritmo',J.x,J.y);J.re=0;
    for(let i=0;i<NP;i++){if(ny>.45)VY[i]=max(VY[i],0)*.2+v;else if(ny>-.45){VX[i]=nx*8.5;VY[i]=13*m;}else VY[i]=-3;}
    J.sue=0;J.sj=.1;J.sa=.1;J.alto=1;for(const c of CN)c.c=0;ev('salto',J.x,J.y-RA,J.e);return true;
  };

  F.paso=I=>{
    const h=DT;F.t+=h;if(F.fin)I={x:0,y:0,e:'n'};
    if(F.mu){F.mu-=h;if(F.mu<=0)F.revive();}else{
      if(I.e!==J.e){ev('modo',J.x,J.y,I.e);J.e=I.e;}
      if(I.s&&!J.is)J.bu=.12;J.is=I.s;if(J.bu>0){J.bu-=h;if(salta())J.bu=0;}
      if(!I.s&&J.alto){J.alto=0;if(J.vy>5)for(let i=0;i<NP;i++)VY[i]*=.6;}if(J.vy<=0)J.alto=0;
    }
    if(F.inv>0)F.inv-=h;if(J.re>0)J.re-=h;if(J.sj>0)J.sj-=h;if(J.pt>0)J.pt-=h;if(J.sa>0)J.sa-=h;
    for(const o of F.ob)o.paso&&o.paso(h);
    const m=MO[J.e],pg=J.e==='p'&&J.sj<=0&&!F.mu,ix=F.mu?0:CL(I.x,-1,1),iy=F.mu?0:CL(I.y,-1,1);if(ix)J.mira=ix<0?-1:1;
    let nc=0,sx=0,na=0,tv=J.vx;
    for(let i=0;i<NP;i++){const c=CN[i];if(c.c){nc++;if(c.b)sx+=c.b.sx;}if(ag(floor(X[i]),floor(Y[i])))na++;}
    if(na/NP>.25&&J.agua<=.25&&J.vy<-3)ev('chap',J.x,J.y,-J.vy);J.agua=na/NP;const su=J.sue>0,pe=pg&&J.pt>0,vo=ix*m.v+(nc?sx/nc:0),ac=su?(J.e==='r'?26:55):J.agua>.3?24:30;
    const fx=pe?0:ix?CL((vo-J.vx)*12,-ac,ac):su&&J.e!=='r'?CL((vo-J.vx)*9,-34,34):0;
    for(let i=0;i<NP;i++){
      const w=ag(floor(X[i]),floor(Y[i]));let gy=-GR*(J.e==='d'?1.55:1)*(pe?.12:1),gx=fx;
      if(!J.alto&&J.vy>0&&!pe)gy*=1.25;
      if(w){gy+=GR*(J.e==='d'?.5:J.agua>.9?1.35:1.75);VX[i]*=1-1.6*h;VY[i]*=1-3.2*h;}
      if(w&&iy&&J.e!=='d')gy+=iy*24;if(iy<0&&!su&&!w)gy-=10;if(iy<-.3&&su&&!pe&&J.e!=='d')gy-=(Y[i]>J.y?55:0);
      if(pe){const t=min(1,max(nc,1)/4);let tx=J.ny,ty=-J.nx;const p=ix*tx+iy*ty,q=J.vx*tx+J.vy*ty,f=CL((p*m.v-q)*14,-60,60)*t;gx+=tx*f;gy+=ty*f;gx-=J.nx*7;gy-=J.ny*7;}
      if(F.vien){gx+=F.vien[0];gy+=F.vien[1];}
      VX[i]+=gx*h;VY[i]+=gy*h;const v=hypot(VX[i],VY[i]);if(v>26){VX[i]*=26/v;VY[i]*=26/v;}
      PX[i]=X[i];PY[i]=Y[i];X[i]+=VX[i]*h;Y[i]+=VY[i]*h;
    }
    for(const b of B){b.px=b.x;b.py=b.y;b.pa=b.a;b.co.length=0;b.du=b.m&&b.k!=='pelota'&&(abs(b.x-J.x)>30||abs(b.y-J.y)>26);if(b.du){b.vx=b.vy=b.va=0;}else if(b.m){const w=ag(floor(b.x),floor(b.y-b.q*.3));b.vy-=GR*h;if(w){b.vy+=GR*(b.flo||0)*h;b.vx*=1-2*h;b.vy*=1-3*h;b.va*=1-2*h;}b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.va*h;}else if(!b.pj){b.sx=(b.x-(b.ux??b.x))/h;b.sy=(b.y-(b.uy??b.y))/h;b.ux=b.x;b.uy=b.y;}}
    const vy0=J.vy;
    for(let k=0;k<5;k++){lazo(m);if(!k||J.e==='d')forma(J.e==='d'?m.f:min(1,m.f*3.2));toca(m,pg,ix,iy);if(k<4)for(const b of B)if(b.m&&!b.du)solB(b);jun();}
    let cx=0,cy=0,vx=0,vy=0,nx=0,ny=0,n=0,rom=0,pin=null;
    for(let i=0;i<NP;i++){
      const c=CN[i];let x=(X[i]-PX[i])/h,y=(Y[i]-PY[i])/h;
      if(c.c===1){
        const vi=VX[i]*c.nx+VY[i]*c.ny;if(-vi>J.imp)J.imp=-vi;
        if(c.s===2&&J.e==='d'&&-vi>(abs(c.nx)>.7?2.8:4.6)){const a=floor(X[i]-c.nx*.3),b=floor(Y[i]-c.ny*.3);if(g(a,b)===2)rom=[a,b];}
        if(c.s===4)pin=[X[i]-c.nx,Y[i]-c.ny];if(c.b&&c.b.pj&&-vi+(c.b.vx*c.nx+c.b.vy*c.ny)>c.b.go)c.b.go=-vi+(c.b.vx*c.nx+c.b.vy*c.ny);
        const sx=c.b?(c.b.im?c.b.vx:c.b.sx)-c.b.va*(Y[i]-c.b.y):0,sy=c.b?(c.b.im?c.b.vy:c.b.sy)+c.b.va*(X[i]-c.b.x):0,tx=c.ny,ty=-c.nx,q=(x-sx)*tx+(y-sy)*ty,vn=(x-sx)*c.nx+(y-sy)*c.ny;
        let mu=J.e==='r'||c.s===3?0:pg?.4:abs(c.nx)>.9?.02:J.e==='d'?.12:.05,ob=pg?(ix*tx+iy*ty)*m.v:ix*tx*m.v;
        const d=(ob-q)*mu;x+=tx*d;y+=ty*d;if(vn>0&&!pg&&vn>.8){x-=c.nx*(vn-.8)*.5;y-=c.ny*(vn-.8)*.5;}
        nx+=c.nx;ny+=c.ny;n++;
        if(c.b&&c.b.im&&mu){const k=(c.b.vx-J.vx)*.0+0;c.b.vx-=tx*d*.02*c.b.im*m.m+k;}
      }
      const am=J.e==='r'?.9995:.998;VX[i]=x*am;VY[i]=y*am;cx+=X[i];cy+=Y[i];vx+=x;vy+=y;
    }
    J.x=cx/NP;J.y=cy/NP;J.vx=vx/NP;J.vy=vy/NP;J.co=n;if(pg&&n>1)J.pt=.07;const dv=J.e==='d'?.5:J.e==='r'?.06:.28;
    for(let i=0;i<NP;i++){VX[i]+=(J.vx-VX[i])*dv*.35;VY[i]+=(J.vy-VY[i])*dv*.35;}
    if(n){const d=hypot(nx,ny);if(d>.3){J.nx=nx/d;J.ny=ny/d;}if(!(J.sj>0)&&(J.ny>.3||pg||n>2&&abs(J.nx)>.6)){J.sue=J.ny>.3||pg?.1:0;}if(J.ny<=.3&&!pg)J.sue=0;}else if(J.sue>0)J.sue-=h;
    if(J.sue>0&&!su&&J.imp>5&&vy0<-4)ev('cae',J.x,J.y-RA*.8,J.imp,J.e);if(J.sue>0){if(!su&&vy0<-4&&J.imp>5){J.re=.16;J.fi=min(1,J.imp/18);}J.imp=0;}
    if(rom)F.rompe(rom[0],rom[1]);if(pin)F.dano(J.e==='d'?14:26,pin[0],pin[1]);
    for(const b of B)if(b.m&&!b.du){
      b.vx=(b.x-b.px)/h*.9995;b.vy=(b.y-b.py)/h;b.va=(b.a-b.pa)/h*.998;
      for(const[x,y,nx,ny,o]of b.co){const rx=x-b.x,ry=y-b.y,tx=ny,ty=-nx,sx=o?o.im?o.vx:o.sx:0,sy=o?o.im?o.vy:o.sy:0,q=(b.vx-b.va*ry-sx)*tx+(b.vy+b.va*rx-sy)*ty,k=rx*ty-ry*tx,w=b.im+k*k*b.ii,d=-q/w*(b.r?.02:.18);b.vx+=tx*d*b.im;b.vy+=ty*d*b.im;b.va+=k*d*b.ii;}
      const v=hypot(b.vx,b.vy);if(b.co.length>1&&!b.des&&v<.12&&abs(b.va)<.12){b.x=b.px;b.y=b.py;b.a=b.pa;b.vx=b.vy=b.va=0;}b.des=0;if(v>20){b.vx*=20/v;b.vy*=20/v;}b.va=CL(b.va,-14,14);if(b.y<-4)Object.assign(b,{x:b.ix,y:b.iy+.1,a:b.ia,vx:0,vy:0,va:0});
    }
    if(!F.mu){
      if(J.ar<.5&&J.e!=='r'&&J.e!=='d')F.dano(70*h,J.x,J.y,'c');
      let ba=0;for(let i=0;i<NP;i++)if(ag(floor(X[i]),floor(Y[i]))===2)ba++;if(ba>2){F.dano(38*h,J.x,J.y,'c');F.que=(F.que||0)-h;if(F.que<=0){F.que=.3;ev('quema',J.x,J.y);}}
      if(J.y<-3)F.dano(999,J.x,J.y);
    }
    for(const e of F.en)if(!e.mu)e.paso(h);
    F.jefe&&F.jefe.paso(h);
  };
  F.rompe=(a,b)=>{const p=[[a,b]];let n=0;while(p.length&&n<14){const[x,y]=p.pop();if(g(x,y)!==2)continue;G[x+y*W]=0;n++;p.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);ev('rompe',x+.5,y+.5);}ev('mapa',a,b);for(let i=0;i<NP;i++)VY[i]*=.6;};
  F.dentro=(x,y,w,h)=>{let n=0;for(let i=0;i<NP;i++)if(abs(X[i]-x)<w/2&&abs(Y[i]-y)<h/2)n++;return n;};
  F.lanza=(x,y)=>{for(let i=0;i<NP;i++){if(x!=null)VX[i]=x;VY[i]=y;}J.sue=0;J.sj=.12;J.alto=0;};
  return F;
}
