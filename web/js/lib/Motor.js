import{SL_N1,SL_R1,SL_PV,SL_K1,SL_T0}from'./Salas.js';
import{ML1,ML2}from'./Malla.js';
import{ZR1}from'./Zonas.js';
import'./MediaUP.js';
import{NW,TE,UH,B64,U64,TG,cut,PV1,CT0,RX1,NF1,QP1,ME1,PM,MN1,RD0,CI1}from'./Chat.js';

export async function MO1(o){
  await SL_T0;
  const N=await SL_N1(),S={n:'',l:[],bl:{},...o.d},T0=S.t||NW(),SB=new Map(),WS=new Set(),PS=new Set(),RM=new Map(),VT=new Set(),NX=new Set(S.x||[]),MX=new Set(),AV=new Map(),RG=[];
  let V=-1,KC=null,MM=null,RO=0,NB=null,MP=null,BR=null,ST=0,AT=0,BT=0,OT=0,RZ=0,X=0,AQ=Promise.resolve(),HK=5,HL=Date.now(),HS=0;
  const HZ=new Set();
  const PG=(...a)=>{if(V>=0)o.tx(JSON.stringify(a));};
  const GG=()=>{clearTimeout(ST);ST=0;o.sv('motor.json',JSON.stringify(S));},GU=()=>{if(!ST)ST=setTimeout(GG,2000);};
  const OP=()=>{if(!OT)OT=setTimeout(()=>{OT=0;PG('o',P.l());},150);};
  const P=SL_R1({op:OP,cl:OP});
  const BL=p=>!!S.bl[p]&&S.bl[p][0]>NW();

  const BP=x=>{
    if(!x){if(!BT)BT=setTimeout(()=>BP(1),250);return;}
    clearTimeout(BT);BT=0;
    PG('b',RO?{k:MM.KX,p:MM.pr(),l:MM.ln(),x:MM.mx(),n:NB?NB.n():-1}:null);
  };

  function NT(c,m){
    if(NX.has(m.i))return;
    NX.add(m.i);if(NX.size>5000)NX.clear();
    S.x=[...NX].slice(-300);GU();
    if(m.t>(S.t||0)){S.t=m.t;GU();}
    if(V>0||BL(m.p)||RX1.test(m.x)||c.z&&m.t<=c.z||!(m.r||m.t>Math.max(T0,c.v||0))||/^[zb]$/.test(c.k)&&!MN1(m,S.n))return;
    const y=c.k+'-'+c.i,a=AV.get(y)||{n:0,m};
    a.n++;a.c=c;if(m.t>=a.m.t)a.m=m;AV.set(y,a);
    if(!AT)AT=setTimeout(HA,900);
  }
  function HA(){
    AT=0;const t=Date.now();HK=Math.min(5,HK+(t-HL)/12e3);HL=t;
    AV.forEach(({n,c,m},y)=>{if(HK<1)return HZ.add(y);HK--;const p=PV1(c);o.tx('H:'+JSON.stringify({t:p?m.n:c.n||c.i,b:(p?'':m.n+': ')+cut(PM(m),300)+(n>1?' (+'+(n-1)+')':''),u:S.r+'#~'+y}));});
    AV.clear();
    if(HZ.size&&!HS)HS=setTimeout(HR,6e4);
  }
  function HR(){
    clearTimeout(HS);HS=0;
    if(HZ.size)o.tx('H:'+JSON.stringify({t:'Secret Chat',b:HZ.size+' chats con mensajes nuevos',u:S.r}));
    HZ.clear();
  }

  function SU(i,f,h){
    const L=new Map(),R=v=>{
      if(VT.has(i+v.id))return;
      VT.add(i+v.id);if(VT.size>9000)VT.clear();
      if(v.kind===1059){L.set(v.id,v);if(L.size>200)L.delete(L.keys().next().value);}
      if(WS.has(i))PG('e',i,v);
      if(v.kind===1059||i==='yo')h(v);
    };
    SB.set(i,{L,R});P.s(i,SL_PV,()=>f(L),R);
  }
  const XU=i=>{if(SB.delete(i))P.x(i);};
  async function IN(v){
    const z=await KC.IN1(v).catch(()=>null);
    if(!z)return;
    const{r,o:p,me,B}=z;
    if(v.kind===21059){if(r.kind===20006&&!me&&!B&&!BL(p))LC(p,r);return;}
    if(me||BL(p)||B&&(B.a||CT0.test(B.x))||r.kind!==14&&r.kind!==15)return;
    const c=S.l.find(c=>c.k==='p'&&c.i===p)||{k:'p',i:p};
    if(B){
      if(B.z&&r.created_at>Math.max(T0,NW()-86400))P.p(KC.BW1(p,[3,...TE(B.z)],Date.now()),SL_PV,()=>{});
      r.content=B.x;
    }
    const m=ME1(r,KC.PK);
    if(B)m.n=c.n||'anon#'+p.slice(-4);
    NT(c,m);
  }
  const LV=new Set();
  function LC(p,r){
    let q;try{q=JSON.parse(r.content);}catch(e){return;}
    const c=S.l.find(c=>c.k==='p'&&c.i===p);
    if(!c||!q||q.k!=='o'||!/^[0-9a-f]{16}$/.test(q.i||'')||LV.has(q.i)||r.created_at<NW()-60||V>0)return;
    LV.add(q.i);if(LV.size>500)LV.clear();
    o.tx('H:'+JSON.stringify({t:c.n||'anon#'+p.slice(-4),b:'📞 Te esta llamando',u:S.r+'#~p-'+p}));
  }
  const AC=()=>AQ=AQ.then(async()=>{
    if(X||!S.k||!S.n)return;
    if(KC&&KC.k!==S.k){XU('yo');BF();}
    if(!SB.has('yo')){
      KC=CI1(N,UH(S.k));KC.k=S.k;
      SU('yo',()=>[{kinds:[1059],'#p':[KC.PK],limit:100},{kinds:[21059],'#p':[KC.PK],since:NW()-60}],IN);
    }
    const H=new Set(['yo']);
    for(const{k,i,w}of S.l)if(k==='s'){
      const y=i+'\n'+(w||''),q=RM.get(y)||await SL_K1(N,i,w),j=q.p.slice(0,20);
      RM.set(y,q);H.add(j);
      if(!SB.has(j))SU(j,L=>{const l=Math.max(0,...[...L.values()].map(v=>v.created_at));return[{kinds:[1059],'#p':[q.p],limit:100,...(l?{since:l-600}:{})},{kinds:[21059],'#p':[q.p],since:NW()-60}];},v=>{
        const c=S.l.find(c=>c.k==='s'&&c.i===i&&(c.w||'')===(w||'')),e=c&&RD0(N,q,v);
        if(e&&e.pubkey!==KC.PK&&(e.kind===14||e.kind===15))NT(c,ME1(e,KC.PK));
      });
    }
    for(const i of[...SB.keys()])if(!H.has(i))XU(i);
    if(S.l.some(c=>c.k==='b'))MB('2').catch(()=>{});else BF();
  }).catch(()=>{});

  function EV(t,d){
    if(t==='p')return BP();
    if(t==='e'){
      const p=TG(d.v,'p'),s=SB.get(KC&&p===KC.PK?'yo':String(p).slice(0,20));
      if(s)s.R({...d.v,u:d.u});
      return;
    }
    if(t==='m'){
      MX.add(d.i);if(MX.size>5000)MX.clear();
      const h=NB&&d.w!==2?NB.hi(d.i):[];
      if(h.length)d.h=h;
    }
    const a={...d,...(d.f?{f:{...d.f,b:B64(d.f.b)}}:{}),...(d.a?{a:B64(d.a)}:{})};
    PG('M',t,a);
    if(d.f||t==='v'){
      RZ+=RG[RG.push(JSON.stringify(['M',t,{...a,r:0,o:1}]))-1].length;
      while(RZ>6e6||RG.length>900)RZ-=RG.shift().length;
    }
    if(!/^[mdv]$/.test(t)||d.me||t==='v'&&(d.e||NX.has(d.i))||d.x&&CT0.test(d.x))return;
    const v=d.f&&/^voice_([0-9a-f]{16})\.m4a$/i.exec(d.f.n),k=t==='m'||t==='v'&&!d.d?'b':'m';
    if(v&&NX.has('v'+d.p+v[1].toLowerCase()))return;
    const c=S.l.find(c=>c.k===k&&(k==='b'||c.i===d.p))||k==='m'&&{k,i:d.p};
    if(c)NT(c,QP1({i:d.i,p:d.p,n:cut(d.n,24).trim()||'anon',t:Math.min(d.t,Date.now())/1000,x:d.f?'':cut(d.x),f:d.f?{n:NF1(d.f.n)}:t==='v'?{n:'audio'}:null,r:d.r||t==='v'}));
  }
  const MI=()=>MM||(MM=ML1({k:S.k,d:o.m(),sv:t=>o.sv('malla.json',t),n:()=>S.n||'anon',tx:(l,b)=>o.tx('B:'+l+'\t'+B64(b)),ev:EV}));
  function MB(q){
    if(RO)return Promise.resolve();
    if(MP)return MP.catch(()=>{}).then(()=>MB(q));
    MP=new Promise(f=>{BR=f;o.tx('b:'+q+MI().ID);}).then(r=>{
      if(r!=='1')throw new Error(r);
      RO=1;
      NB=ML2({M:MM,N,P,PV:SL_PV,sk:UH(S.k),n:()=>S.n,zr:g=>ZR1(g,SL_PV),has:i=>MX.has(i),m:d=>EV('m',d),pn:BP});
      NB.v(V>0);if(S.z)NB.z(...S.z);
      MM.hist();BP(1);
    });
    MP.catch(()=>{}).then(()=>{MP=null;});
    return MP;
  }
  function BF(){
    if(!MM)return;
    o.tx('b:0');if(NB)NB.fin();MM.fin();
    MM=NB=null;RO=0;BP(1);
  }
  function RF(s){
    if(s[0]==='+'){const[a,m]=s.slice(1).split('\t');MM.up(a,+m||23);BP();}
    else if(s[0]==='-'){MM.dn(s.slice(1));BP();}
    else{const j=s.indexOf('\t');if(j>0)MM.rx(s.slice(0,j),U64(s.slice(j+1)));}
  }

  const OF=()=>{V=-1;WS.clear();PS.forEach(i=>P.x('w-'+i));PS.clear();if(NB)NB.v(false);};
  const VI=v=>{V=v;if(NB)NB.v(V>0);if(V>0){AV.clear();P.v();}};
  const ED=s=>{for(const k of['k','n','l','bl','r'])if(k in s)S[k]=s[k];GU();AC();};
  const C={
    h(s){OF();ED(s);VI(s.v);PG('o',P.l());BP(1);RG.forEach(o.tx);if(RO)MM.hist();},
    s:ED,v:VI,x:OF,
    z(c,n){S.z=[c,n];GU();if(NB)NB.z(c,n);},
    S(i,u,f){
      const s=SB.get(i);
      if(s){WS.add(i);s.L.forEach(v=>PG('e',i,v));}
      else{PS.add(i);P.s('w-'+i,u,()=>f,v=>{if(PS.has(i))PG('e',i,v);});}
    },
    X(i){WS.delete(i);if(PS.delete(i))P.x('w-'+i);},
    P(v,u,i){
      const g=()=>v.kind===1059&&RO&&MM.evt(v)?0:2;
      if(!P.l().length)g();
      P.p(v,u,i&&(s=>PG('k',i,s===2?g():s)));
    },
    R(){P.v();},
    m(i){MB('1').then(()=>PG('k',i,''),e=>PG('k',i,e.message));},
    async pub(i,x,f){
      if(!RO)return;
      const r=await MM.pub(x,f&&{...f,b:U64(f.b)});
      MX.add(r.i);
      PG('k',i,{i:r.i,t:r.t,z:r.z});
      r.e.then(n=>PG('k',i+'e',n),()=>PG('k',i+'e',-1));
      if(!f)NB.tx(x,r).catch(()=>{});
    },
    prv(k,x,f,i){if(RO)MM.prv(k,x,f&&{...f,b:U64(f.b)},i);},
    rd(k,i){if(RO)MM.rd(k,i);}
  };
  let TK=0;
  const TI=setInterval(()=>{
    if(!(++TK%4))P.k();
    if(P.l().length&&!(TK%10)){S.t=NW();GU();}
    if(!RO)AC();
  },60000);
  AC();
  o.tx('["i"]');
  return{
    vi:()=>V>0,
    rx(l){
      if(l==='-')OF();
      else if(l.startsWith('b:')){const f=BR;BR=null;if(f)f(l.slice(2));}
      else if(l.startsWith('B:')){if(MM)RF(l.slice(2));}
      else if(l[0]==='['){const[t,...a]=JSON.parse(l);C[t]?.(...a);}
    },
    fin(){
      if(X)return;
      X=1;clearInterval(TI);if(AT){clearTimeout(AT);HA();}HR();
      if(P.l().length)S.t=NW();
      if(NB)NB.fin();if(MM)MM.fin();
      P.fin();GG();
      return new Promise(r=>setTimeout(r,400));
    }
  };
}
