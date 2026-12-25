let OF=0;
export const SL_MS=()=>Date.now()+OF,SL_NW=()=>SL_MS()/1e3|0,SL_T0=Promise.race([(globalThis.__ENV?.cf||fetch('https://cheagana.com/cdn-cgi/trace').then(r=>r.text()).then(t=>({ts:(/ts=([\d.]+)/.exec(t)||[])[1],t:Date.now()}))).then(o=>{if(o.ts)OF=o.ts*1e3-o.t;}),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
const TE=s=>new TextEncoder().encode(s),NW=SL_NW,TG=(v,k)=>(v.tags.find(t=>t[0]===k)||[])[1];
export const SL_AV=p=>'https://picsum.photos/seed/'+String(p).slice(0,16)+'/64/64.webp';
export const SL_PV=['relay.damus.io','nos.lol','relay.primal.net','offchain.pub','nostr.mom','no.str.cr','relay.ditto.pub'];
export const SL_ICE1={iceServers:[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}]};

let NP=null;
export function SL_N1(){
  return NP||(NP=import('./Noble/noble.mjs').then(n=>({...n,enc:n.nip44.encrypt,dec:n.nip44.decrypt,ck:n.nip44.utils.getConversationKey,npub:n.npubEncode,nd:n.nip19})).catch(e=>{NP=null;throw e;}));
}

export function SL_R1(o){
  o=o||{};
  const RL=new Map(),SU=new Map(),EO=new Map();
  let FI=false;
  const RN=u=>{const r=RL.get(u);if(r&&r.q.length)return true;for(const s of SU.values())if(s.u.includes(u))return true;return false;};
  const P={
    c(u){
      let r=RL.get(u);
      if(!r)RL.set(u,r={w:null,q:[],n:0,o:false});
      clearTimeout(r.t);
      if(r.w||FI)return r;
      let w;
      try{w=r.w=new WebSocket('wss://'+u);}catch(e){return r;}
      w.onopen=()=>SL_T0.then(()=>{
        if(r.w!==w)return;
        r.o=true;r.n=0;
        for(const[i,s]of SU)if(s.u.includes(u))w.send(JSON.stringify(['REQ',i,...s.f()]));
        r.q.splice(0).forEach(m=>w.send(m));
        if(o.op)o.op(u);
      });
      w.onmessage=e=>{
        r.k=0;let m;try{m=JSON.parse(e.data);}catch(x){return;}
        if(m[0]==='EVENT'){const s=SU.get(m[1]);if(s&&m[2]&&Array.isArray(m[2].tags))s.c(m[2],u);}
        else if(m[0]==='EOSE'||m[0]==='CLOSED'){const s=SU.get(m[1]);if(s&&s.e)s.e(u,m[0]==='CLOSED');}
        else if(m[0]==='OK'){const f=EO.get(m[1]);if(f)f(m[2]);}
      };
      w.onclose=r.c=()=>{
        if(r.w!==w)return;
        r.w=null;r.o=false;if(o.cl)o.cl(u);
        for(const s of SU.values())if(s.e&&s.u.includes(u))s.e(u,1);
        if(!FI&&RN(u))r.t=setTimeout(()=>P.c(u),Math.min(60000,1000*2**r.n++)+Math.random()*500);
      };
      return r;
    },
    s(i,u,f,c,e){
      P.x(i);SU.set(i,{u,f,c,e});
      u.forEach(x=>{const r=P.c(x);if(r.o)r.w.send(JSON.stringify(['REQ',i,...f()]));});
    },
    x(i){
      const s=SU.get(i);if(!s)return;
      SU.delete(i);
      s.u.forEach(u=>{
        const r=RL.get(u);if(r&&r.o)try{r.w.send(JSON.stringify(['CLOSE',i]));}catch(e){}
        setTimeout(()=>{const q=RL.get(u);if(q&&!RN(u)){RL.delete(u);clearTimeout(q.t);if(q.w)q.w.close();}},20000);
      });
    },
    p(v,u,f){
      const m=JSON.stringify(['EVENT',v]);
      if(f){
        let n=u.length,k=0;
        const t=setTimeout(()=>{if(!k)f(2);},12000);
        EO.set(v.id,a=>{if(a){if(!k++){clearTimeout(t);f(1);}}else if(!--n&&!k){clearTimeout(t);f(2);}});
      }
      u.forEach(x=>{const r=f?P.c(x):RL.get(x);if(!r)return;if(r.o)r.w.send(m);else if(f)r.q.push(m);});
    },
    v(){RL.forEach((r,u)=>{r.n=0;if(!r.w&&RN(u))P.c(u);});},
    k(){RL.forEach(r=>{if(!r.o)return;if(r.k){r.w.close();return r.c();}r.k=1;r.w.send('["REQ","vivo",{"ids":["'+'0'.repeat(64)+'"],"limit":1}]');});},
    l:()=>[...RL].filter(([,r])=>r.o).map(([u])=>u),
    o(u){const r=RL.get(u);return !!(r&&r.o);},
    h(i){return SU.has(i);},
    fin(){FI=true;SU.clear();setTimeout(()=>RL.forEach(r=>{clearTimeout(r.t);if(r.w)r.w.close();}),300);}
  };
  return P;
}

export async function SL_K1(N,c,w){
  const k=await crypto.subtle.importKey('raw',TE(w||' '),'PBKDF2',false,['deriveBits']);
  const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:TE('cheagana:'+c),iterations:200000},k,256));
  const p=N.getPublicKey(b);
  return{p,q:N.ck(b,p)};
}
export const SL_W1=(N,q,p,j,k,x)=>N.finalizeEvent({kind:k,created_at:NW(),tags:[['p',p],...(x?[['expiration',String(NW()+x)]]:[])],content:N.enc(j,q)},N.generateSecretKey());

export function SL1(o){
  o=o||{};
  let N=null,sk=null,me='',K=null,KC='',iv=0,Q=0,T0=0,J=0;
  const L=new Map(),IX=new Set(),P=SL_R1({op:()=>{clearTimeout(Q);Q=setTimeout(()=>A(),600);}});
  const E=()=>{if(o.on)o.on([...L.keys()].map(pid=>({pid})));};
  const W=(k,t,c)=>{if(!K)return;const e=N.finalizeEvent({kind:k,created_at:NW(),tags:[['p',K.p],...t],content:c||''},sk);P.p(SL_W1(N,K.q,K.p,JSON.stringify(e),21059,0),SL_PV,k===20001?null:()=>{});};
  const A=x=>{T0=Date.now();W(20001,x?[['x','1']]:[]);};
  const R=v=>{
    if(!K||IX.has(v.id))return;
    IX.add(v.id);if(IX.size>3000)IX.clear();
    let e;try{e=JSON.parse(N.dec(v.content,K.q));}catch(x){return;}
    if(!e||!Array.isArray(e.tags)||TG(e,'p')!==K.p||e.pubkey===me||e.created_at<NW()-300||!N.verifyEvent(e))return;
    const p=e.pubkey,nw=!L.has(p);
    if(e.kind===20001){
      if(TG(e,'x')){L.delete(p);E();return;}
      L.set(p,Date.now());
      if(nw&&Date.now()-T0>1500)A();
      E();
    }else if(e.kind===20002&&TG(e,'to')===me){
      L.set(p,Date.now());if(nw)E();
      let d;try{d=JSON.parse(e.content);}catch(x){return;}
      if(o.m)o.m(p,d);
    }
  };
  const LV=()=>{clearInterval(iv);iv=0;if(K){A(1);P.x(K.p.slice(0,20));}K=null;KC='';L.clear();};
  const S={
    get me(){return me;},
    get P(){return P;},
    async join(c){
      const g=++J;
      if(!N)N=await SL_N1();
      await SL_T0;
      if(!sk){sk=N.generateSecretKey();me=N.getPublicKey(sk);}
      if(g!==J)return null;
      if(KC!==c){LV();const k=await SL_K1(N,c,'');if(g!==J)return null;K=k;KC=c;}
      clearInterval(iv);
      P.s(K.p.slice(0,20),SL_PV,()=>[{kinds:[21059],'#p':[K.p],since:NW()-300}],R);
      A();
      iv=setInterval(()=>{A();const t=Date.now()-35000;L.forEach((v,p)=>{if(v<t)L.delete(p);});E();},o.ms||10000);
      for(let i=0;i<30&&!SL_PV.some(P.o);i++)await new Promise(r=>setTimeout(r,200));
      await new Promise(r=>setTimeout(r,1500));
      return g===J?{peers:[...L.keys()].map(pid=>({pid}))}:null;
    },
    leave(){J++;LV();},
    tx(to,d){W(20002,[['to',to]],JSON.stringify(d));},
    ok(p){return L.has(p);},
    v(){P.v();},
    fin(){S.leave();P.fin();}
  };
  return S;
}

const OP=s=>{const m=/a=rtpmap:(\d+) opus\/48000/i.exec(s);return m?s.replace(new RegExp('^(a=fmtp:'+m[1]+' .*?)\\s*$','m'),(x,f)=>/stereo=1/.test(f)?x:f+';stereo=1;sprop-stereo=1;maxaveragebitrate=510000;useinbandfec=1'):s;};
export function SL_P1(i,sg,id,o){
  o=o||{};
  const pc=new RTCPeerConnection(SL_ICE1),L={},c={open:false,peer:id,pc},dc=pc.createDataChannel('d',{negotiated:true,id:0});
  if(o.s)o.s.getTracks().forEach(t=>pc.addTrack(t,o.s));
  let z=0,mk=0;
  if(o.b){c.db=pc.createDataChannel('b',{negotiated:true,id:1});c.db.binaryType='arraybuffer';c.db.onmessage=e=>E('bin',e.data);}
  const E=(k,v)=>(L[k]||[]).forEach(f=>{try{f(v);}catch(e){}});
  const G=()=>new Promise(r=>{
    if(pc.iceGatheringState==='complete')return r();
    const t=setTimeout(r,2000);
    pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r();}});
  });
  const S=async()=>{await G();const d={type:pc.localDescription.type,sdp:pc.localDescription.sdp};if(c.open)dc.send(JSON.stringify({$s:d}));else sg(d);};
  const Y=async d=>{
    try{
      if(o.a)d={type:d.type,sdp:OP(d.sdp)};
      if(d.type==='offer'){if(i&&(mk||pc.signalingState!=='stable'))return;await pc.setRemoteDescription(d);await pc.setLocalDescription();await S();}
      else if(d.type==='answer')await pc.setRemoteDescription(d);
    }catch(e){}
  };
  dc.onopen=()=>{c.open=true;E('open');};
  dc.onclose=()=>c.close();
  dc.onmessage=e=>{let d;try{d=JSON.parse(e.data);}catch(x){return;}if(d&&d.$s)Y(d.$s);else E('data',d);};
  pc.ontrack=e=>{if(e.streams[0])E('stream',e.streams[0]);};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'||pc.connectionState==='closed')c.close();};
  pc.onnegotiationneeded=async()=>{if(!c.open)return;try{mk=1;await pc.setLocalDescription();await S();}catch(e){}mk=0;};
  Object.assign(c,{
    on(k,f){(L[k]||(L[k]=[])).push(f);},
    send(d){if(c.open)dc.send(JSON.stringify(d));},
    signal:Y,
    add(s){s.getTracks().forEach(t=>pc.addTrack(t,s));},
    rm(){pc.getSenders().forEach(x=>{if(x.track)try{pc.removeTrack(x);}catch(e){}});},
    close(){if(z++)return;c.open=false;try{pc.close();}catch(e){}E('close');}
  });
  if(i)pc.setLocalDescription().then(S).catch(()=>{});
  return c;
}

export function SL_U1(c){const p=location.pathname;return location.origin+(p.startsWith('/A/')?p:'/#'+encodeURI(decodeURI(window.__RUTA||'')))+'#'+c;}

export async function SL_Q1(b,c,s){
  const u=SL_U1(c),q=document.createElement('div'),k=document.createElement('button');
  q.style.cssText='background:#fff;padding:8px;border-radius:12px;width:fit-content;margin:0 auto;line-height:0';
  k.type='button';k.textContent=u;
  k.style.cssText='display:block;margin:8px auto 0;max-width:100%;background:none;border:none;color:inherit;opacity:.7;font-size:.72rem;text-decoration:underline;word-break:break-all;cursor:pointer';
  k.onclick=async()=>{try{await navigator.clipboard.writeText(u);k.textContent='Copiado al portapapeles';}catch(e){k.textContent='Error Portapapeles';}setTimeout(()=>{k.textContent=u;},2000);};
  b.replaceChildren(q,k);
  try{(await import('https://cdn.jsdelivr.net/npm/qr-creator@1.0.0/+esm')).default.render({text:u,radius:.4,ecLevel:'M',size:s||150,quiet:2,fill:'#000',background:'#fff'},q);}
  catch(e){q.replaceWith('QR no disponible');}
}

const MO='f42bced21a63633e987791aee8b1d36080f8c9647882f6e12c3bdf4c39980060',MD='cheagana:muro',IH=/^[0-9a-f]{64}$/,UH=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16)),LJ=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}},LW=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const ML=new Set();
let MT=0,BR='',BS=new Set();
export const SL_KE=()=>{let k=localStorage.getItem('cw_k');if(!IH.test(k||'')){k=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');localStorage.setItem('cw_k',k);}return k;};
export function SL_BL(){
  const r=['mu_h','mu_b','cw_bl'].map(k=>localStorage.getItem(k)).join('|')+(NW()/3600|0);
  if(r!==BR){const n=NW();BR=r;BS=new Set([...LJ('mu_h',[]),...LJ('mu_b',[]),...Object.entries(LJ('cw_bl',{})).filter(([,b])=>b[0]>n).map(([p])=>p)]);}
  return BS;
}
export const SL_BA=(p,d)=>{const l=LJ('mu_b',[]).filter(x=>x!==p);if(!d)l.push(p);LW('mu_b',l.slice(-500));};
export const SL_MK=()=>localStorage.getItem('mu_d')||'';
export function SL_MO(N,k){let y='';try{y=N.getPublicKey(UH(k));}catch(e){}if(y!==MO)return false;localStorage.setItem('mu_d',k);return true;}
const MH=l=>{LW('mu_h',l);ML.forEach(f=>f());};
export function SL_MW(P,N,f){
  ML.add(f);
  if(!P.h('sl-m'))P.s('sl-m',SL_PV,()=>[{kinds:[30078],authors:[MO],'#d':[MD],limit:1}],v=>{
    if(v.pubkey!==MO||v.created_at<=MT||!N.verifyEvent(v))return;
    try{const l=JSON.parse(v.content).filter(x=>IH.test(x));MT=v.created_at;MH(l);}catch(e){}
  });
  return()=>ML.delete(f);
}
export function SL_MP(P,N,x,f){
  const l=[...new Set([...LJ('mu_h',[]),...x])].slice(-900);MH(l);
  const v=N.finalizeEvent({kind:30078,created_at:Math.max(NW(),MT+1),tags:[['d',MD]],content:JSON.stringify(l)},UH(SL_MK()));MT=v.created_at;
  P.p(v,SL_PV,f);
}
