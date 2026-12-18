import * as SM from './Salas.js';
const PA='ABCDEFGHJKMNPQRSTUVWXYZ23456789',RT=20000;
const LJ=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s);});

export function VN1(o){
  let R=null,room=null,conns={},miss={},cs={},linked=false,was=false,host=true,code='',hb=null,dead=false,wl=null,cam=null,ov=null;
  const RE=new RegExp('^'+o.pin+'['+PA+']{6}$');
  const gen=()=>{const r=crypto.getRandomValues(new Uint32Array(6));let s=o.pin;for(let i=0;i<6;i++)s+=PA[r[i]%PA.length];return s;};
  const qr=async()=>{if(o.cd)o.cd.textContent=code;if(!o.qr)return;try{await SM.SL_Q1(o.qr,code,o.qs||174);}catch(e){o.qr.textContent='QR no disponible';}};
  const sig=(f,d)=>{
    if(dead||!d||!d.type)return;
    let c=conns[f];
    if(d.type==='offer'){if(c&&c.open)return;if(c)drop(f);c=SM.SL_P1(0,s=>R.tx(f,s),f,o.po);hook(c);}
    if(c)c.signal(d);
  };
  const cm=ps=>{
    if(!R||dead)return;
    (ps||[]).forEach(p=>{
      if(!(R.me<p.pid))return;
      const c=conns[p.pid];
      if(c&&c.open)return;
      if(cs[p.pid]&&Date.now()-cs[p.pid]<RT)return;
      if(c){try{c.close();}catch(e){}delete conns[p.pid];delete miss[p.pid];}
      cs[p.pid]=Date.now();
      hook(SM.SL_P1(1,s=>R.tx(p.pid,s),p.pid,o.po));
    });
  };
  const hook=c=>{
    conns[c.peer]=c;miss[c.peer]=0;
    const op=()=>{linked=true;was=true;delete cs[c.peer];hbOn();if(o.open)o.open(c);};
    if(c.open)op();else c.on('open',op);
    c.on('data',d=>{
      if(!d||!d.t)return;
      miss[c.peer]=0;
      if(d.t==='ping'){if(c.open)try{c.send({t:'pong'});}catch(e){}return;}
      if(d.t!=='pong'&&o.data)o.data(d,c.peer,c);
    });
    c.on('stream',s=>{if(o.stream)o.stream(s,c.peer,c);});
    c.on('bin',b=>{miss[c.peer]=0;if(o.bin)o.bin(b,c.peer,c);});
    c.on('close',()=>drop(c.peer));
  };
  const drop=p=>{
    const c=conns[p];
    if(c){try{c.close();}catch(e){}}
    delete conns[p];delete miss[p];
    if(Object.keys(conns).length||!linked)return;
    lose('Se desconecto el otro dispositivo');
  };
  const lose=t=>{linked=false;hbOff();if(o.lost)o.lost(t);};
  const hbOn=()=>{
    if(hb)return;
    hb=setInterval(()=>Object.keys(conns).forEach(p=>{
      const c=conns[p];
      if(!c||!c.open||++miss[p]>3){drop(p);return;}
      try{c.send({t:'ping'});}catch(e){drop(p);}
    }),5000);
  };
  const hbOff=()=>{clearInterval(hb);hb=null;};
  const leave=()=>{if(R)R.leave();room=null;};
  const jr=async(rid,nc)=>{
    await V.init();
    let d;
    try{d=await R.join(rid);}catch(e){if(o.msg)o.msg('Error al unirse',true);return false;}
    if(!d)return false;
    room=rid;
    if(!nc)cm(d.peers);
    return d;
  };
  const nr=async()=>{
    for(let i=0;i<4;i++){
      if(!code||i>0)code=gen();
      const d=await jr(o.px+code,true);
      if(!d)return false;
      if(!d.peers||!d.peers.length)return d;
      leave();
    }
    return false;
  };
  const chk=()=>{
    if(dead)return;
    if(R)R.v();
    Object.keys(conns).forEach(p=>{const c=conns[p];if(c&&c.open)return;if(c){try{c.close();}catch(e){}}delete conns[p];delete miss[p];});
    if(Object.keys(conns).length||!was||!room)return;
    if(linked)lose('Se desconecto el otro dispositivo');
    if(o.msg)o.msg('Reconectando...');
    cs={};jr(room);
  };
  const wget=async()=>{if(!('wakeLock' in navigator)||wl||dead)return;try{wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null;});}catch(e){}};
  const vis=()=>{if(document.visibilityState!=='visible'||dead)return;wget();chk();};
  const sstop=()=>{const c=cam;cam=null;if(c)Promise.resolve().then(()=>c.stop()).catch(()=>{}).then(()=>{try{c.clear();}catch(e){}});if(ov){ov.remove();ov=null;}};
  document.addEventListener('visibilitychange',vis);
  window.addEventListener('online',chk);
  wget();
  const V={
    get linked(){return linked;},
    get host(){return host;},
    get code(){return code;},
    get conns(){return conns;},
    get me(){return R?R.me:'';},
    pin:v=>RE.test(String(v||'').trim().toUpperCase()),
    async init(){if(!R){await SM.SL_N1();if(!R)R=SM.SL1({on:cm,m:sig});}},
    send(d){Object.values(conns).forEach(c=>{if(c.open)try{c.send(d);}catch(e){}});},
    one(){const p=Object.keys(conns).find(k=>conns[k]&&conns[k].open);return p?conns[p]:null;},
    async reset(){
      linked=false;was=false;hbOff();cs={};
      if(dead)return;
      leave();host=true;
      const c0=code;
      if(c0)qr();
      await nr();
      if(code!==c0)qr();
    },
    async join(c){
      c=String(c).trim().toUpperCase();
      if(c===code)return 'Ese es tu propio codigo';
      leave();host=false;
      const d=await jr(o.px+c);
      if(!d)return 'Error al unirse';
      for(let i=0;i<75&&!linked&&!dead;i++)await new Promise(r=>setTimeout(r,200));
      return linked||(d.peers&&d.peers.length?'No se pudo conectar':'No se encontro ese codigo');
    },
    async room(rid){leave();host=false;was=true;cs={};return jr(rid);},
    async scan(cb){
      if(cam)return;
      ov=document.createElement('div');
      ov.style.cssText='position:fixed;inset:0;z-index:950;background:rgba(0,0,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px';
      const rd=document.createElement('div'),b=document.createElement('button');
      rd.id='VN_RD'+Date.now();rd.style.cssText='width:100%;max-width:360px';
      b.type='button';b.textContent='Cerrar';b.className=o.bc||'';b.onclick=sstop;
      ov.append(rd,b);document.body.append(ov);
      try{
        if(!window.Html5Qrcode)await LJ('web/js/lib/Html5Qrcode/html5-qrcode.min.js').catch(()=>LJ('https://cdn.jsdelivr.net/npm/html5-qrcode@2/html5-qrcode.min.js'));
        if(!ov)return;
        const q=new Html5Qrcode(rd.id);cam=q;
        await q.start({facingMode:'environment'},{fps:10,qrbox:{width:240,height:240}},t=>{sstop();cb(String(t||'').trim());},()=>{});
        if(cam!==q){try{await q.stop();q.clear();}catch(e){}}
      }catch(e){sstop();if(o.msg)o.msg('Error camara',true);}
    },
    fin(){
      dead=true;sstop();hbOff();leave();
      Object.values(conns).forEach(c=>{try{c.close();}catch(e){}});conns={};
      if(R){R.fin();R=null;}
      if(wl){wl.release().catch(()=>{});wl=null;}
      document.removeEventListener('visibilitychange',vis);
      window.removeEventListener('online',chk);
    }
  };
  return V;
}
