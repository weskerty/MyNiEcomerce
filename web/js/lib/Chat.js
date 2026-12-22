import{SL_W1,SL_NW,SL_MS}from'./Salas.js';
import{secp256k1,xchacha20poly1305,hkdf,sha256}from'./Noble/noble.mjs';
export const NW=SL_NW,MS0=SL_MS,TE=s=>new TextEncoder().encode(s),TD=b=>new TextDecoder().decode(b),RB=n=>crypto.getRandomValues(new Uint8Array(n));
export const HX=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join(''),UH=h=>Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16));
export const B64=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s);},U64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export const B6=b=>B64(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),U6=s=>U64(s.replace(/-/g,'+').replace(/_/g,'/'));
export const TG=(v,k)=>(v.tags.find(t=>t[0]===k)||[])[1],IH=/^[0-9a-f]{64}$/,cut=(v,n)=>String(v==null?'':v).slice(0,n||4000);
export const PV1=c=>c.k==='p'||c.k==='m',CT0=/^(\[(UN)?FAVORITED\]|verify:)/,RX1=/^\s*\[react:([^:\]]{1,16}):([^\]]{1,24})\]\s*$/;
export const MV5=u=>MUP2.test(u)||!!MUP5(u);
export const NF1=n=>cut(n||'archivo',120).replace(/[\\/\x00-\x1f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'_');
export function MF1(v,u){
  const s=TG(v,'sticker')||'',h=/^[0-9a-f]{64}\.(webp|avif)$/.test(s)?s:'',x=h?h.slice(0,64):TG(v,'x')||'';
  return{u,n:NF1(TG(v,'name')),s:+TG(v,'size')||0,m:cut(TG(v,'file-type'),80),k:TG(v,'decryption-key'),v:TG(v,'decryption-nonce'),h,x:/^([0-9a-f]{64}|[0-9a-f]{40})$/.test(x)?x:''};
}
export function QP1(m){
  const r=/^> @([^\n]+?): ([^\n]*\S[^\n]*)\n\s*(\S[^]*)$/.exec(m.x);
  if(r){m.k=[r[1].trim(),r[2].trim()];m.x=r[3];}
  return m;
}
export function ME1(v,PK){
  const m=QP1({i:v.id,p:v.pubkey,n:cut(TG(v,'n'),24).trim()||'anon',t:Math.min(v.created_at,NW())+(+TG(v,'ms')||0)%1000/1000,x:cut(v.content),q:TG(v,'e'),a:TG(v,'ia')?1:0,me:v.pubkey===PK,s:1}),u=m.x.trim();
  const l=(u.match(/https:\/\/[^\s"'<>]+/g)||[]).find(MV5)||'',b=/^\[bitchat-media:v1:([\w-]+)\]$/.exec(u),w=/^https:\/\/[^\s"'<>]+$/.test(u);
  if(v.kind===15&&(w||TG(v,'x')))m.f=MF1(v,w?u:'');
  else if(v.kind===20000&&TG(v,'x')&&TG(v,'file-type'))m.f=MF1(v,l);
  else if(b)try{
    const j=JSON.parse(TD(U6(b[1])));
    if(j.v===1&&/^https:\/\/[^\s"'<>]+$/.test(j.u)&&IH.test(j.p))m.f={u:j.u,n:NF1(j.n),s:+j.s||0,m:cut(j.m,80),k:HX(U6(j.k)),v:'',h:'',x:j.p,bm:1};
  }catch(e){}
  else if(l&&l===u){
    const e=u.split('.').pop().toLowerCase(),T={webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',avif:'image/avif',mp4:'video/mp4',webm:'video/webm',mp3:'audio/mpeg',ogg:'audio/ogg',opus:'audio/ogg',m4a:'audio/mp4'};
    m.f={u,n:u.split('/').pop(),s:0,m:T[e]||'',h:'',x:''};
  }
  if(m.f)m.x='';
  return m;
}
export const KY1=m=>(m.z||m.i).slice(0,8).toLowerCase();
export const AX1=(m,k)=>{
  if(m.f||!m.x.startsWith('* ')||!m.x.endsWith(' *'))return null;
  const t=m.x.slice(2,-2),h=/^(?:🫂 )?(.+?) hugs (.{1,40})$/u.exec(t)||/^(.+?) gives (.{1,40}) a warm hug 🫂$/u.exec(t),s=/^(?:🐟 )?(.+?) slaps (.{1,40}) around a bit with a large trout(?: 🐟)?$/u.exec(t),r=h||s;
  if(/^.{1,50} took a screenshot$/u.test(t))return['📸 Hizo una captura de pantalla',''];
  if(!r)return null;
  const y=r[2]==='you',n=r[2].replace(/#[0-9a-f]{4}$/i,'');
  return[h?'🫂 '+(y?m.me?'Un abrazo':'Te abraza':'Abraza a '+n):'🐟 '+(y?m.me?'Un truchazo':'Te da un truchazo':'Le da un truchazo a '+n),y?m.me?'':k:n];
};
export const PM=m=>m.h?'Mensaje borrado':m.f?(m.f.h?'🏷️ sticker':'📎 '+m.f.n):(AX1(m)||[m.x])[0];
export const MN1=(m,k)=>!!k&&(AX1(m,k)?AX1(m,k)[1]===k:((m.k?'@'+m.k[0]+' ':'')+m.x).toLowerCase().includes('@'+k.toLowerCase()));
export function RD0(N,c,v){
  let e;try{e=JSON.parse(N.dec(v.content,c.q));}catch(x){return null;}
  return e&&Array.isArray(e.tags)&&TG(e,'p')===c.p&&N.verifyEvent(e)?e:null;
}
export const WR1=(N,k,p,j,q,x)=>SL_W1(N,k,p,j,q,x?2592000:0);
export const UU1=(i,k)=>(i.slice(0,30)+k.toString(16).padStart(2,'0')).replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/,'$1-$2-$3-$4-$5').toUpperCase();
export const BX1=(i,t)=>{const u=TE(i),x=TE(t);return[1,0,u.length,...u,...(x.length>255?[2,x.length>>8,x.length&255]:[1,x.length]),...x];};
function BE1(y){
  const h=[1,17,7];
  for(let k=7,n=Date.now();k>=0;k--)h.push(Math.floor(n/2**(8*k))%256);
  const b=[...h,0,y.length>>8,y.length&255,...RB(8),...y],o=[256,512,1024,2048].find(z=>b.length+16<=z)||b.length,p=o-b.length;
  if(p>0&&p<256)for(let k=0;k<p;k++)b.push(p);
  return'bitchat1:'+B6(Uint8Array.from(b));
}
async function BD1(s){
  if(!s.startsWith('bitchat1:'))return null;
  const b=U6(s.slice(9)),v2=b[0]>1,f=b[11],n=(p,k)=>{let r=0;for(let j=0;j<k;j++)r=r*256+b[p+j];return r;};
  if(b[1]!==17)return null;
  let p=v2?16:14,l=n(12,v2?4:2);
  p+=8+(f&1?8:0);if(v2&&f&8)p+=1+8*b[p];
  let y=b.subarray(p,p+l);
  if(f&4){
    y=y.subarray(v2?4:2);
    const R=m=>new Response(new Blob([y]).stream().pipeThrough(new DecompressionStream(m))).arrayBuffer();
    y=new Uint8Array(await R('deflate-raw').catch(()=>R('deflate')));
  }
  if(y[0]===2||y[0]===3)return{a:y[0],z:TD(y.subarray(1))};
  if(y[0]!==1)return null;
  for(let o=1,i='';o+2<=y.length;){
    const t=y[o++];let z=y[o++];
    if(t===2)z=z*256+y[o++];
    if(t)return{z:i,x:TD(y.subarray(o,o+z))};
    i=TD(y.subarray(o,o+z));o+=z;
  }
  return null;
}
export function CI1(N,SK){
  const PK=N.getPublicKey(SK),CK=new Map(),K2=(k,p,y)=>hkdf(sha256,secp256k1.getSharedSecret(k,UH(y+p)),new Uint8Array(0),TE('nip44-v2'),32);
  const CK1=p=>{let k=CK.get(p);if(!k){if(CK.size>500)CK.clear();CK.set(p,k=N.ck(SK,p));}return k;};
  const E2=(t,k,p)=>{const n=RB(24),c=xchacha20poly1305(K2(k,p,'02'),n).encrypt(TE(t)),b=new Uint8Array(24+c.length);b.set(n);b.set(c,24);return'v2:'+B6(b);};
  const D2=(t,k,p)=>{const d=U6(t.slice(3));for(const y of['02','03'])try{return TD(xchacha20poly1305(K2(k,p,y),d.subarray(0,24)).decrypt(d.subarray(24)));}catch(e){}throw new Error('v2');};
  return{PK,CK1,
    GW1(r,p,k){
      const e=N.generateSecretKey(),s=N.finalizeEvent({kind:13,created_at:NW()-(Math.random()*172800|0),tags:[],content:N.enc(JSON.stringify(r),CK1(p))},SK);
      return N.finalizeEvent({kind:k||1059,created_at:NW(),tags:[['p',p],...(k?[]:[['expiration',String(NW()+2592000)]])],content:N.enc(JSON.stringify(s),N.ck(e,p))},e);
    },
    BW1(p,y,t){
      const r={kind:14,created_at:t/1000|0,tags:[['p',p]],content:BE1(y),pubkey:PK};r.id=N.getEventHash(r);
      const e=N.generateSecretKey(),s=N.finalizeEvent({kind:13,created_at:NW()-(Math.random()*7200|0),tags:[],content:E2(JSON.stringify(r),SK,p)},SK);
      return N.finalizeEvent({kind:1059,created_at:NW()-(Math.random()*7200|0),tags:[['p',p]],content:E2(JSON.stringify(s),e,p)},e);
    },
    async IN1(v){
      const b=v.content.startsWith('v2:'),s=JSON.parse(b?D2(v.content,SK,v.pubkey):N.dec(v.content,N.ck(SK,v.pubkey)));
      if(s.kind!==13||!N.verifyEvent(s))return null;
      const r=JSON.parse(b?D2(s.content,SK,s.pubkey):N.dec(s.content,CK1(s.pubkey)));
      if(r.pubkey!==s.pubkey)return null;
      r.id=N.getEventHash(r);
      const P=r.tags.filter(t=>t[0]==='p'),me=r.pubkey===PK,o=me?(P[0]||[])[1]:r.pubkey;
      if(P.length>1||!IH.test(o||''))return null;
      const B=b?await BD1(r.content):null;
      return b&&(!B||me)?null:{r,o,me,B};
    }
  };
}
