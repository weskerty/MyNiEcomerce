import{x25519,ed25519,chacha20poly1305,sha256,hmac}from'./Noble/noble.mjs';
const TE=s=>new TextEncoder().encode(s),TD=b=>new TextDecoder().decode(b);
const HX=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join(''),UH=h=>Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16));
const RB=n=>crypto.getRandomValues(new Uint8Array(n));
const CC=(...l)=>{const r=new Uint8Array(l.reduce((n,x)=>n+x.length,0));let p=0;for(const x of l){r.set(x,p);p+=x.length;}return r;};
const U2=n=>[n>>8&255,n&255],U4=n=>[n>>>24,n>>>16&255,n>>>8&255,n&255],UN=(b,p,k)=>{let r=0;for(let j=0;j<k;j++)r=r*256+b[p+j];return r;};
const BR='f'.repeat(16),Z0=new Uint8Array(0),MX=1200;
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
  return{t:b[1],l:b[2],ts:UN(b,3,8),s:HX(b.subarray(s,s+8)),r,y,g:f&2?b.slice(e,e+64):null,b,e};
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
export const ML_A=(n,k,g,c)=>T1([1,TE(n)],[2,k],[3,g],...(c?[[5,c]]:[]));

export function ML1(o){
  const sd=s=>sha256(CC(TE('cheagana:'+s),UH(o.k))),nk=sd('noise'),nP=x25519.getPublicKey(nk),sk=sd('firma'),sP=ed25519.getPublicKey(sk),KX=HX(nP),ID=ML_I(KX);
  const P=new Map(),L=new Map(),S=new Map(),V=new Map(),G=new Map(),U=new Set();
  const LM=()=>Math.min(512,...[...L.values()].map(l=>l.m).filter(m=>m>99)),CP=[0,1];
  let Q=Promise.resolve(),TQ=Promise.resolve(),AT=0,X=0;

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
        n=TL(ML_E(32,ID,CC(i,U2(j),U2(T),[f[1]],f.subarray(j*c,j*c+c)),{r:r||BR,ts,l:f[2]}),null,d);
        if(!n)break;
        await new Promise(r=>setTimeout(r,25));
      }
      return n;
    });
  }
  const AS=()=>{
    if(Date.now()-AT<900||!L.size)return;
    AT=Date.now();
    TF(ML_E(1,ID,ML_A(o.n(),nP,sP,CP),{k:sk}));
  };
  const ON=p=>{const q=P.get(p);return!!q&&Date.now()-q.t<180000;};

  function AN(p,l){
    const t=T2(p.y,()=>1);
    if(!t[1]||!t[2]||!t[3]||t[2].length!==32||t[3].length!==32||!p.g||HX(sha256(t[2]).subarray(0,8))!==p.s||Math.abs(Date.now()-p.ts)>6e5)return false;
    const q=P.get(p.s),s=t[3].slice();
    if(q&&HX(q.s)!==HX(s)||!ML_V(p,s))return false;
    const n=TD(t[1]).trim().slice(0,24)||'anon',w=!ON(p.s);
    if(!q&&P.size>500)P.delete(P.keys().next().value);
    P.set(p.s,{k:HX(t[2]),s,n,t:Date.now()});
    if(l)l.p=p.s;
    if(w&&(l||P.size<20))setTimeout(AS,300+Math.random()*700);
    if(w||q.n!==n)o.ev('p');
    FL(p.s);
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
      if(q.c>2){s.q.splice(s.q.indexOf(q),1);o.ev('x',q.i);continue;}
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
      if(U.has(p+i))return;
      U.add(p+i);if(U.size>2000)U.delete(U.values().next().value);
      const z=TD(x);
      if(!/^\[(UN)?FAVORITED\]/.test(z))o.ev('d',{i,p:k.k,n:k.n,x:z,t:q.ts});
    }else if(t===2||t===3){
      const i=TD(b),j=s.q.findIndex(x=>x.i===i);
      if(j>=0)s.q.splice(j,1);
      o.ev('a',i);
    }else if(t===32||t===9){const f=FD(b);if(f)o.ev('d',{i:HX(RB(8)),p:k.k,n:k.n,t:q.ts,f});}
  }

  async function RX(i,b,z){
    const p=await ML_D(b);
    if(!p||p.s===ID||X)return;
    const l=p.l===7&&(!z||z===7)&&L.get(i),h=p.t+p.s+p.ts+HX(sha256(p.y).subarray(0,8)),bc=!p.r||p.r===BR,q=P.get(p.s);
    if(V.has(h)){if(p.t===1&&l&&q&&!l.p)l.p=p.s;return;}
    if(p.t===1){if(!AN(p,l))return;}
    else if([2,3,34,41].includes(p.t)&&(!q||!p.g||Math.abs(Date.now()-p.ts)>6e5||!ML_V(p,q.s)))return;
    V.set(h,Date.now());
    if(q)q.t=p.t===3?0:Date.now();
    if(p.t===3)o.ev('p');
    else if(p.t===2&&bc)o.ev('m',{i:h,p:q.k,n:q.n,x:TD(p.y),t:p.ts});
    else if(p.t===34&&(bc||p.r===ID)){const f=FD(p.y);if(f)o.ev(bc?'m':'d',{i:h,p:q.k,n:q.n,t:p.ts,f});}
    else if(p.t===16&&p.r===ID)HK(p.s,p.y);
    else if(p.t===17&&p.r===ID)NX(p.s,p);
    else if(p.t===32&&(bc||p.r===ID)&&p.y.length>13){
      const j=HX(p.y.subarray(0,8)),n=UN(p.y,8,2),T=UN(p.y,10,2);
      let g=G.get(p.s+j);
      if(!g&&T&&T<=MX&&G.size<32)G.set(p.s+j,g={T,m:new Map()});
      if(g&&g.T===T&&n<T){
        g.t=Date.now();g.m.set(n,p.y.slice(13));
        if(g.m.size===T){G.delete(p.s+j);await RX(i,CC(...Array.from({length:T},(_,k)=>g.m.get(k))),p.l);}
      }
    }
    if(z||p.l<2||p.r===ID||p.t===33)return;
    const N=[...P.keys()].filter(ON).length;
    if(p.l<5&&N>10&&Math.random()>(N>100?.4:N>50?.55:N>30?.7:.85))return;
    const c=b.slice();c[2]--;
    setTimeout(()=>{if(!X)TL(c,i);},8+Math.random()*18);
  }

  let TK=0;
  const TI=setInterval(()=>{
    const n=Date.now();
    V.forEach((t,k)=>{if(n-t>6e5||V.size>1e4)V.delete(k);});
    G.forEach((g,k)=>{if(n-g.t>3e4)G.delete(k);});
    S.forEach((s,p)=>FL(p));
    if(!(++TK%5)){AS();o.ev('p');}
  },4000);
  return{
    ID,KX,
    up(i,m){L.set(i,{m:Math.min(512,m-3),p:null});AT=0;setTimeout(AS,250);},
    dn(i){L.delete(i);o.ev('p');},
    rx(i,b){Q=Q.then(()=>RX(i,b)).catch(()=>{});},
    pr:()=>[...P].filter(([p])=>ON(p)).map(([p,q])=>({k:q.k,n:q.n,d:[...L.values()].some(l=>l.p===p)})),
    on:k=>ON(ML_I(k)),
    ln:()=>L.size,
    mx:()=>256*(LM()-43)-600,
    async pub(x,f){
      const y=f?ML_F(f.n,f.m,f.b):TE(x),t=f?34:2,ts=Date.now(),b=ML_E(t,ID,y,{r:BR,k:sk,ts,v:f?2:1});
      return{i:t+ID+ts+HX(sha256(y).subarray(0,8)),t:ts,e:TF(b,BR)};
    },
    prv(k,x,f){
      const p=ML_I(k),i=crypto.randomUUID().toUpperCase();
      SS(p).q.push({i,f:!!f,c:0,e:0,y:f?CC([32],ML_F(f.n,f.m,f.b)):CC([1],T1([0,TE(i)],TE(x).length>255?[2,TE(x),2]:[1,TE(x)]))});
      FL(p);
      return i;
    },
    fin(){TL(ML_E(3,ID,Z0,{k:sk}));X=1;clearInterval(TI);}
  };
}
