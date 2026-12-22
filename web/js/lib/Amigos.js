import{SL_N1,SL_R1,SL_PV,SL_MS,SL_U1,SL_Q1}from'./Salas.js';
const LJ=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'?v:{};}catch(e){return{};}},LG=k=>{try{return localStorage.getItem(k)||'';}catch(e){return'';}},LP=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
const IH=/^[0-9a-f]{64}$/,UH=k=>Uint8Array.from(k.match(/../g),x=>parseInt(x,16));
export const AM_T=(s,n)=>String(s??'').replace(/[\s\u200b-\u200f\u202a-\u202e\u2066-\u2069]+/g,' ').trim().slice(0,n);
export async function AM_Y(){const n=AM_T(LG('cw_n'),24),k=LG('cw_k');if(!n||!IH.test(k))return null;return{n,s:UH(k),N:await SL_N1()};}
export function AM_G(n){if(!IH.test(LG('cw_k')))LP('cw_k',[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join(''));LP('cw_n',n);}
export const AM_F=(y,j,me)=>y&&y.N.finalizeEvent({kind:20007,created_at:SL_MS()/1e3|0,tags:[],content:j+':'+me+':'+y.n},y.s);
export function AM_V(N,e,j,p){
  const c=j+':'+p+':';if(!N||!e||typeof e.content!=='string'||!e.content.startsWith(c)||!IH.test(e.pubkey))return null;
  try{return N.verifyEvent(e)?{n:AM_T(e.content.slice(c.length),24),p:e.pubkey}:null;}catch(x){return null;}
}
export const AM_S=p=>!!LJ('mu_f')[p];
export function AM_C(p,n){const s=LJ('mu_f');if(s[p])delete s[p];else s[p]=[n,''];LP('mu_f',JSON.stringify(s));}
export function AM_L(){
  const b=LJ('cw_bl'),m=new Map(),A=(p,n)=>{if(IH.test(p)&&!m.has(p)&&!(b[p]?.[0]>Date.now()/1e3))m.set(p,{p,n:AM_T(n,24)||'anon'});};
  Object.entries(LJ('mu_f')).forEach(([p,x])=>A(p,x?.[0]));const l=LJ('cw_l');if(Array.isArray(l))l.forEach(c=>c?.k==='p'&&c.f!=='b'&&A(c.i,c.n));return[...m.values()];
}
export async function AM_I(p,x){
  const y=await AM_Y();if(!y)return false;
  const{CI1}=await import('./Chat.js'),K=CI1(y.N,y.s),t=SL_MS(),v={kind:14,created_at:t/1000|0,tags:[['p',p],['n',y.n],['ms',String(t%1000)]],content:x,pubkey:K.PK};v.id=y.N.getEventHash(v);
  const P=SL_R1();return new Promise(r=>{P.p(K.GW1(v,p),SL_PV,s=>{r(s===1);setTimeout(P.fin,3000);});if(p!==K.PK)P.p(K.GW1(v,K.PK),SL_PV,()=>{});});
}
export function AM_P(c,j){
  const d=document.createElement('div'),q=document.createElement('div'),E=t=>{const p=document.createElement('p');p.textContent=t;p.style.cssText='margin:0;font-size:.85rem;opacity:.8';return p;};
  d.style.cssText='display:flex;flex-direction:column;gap:10px';d.append(q);SL_Q1(q,c);
  if(!AM_T(LG('cw_n'),24)||!IH.test(LG('cw_k'))){d.append(E('Con un apodo podes invitar por mensaje privado a quienes seguis'));return d;}
  const l=AM_L();if(!l.length){d.append(E('Cuando sigas a alguien, aca lo invitas por mensaje privado'));return d;}
  d.append(E('Invitar por mensaje privado de Secret Chat'));
  for(const a of l){
    const f=document.createElement('div'),n=document.createElement('span'),b=document.createElement('button');f.style.cssText='display:flex;align-items:center;gap:8px';
    n.style.cssText='flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';n.textContent=a.n+' #'+a.p.slice(-4);b.type='button';b.className='RD_B1';b.textContent='✉️ Invitar';
    b.onclick=async()=>{b.disabled=true;b.textContent='Enviando';let k=false;try{k=await AM_I(a.p,'🎮 Te invito a jugar '+j+': '+SL_U1(c));}catch(e){}b.textContent=k?'✅ Enviado':'Error, reintentar';b.disabled=k;};
    f.append(n,b);d.append(f);
  }
  return d;
}
