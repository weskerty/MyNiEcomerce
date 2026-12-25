const{min,max,floor,abs,hypot,sign}=Math;
export const VE=4.4,RP=.3,NT=100;
const DD=[[1,0],[-1,0],[0,1],[0,-1]];
export const AZ=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const BF=(L,x,y,no)=>{
  const D=new Int16Array(L.W*L.H).fill(-1),q=[x+y*L.W];if(L.g[q[0]])return D;D[q[0]]=0;
  for(let i=0;i<q.length;i++){const c=q[i],a=c%L.W,b=floor(c/L.W);for(const[u,v]of DD){const k=a+u+(b+v)*L.W;if(!L.g[k]&&D[k]<0&&!no?.has(k)){D[k]=D[c]+1;q.push(k);}}}
  return D;
};
const camino=(L,D,k)=>{const r=[k];while(D[k]>0){for(const[u,v]of DD){const j=k+u+v*L.W;if(D[j]===D[k]-1){k=j;break;}}r.push(k);}return r.reverse();};
const sale=(C,kr,pr)=>{
  const m=C.length+1,nk=kr.length,V=new Map(),q=[],mk=(a,b,s)=>{for(let i=0;i<nk;i++)if(kr[i]===a||kr[i]===b)s|=1<<i;return a+b*m+s*m*m;};
  const ab=(j,o,s)=>C[j].t?pr[C[j].c]===o:s>>C[j].c&1,met=mk(0,m-1,0);V.set(met,[]);q.push(met);const fi=[];
  for(let i=0;i<q.length;i++){
    const e=q[i],a=e%m,b=floor(e/m)%m,s=floor(e/m/m);if(a===b){fi.push(e);continue;}
    for(const d of[-1,1]){
      if(a+d>=0&&a+d<m&&ab(d>0?a:a-1,b,s)){const z=mk(a+d,b,s);if(!V.has(z)){V.set(z,[]);q.push(z);}V.get(z).push(e);}
      if(b+d>=0&&b+d<m&&ab(d>0?b:b-1,a,s)){const z=mk(a,b+d,s);if(!V.has(z)){V.set(z,[]);q.push(z);}V.get(z).push(e);}
    }
  }
  const ok=new Set(fi),w=[...fi];while(w.length)for(const p of V.get(w.pop()))if(!ok.has(p)){ok.add(p);w.push(p);}
  return ok.size===V.size;
};
const arma=(n,R,men)=>{
  const cw=min(4+floor(n*.3),16),ch=min(3+floor(n*.24),12),W=cw*2+1,H=ch*2+1,g=new Uint8Array(W*H).fill(1),L={n,W,H,g},at=(x,y)=>x+y*W,RI=k=>floor(R()*k),saca=a=>a.splice(RI(a.length),1)[0];
  const p=[[RI(cw)*2+1,RI(ch)*2+1]];g[at(...p[0])]=0;
  while(p.length){const[x,y]=R()<.08?p[RI(p.length)]:p[p.length-1],o=DD.filter(([u,v])=>{const a=x+u*2,b=y+v*2;return a>0&&b>0&&a<W&&b<H&&g[at(a,b)];});if(!o.length){p.splice(p.findIndex(q=>q[0]===x&&q[1]===y),1);continue;}const[u,v]=o[RI(o.length)];g[at(x+u,y+v)]=g[at(x+u*2,y+v*2)]=0;p.push([x+u*2,y+v*2]);}
  const nodo=[];for(let y=1;y<H;y+=2)for(let x=1;x<W;x+=2)nodo.push(at(x,y));
  const gr=k=>DD.filter(([u,v])=>!g[k+u+v*W]).length,tz=n<4?.5:.22;
  for(const k of nodo)if(gr(k)===1&&R()<tz){const x=k%W,y=floor(k/W),o=DD.filter(([u,v])=>g[k+u+v*W]&&x+u*2>0&&x+u*2<W&&y+v*2>0&&y+v*2<H);if(o.length){const[u,v]=o[RI(o.length)];g[k+u+v*W]=0;}}
  const lej=D=>nodo.reduce((a,k)=>D[k]>D[a]?k:a,nodo[0]),XY=k=>[k%W,floor(k/W)];
  const a=lej(BF(L,...XY(nodo[RI(nodo.length)]))),Da=BF(L,...XY(a)),b=lej(Da),ca=camino(L,Da,b);
  L.A=XY(a);L.B=XY(b);L.lp=ca.length-1;
  const nd=max(0,(n<4?0:min(4,1+floor((n-4)/9)))-men),np=max(0,(n<7?0:min(3,1+floor((n-7)/14)))-max(0,men-1)),sp=ca.filter((k,i)=>i>3&&i<ca.length-4&&!(k%W%2&&floor(k/W)%2)&&BF(L,...L.A,new Set([k]))[b]<0);
  const C=[];while(C.length<nd+np&&sp.length){const k=saca(sp);if(C.every(c=>abs(ca.indexOf(c.k)-ca.indexOf(k))>4))C.push({k});}
  if(C.length<nd+np)return null;
  const ty=[...Array(nd).fill(0),...Array(np).fill(1)];for(const c of C)c.t=saca(ty);C.sort((x,y)=>ca.indexOf(x.k)-ca.indexOf(y.k));let i0=0,i1=0;for(const c of C)c.c=c.t?i1++:i0++;
  const blo=new Set(C.map(c=>c.k)),re=L.re=new Int8Array(W*H).fill(-1);
  for(let i=0;i<=C.length;i++){const s=i?C[i-1].k:a,d=i?ca[ca.indexOf(s)+1]:a,D=BF(L,...XY(d),blo);D.forEach((v,k)=>{if(v>=0)re[k]=i;});}
  const us=new Set([a,b]),pun=nodo.filter(k=>gr(k)===1&&!us.has(k)),lib=nodo.filter(k=>!us.has(k)&&Da[k]>2&&!DD.some(([u,v])=>blo.has(k+u+v*W)));
  const toma=(f,z)=>{for(const l of z?[pun]:[pun,lib]){const o=l.filter(k=>!us.has(k)&&re[k]>=0&&!DD.some(([u,v])=>blo.has(k+u+v*W))&&(!f||f(k)));if(o.length){const k=o[RI(o.length)];us.add(k);return k;}}return-1;};
  const me=C.length/2,mi=i=>k=>i?re[k]<me:re[k]>me;let ke,pl,bien=!C.length;if(bien)ke=pl=[];
  for(let z=0;z<40&&!bien;z++){
    us.clear();us.add(a);us.add(b);const ld=R()<.5?1:0,o=[];for(let i=0;i<nd+np;i++){const k=toma(mi(i%2^ld));if(k<0)break;o.push(k);}
    if(o.length<nd+np)continue;const r=o.map(k=>re[k]);bien=sale(C,r.slice(0,nd),r.slice(nd));ke=o.slice(0,nd).map(XY);pl=o.slice(nd).map(XY);
  }
  if(!bien)return null;
  L.ke=ke;L.pl=pl;L.C=C.map(c=>({x:c.k%W,y:floor(c.k/W),t:c.t,c:c.c}));
  L.po=[];if(n>11&&n%3===0){const k=toma(0,1),j=k<0?-1:toma(z=>re[z]===re[k]&&BF(L,...XY(k))[z]>12,1);if(j>=0)L.po=[XY(k),XY(j)];}
  const Db=BF(L,...L.B),cor=[];for(let k=0;k<W*H;k++)if(!g[k]&&!(k%W%2&&floor(k/W)%2)&&!blo.has(k)&&Da[k]>4&&Db[k]>4)cor.push(k);
  L.fu=[];const nf=n<10?0:min(9,1+floor((n-10)/6));for(let i=0;i<nf&&cor.length;i++){const[x,y]=XY(saca(cor));if(L.fu.every(f=>hypot(f.x-x,f.y-y)>2.5)&&![...L.C,...[...ke,...pl,...L.po].map(([x,y])=>({x,y}))].some(c=>hypot(c.x-x,c.y-y)<1.5))L.fu.push({x,y,p:3.2+R()*1.2,o:R()*5});}
  L.en=[];const ne=n<15?0:min(6,1+floor((n-15)/9)),ini=nodo.filter(k=>Da[k]>9&&Db[k]>9);
  for(let i=0;i<ne&&ini.length;i++){let k=saca(ini),z=-1;const c=[k];for(let j=0;j<12;j++){const o=DD.map(([u,v])=>k+u+v*W).filter(q=>!g[q]&&q!==z&&!blo.has(q)&&Da[q]>5&&Db[q]>5&&!c.includes(q));if(!o.length)break;z=k;k=o[RI(o.length)];c.push(k);}if(c.length>5)L.en.push({c:c.map(XY),v:1.3+min(1.1,n*.012),o:R()*20,q:R()*6});}
  L.luz=n<3?0:max(3.6,7.5-n*.06);L.me=n<20?.42:n<50?.3:.16;L.te=floor((n-1)/5)%6;L.ti=floor(10+L.lp/VE*1.6+C.length*9+L.fu.length*2+L.en.length*3);
  return L;
};
const SE=[0,0,0,1,0,0,0,0,1,0,1,0,1,0,0,0,0,1,0,0,0,3,1,0,1,0,1,3,0,6,2,1,0,0,170,58,5,222,90,25,28,0,95,6,21,34,46,35,42,38,10,6,139,12,130,73,8,25,21,109,54,108,10,51,66,22,94,7,216,21,13,52,86,69,14,3,28,63,59,8,48,132,48,2,9,6,2,18,17,57,38,11,72,22,25,14,37,56,37,10];
export const LV1=n=>{for(let i=SE[n-1]||0;i<900;i++){const L=arma(n,AZ(n*7919+i*104729),floor(i/220));if(L){L.i=i;return L;}}return null;};
export const FU=(f,t)=>(t+f.o)%f.p/f.p;
export const EN=(e,t)=>{const l=e.c.length-1;let u=(t*e.v+e.o)%(2*l);if(u>l)u=2*l-u;const i=min(l-1,floor(u)),f=u-i,a=e.c[i],b=e.c[i+1];return{x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,s:(t+e.q)%6.5<4};};
export function MU1(L,ev=()=>{}){
  const S={L,ll:new Set(),P:[L.A,L.B].map(([x,y],i)=>({i,x,y,ix:0,iy:0,sa:[x,y],in:0,po:0,re:L.re[x+y*L.W]})),pi:[],ab:[]};
  const pisa=()=>{S.pi=L.pl.map(([x,y])=>S.P.some(p=>!p.no&&hypot(p.x-x,p.y-y)<.62));S.ab=L.C.map(c=>c.t?S.pi[c.c]:S.ll.has(c.c));};
  const dur=(x,y,p)=>{if(x<0||y<0||x>=L.W||y>=L.H||L.g[x+y*L.W])return true;const i=L.C.findIndex(c=>c.x===x&&c.y===y);return i>=0&&!S.ab[i]&&!(abs(p.x-x)<.5+RP&&abs(p.y-y)<.5+RP);};
  const cho=(x,y,p)=>{for(const u of[-RP,RP])for(const v of[-RP,RP])if(dur(Math.round(x+u),Math.round(y+v),p))return true;return false;};
  const eje=(p,k,d)=>{
    if(!d)return;const o=k==='x'?'y':'x',n=p[k]+d;if(!cho(k==='x'?n:p.x,k==='x'?p.y:n,p)){p[k]=n;return;}
    const c=Math.round(p[o]),z=p[o]-c,a=Math.round(p[k])+sign(d);if(abs(z)>.001&&!(k==='x'?dur(a,c,p):dur(c,a,p))){const m=-sign(z)*min(abs(z),abs(d)),q=p[o]+m;if(!cho(k==='x'?p.x:q,k==='x'?q:p.y,p))p[o]=q;}
    else{const f=Math.round(p[k]);if(sign(f-p[k])===sign(d)&&!cho(k==='x'?f:p.x,k==='x'?p.y:f,p))p[k]=f;}
  };
  S.pisa=pisa;
  S.paso=(h,t,loc)=>{
    pisa();
    for(const p of S.P){
      if(!loc[p.i])continue;if(p.in>0)p.in-=h;if(p.po>0)p.po-=h;
      const m=hypot(p.ix,p.iy),q=m>1?1/m:1;for(let i=0;i<2;i++){eje(p,'x',p.ix*q*VE*h/2);eje(p,'y',p.iy*q*VE*h/2);}
      const x=Math.round(p.x),y=Math.round(p.y),r=L.re[x+y*L.W];if(r>=0&&r!==p.re){p.re=r;p.sa=[x,y];}
      L.ke.forEach(([a,b],i)=>{if(!S.ll.has(i)&&hypot(p.x-a,p.y-b)<.6){S.ll.add(i);p.sa=[a,b];ev('llave',i,p);}});
      const j=L.po.findIndex(([a,b])=>hypot(p.x-a,p.y-b)<.4);if(j<0){if(p.po<=0)p.vp=0;}else if(!p.vp){[p.x,p.y]=L.po[1-j];p.vp=1;p.po=.3;ev('portal',j,p);}
      if(p.in<=0&&(L.fu.some(f=>FU(f,t)<.45&&hypot(p.x-f.x,p.y-f.y)<.62)||L.en.some(e=>{const q=EN(e,t);return q.s&&hypot(p.x-q.x,p.y-q.y)<.6;}))){ev('golpe',0,p);[p.x,p.y]=p.sa;p.in=1.5;}
    }
    const[a,b]=S.P;if(!a.no&&!b.no&&hypot(a.x-b.x,a.y-b.y)<.95){const x=Math.round(a.x),y=Math.round(a.y),u=Math.round(b.x),v=Math.round(b.y);if(abs(x-u)+abs(y-v)<2)return true;}
    return false;
  };
  pisa();return S;
}
