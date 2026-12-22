import{x25519,ed25519,chacha20poly1305,sha256,hmac}from'./Noble/noble.mjs';
import{SL_NW}from'./Salas.js';
const TE=s=>new TextEncoder().encode(s),TD=b=>new TextDecoder().decode(b);
const HX=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join(''),UH=h=>Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16));
const RB=n=>crypto.getRandomValues(new Uint8Array(n));
const CC=(...l)=>{const r=new Uint8Array(l.reduce((n,x)=>n+x.length,0));let p=0;for(const x of l){r.set(x,p);p+=x.length;}return r;};
const U2=n=>[n>>8&255,n&255],U4=n=>[n>>>24,n>>>16&255,n>>>8&255,n&255],UN=(b,p,k)=>{let r=0;for(let j=0;j<k;j++)r=r*256+b[p+j];return r;};
const BR='f'.repeat(16),Z0=new Uint8Array(0),MX=1200,D1=864e5,D7=7*D1,H6=216e5;
const U8=n=>[...U4(Math.floor(n/4294967296)),...U4(n%4294967296)],BS=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s);},SB=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export const ML_Z=(s,t,x)=>HX(sha256(TE(s+'|'+t+'|'+x.trim())).subarray(0,16));
export const ML_I=k=>HX(sha256(UH(k)).subarray(0,8));

const PD=b=>{const p=([256,512,1024,2048].find(z=>b.length+16<=z)||0)-b.length;return p>0&&p<256?CC(b,new Uint8Array(p).fill(p)):b;};
export function ML_E(t,s,y,{r,l=7,k,ts=Date.now(),v}={}){
  v=v||(y.length>65535?2:1);
  let h=CC([v,t,0],U4(Math.floor(ts/4294967296)),U4(ts%4294967296),[r?1:0],v>1?U4(y.length):U2(y.length),UH(s),r?UH(r):Z0,y);
  if(k){const g=ed25519.sign(PD(h),k);h[11]|=2;h=CC(h,g);}
  h[2]=l;
  return h;
}
async function IF1(y,n){
  const R=async m=>{
    const d=new Blob([y]).stream().pipeThrough(new DecompressionStream(m)).getReader(),o=new Uint8Array(n);let p=0;
    for(;;){const{done,value}=await d.read();if(done)break;if(p+value.length>n){d.cancel();throw new Error('peso');}o.set(value,p);p+=value.length;}
    if(p!==n)throw new Error('peso');
    return o;
  };
  return R('deflate-raw').catch(()=>R('deflate'));
}
export async function ML_D(b){
  const v=b[0],f=b[11];
  if(v!==1&&v!==2||b.length<22)return null;
  const s=v>1?16:14,n=UN(b,12,v>1?4:2);
  let p=s+8,r=null;
  if(f&1){r=HX(b.subarray(p,p+8));p+=8;}
  if(v>1&&f&8)p+=1+8*b[p];
  const e=p+n;
  if(n>MX*512||!(b.length>=e+(f&2?64:0)))return null;
  let y=b.slice(p,e);
  if(f&4){
    const k=v>1?4:2,z=UN(y,0,k);
    if(y.length<=k||z<1||z>MX*512)return null;
    y=await IF1(y.subarray(k),z);
  }
  return{t:b[1],l:b[2],f,ts:UN(b,3,8),s:HX(b.subarray(s,s+8)),r,y,g:f&2?b.slice(e,e+64):null,b,e};
}
const ML_L=b=>{const v=b[0]>1,f=b[11];let p=(v?24:22)+(f&1?8:0);if(v&&f&8)p+=1+8*b[p];return p+UN(b,12,v?4:2)+(f&2?64:0);};
export function ML_V(p,k){
  const h=p.b.slice(0,p.e);h[2]=0;h[11]&=13;
  try{return ed25519.verify(p.g,PD(h),k);}catch(e){return false;}
}

const AE=(k,n,a)=>chacha20poly1305(k,CC([0,0,0,0],U4(n).reverse(),[0,0,0,0]),a),HM=(k,...d)=>hmac(sha256,k,CC(...d));
export function ML_N(i,s,S,o={}){
  const e=o.e||x25519.utils.randomSecretKey(),E=x25519.getPublicKey(e),D=(a,b)=>x25519.getSharedSecret(a,b);
  let c=TE('Noise_XX_25519_ChaChaPoly_SHA256'),h=c,k=null,n=0,R,Q;
  const H=d=>{h=sha256(CC(h,d));},K=d=>{const t=HM(c,d);c=HM(t,[1]);k=HM(t,c,[2]);n=0;};
  const W=p=>{const x=k?AE(k,n++,h).encrypt(p):p;H(x);return x;},O=x=>{const p=k?AE(k,n++,h).decrypt(x):x;H(x);return p;};
  const F=()=>{const t=HM(c),a=HM(t,[1]),b=HM(t,a,[2]);return{k:Q,s:i?a:b,r:i?b:a,n:0,m:0,w:new Set(),f:0};};
  H(o.p||Z0);
  return{
    i,t:Date.now(),
    w1(p=Z0){H(E);return CC(E,W(p));},
    r1(m){R=m.slice(0,32);H(R);return O(m.slice(32));},
    w2(p=Z0){H(E);K(D(e,R));const a=W(S);K(D(s,R));return CC(E,a,W(p));},
    r2(m){R=m.slice(0,32);H(R);K(D(e,R));Q=O(m.slice(32,80));K(D(e,Q));return O(m.slice(80));},
    w3(p=Z0){const a=W(S);K(D(s,R));return CC(a,W(p));},
    r3(m){Q=O(m.slice(0,48));K(D(e,Q));return O(m.slice(48));},
    fin:F
  };
}
export const ML_C=(a,y)=>{const n=a.n++;return CC(U4(n),AE(a.s,n).encrypt(y));};
export function ML_O(a,b){
  const n=UN(b,0,4);
  if(n+1024<=a.m||a.w.has(n))throw new Error('repetido');
  const y=AE(a.r,n).decrypt(b.slice(4));
  a.w.add(n);
  if(n>a.m){a.m=n;if(a.w.size>2048)for(const x of a.w)if(x+1024<=n)a.w.delete(x);}
  return y;
}

const XN=CC(TE('Noise_X_25519_ChaChaPoly_SHA256'),[0]),XP=TE('bitchat-courier-v1');
function XS(S,pr){
  let c=XN,k=null,n=0,h=sha256(CC(sha256(CC(XN,pr)),S));
  return{
    H:d=>{h=sha256(CC(h,d));},
    K(d){const t=HM(c,d);c=HM(t,[1]);k=HM(t,c,[2]);n=0;},
    W(p){const x=AE(k,n++,h).encrypt(p);h=sha256(CC(h,x));return x;},
    O(x){const p=AE(k,n++,h).decrypt(x);h=sha256(CC(h,x));return p;}
  };
}
export function ML_S(s,S,R,p,o={}){
  const e=o.e||x25519.utils.randomSecretKey(),E=x25519.getPublicKey(e),z=XS(R,o.p||XP);
  z.H(E);z.K(x25519.getSharedSecret(e,R));
  const a=z.W(S);
  z.K(x25519.getSharedSecret(s,R));
  return CC(E,a,z.W(p));
}
export function ML_U(r,R,m,o={}){
  const z=XS(R,o.p||XP),E=m.slice(0,32);
  z.H(E);z.K(x25519.getSharedSecret(r,E));
  const k=z.O(m.slice(32,80));
  z.K(x25519.getSharedSecret(r,k));
  return{k,p:z.O(m.slice(80))};
}
export const ML_T=(k,d)=>hmac(sha256,k,CC(TE('bitchat-courier-tag-v1'),U4(d))).slice(0,16);
export const ML_B=e=>T1([1,e.g,2],[2,U8(e.x),2],[3,e.c,2],...(e.n>1?[[4,[e.n],2]]:[]),...(e.k?[[5,e.k,2]]:[]),...(e.w?[[81,e.w,2]]:[]));
export function ML_R(b){
  const t=T2(b,()=>2);
  return t[1]&&t[1].length===16&&t[2]&&t[2].length===8&&t[3]&&t[3].length>95&&t[3].length<16385?{g:HX(t[1]),x:UN(t[2],0,8),c:t[3].slice(),w:t[81]&&t[81].length===16?HX(t[81]):'',k:t[5]?t[5].slice():null}:null;
}

const G0=i=>{const h=sha256(i);let r=0n;for(let j=0;j<8;j++)r=r<<8n|BigInt(h[j]);return r&0x7fffffffffffffffn;},G1=(h,m)=>Number(h%BigInt(m))||1;
export function ML_G(L,P,X){
  let n=L.length;
  for(;;){
    const M=Math.max(1,n*2**P),v=[...new Set(L.slice(0,n).map(h=>G1(h,M)))].sort((a,b)=>a-b),o=[];let a=0,k=0,u=0;
    const B=b=>{a=a<<1|b;if(++k===8){o.push(a);a=k=0;}};
    for(const x of v){const d=x-u-1;u=x;for(let q=d>>P;q;q--)B(1);B(0);for(let j=P-1;j>=0;j--)B(d>>j&1);}
    if(k)o.push(a<<8-k);
    if(o.length<=X||n<2)return{M,n,d:Uint8Array.from(o)};
    n=n*9/10|0;
  }
}
export function ML_H(P,M,d){
  const r=new Set(),N=d.length*8;let p=0,u=0;
  const B=()=>d[p>>3]>>7-(p++&7)&1;
  for(;;){
    let q=0;
    while(p<N&&B())q++;
    if(p+P>N)return r;
    let v=0;for(let j=0;j<P;j++)v=v*2+B();
    u+=q*2**P+v+1;
    if(u>=M)return r;
    r.add(u);
  }
}

const T1=(...l)=>CC(...l.map(([t,v,k])=>CC([t],k===4?U4(v.length):k===2?U2(v.length):[v.length],v)));
function T2(b,W){
  const r=[];
  for(let p=0;p<b.length;){
    const t=b[p++],k=W(t),n=UN(b,p,k);p+=k;
    if(!(p+n<=b.length))return[];
    r[t]=b.subarray(p,p+n);p+=n;
  }
  return r;
}
export const ML_F=(n,m,b)=>T1([1,TE(n),2],[2,U4(b.length),2],[3,TE(m),2],[4,b,4]);
const FD=y=>{const t=T2(y,t=>t===4?4:2);return t[1]&&t[4]?{n:TD(t[1]),m:t[3]?TD(t[3]):'',b:t[4].slice()}:null;};
export const ML_A=(n,k,g,c,x)=>T1([1,TE(n)],[2,k],[3,g],...(c?[[5,c]]:[]),...(x?[[202,x]]:[]));

export function ML1(o){
  const sd=s=>sha256(CC(TE('cheagana:'+s),UH(o.k))),nk=sd('noise'),nP=x25519.getPublicKey(nk),sk=sd('firma'),sP=ed25519.getPublicKey(sk),KX=HX(nP),ID=ML_I(KX);
  const P=new Map(),L=new Map(),S=new Map(),V=new Map(),G=new Map(),U=new Set();
  const I=new Map(),A=new Map(),NS=new Set(),RQ=new Map(),Y=[],TG=new Map(),LT={m:o.c||1000,c:o.c||400,t:o.c||400,e:o.c||400},WC=new Map();let DG=0,DT=0,SV=0,TD0=[0,new Set()];
  const VB=new Map(),VX=new Set(),FS=[];
  const LM=()=>Math.min(512,...[...L.values()].map(l=>l.m).filter(m=>m>99)),CP=[0,1];
  let Q=Promise.resolve(),TQ=Promise.resolve(),AT=0,X=0,QN=0;

  function TL(b,x,d){
    const z=L.get(x),u=new Set(z&&z.p?[z.p]:[]);
    let E=[...L];
    if(d){const q=E.filter(([,l])=>l.p===d);if(q.length)E=q;}
    let n=0;
    for(const[i,l]of E){if(i===x||l.p&&u.has(l.p))continue;if(b.length>l.m)b=b.subarray(0,ML_L(b));if(b.length>l.m)continue;if(l.p)u.add(l.p);o.tx(i,b);n++;}
    return n;
  }
  function TF(f,r,d){
    const M=LM();
    if(f.length<=M)return Promise.resolve(TL(f[1]>15&&f[1]<18&&PD(f).length<=M?PD(f):f,null,d));
    const c=M-43,T=Math.ceil(f.length/c),i=RB(8),ts=UN(f,3,8);
    if(T>256)return Promise.reject(new Error('peso'));
    return TQ=TQ.catch(()=>{}).then(async()=>{
      let n=0;
      for(let j=0;j<T&&!X;j++){
        const b=ML_E(32,ID,CC(i,U2(j),U2(T),[f[1]],f.subarray(j*c,j*c+c)),{r:r||BR,ts,l:f[2]});
        n=TL(b,null,d);
        FS.push([Date.now(),HX(i),r||BR,b]);if(FS.length>600)FS.shift();
        if(!n)break;
        await new Promise(r=>setTimeout(r,25));
      }
      return n;
    });
  }
  const AS=()=>{
    if(Date.now()-AT<900||!L.size)return;
    AT=Date.now();
    const b=ML_E(1,ID,ML_A(o.n(),nP,sP,CP,CC([1],U4(DG>>>0))),{k:sk});
    A.set(ID,b);TF(b);
  };
  const ON=p=>{const q=P.get(p);return!!q&&Date.now()-q.t<180000;};

  function AN(p,l){
    const t=T2(p.y,()=>1);
    const v=OK(p)||Math.abs(Date.now()-p.ts)>6e5,z=NS.has(p.s)&&!p.n;
    if(!t[1]||!t[2]||!t[3]||t[2].length!==32||t[3].length!==32||!p.g||HX(sha256(t[2]).subarray(0,8))!==p.s||v&&!OK(p))return false;
    const q=P.get(p.s),s=t[3].slice();
    if(q&&HX(q.s)!==HX(s)&&!z||!ML_V(p,s))return false;
    if(z)NS.delete(p.s);else if(p.n&&!q){NS.add(p.s);if(NS.size>2e3)NS.delete(NS.values().next().value);}
    const n=TD(t[1]).trim().slice(0,24)||'anon',w=!ON(p.s);
    if(!A.has(p.s)||z||UN(A.get(p.s),3,8)<p.ts)A.set(p.s,p.b.slice(0,p.e+64));
    if(A.size>2000){const z=new Set([...I.values()].map(v=>v.s));for(const k of A.keys())if(k!==ID&&!z.has(k))A.delete(k);}
    if(v){if(!q||z)P.set(p.s,{k:HX(t[2]),s,n,t:0,c:0});return true;}
    if(!q&&P.size>1500)P.delete(P.keys().next().value);
    P.set(p.s,{k:HX(t[2]),s,n,t:Date.now(),a:Date.now(),c:!!t[202]&&t[202].length===5,d:t[202]&&t[202].length===5?UN(t[202],1,4):0});
    if(l)l.p=p.s;
    if(w&&(l||P.size<20))setTimeout(AS,300+Math.random()*700);
    if(w||!q||q.n!==n)o.ev('p');
    if(w)RE(p.s);
    FL(p.s);HO(p.s);
    if(l&&l.n===undefined){l.n=Date.now()+1500;l.w=15e3;setTimeout(SY,1600);}
    return true;
  }

  const SS=p=>{let s=S.get(p);if(!s)S.set(p,s={a:null,h:null,q:[]});return s;};
  const TH=(p,y)=>TF(ML_E(16,ID,y,{r:p}),p,p);
  const TP=(p,y,all)=>TF(ML_E(17,ID,ML_C(SS(p).a,y),{r:p,k:sk}),p,all?null:p);
  function HI(p){
    const s=SS(p);
    if(s.h&&Date.now()-s.h.t<1e4)return;
    s.h=ML_N(1,nk,nP);TH(p,s.h.w1());
  }
  function HK(p,m){
    const s=SS(p),h=s.h,F=()=>{
      const a=h.fin();s.h=null;
      if(HX(sha256(a.k).subarray(0,8))!==p)throw new Error('identidad');
      s.a=a;
      setTimeout(()=>{if(s.a!==a)return;TP(p,CC([33,1],T1([1,CP],[2,sP])));FL(p);},150);
    };
    try{
      if(m.length===32){
        if(h&&h.i&&ID<p&&Date.now()-h.t<1e4)return;
        const n=ML_N(0,nk,nP);n.r1(m);s.h=n;TH(p,n.w2());
      }else if(h&&h.i&&m.length===96){h.r2(m);TH(p,h.w3());F();}
      else if(h&&!h.i&&m.length===64){h.r3(m);F();}
    }catch(e){s.h=null;}
  }
  function FL(p){
    const s=S.get(p);
    if(!s||!s.q.length||!ON(p)||!L.size)return;
    if(!s.a)return HI(p);
    for(const q of[...s.q]){
      if(q.e>Date.now())continue;
      if(q.c>2){s.q.splice(s.q.indexOf(q),1);if(q.f)o.ev('x',q.i);else SE(p,q);continue;}
      q.e=Date.now()+(q.f?6e4:8e3);
      TP(p,q.y,q.c++).then(n=>{if(q.f&&n){const j=s.q.indexOf(q);if(j>=0)s.q.splice(j,1);o.ev('a',q.i);}},()=>{});
    }
  }
  function NX(p,q){
    const s=SS(p),k={n:'anon',...P.get(p)};
    if(!s.a)return HI(p);
    k.k=HX(s.a.k);
    let y;
    try{y=ML_O(s.a,q.y);s.a.f=0;}catch(e){if(e.message!=='repetido'&&++s.a.f>2){s.a=null;HI(p);}return;}
    const t=y[0],b=y.subarray(1);
    if(t===1){
      const m=T2(b,t=>t===2?2:1),i=m[0]&&TD(m[0]),x=m[2]||m[1];
      if(!i||!x)return;
      TP(p,CC([3],TE(i)));
      PM(p,k,i,TD(x),q.ts);
    }else if(t===2||t===3){
      const i=TD(b),j=s.q.findIndex(x=>x.i===i);
      if(j>=0)s.q.splice(j,1);
      YA(p,i);
      o.ev(t===2?'l':'a',i);
    }else if(t===8)VF(k,b,q.ts,1);
    else if(t===32||t===9){const f=FD(b);if(f)o.ev('d',{i:HX(RB(8)),p:k.k,n:k.n,t:q.ts,f});}
  }

  const VE=(i,g,e)=>{VB.delete(i);VX.add(i);if(VX.size>200)VX.delete(VX.values().next().value);g.f(null,e);};
  function VD(i,g,x){
    const l=[];
    while(g.m.size){
      if(!g.m.has(g.q)){if(!x&&g.m.size<5)break;g.q=Math.min(...g.m.keys());}
      l.push(g.m.get(g.q));g.m.delete(g.q++);
    }
    if(l.length)g.f(CC(...l),0);
    if(g.e!==undefined&&(x||g.q>g.e)||x>1)VE(i,g,1);
  }
  function VF(k,y,t,d){
    if(y.length<11||y[10]&128)return;
    const i='v'+k.k+HX(y.subarray(0,8)),q=UN(y,8,2),f=y[10];let g=VB.get(i);
    if(!g){
      if(f&6||VB.size>7||VX.has(i)||f===1&&y[11]!==1)return;
      VB.set(i,g={q:1,m:new Map(),z:0,f:(a,e)=>o.ev('v',{i,p:k.k,n:k.n,t,d,a,e})});
    }
    g.a=Date.now();
    if(f===4)return VE(i,g,2);
    if(f===2&&y.length===17)g.e=UN(y,11,2);
    else if(!f&&q>=g.q&&!g.m.has(q)&&(g.z+=y.length)<4e5){
      const l=[];
      for(let p=11;p+2<y.length;){
        const n=UN(y,p,2),z=n+7;p+=2;
        if(!n||n>8184||p+n>y.length)return;
        l.push(Uint8Array.of(255,241,96,64|z>>11,z>>3&255,(z&7)<<5|31,252),y.subarray(p,p+n));p+=n;
      }
      if(l.length)g.m.set(q,CC(...l));
    }
    VD(i,g);
  }
  const FI=b=>sha256(CC([32],b.subarray(14,22),b.subarray(3,11),YB(b))).subarray(0,16);
  function FP(){
    const n=Date.now();
    VB.forEach((g,i)=>{if(n-g.a>3000)VD(i,g,2);else if(n-g.a>500)VD(i,g,1);});
    G.forEach((g,k)=>{
      if(n-g.t<1500||n-g.q<3000||g.n>6)return;
      g.q=n;
      const P0=7+g.n++%3,f=k.slice(16),h=ML_G([...g.m].map(([j,v])=>G0(sha256(CC([32],UH(k.slice(0,16)),U8(g.s),UH(f),U2(j),U2(g.T),[g.y],v)).subarray(0,16))),P0,400);
      for(const[p,[i]]of NB())LZ(i,ML_E(33,ID,T1([1,[P0],2],[2,U4(h.M),2],[3,h.d,2],[4,[32],2],[6,TE(f),2]),{r:p,l:0,k:sk}));
    });
  }
  async function FR(i,l,s,F,M,w){
    l.j=1;l.r=Date.now()+1500;
    try{
      for(const[t,f,r,b]of[...FS]){
        if(X||!L.has(i))break;
        if(Date.now()-t>3e5||!w.includes(f)||r!==BR&&r!==s||b.length>l.m||F.has(G1(G0(FI(b)),M)))continue;
        const z=b.slice();z[2]=0;z[11]|=16;o.tx(i,z);
        await new Promise(r=>setTimeout(r,25));
      }
    }finally{l.j=0;}
  }

  const OK=p=>p.n||p.l===0&&RQ.get(p.q)>Date.now();
  const KK=l=>{l.w=15e3;if(l.n)l.n=Math.min(l.n,Date.now()+4e3);};
  const PI=p=>HX(sha256(CC([p.t],UH(p.s),U8(p.ts),p.y)).subarray(0,16));
  const SC=i=>{const s=sha256(TE('cheagana:'+i));return{s,w:HX(sha256(s).subarray(0,16))};};
  const SN=()=>{if(o.sv&&!SV&&!X)SV=setTimeout(()=>{SV=0;o.sv(EX());},3000);};
  const EX=()=>JSON.stringify({i:[...I].map(([i,v])=>[v.k,i,v.t,v.x,BS(v.b),v.s,v.u]),a:[...new Set([...I.values()].filter(v=>v.k==='m').map(v=>v.s))].filter(s=>A.has(s)).map(s=>BS(A.get(s))),y:Y,w:[...NS]});
  const DL=i=>{const v=I.get(i);if(!v)return;I.delete(i);if(v.w)WC.delete(v.w);DG^=parseInt(i.slice(0,8),16);DT=Date.now();};
  function AD(k,i,t,x,b,s,w,u){
    const n=Date.now();
    if(I.has(i)||x<=n||x>n+D7+36e5||b.length>6000||k==='c'&&w&&(I.has(w)||WC.has(w)))return false;
    const E=[...I].filter(([,v])=>v.k===k),F=k==='m'?E.filter(([,v])=>v.s===s):[],z=F.length>=LT.m/5?F:E.length>=LT[k]?E:null;
    if(z){const a=z.reduce((a,b)=>b[1].t<a[1].t?b:a);if(a[1].t>=t)return false;DL(a[0]);}
    I.set(i,{k,t,x,b,s,w,u});if(w)WC.set(w,i);
    DG^=parseInt(i.slice(0,8),16);DT=n;SN();
    return true;
  }
  function LZ(i,b){
    const l=L.get(i),r=l&&l.p||BR;
    if(!l)return 0;
    if(b.length<=l.m){o.tx(i,b);return 1;}
    const c=Math.min(l.m-43,469),T=Math.ceil(b.length/c),d=RB(8),ts=UN(b,3,8);
    for(let j=0;j<T;j++){const h=ML_E(32,ID,CC(d,U2(j),U2(T),[b[1]],b.subarray(j*c,j*c+c)),{r,ts,l:0});h[11]|=b[11]&16;o.tx(i,h);}
    return T;
  }
  const IT=(k,b)=>ML_E(113,ID,CC([k],b),{l:0}),CE=(p,v)=>ML_E(4,ID,v,{r:p,k:sk});
  const NB=()=>{const u=new Map();for(const[i,l]of L)if(l.p&&!u.has(l.p)&&P.has(l.p))u.set(l.p,[i,l,P.get(l.p)]);return u;};
  const PU=(k,b,x)=>{const y=L.get(x);for(const[p,[i,,q]]of NB())if(q.c&&!(y&&y.p===p))LZ(i,IT(k,b));};
  const YB=b=>{const p=22+(b[11]&1?8:0);return b.subarray(p,p+UN(b,12,2));};
  const CA=s=>{const a=A.get(s),t=a&&T2(YB(a),()=>1);return!!t&&!!t[202]&&t[202].length===5;};
  function EE(b,x){
    let v;try{v=JSON.parse(TD(b));}catch(e){return false;}
    if(!v||v.kind!==1059||typeof v.content!=='string'||!Array.isArray(v.tags)||!/^[0-9a-f]{128}$/.test(v.sig)||HX(sha256(TE(JSON.stringify([0,v.pubkey,v.created_at,v.kind,v.tags,v.content]))))!==v.id)return false;
    const i=v.id.slice(0,32),t=v.created_at*1000;
    if(I.has(i))return true;
    if(!AD('e',i,t,t+D7,b,''))return false;
    PU(3,b,x);if(x)o.ev('e',{v});
    return true;
  }
  async function NT(k,b,a){
    if(X)return;
    if(k==='c')return EN(b,0,1);
    if(k==='t')return TS(b,0,1);
    const g=await ML_D(a),p=await ML_D(b),n=Date.now();
    if(!g||!p||g.t!==1||p.t!==2||p.r&&p.r!==BR||g.s!==p.s||!p.g||!p.y.length||p.ts>n+6e5||p.ts<n-D7)return;
    const i=PI(p),v=I.get(i);
    if(v){if(!v.u){v.u=1;SN();}return;}
    if(p.s===ID)return;
    g.n=p.n=1;
    if(!AN(g)||!ML_V(p,P.get(p.s).s))return;
    const q=P.get(p.s),c=b.slice(0,p.e+64);c[2]=7;c[11]&=239;
    if(AD('m',i,p.ts,p.ts+D7,c,p.s,'',1))o.ev('m',{i:p.t+p.s+p.ts+HX(sha256(p.y).subarray(0,8)),p:q.k,n:q.n,x:TD(p.y),t:p.ts,r:n-p.ts<6e5?1:0,w:1});
  }
  function TS(b,x,u){
    const s=b.slice(0,32),w=HX(sha256(s).subarray(0,16)),e=UN(b,32,8);
    if(I.has(w))return;
    if(WC.has(w))DL(WC.get(w));
    if(!AD('t',w,e-D7,e,b.slice(0,40),'','',u))return;
    for(const y of Y)if(y.me&&!y.s&&SC(y.i).w===w){y.s=1;const q=SS(ML_I(y.p)).q,j=q.findIndex(z=>z.i===y.i);if(j>=0)q.splice(j,1);o.ev('a',y.i);}
    PU(2,b,x);
  }
  const TT=(i,t)=>TS(CC(SC(i).s,U8(Math.min(t+D7,Date.now()+D7))));
  function YA(p,i){const y=Y.find(y=>y.me&&y.i===i);if(!y||y.s||ML_I(y.p)!==p)return;y.s=1;SN();if(y.v)TT(i,y.t);}
  function RE(p){
    const l=SS(p).q;
    for(const y of Y)if(y.me&&!y.s&&ML_I(y.p)===p&&!l.some(q=>q.i===y.i))l.push({i:y.i,f:false,c:0,e:0,o:y.t,y:CC([1],T1([0,TE(y.i)],TE(y.x).length>255?[2,TE(y.x),2]:[1,TE(y.x)]))});
  }
  const YP=y=>{Y.push(y);if(Y.length>500)Y.shift();SN();};
  function PM(p,k,i,x,t){
    if(U.has(p+i))return;
    U.add(p+i);if(U.size>2000)U.delete(U.values().next().value);
    if(/^\[(UN)?FAVORITED\]/.test(x))return;
    YP({p:k.k,n:k.n,i,x,t});
    o.ev('d',{i,p:k.k,n:k.n,x,t,r:1});
  }
  function SE(p,q){
    const y=Y.find(y=>y.me&&y.i===q.i);
    if(!y||y.v||y.s)return;
    const r=UH(y.p),e={g:ML_T(r,Math.floor(Date.now()/D1)),x:y.t+D7,c:ML_S(nk,nP,r,q.y),w:UH(SC(q.i).w)},b=ML_B(e);
    y.v=1;EN(b);
    let n=0;for(const[d,[i,,z]]of NB())if(!z.c&&n++<3)LZ(i,CE(d,ML_B({...e,w:null,n:4,x:Math.min(e.x,Date.now()+D1)})));
  }
  const MT=()=>{const d=Math.floor(Date.now()/D1);if(TD0[0]!==d)TD0=[d,new Set(Array.from({length:9},(_,j)=>HX(ML_T(nP,d+1-j))))];return TD0[1];};
  function EN(b,x,u){
    const e=ML_R(b);
    if(!e||e.x<=Date.now()||e.w&&I.has(e.w))return;
    if(!e.k&&MT().has(e.g))try{
      const{k,p}=ML_U(nk,nP,e.c),t=T2(p.subarray(1),t=>t===2?2:1),i=t[0]&&TD(t[0]),v=t[2]||t[1],d=ML_I(HX(k));
      if(p[0]===1&&i&&v){
        const q=P.get(d);
        PM(d,{k:HX(k),n:q?q.n:'anon'},i,TD(v),Math.min(Date.now(),e.x-(e.w?D7:D1)));
        if(e.w&&SC(i).w===e.w)TS(CC(SC(i).s,U8(e.x)));
      }
      return;
    }catch(_){}
    const i=HX(sha256(CC(UH(e.g),U8(e.x),e.c)).subarray(0,16));
    if(AD('c',i,e.x-D7,e.x,b.slice(),e.g,e.w,u)){PU(1,b,x);for(const p of P.keys())if(ON(p))HO(p);}
  }
  function GT(p,q){
    const d=Math.floor(Date.now()/D1);let z=TG.get(p);
    if(!z||z[0]!==d){if(TG.size>300)TG.clear();TG.set(p,z=[d,new Set(Array.from({length:9},(_,j)=>HX(ML_T(UH(q.k),d+1-j)))),new Map()]);}
    return z;
  }
  function HO(p){
    const q=P.get(p);
    if(!q||q.c&&[...L.values()].some(l=>l.p===p)||![...I.values()].some(v=>v.k==='c'))return;
    const z=GT(p,q),d=z[0];
    for(const[i,v]of I)if(v.k==='c'&&z[1].has(v.s)&&!(z[2].get(i)>Date.now()-6e5)){
      z[2].set(i,Date.now());
      const e=ML_R(v.b);
      TF(CE(p,ML_B({g:ML_T(UH(q.k),d),x:e.x,c:e.c,k:e.k,w:e.w?UH(e.w):null})),p,p);
    }
  }
  function SY(){
    const n=Date.now();
    for(const[p,[i,l,q]]of NB()){
      if(l.n>n||l.j||q.c&&q.d===(DG>>>0))continue;
      if(q.c&&q.a<DT&&l.z&&n-l.z<6e4)continue;
      if(q.c&&l.d!==q.d){l.d=q.d;l.w=15e3;}
      l.z=n;
      const c=q.c,P0=c?7+(l.k=((l.k||0)+1)%3):7,E=[...I].filter(([,v])=>c||v.k==='m'&&v.t>n-H6).sort((a,b)=>b[1].t-a[1].t);
      const H=E.map(([i])=>G0(UH(i)));
      if(!c)for(const a of A.values())if(n-UN(a,3,8)<6e4)H.unshift(G0(sha256(CC([1],a.subarray(14,22),a.subarray(3,11),a.subarray(22,22+UN(a,12,2)))).subarray(0,16)));
      const g=ML_G(H,P0,c?8000:400);
      RQ.set(i,n+45e3);
      LZ(i,ML_E(33,ID,T1([1,[P0],2],[2,U4(g.M),2],[3,g.d,2],[4,[3],2],...(c?[[81,[1],2]]:[[5,U8(g.n<H.length&&g.n&&E[g.n-1]?E[g.n-1][1].t:n-H6),2]])),{r:p,l:0,k:sk}));
      l.n=n+l.w;l.w=Math.min(l.w*2,6e5);
    }
  }
  async function RS(i,p,q){
    const l=L.get(i),t=T2(p.y,()=>2),n=Date.now();
    if(!l||l.p!==p.s||l.j||!t[1]||!t[2]||!t[3]||t[2].length!==4||l.r>n)return;
    const P0=t[1][0],M=UN(t[2],0,4),c=q.c&&!!t[81],s=t[5]&&t[5].length===8?UN(t[5],0,8):0;
    if(P0<1||P0>32||M<1||t[3].length>(c?8000:1024))return;
    if(t[6]&&t[4]&&t[4][0]&32)return FR(i,l,p.s,ML_H(P0,M,t[3]),M,TD(t[6]).split(',').slice(0,60));
    if(t[4]&&!(t[4][0]&2))return;
    l.j=1;l.r=n+4000;
    try{
      const F=ML_H(P0,M,t[3]),g=c&&new Set(Array.from({length:9},(_,j)=>HX(ML_T(UH(q.k),Math.floor(n/D1)+1-j)))),W=v=>v.k==='c'?g.has(v.s)?0:2:v.k==='m'?3:1;
      let E=[...I].filter(([j,v])=>(c||v.k==='m'&&v.t>=Math.max(s,n-H6))&&!F.has(G1(G0(UH(j)),M)));
      E=c?E.sort((a,b)=>W(a[1])-W(b[1])||b[1].t-a[1].t).slice(0,400):E.sort((a,b)=>a[1].t-b[1].t).slice(-100);
      const u=new Set(),Q=async b=>{await new Promise(r=>setTimeout(r,25*LZ(i,b)));},RF=b=>{const z=b.slice();z[2]=0;z[11]|=16;return z;};
      for(const[,v]of E){
        if(X||!L.has(i))break;
        if(v.k!=='m'){await Q(IT({c:1,t:2,e:3}[v.k],v.b));continue;}
        const a=!u.has(v.s)&&A.get(v.s);
        if(a&&(c||n-UN(a,3,8)<6e4)){u.add(v.s);await Q(RF(a));}
        await Q(RF(v.b));
        if(v.s===ID)o.ev('a',2+ID+v.t+HX(sha256((await ML_D(v.b)).y).subarray(0,8)));
      }
    }finally{l.j=0;}
  }

  async function RX(i,b,z){
    const p=await ML_D(b);if(p)p.q=i;
    if(!p||p.s===ID||X)return;
    const l=p.l===7&&(!z||z===7)&&L.get(i),h=p.t+p.s+p.ts+HX(sha256(p.y).subarray(0,8)),bc=!p.r||p.r===BR,q=P.get(p.s);
    if(V.has(h)){if(p.t===1&&l&&q&&!l.p)l.p=p.s;return;}
    const K=L.get(i);
    if(p.t===113){if(p.l===0&&K&&K.p===p.s&&q&&q.c&&p.y.length<6002){V.set(h,Date.now());const g=DG;if(p.y[0]===1)EN(p.y.slice(1),i);else if(p.y[0]===2&&p.y.length===41)TS(p.y.slice(1),i);else if(p.y[0]===3)EE(p.y.slice(1),i);if(g!==DG)KK(K);if(RQ.has(i))RQ.set(i,Math.max(RQ.get(i),Date.now()+3e4));}return;}
    if(p.t===1){if(!AN(p,l))return;}
    else if([2,3,34,41].includes(p.t)&&(!q||!p.g||(OK(p)?p.ts>Date.now()+6e5||p.ts<Date.now()-D7:Math.abs(Date.now()-p.ts)>6e5)||!ML_V(p,q.s)))return;
    if(p.t===2&&bc&&I.has(PI(p))){V.set(h,Date.now());return;}
    const ok=OK(p);if(ok){RQ.set(i,Math.max(RQ.get(i),Date.now()+3e4));if(K)KK(K);}
    V.set(h,Date.now());
    if(q&&!ok)q.t=p.t===3?0:Date.now();
    if(p.t===3)o.ev('p');
    else if(p.t===2&&bc){
      const c=b.slice(0,p.e+64);c[2]=7;c[11]&=239;
      AD('m',PI(p),p.ts,p.ts+D7,c,p.s);
      const x=TD(p.y);o.ev('m',{i:h,p:q.k,n:q.n,x,t:p.ts,r:1,z:ML_Z(p.s,p.ts,x),y:p.s});
    }else if(p.t===33&&(bc||p.r===ID)&&p.l===0&&q&&ML_V(p,q.s))RS(i,p,q).catch(()=>{});
    else if(p.t===4&&p.r===ID)EN(p.y.slice(),i);
    else if(p.t===34&&(bc||p.r===ID)){const f=FD(p.y);if(f)o.ev(bc?'m':'d',{i:h,p:q.k,n:q.n,t:p.ts,f});}
    else if(p.t===41&&bc)VF(q,p.y,p.ts,0);
    else if(p.t===16&&p.r===ID&&q)HK(p.s,p.y);
    else if(p.t===17&&p.r===ID)NX(p.s,p);
    else if(p.t===32&&(bc||p.r===ID)&&p.y.length>13){
      const j=HX(p.y.subarray(0,8)),n=UN(p.y,8,2),T=UN(p.y,10,2);
      let g=G.get(p.s+j);
      if(!g&&T&&T<=MX&&G.size<32)G.set(p.s+j,g={T,m:new Map(),s:p.ts,y:p.y[12],q:0,n:0});
      if(g&&g.T===T&&n<T){
        g.t=Date.now();g.m.set(n,p.y.slice(13));
        if(g.m.size===T){G.delete(p.s+j);await RX(i,CC(...Array.from({length:T},(_,k)=>g.m.get(k))),p.l||1);}
      }
    }
    if(z||p.l<2||p.r===ID||p.t===33||p.f&16)return;
    const N=[...P.keys()].filter(ON).length;
    if(p.l<5&&N>10&&Math.random()>(N>100?.4:N>50?.55:N>30?.7:.85))return;
    const c=b.slice();c[2]--;
    setTimeout(()=>{if(!X)TL(c,i);},8+Math.random()*18);
  }

  if(o.d)Q=Q.then(async()=>{
    const d=JSON.parse(o.d);
    for(const a of d.a){
      const b=SB(a),p=await ML_D(b),t=p&&T2(p.y,()=>1);
      if(!t||!t[1]||!t[2]||!t[3])continue;
      A.set(p.s,b);if(p.s!==ID&&!P.has(p.s))P.set(p.s,{k:HX(t[2]),s:t[3].slice(),n:TD(t[1]).trim().slice(0,24)||'anon',t:0,c:0});
    }
    for(const s of d.w||[])NS.add(s);
    for(const[k,i,t,x,b,s,u]of d.i){const y=SB(b);AD(k,i,t,x,y,s,k==='c'?ML_R(y).w:'',u);}
    for(const y of d.y)if(Date.now()-y.t<D7){Y.push(y);if(!y.me)U.add(ML_I(y.p)+y.i);}
  }).catch(()=>{});
  let TK=0;
  const TV=setInterval(FP,500);
  const TI=setInterval(()=>{
    const n=Date.now();
    V.forEach((t,k)=>{if(n-t>6e5||V.size>1e4)V.delete(k);});
    G.forEach((g,k)=>{if(n-g.t>3e4)G.delete(k);});
    S.forEach((s,p)=>{if(!P.has(p)&&!s.q.length)return S.delete(p);FL(p);for(const q of s.q)if(!q.f&&(!ON(p)||n-q.o>12e3))SE(p,q);});
    I.forEach((v,i)=>{if(v.x<=n){DL(i);SN();}});
    for(let j=Y.length;j--;)if(n-Y[j].t>D7){Y.splice(j,1);SN();}
    SY();
    if(!(++TK%5)){AS();o.ev('p');}
  },4000);
  return{
    ID,KX,
    up(i,m){L.set(i,{m:Math.min(512,m-3),p:null});AT=0;setTimeout(AS,250);},
    dn(i){L.delete(i);o.ev('p');},
    rx(i,b){if(QN>2e3)return;QN++;Q=Q.then(()=>RX(i,b)).catch(()=>{}).then(()=>{QN--;});},
    pr:()=>[...P].filter(([p])=>ON(p)).map(([p,q])=>({k:q.k,n:q.n,d:[...L.values()].some(l=>l.p===p)})),
    on:k=>ON(ML_I(k)),
    ln:()=>L.size,
    mx:()=>256*(LM()-43)-600,
    async pub(x,f){
      const y=f?ML_F(f.n,f.m,f.b):TE(x),t=f?34:2,ts=Date.now(),b=ML_E(t,ID,y,{r:BR,k:sk,ts,v:f?2:1});
      if(!f){if(!A.has(ID))A.set(ID,ML_E(1,ID,ML_A(o.n(),nP,sP,CP,CC([1],U4(DG>>>0))),{k:sk}));AD('m',PI({t,s:ID,ts,y}),ts,ts+D7,b.slice(),ID);}
      return{i:t+ID+ts+HX(sha256(y).subarray(0,8)),t:ts,z:f?'':ML_Z(ID,ts,x),e:TF(b,BR)};
    },
    prv(k,x,f,i){
      const p=ML_I(k);
      const q={i,f:!!f,c:0,e:0,o:Date.now(),y:f?CC([32],ML_F(f.n,f.m,f.b)):CC([1],T1([0,TE(i)],TE(x).length>255?[2,TE(x),2]:[1,TE(x)]))};
      SS(p).q.push(q);
      if(!f){YP({me:1,p:k,i,x,t:q.o,s:0});if(!ON(p)||!L.size)SE(p,q);}
      FL(p);
      return i;
    },
    rd(k,i){const p=ML_I(k),s=S.get(p);if(s&&s.a&&ON(p)&&L.size)TP(p,CC([2],TE(i)));},
    hist:()=>Q=Q.then(async()=>{
      for(const[,v]of[...I]){
        if(v.k==='e')o.ev('e',{v:JSON.parse(TD(v.b)),u:v.u?0:1});
        if(v.k!=='m')continue;
        const p=await ML_D(v.b),q=v.s===ID?{k:KX,n:o.n()}:P.get(v.s);
        if(p&&q){const x=TD(p.y);o.ev('m',{i:p.t+p.s+p.ts+HX(sha256(p.y).subarray(0,8)),p:q.k,n:q.n,x,t:p.ts,me:v.s===ID,z:ML_Z(p.s,p.ts,x),y:p.s});}
      }
      for(const y of Y)o.ev('d',{i:y.i,p:y.p,n:y.n||'anon',x:y.x,t:y.t,me:!!y.me,s:y.me&&!y.s?0:1});
    }).catch(()=>{}),
    it:()=>I,
    ca:CA,
    an:s=>A.get(s),
    nt(k,b,a){Q=Q.then(()=>NT(k,b,a)).catch(()=>{});},
    evt:v=>EE(TE(JSON.stringify(v))),
    ok(i){const v=I.get(i);if(!v||v.u)return;v.u=1;SN();if(v.s===ID)o.ev('a',2+ID+v.t+HX(sha256(YB(v.b)).subarray(0,8)));},
    tg(){
      const r=new Set(MT());
      for(const[p,q]of P)if(ON(p)&&r.size<153)for(const g of GT(p,q)[1])r.add(g);
      for(const y of Y.filter(y=>y.me&&!y.s&&y.v).slice(-100))r.add(SC(y.i).w);
      for(const v of[...I.values()].filter(v=>v.w).slice(-150))r.add(v.w);
      return[...r].sort();
    },
    num(){const r={m:0,c:0,t:0,e:0,d:DG>>>0};for(const v of I.values())r[v.k]++;return r;},
    fin(){if(SV)clearTimeout(SV);if(o.sv)o.sv(EX());TL(ML_E(3,ID,Z0,{k:sk}));X=1;clearInterval(TI);clearInterval(TV);}
  };
}

export function ML2(o){
  const{M,N,P,PV}=o,TG=(v,k)=>(v.tags.find(t=>t[0]===k)||[])[1],S0=SL_NW,ZZ=t=>new Promise(r=>setTimeout(r,t));
  const W=new Map(),VT=new Set(),HI=new Map(),PN=new Map();
  let Z=null,R=[],X=0,B=0,F='',F0=0,VS=1,PT=0,H0=0,HN=0;
  const VV=v=>{if(X||VT.has(v.id))return false;VT.add(v.id);if(VT.size>5000)VT.clear();return true;};
  const ZS=(k,t,c)=>N.finalizeEvent({kind:k,created_at:S0(),tags:[['r',Z.c],...t,['client','cheagana.com']],content:c},sha256(CC(TE('cheagana:zona:'+Z.c),o.sk)));
  const IN=v=>{
    if(v.kind!==1401||v.content.length>24000||!VV(v))return;
    try{
      const[a,c]=v.content.split('.');
      if(!c){const b=SB(a);return M.nt(b.length===40?'t':'c',b);}
      if(Date.now()-H0>36e5){H0=Date.now();HN=0;}
      if(++HN<800)M.nt('m',SB(c),SB(a));
    }catch(e){}
  };
  const EV=(i,v)=>v.k==='e'?JSON.parse(TD(v.b)):N.finalizeEvent({
    kind:1401,created_at:Math.min(S0(),v.k==='c'&&!v.w?(S0()/21600|0)*21600:v.t/1e3|0),
    tags:[...(v.k==='m'?[['r',Z.c]]:[]),['x',v.k==='c'?v.s:i],['expiration',String(v.x/1e3|0)]],
    content:(v.k==='m'?BS(M.an(v.s))+'.':'')+BS(v.b)
  },sha256(TE('cheagana:red'+i)));
  async function UP(){
    if(X||B||!PV.some(P.o))return;
    B=1;
    try{
      const n=Date.now(),L=[],q=new Map();
      for(const[i,v]of M.it()){
        if(v.u||W.get(i)>n||v.k==='m'&&!Z)continue;
        if(v.k==='m'&&!W.has(i)&&v.s!==M.ID){W.set(i,M.ca(v.s)?n+Math.random()*8e3:1/0);continue;}
        L.push([i,v]);
        if(v.k==='m'&&(v.s!==M.ID||n-v.t>3e4))q.set(i,BS(v.b));
        if(L.length>39)break;
      }
      if(q.size){
        P.s('red-q',PV,()=>[{kinds:[1401],'#x':[...q.keys()]}],e=>{const i=TG(e,'x');if(q.has(i)&&e.content.split('.')[1]===q.get(i))M.ok(i);});
        await ZZ(4000);P.x('red-q');
      }
      for(const[i,v]of L){
        if(X)return;
        if(v.u||v.k==='m'&&!Z)continue;
        W.set(i,Date.now()+6e4);
        const e=EV(i,v);
        if(v.k==='e'&&!N.verifyEvent(e)){v.u=1;continue;}
        P.p(e,PV,s=>{if(s===1)M.ok(i);});
        await ZZ(120);
      }
    }finally{B=0;}
  }
  const LI=v=>{
    const a=S0()-v.created_at,x=v.content;
    if(!Z||a>900||a<-900||!Z.n.includes(TG(v,'r'))||x.length>16000||!VV(v)||!N.verifyEvent(v)||v.pubkey===N.getPublicKey(sha256(CC(TE('cheagana:zona:'+TG(v,'r')),o.sk))))return;
    if(PN.size<500)PN.set(v.pubkey,Date.now());
    o.pn();
    if(v.kind!==20000||TG(v,'client')==='cheagana.com'||!x.trim())return;
    const m=v.tags.find(t=>t[0]==='m'),h=m&&/^[0-9a-f]{16}$/i.test(m[2])&&/^\d{13}$/.test(m[3])?2+m[2].toLowerCase()+m[3]+HX(sha256(TE(x)).subarray(0,8)):'';
    if(h){if(o.has(h))return;HI.set(h,[...(HI.get(h)||[]),v.id]);}
    o.m({i:v.id,p:v.pubkey,n:TG(v,'n')||'anon',x,t:v.created_at*1000,r:1,w:2,...(h?{z:ML_Z(m[2].toLowerCase(),m[3],x),y:m[2].toLowerCase()}:{})});
  };
  const PR=()=>{if(Z&&VS&&R.length&&Date.now()-PT>24e4){PT=Date.now();P.p(ZS(20001,[],''),R,()=>{});}};
  async function LV(){
    const z=Z;
    if(!z||!VS)return P.x('red-v');
    R=await o.zr(z.c);
    if(X||Z!==z||!VS)return;
    P.s('red-v',R,()=>[{kinds:[20000,20001],'#r':z.n,since:S0()-900,limit:200}],LI);
    PR();
  }
  const TI=()=>{
    const k=M.tg().join();
    if(k!==F&&Date.now()-F0>2e4){F=k;F0=Date.now();P.s('red-x',PV,()=>[{kinds:[1401],'#x':M.tg(),limit:500}],IN);}
    PN.forEach((t,p)=>{if(Date.now()-t>6e5)PN.delete(p);});
    PR();UP().catch(()=>{});
  },T=setInterval(TI,3000);
  TI();
  return{
    z(c,n){
      if((Z&&Z.c)===c)return;
      Z=c?{c,n}:null;PT=0;PN.clear();
      if(Z)P.s('red-r',PV,()=>[{kinds:[1401],'#r':Z.n,since:S0()-604800,limit:300}],IN);else P.x('red-r');
      LV();o.pn();
    },
    v(a){if(VS!==a){VS=a;LV();}},
    n:()=>Z?PN.size:-1,
    hi(h){const l=HI.get(h)||[];HI.delete(h);return l;},
    async tx(x,r){
      if(!Z)return;
      const t=r.t,s=HX(sha256(TE(M.ID+'|'+t+'|'+x.trim())).subarray(0,16)),e=ZS(20000,[['n',o.n()],['m',s,M.ID,String(t)]],x),l=R.length?R:await o.zr(Z.c);
      P.p(e,l,()=>{});
    },
    fin(){X=1;clearInterval(T);['red-x','red-r','red-v','red-q'].forEach(P.x);}
  };
}
