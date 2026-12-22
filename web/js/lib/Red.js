import * as SM from './Salas.js';
const PA='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const HX=s=>Uint8Array.from(s.slice(0,16).match(/../g),x=>parseInt(x,16)),XH=b=>[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
const JN=(a,b,c)=>{const r=new Uint8Array(1+(b?8:0)+c.length);r[0]=a;if(b)r.set(b,1);r.set(c,b?9:1);return r;};
export const RD_C=n=>[...crypto.getRandomValues(new Uint32Array(n||5))].map(x=>PA[x%PA.length]).join('');
export const RD_T=SM.SL_MS;

export function RD1(o){
  const MX=o.max||8,CN=new Map(),KN=new Set(),TR=new Map(),VZ=new Map(),PL=new Map(),LS=new Map(),HS=new Map();
  let N=null,LK=null,code='',pub=false,fin=false,seq=0,la=0,lt=0,busy=false,cb=null,mia=false,te=0,hl=0;
  const E=(k,...a)=>{if(o[k])try{o[k](...a);}catch(e){console.error(e);}};
  const S=SM.SL1({ms:o.ms||30000,on:ps=>{KN.clear();ps.forEach(p=>KN.add(p.pid));if(code)TK();},m:(p,d)=>SG(p,d)});
  const OP=p=>{const c=CN.get(p);return c&&c.open?c:null;};
  const VI=p=>{let b=null,m=1e9;CN.forEach((c,q)=>{if(c.open&&(VZ.get(q)||[]).includes(p)&&(c.rtt||999)<m){m=c.rtt||999;b=c;}});return b;};
  const HO=()=>!!code&&[...PL.keys()].every(p=>S.me<p);
  const UP=()=>{
    const A=new Set();
    CN.forEach((c,p)=>{if(c.open){A.add(p);(VZ.get(p)||[]).forEach(q=>{if(q!==S.me)A.add(q);});}});
    A.forEach(p=>{const n=!PL.has(p);PL.set(p,Date.now());if(n){E('entra',p);AN(1);}});
    PL.forEach((t,p)=>{if(!A.has(p)&&Date.now()-t>4000){PL.delete(p);E('sale',p);AN(1);}});
  };
  const HK=c=>{
    const p=c.peer;CN.set(p,c);c.t0=c.ts=Date.now();E('conecta',p,c);
    c.fr=c.pc.createDataChannel('r',{negotiated:true,id:2,ordered:false,maxRetransmits:0});
    c.fr.binaryType='arraybuffer';
    c.fr.onmessage=e=>FI(p,new Uint8Array(e.data));
    c.on('open',()=>{c.ts=Date.now();TR.delete(p);UP();NB();});
    c.on('data',d=>DI(p,d));
    c.on('close',()=>{if(CN.get(p)!==c)return;CN.delete(p);VZ.delete(p);UP();NB();});
    return c;
  };
  const SG=(p,d)=>{
    if(fin||!code||!d||(o.bl&&o.bl(p)))return;
    let c=CN.get(p);
    const LL=()=>S.tx(p,{type:'lleno',h:d.h,n:PL.size+1});
    if(d.type==='hola'){if(PL.size>=MX-1&&!PL.has(p))LL();return;}
    if(d.type==='lleno'){if((c&&d.h===c.h||d.h===te)&&PL.size+1<d.n){R.salir();E('lleno');}return;}
    if(d.type!=='offer'&&(!c||d.h!==c.h))return;
    if(d.type==='offer'){
      if(p>S.me||!(d.h>(HS.get(p)||0)))return;
      HS.set(p,d.h);
      if(c){CN.delete(p);c.close();}
      else if(PL.size>=MX-1&&!PL.has(p))return LL();
      c=HK(SM.SL_P1(0,s=>S.tx(p,{...s,h:d.h}),p));
      c.h=d.h;
    }
    if(c)c.signal(d);
  };
  const NB=()=>{const v=[...CN].filter(x=>x[1].open).map(x=>x[0]);CN.forEach(c=>c.send({$v:v,$p:performance.now()}));};
  const TK=()=>{
    if(fin||!code)return;
    const t=Date.now();
    CN.forEach((c,p)=>{if(c.open?t-c.ts>8000:t-c.t0>15000)c.close();});
    new Set([...KN,...PL.keys()]).forEach(p=>{
      if(!(S.me<p)||CN.has(p)||(o.bl&&o.bl(p)))return;
      const r=TR.get(p)||{n:0,t:0};
      if(t<r.t||PL.size>=MX-1&&!PL.has(p))return;
      TR.set(p,{n:r.n+1,t:t+Math.min(60000,4000*2**r.n)});
      HK(SM.SL_P1(1,s=>S.tx(p,{...s,h:t}),p)).h=t;
    });
    if(t>hl&&PL.size<2&&KN.size>PL.size){hl=t+5000;[...KN].filter(p=>p<S.me&&!PL.has(p)).slice(0,3).forEach(p=>S.tx(p,{type:'hola',h:te}));}
    UP();
  };
  const iv=setInterval(()=>{TK();NB();AN();},1000);
  const DI=(p,d)=>{
    const c=CN.get(p);if(!c||!d||typeof d!=='object')return;
    c.ts=Date.now();
    if('$q' in d){const r=performance.now()-d.$q;c.rtt=c.rtt?c.rtt*.7+r*.3:r;}
    else if('$v' in d){VZ.set(p,Array.isArray(d.$v)?d.$v.slice(0,MX).filter(q=>typeof q==='string'&&/^[0-9a-f]{64}$/.test(q)):[]);c.send({$q:d.$p});UP();}
    else if('$t' in d){const q=OP(d.$t);if(q)q.send({$f:p,$d:d.$d});}
    else if('$f' in d){if(PL.has(d.$f))E('dato',d.$f,d.$d,p);}
    else if('$m' in d)E('dato',p,d.$m);
  };
  const FI=(p,b)=>{
    const c=CN.get(p);if(!c||!b.length)return;
    c.ts=Date.now();
    if(b[0]===0)return E('rapido',p,b.subarray(1));
    if(b.length<9)return;
    const h=XH(b.subarray(1,9));
    if(b[0]===1){for(const[q,x]of CN)if(q.startsWith(h))return FS(x,JN(2,HX(p),b.subarray(9)));}
    else if(b[0]===2)for(const q of PL.keys())if(q.startsWith(h))return E('rapido',q,b.subarray(9),p);
  };
  const FS=(c,b)=>{if(c.fr.readyState==='open'&&c.fr.bufferedAmount<65536)c.fr.send(b);};
  const KY=async()=>{N=N||await SM.SL_N1();LK=LK||await SM.SL_K1(N,'lista:'+o.j,'');};
  const LP=d=>S.P.p(SM.SL_W1(N,LK.q,LK.p,JSON.stringify(d),21059,0),SM.SL_PV,()=>{});
  const AN=f=>{
    const t=Date.now();
    if(!pub||!LK||!HO()||!PL.size&&!mia&&t-te<12000)return;
    if(t-la<(f?1500:30000)){if(f&&!lt)lt=setTimeout(()=>{lt=0;AN(1);},1500-(t-la)+Math.random()*300);return;}
    la=t;LP({c:code,n:PL.size+1,m:MX,t:SM.SL_MS()});
  };
  const LI=v=>{
    let d;try{d=JSON.parse(N.dec(v.content,LK.q));}catch(e){return;}
    if(!d||typeof d!=='object')return;
    if(d.q)return setTimeout(()=>AN(1),Math.random()*400);
    if(!/^[A-Z0-9]{4,8}$/.test(d.c)||!(d.n>0)||!(d.m>0)||!(d.t>0)||d.c===code)return;
    const v0=LS.get(d.c);if(v0&&v0.h>=d.t)return;
    LS.set(d.c,{c:d.c,n:d.n|0,m:d.m|0,h:d.t,t:Date.now()});
    if(cb)cb(R.lista());
    if(pub&&!busy&&!PL.size&&d.n<d.m&&(d.n>1||d.c<code))R.entrar(d.c,true);
  };
  const LU=async()=>{await KY();if(!S.P.h('lista'))S.P.s('lista',SM.SL_PV,()=>[{kinds:[21059],'#p':[LK.p],since:SM.SL_NW()-5}],LI);};
  const R={
    get yo(){return S.me;},get sala(){return code;},get host(){return HO();},get publica(){return pub;},
    get gente(){return[...PL.keys()].map(p=>{const c=OP(p);return{id:p,directo:!!c,ms:Math.round(c?c.rtt||0:0)};});},
    lista:()=>[...LS.values()].filter(x=>Date.now()-x.t<40000).sort((a,b)=>b.n-a.n),
    async ver(f){cb=f;await LU();for(let i=0;i<25&&!SM.SL_PV.some(S.P.o);i++)await new Promise(r=>setTimeout(r,200));LP({q:1});},
    async entrar(c,p,m){
      const g=++seq;busy=true;
      SL();code=c;pub=!!p;mia=!!m;te=Date.now();hl=te+3000;
      if(pub)await LU();
      await S.join('j:'+o.j+':'+c);
      if(g!==seq)return;
      busy=false;E('sala',c);AN(1);
    },
    async jugar(){
      LS.clear();await R.ver(cb);
      await new Promise(r=>setTimeout(r,2000));
      const x=R.lista().find(x=>x.n<x.m);
      return R.entrar(x?x.c:RD_C(),true,!x);
    },
    todos(d){PL.forEach((t,p)=>R.a(p,d));},
    a(p,d){const c=OP(p);if(c)return c.send({$m:d});const v=VI(p);if(v)v.send({$t:p,$d:d});},
    rapido(b){PL.forEach((t,p)=>{const c=OP(p);if(c)return FS(c,JN(0,null,b));const v=VI(p);if(v)FS(v,JN(1,HX(p),b));});},
    salir(){seq++;SL();S.leave();},
    fin(){if(fin)return;R.salir();fin=true;clearInterval(iv);removeEventListener('pagehide',R.fin);S.fin();},
    _c:CN
  };
  const SL=()=>{code='';pub=false;clearTimeout(lt);lt=0;la=0;[...CN.values()].forEach(c=>c.close());CN.clear();KN.clear();TR.clear();VZ.clear();PL.forEach((t,p)=>E('sale',p));PL.clear();};
  addEventListener('pagehide',R.fin);
  return R;
}
