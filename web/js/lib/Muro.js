import{SL_N1,SL_R1,SL_PV,SL_NW,SL_AV}from'./Salas.js';
import*as Z from'./Zonas.js';
import{CZ1}from'./Capas.js';

const MO='f42bced21a63633e987791aee8b1d36080f8c9647882f6e12c3bdf4c39980060',TA='cheagana',PG=10,ZQ=/^[0-9b-hjkmnp-z]{1,12}$/,IH=/^[0-9a-f]{64}$/;
const Z0=Object.keys(Z.ZP)[0],LK=Object.keys(Z.ZP).filter(k=>k.length>2);
const EM=['👍','❤️','😂','😮','😢','🔥'],DU=[['Siempre',0],['7 dias',604800],['24 horas',86400],['6 horas',21600],['1 hora',3600]];
const COL=['#e8a0a0','#e8c4a0','#a8d8a0','#a0c4e8','#c4a8e8','#e8a8d0','#a8dede','#e8e0a0'];
const NW=SL_NW,HX=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join(''),UH=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16));
const L1=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}},L2=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const BN=(x,f,c)=>{const b=mk('button','',x);b.type='button';if(c)b.dataset.k=c;b.onclick=e=>{e.stopPropagation();f(e);};return b;};
const TG=(v,k)=>(v.tags.find(t=>t[0]===k)||[])[1],SZ=b=>b>1048576?(b/1048576).toFixed(1)+'MB':Math.ceil(b/1024)+'KB';
const LB=(u,k)=>window[k]?Promise.resolve():new Promise((r,n)=>{const s=document.createElement('script');s.src='/web/js/lib/'+u;s.onload=r;s.onerror=()=>{s.remove();n(new Error(u));};document.head.append(s);});
const HA=t=>{const d=NW()-t;return d<60?'ahora':d<3600?(d/60|0)+' min':d<86400?(d/3600|0)+' h':d<604800?(d/86400|0)+' d':new Date(t*1e3).toLocaleDateString('es');};
const CSS=`.MU{text-align:left}.MU *{box-sizing:border-box}
.MU_R{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
.MU_R.c{justify-content:center}
.MU_S{font-size:.78rem;color:rgba(var(--W1),.6)}
.MU_G{column-width:270px;column-gap:14px}
.MU_N{break-inside:avoid;margin-bottom:14px;padding:13px 15px;border-radius:18px;background:rgba(var(--W1),.07);border:1px solid rgba(var(--W1),.14);cursor:pointer}
.MU_H{display:flex;gap:9px;align-items:center;margin-bottom:7px;font-size:.74rem;color:rgba(var(--W1),.6)}
.MU_H b{color:rgba(var(--W1),.9);font-weight:600}
.MU_A{width:30px;height:30px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.8rem;color:#111;position:relative;overflow:hidden}
.MU_A img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.MU_T{font-size:.92rem;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.MU_P{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.MU_P :is(img,video){max-width:100%;max-height:60vh;border-radius:12px;display:block}
.MU button[data-k]{padding:5px 11px;font-size:.8rem;border-radius:14px}
.MU textarea{width:100%;max-width:none;min-height:80px;resize:vertical;margin:0 0 8px}
.MU_F{max-width:560px;margin:0 auto 14px}
.MU_E{text-align:center;padding:36px 14px;color:rgba(var(--W1),.55)}
dialog.MU{box-sizing:border-box;--DP:16px;max-width:min(600px,calc(100vw - 24px));max-height:calc(100dvh - 40px);overflow-y:auto}
dialog.MU .MU_N{cursor:auto;margin-bottom:8px}
dialog.MU .MU_N.r{margin-left:18px;background:rgba(var(--W1),.04)}
.MU_X{margin-bottom:10px;font-weight:600}
.MU [hidden]{display:none!important}
div.MU{overflow-x:clip}`;

export function MU1(B,o){
  let N=o.N,P=o.P,G=o.g||'',FI=0,TD=0,T0=0,pg=0,HM=new Set(L1('mu_h',[])),MT=0,GP=o.l||'',MK=localStorage.getItem('mu_d')||'',FM=null,HD=null,CY='',GE=0,UZ=0,TN=0,LC=[],NP=0,SW=null,SG=0,YK='',YC=null,LV=+localStorage.getItem('mu_v')||SL_NW()-604800;
  const AC=new AbortController(),PP=()=>window.GridFit?window.GridFit.itemsPerPage(GR,270,145,14,120):PG;
  const C0=L1('mu_c',[]);let GG=typeof C0[0]==='string'&&ZQ.test(C0[0])?C0[0]:Z0;
  const OP=!o.P,BL=new Set(L1('mu_b',[])),SN=new Set(),NT=new Map(),RA=new Map(),RX=new Map(),DL=new Map(),KC=new Map(),MI=L1('mu_m',{}),SF=L1('mu_f',{}),CC=new Map(),CN=new Set();
  const K0=localStorage.getItem('mu_k')||(()=>{const k=HX(crypto.getRandomValues(new Uint8Array(32)));try{localStorage.setItem('mu_k',k);}catch(e){}return k;})();
  const DK=x=>UH(N.getEventHash({pubkey:K0,created_at:0,kind:0,tags:[],content:'muro:'+x}));
  const KY=g=>{let k=KC.get(g);if(!k){const s=DK(g);KC.set(g,k={s,p:N.getPublicKey(s)});}return k;};
  const YO=()=>{const k=localStorage.getItem('cw_k')||'',n=(localStorage.getItem('cw_n')||'').replace(/\s+/g,' ').trim().slice(0,24);if(!IH.test(k)||!n||!N)return null;if(k!==YK){YK=k;const s=UH(k);YC={s,p:N.getPublicKey(s)};}return{s:YC.s,p:YC.p,n};};
  const ME=g=>localStorage.getItem('mu_a')!=='1'&&YO()||KY(g),MY=n=>n.i in MI||n.p===(YO()||{}).p,KF=n=>(n.p===(YO()||{}).p?YO():KY(n.i in MI?MI[n.i]:n.g)).s;
  const MK1=()=>[...new Set([...(YO()?[YO().p]:[]),...Object.values(MI).map(z=>KY(z).p)])];
  const W=mk('div','MU'),R1=mk('div','MU_R c'),R2=mk('div','MU_R c'),R3=mk('div','MU_R c'),FO=mk('div','MU_F'),NV=BN('',()=>{NT.forEach(n=>{n.w=0;});pg=0;DR(1);}),GR=mk('div','MU_G'),PN=mk('nav'),MS=mk('div','MU_S');
  const ST=mk('style','',CSS);MS.style.textAlign='center';MS.setAttribute('role','status');NV.hidden=true;FO.hidden=true;
  W.append(ST,R1,R2,R3,MS,FO,NV,GR,PN);B.replaceChildren(W);
  LB('GridFit.js','GridFit').then(()=>{if(FI)return;SW=window.GridFit.SW1(GR,{sig:AC.signal,n:()=>NP,p:()=>pg,ok:()=>!FI,go:i=>{pg=i;clearTimeout(TD);TD=0;D1(1);},fill:(e,i)=>{const k=PP();e.replaceChildren(...LC.slice(i*k,i*k+k).map(n=>(n.c||(n.c=CA(n))).cloneNode(true)));}});DR(1);},()=>{});
  let TS=0;const SY=(x,k)=>{[MS,HD&&HD.s].forEach(e=>{if(e)e.textContent=x;});clearTimeout(TS);if(!k)TS=setTimeout(()=>SY('',1),5000);};
  const HI=n=>HM.has(n.i)||HM.has(n.p)||BL.has(n.i)||BL.has(n.p)||n.e&&n.e<=NW();
  const NM=n=>n.n||'Anonimo',ZT=g=>'📍 '+Z.ZN1(g);

  const QI=(i,p)=>{
    const n=NT.get(i),x=RX.get(i);
    if(n&&n.p===p){NT.delete(i);n.r?UP(n.r):DR();return 1;}
    if(x&&x[2]===p){const m=RA.get(x[0]),s=m&&m.get(x[1]);if(s)s.delete(p);RX.delete(i);UP(x[0]);return 1;}
    return 0;
  };
  function IN(v){
    if(FI||!v||SN.has(v.id)||!IH.test(v.pubkey)||String(v.content).length>16000||!N.verifyEvent(v))return;
    SN.add(v.id);
    if(v.kind===5)return v.tags.forEach(t=>{if(t[0]==='e'&&!QI(t[1],v.pubkey)){let d=DL.get(t[1]);if(!d)DL.set(t[1],d=new Set());d.add(v.pubkey);}});
    if(DL.has(v.id)&&DL.get(v.id).has(v.pubkey))return;
    if(v.kind===7){
      const i=(v.tags.filter(t=>t[0]==='e').pop()||[])[1],c=v.content.trim(),e=!c||c==='+'?'❤️':c;
      if(!i||!/\p{Extended_Pictographic}/u.test(e)||e.length>14||TG(v,'action'))return;
      let m=RA.get(i);if(!m)RA.set(i,m=new Map());
      let s=m.get(e);if(!s)m.set(e,s=new Map());
      s.set(v.pubkey,v.id);RX.set(v.id,[i,e,v.pubkey]);return UP(i);
    }
    if(v.kind!==1)return;
    const E=v.tags.filter(t=>t[0]==='e'&&IH.test(t[1]||'')&&t[3]!=='mention'),r=(E.find(t=>t[3]==='root')||E[0]||[])[1]||'',e=+TG(v,'expiration')||0,g=(v.tags.find(t=>t[0]==='g'&&ZQ.test(t[1]||''))||[])[1]||'';
    if(e&&e<=NW())return;
    const f=v.tags.filter(t=>t[0]==='imeta').slice(0,4).map(t=>{const d={};t.slice(1).forEach(x=>{const k=String(x).indexOf(' ');if(k>0)d[x.slice(0,k)]=x.slice(k+1).trim();});return d;}).filter(d=>/^https:\/\/[^\s]+$/.test(d.url||''));
    if(!v.content.trim()&&!f.length)return;
    NT.set(v.id,{i:v.id,p:v.pubkey,t:Math.min(v.created_at,NW()),x:v.content.trim(),n:String(TG(v,'n')||'').replace(/\s+/g,' ').trim().slice(0,30),g,e,r,f,o:v.tags.some(t=>t[0]==='t'&&t[1]==='teleport'),w:!r&&v.created_at>TN&&!MY({i:v.id,p:v.pubkey}),v});
    if(r)return UP(r);
    DR();
  }
  const LS=()=>{const c={};return[...NT.values()].filter(n=>!n.r&&!n.w&&!HI(n)&&(!SG||SF[n.p])).sort((a,b)=>b.t-a.t).filter(n=>SG||MY(n)||(c[n.p]=(c[n.p]||0)+1)<6);};
  const RP=i=>[...NT.values()].filter(n=>n.r===i&&!HI(n)).sort((a,b)=>a.t-b.t);
  const DR=x=>{if(x){clearTimeout(TD);TD=0;return D1();}if(!TD&&!FI)TD=setTimeout(()=>{TD=0;GR.style.transform||GR.classList.contains('DRG')?DR():D1();},250);};
  function D1(s){
    if(FI)return;
    const l=LS(),k=PP(),n=Math.ceil(l.length/k),w=[...NT.values()].filter(n=>n.w&&!HI(n)).length;
    pg=Math.max(0,Math.min(pg,n-1));LC=l;NP=n;
    NV.hidden=!w;NV.textContent='⬆️ '+w+(w>1?' notas nuevas':' nota nueva');NV.style.cssText='display:'+(w?'flex':'none')+';margin:0 auto 12px';
    GR.replaceChildren(...l.length?l.slice(pg*k,pg*k+k).map(n=>n.c||(n.c=CA(n))):[mk('div','MU_E',Date.now()-T0<5000?'Cargando...':SG?'Todavia no hay notas de quienes seguis.':'Todavia no hay notas en esta zona. Escribi la primera.')]);
    if(window.GridFit){window.GridFit.PN1(PN,pg,n,i=>{pg=i;DR(1);W.scrollIntoView({block:'start'});});if(SW&&!s)SW.pre();}
    if(HD&&!NT.has(HD.i))HD.close();
  }
  function UP(i){
    const n=NT.get(i);if(!n)return;
    if(n.q)n.q();if(n.r)return UP(n.r);
    if(HD&&HD.i===i)HD.u();
  }
  function TX(e,t){
    let l=0;
    for(const r of t.matchAll(/https?:\/\/[^\s<>"']+/g)){const a=mk('a','',r[0]);a.href=r[0];a.target='_blank';a.rel='noopener noreferrer nofollow ugc';a.onclick=x=>x.stopPropagation();e.append(t.slice(l,r.index),a);l=r.index+r[0].length;}
    e.append(t.slice(l));
  }
  function FT(f){
    const h=new URL(f.url).hostname,v=/^video\//.test(f.m||''),i=v||!f.m||/^image\//.test(f.m);
    const b=BN((v?'🎬 Ver video':i?'🖼️ Ver foto':'📎 Abrir archivo')+(+f.size>0?' · '+SZ(+f.size):''),async()=>{
      if(!i){const a=mk('a');a.href=f.url;a.target='_blank';a.rel='noopener noreferrer';return a.click();}
      const m=mk(v?'video':'img');m.referrerPolicy='no-referrer';if(v)m.controls=true;else m.alt='Foto de la nota';
      m.onerror=async()=>{m.onerror=()=>{b.hidden=false;b.textContent='Foto no disponible';m.remove();};try{await LB('MediaUP.js','MUP4');if(!window.MUP5(f.url))throw 0;const u=URL.createObjectURL(await(await window.MUP4(f.url)).blob());m.onload=m.onloadeddata=()=>URL.revokeObjectURL(u);m.src=u;}catch(e){m.onerror();}};
      m.onclick=x=>x.stopPropagation();m.src=f.url;b.before(m);b.hidden=true;
    },'k');
    b.title=h;return b;
  }
  function CA(n,d){
    const c=mk('div','MU_N'+(n.r?' r':'')),h=mk('div','MU_H'),a=mk('div','MU_A',n.n?n.n.slice(0,1).toUpperCase():'🤫'),t=mk('div'),x=mk('div','MU_T'),f=mk('div','MU_P');
    a.style.background=COL[parseInt(n.p.slice(0,4),16)%COL.length];
    const im=mk('img');im.alt='';im.loading='lazy';im.decoding='async';im.referrerPolicy='no-referrer';im.onerror=()=>im.remove();im.src=SL_AV(n.p);a.append(im);
    t.append(mk('b','',NM(n)),' #'+n.p.slice(-4)+(MY(n)?' · tuya':SF[n.p]?' · 👤':''),mk('br'),HA(n.t)+(n.g&&(d||n.g!==G)&&!n.r?' · '+ZT(n.g):'')+(n.o?' · ✈️ de lejos':'')+(n.e?' · ⏳ '+HV(n.e):''));
    h.append(a,t);TX(x,d||n.x.length<500?n.x:n.x.slice(0,480)+'...');c.append(h);if(n.x)c.append(x);
    if(n.f.length){const p=mk('div','MU_P');p.append(...n.f.map(FT));c.append(p);}
    const q=()=>{
      const R=[...RA.get(n.i)||[]].filter(([,s])=>s.size).map(([e,s])=>{const m=s.has(ME(n.g).p),b=BN(e+' '+s.size,()=>RC(n,e),'k');b.setAttribute('aria-pressed',m);return b;}),k=RP(n.i).length;
      f.replaceChildren(...R,BN('🙂',()=>{f.replaceChildren(...EM.map(e=>BN(e,()=>{RC(n,e);q();},'k')));},'k'),...n.r?[]:[BN('💬 '+(k||'Comentar'),()=>OH(n),'k')],BN('⋯',()=>MN(n),'k'),...n.r&&d?[BN('Responder',()=>d(n),'k')]:[]);
    };
    if(d)(n.Q||(n.Q=[]))[0]=q;else n.q1=q;
    n.q=()=>{if(n.q1)n.q1();if(n.Q)n.Q[0]();};
    q();c.append(f);if(!d)c.onclick=()=>OH(n);
    return c;
  }
  const HV=e=>{const d=e-NW();return d<3600?Math.max(1,d/60|0)+' min':d<86400?Math.ceil(d/3600)+' h':Math.ceil(d/86400)+' d';};

  const RT=async g=>g?[...new Set([...await Z.ZR1(g,[]),...SL_PV])]:SL_PV;
  const EN=async(g,k,t,c,s)=>{
    const v=N.finalizeEvent({kind:k,created_at:NW(),tags:[...(g?[['g',g]]:[]),...t],content:c},s||ME(g).s),r=await RT(g);
    return{v,k:new Promise(f=>P.p(v,r,f))};
  };
  async function RC(n,e){
    const I=ME(n.g),y=I.p,s=RA.get(n.i)&&RA.get(n.i).get(e),z=s&&s.get(y);
    if(z){QI(z,y);return EN(n.g,5,[['e',z]],'',I.s);}
    IN((await EN(n.g,7,[['e',n.i],['p',n.p]],e,I.s)).v);
  }
  async function PU(x,f,d,n,h){
    const g=n?n.g:G,T=[],I=ME(g);
    if(d)T.push(['expiration',String(NW()+d)]);
    if(!n)T.push(['t',TA]);
    if(g&&!n&&GP&&!Z.ZB1(g).includes(GP.slice(0,g.length)))T.push(['t','teleport']);
    if(n){T.push(['e',n.i,'','root']);if(h&&h!==n)T.push(['e',h.i,'','reply']);T.push(['p',(h||n).p]);}
    if(I.n)T.push(['n',I.n]);
    T.push(...f);
    const{v,k}=await EN(g,1,T,x,I.s);
    MI[v.id]=g;L2('mu_m',Object.fromEntries(Object.entries(MI).slice(-300)));IN(v);
    SY('Publicando...',1);
    const s=await k;SY(s===1?'Publicada':'Error al publicar, proba de nuevo');if(s===1)CS1();
    if(s!==1){SN.delete(v.id);NT.delete(v.id);delete MI[v.id];L2('mu_m',MI);n?UP(n.i):DR();}
    return s===1;
  }
  async function UF(F){
    await LB('MediaUP.js','MUP3');
    const b=await createImageBitmap(F),e=Math.min(1,1600/Math.max(b.width,b.height)),c=mk('canvas');
    c.width=Math.round(b.width*e);c.height=Math.round(b.height*e);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();
    const B2=await new Promise((r,n)=>c.toBlob(x=>x?r(x):n(new Error('foto')),'image/jpeg',.82)),x=HX(new Uint8Array(await crypto.subtle.digest('SHA-256',await B2.arrayBuffer())));
    return['imeta','url '+await window.MUP3(B2,x,AU(x,'upload'),'.jpg'),'m image/jpeg','x '+x,'size '+B2.size,'dim '+c.width+'x'+c.height];
  }
  const AU=(x,a)=>'Nostr '+btoa(JSON.stringify(N.finalizeEvent({kind:24242,created_at:NW()-60,tags:[['t',a],['x',x],['expiration',String(NW()+3600)]],content:a},DK('foto:'+x))));
  async function BR(n){
    const g=n.i in MI?MI[n.i]:n.g,K=KF(n);QI(n.i,n.p);
    LB('MediaUP.js','MUP7').then(()=>n.f.forEach(f=>{const x=window.MUP5(f.url);if(x)window.MUP7(x,AU(x,'delete'));}),()=>{});
    SY('Borrando...',1);
    const s=await(await EN(g,5,[['e',n.i],...(n.r?[]:[['t',TA]])],'',K)).k;SY(s===1?'Borrada':'Error al borrar');
  }
  const MP=async l=>{
    HM=new Set(l.slice(-900));L2('mu_h',[...HM]);DR(1);
    const v=N.finalizeEvent({kind:30078,created_at:Math.max(NW(),MT+1),tags:[['d','cheagana:muro']],content:JSON.stringify([...HM])},UH(MK));MT=v.created_at;
    P.p(v,SL_PV,s=>SY(s===1?'Oculta para todos':'Error al ocultar'));
  };

  function CP(n,h,ok){
    const w=mk('div'),t=mk('textarea'),r=mk('div','MU_R'),s=mk('select'),fi=mk('input'),fl=mk('span','MU_S'),lb=mk('label','',''),pb=BN(n?'Enviar':'Publicar',go);
    let F=[];
    t.maxLength=n?1000:2000;t.placeholder=n?'Comentar...':'Escribi algo...';t.setAttribute('aria-label',t.placeholder);
    DU.forEach(([x,v])=>{const p=mk('option','',n?x:'Dura: '+x);p.value=v;s.append(p);});s.setAttribute('aria-label','Cuanto dura');
    const ai=mk('select'),AO=()=>{const y=YO();ai.replaceChildren(...(y?[[y.n+' #'+y.p.slice(-4),'0'],['Anonimo','1']]:[['Anonimo','1'],['✏️ Poner apodo','n']]).map(([x,v])=>{const p=mk('option','','Como: '+x);p.value=v;return p;}));ai.value=y&&localStorage.getItem('mu_a')!=='1'?'0':'1';};
    ai.setAttribute('aria-label','Publicar como');ai.onchange=()=>{if(ai.value==='n'){AO();return NA(AO);}try{localStorage.setItem('mu_a',ai.value);}catch(e){}};AO();
    fi.type='file';fi.accept='image/*';fi.multiple=true;fi.hidden=true;fi.onchange=()=>{F=[...fi.files].slice(0,4);fl.textContent=F.length?F.length+(F.length>1?' fotos':' foto'):'';};
    r.append(BN('📷 Foto',()=>fi.click()),fi,ai,...n?[]:[s],pb,fl);w.append(t,r);
    async function go(){
      const x=t.value.trim();
      if(/^mod:/.test(x)){let y='';try{y=N.getPublicKey(UH(x.slice(4)));}catch(e){}if(y===MO){MK=x.slice(4);localStorage.setItem('mu_d',MK);SY('Modo dueno activado');}else SY('Clave incorrecta');t.value='';return;}
      if(!x&&!F.length)return;
      const u=L1('mu_t',[]).filter(a=>a>NW()-600);
      if(u.length>=6)return SY('Espera unos minutos para publicar de nuevo');
      pb.disabled=true;
      try{
        const I=[];for(const f of F){SY('Subiendo foto...',1);I.push(await UF(f));}
        if(await PU(x,I,n?0:+s.value,n,h&&h())){L2('mu_t',[...u,NW()]);t.value='';F=[];fi.value='';fl.textContent='';if(ok)ok();}
      }catch(e){SY(F.length?'Error al subir la foto':'Error al publicar');}
      pb.disabled=false;
    }
    w.t=t;w.a=AO;return w;
  }
  function NA(f){
    const d=DG(),i=mk('input');d.style.width='360px';i.maxLength=24;i.placeholder='Tu nombre...';i.setAttribute('aria-label','Tu nombre');i.style.cssText='width:100%;max-width:none;margin:8px 0 10px';
    const ok=()=>{const x=i.value.replace(/\s+/g,' ').trim();if(!x)return;try{if(!IH.test(localStorage.getItem('cw_k')||''))localStorage.setItem('cw_k',HX(crypto.getRandomValues(new Uint8Array(32))));localStorage.setItem('cw_n',x);localStorage.setItem('mu_a','0');}catch(e){}d.close();CS1();f();};
    i.onkeydown=e=>{if(e.key==='Enter')ok();};
    d.append(ST.cloneNode(true),mk('div','MU_X','Tu nombre'),mk('div','MU_S','Es el mismo de Secret Chat'),i,BN('Guardar',ok),' ',BN('Cancelar',()=>d.close()));d.showModal();i.focus();
  }
  function DG(){const d=mk('dialog','MU'),q=CZ1(()=>d.close());d.addEventListener('close',()=>{q();d.remove();if(!document.querySelector('dialog.MU'))document.body.style.overflow='';});d.onclick=e=>{if(e.target===d)d.close();};document.body.append(d);document.body.style.overflow='hidden';return d;}
  function OH(n){
    if(HD)HD.close();
    let cz=0;CC.forEach((x,k)=>{if(x.r===n.i){CC.delete(k);cz=1;}});if(cz)CH();
    const d=DG(),l=mk('div'),z=mk('div','MU_S');let h=null;
    const q=mk('div','MU_S'),c=CP(n,()=>h,()=>{h=null;q.textContent='';});
    const RR=m=>{h=m;q.textContent='Respondes a '+NM(m)+' #'+m.p.slice(-4);c.t.focus();};
    z.setAttribute('role','status');
    d.i=n.i;d.s=z;d.u=()=>{const r=RP(n.i);r.forEach(m=>{m.d=m.d||CA(m,RR);});if(l.childElementCount!==r.length||[...l.children].some((e,i)=>e!==r[i].d))l.replaceChildren(...r.map(m=>m.d));};
    const x=BN('✕',()=>d.close());x.dataset.x=1;x.setAttribute('aria-label','Cerrar');
    d.append(ST.cloneNode(true),x,mk('div','MU_X','Comentarios'),CA(n,RR),l,z,q,c);d.u();HD=d;
    d.addEventListener('close',()=>{P.x('mu-h');n.Q=null;RP(n.i).forEach(m=>{m.d=null;});if(HD===d)HD=null;});
    d.showModal();
    RT(n.g).then(r=>{if(HD===d)P.s('mu-h',r,()=>[{kinds:[1,5,7],'#e':[n.i,...RP(n.i).map(m=>m.i)].slice(0,80),limit:300}],IN);});
  }
  function MN(n){
    const d=DG(),A=(x,f)=>{const b=BN(x,()=>{d.close();f();});b.style.cssText='width:100%;margin-bottom:8px';d.append(b);},S=x=>{BL.add(x);L2('mu_b',[...BL].slice(-500));DR(1);if(n.r)UP(n.r);};
    d.style.width='320px';d.append(ST.cloneNode(true));
    if(!n.r)A('🔗 Copiar enlace',()=>CE((n.g||'0')+'.'+n.i));
    if(n.x)A('📋 Copiar texto',()=>navigator.clipboard.writeText(n.x).then(()=>SY('Copiado'),()=>SY('Error Portapapeles')));
    if(!MY(n)){A(SF[n.p]?'Dejar de seguir a '+NM(n):'👤 Seguir a '+NM(n)+' #'+n.p.slice(-4),()=>SQ(n.p,NM(n),n.g));if(!o.g)A('✉️ Mensaje privado',()=>PV(n.p));}
    if(MY(n))A('🗑️ Borrar',()=>BR(n));
    else{A('Ocultar esta nota',()=>S(n.i));A('Ocultar todo de #'+n.p.slice(-4),()=>S(n.p));}
    if(MK){A('🛡️ Ocultar para todos',()=>MP([...HM,n.i]));A('🛡️ Ocultar al autor para todos',()=>MP([...HM,n.p]));}
    A('Cerrar',()=>{});d.showModal();
  }
  async function PV(p){try{const h=/data-r="([^"]+)"/.exec(await(await fetch('/A/Secret_Chat')).text());if(!h)throw 0;const a=mk('a');a.href='#'+h[1]+'#'+N.npub(p);document.body.append(a);a.click();a.remove();}catch(e){SY('Error Secret Chat');}}
  function SQ(p,x,g){if(SF[p])delete SF[p];else SF[p]=[x,g||''];L2('mu_f',SF);NT.forEach(m=>{if(m.p===p)m.c=null;});SY(SF[p]?'Siguiendo a '+x:'Dejaste de seguir a '+x);if(SG&&!Object.keys(SF).length)return GO(GG);CH();DR(1);}
  function FD(){const d=DG();d.style.width='360px';d.append(ST.cloneNode(true),mk('div','MU_X','Siguiendo'));Object.entries(SF).forEach(([p,[x]])=>{const b=BN('✕ '+x+' #'+p.slice(-4),()=>{b.remove();SQ(p,x);});b.style.cssText='width:100%;margin-bottom:8px';d.append(b);});d.append(BN('Cerrar',()=>d.close()));d.showModal();}
  const AV=v=>{
    if(FI||!v||CN.has(v.id)||v.kind!==1||!IH.test(v.pubkey)||!N.verifyEvent(v))return;CN.add(v.id);
    const E=v.tags.filter(t=>t[0]==='e'&&IH.test(t[1]||'')&&t[3]!=='mention'),r=(E.find(t=>t[3]==='root')||E[0]||[])[1],g=TG(v,'g')||'',e=+TG(v,'expiration')||0;
    const K=MK1();
    if(!r||v.created_at<=LV||e&&e<=NW()||K.includes(v.pubkey)||!v.tags.some(t=>t[0]==='p'&&K.includes(t[1]))||BL.has(v.pubkey)||HM.has(v.pubkey)||o.g&&g!==o.g||HD&&HD.i===r)return;
    CC.set(v.id,{v,r,g});CH();
  };
  const CS1=()=>{if(FI||!P)return;P.x('mu-c');if(MK1().length)P.s('mu-c',SL_PV,()=>[{kinds:[1],'#p':MK1(),since:LV,limit:100}],AV);};
  function CL(){
    const d=DG();d.style.width='420px';d.append(ST.cloneNode(true),mk('div','MU_X','Comentarios nuevos'));
    [...CC.values()].sort((a,b)=>b.v.created_at-a.v.created_at).forEach(({v,r,g})=>{const b=BN(String(TG(v,'n')||'Anonimo').replace(/\s+/g,' ').trim().slice(0,30)+' #'+v.pubkey.slice(-4)+': '+v.content.replace(/\s+/g,' ').trim().slice(0,90)+' · '+HA(v.created_at),()=>{d.close();OA(r,g);});b.style.cssText='width:100%;margin-bottom:8px;text-align:left';d.append(b);});
    d.append(BN('Cerrar',()=>d.close()));d.showModal();
    LV=NW();try{localStorage.setItem('mu_v',LV);}catch(e){}CC.clear();CH();
  }
  function OA(i,g){
    if(!o.g&&g&&ZQ.test(g)&&(g!==G||SG)){UZ=1;GO(g);}
    let k=0;const A=()=>{if(!k&&!FI&&NT.has(i)){k=1;P.x('mu-a');const n=NT.get(i);n.w=0;OH(n);}};
    A();if(k)return;
    RT(G).then(r=>{if(!k&&!FI)P.s('mu-a',r,()=>[{ids:[i]}],v=>{IN(v);A();});});
    setTimeout(()=>{if(!k&&!FI){P.x('mu-a');SY('Esa nota ya no esta');}},9000);
  }
  const CE=c=>navigator.clipboard.writeText('https://cheagana.com/A/Notas_Anonimas#'+c).then(()=>SY('Enlace copiado'),()=>SY('Error Portapapeles'));

  function GO(g,f){
    G=g;SG=f?1:0;pg=0;T0=Date.now();TN=NW();NT.clear();RA.clear();RX.clear();DL.clear();SN.clear();if(HD)HD.close();P.x('mu-l');
    CH();if(!f&&C0[0]===g&&Array.isArray(C0[1]))C0[1].forEach(IN);DR(1);
    const A=Object.keys(SF),q=SG;
    (f?Promise.all([...new Set(Object.values(SF).map(x=>x[1]).filter(z=>z&&ZQ.test(z)))].slice(0,4).map(z=>Z.ZR1(z,[]))).then(l=>l.flat()):Z.ZR1(g,[])).then(r=>{if(FI||G!==g||SG!==q)return;T0=Date.now();setTimeout(()=>{if(!FI&&G===g&&SG===q)DR();},5200);P.s('mu-l',[...new Set([...r,...SL_PV])],()=>f?[{kinds:[1,5],authors:A,limit:300},{kinds:[1,7],'#p':A,limit:400}]:[{kinds:[1,5,7],'#g':Z.ZB1(g),limit:200}],IN);});
  }
  const GZ=()=>CY==='PY'||!CY&&(!GP||[Z0,...LK].some(k=>GP.startsWith(k)))?Z0:GP?GP.slice(0,2):Z.ZC2(CY)||Z0;
  const AJ=()=>{const g=GZ();if(g!==GG){GG=g;if(!UZ)return GO(g);}CH();};
  function CH(){
    const C=(x,a,f)=>{const b=BN(x,f);b.setAttribute('aria-pressed',a);return b;},U=g=>()=>{UZ=1;GO(g);};
    R1.hidden=R2.hidden=!!o.g;
    if(!o.g){
      const L=GG===Z0?GP?Z.ZN2(LK.map(k=>[k,...Z.GD1(k)]),GP,9):LK:[];
      R1.replaceChildren(C('🌎 '+Z.ZN1(GG),G===GG,U(GG)),...L.map(g=>C(Z.ZN1(g),G===g,U(g))),...Object.keys(SF).length?[C('👥 Siguiendo',!!SG,()=>{UZ=1;GO('',1);})]:[],C('➕ Zonas',false,ZS));
      R2.replaceChildren(...GP?(GG===Z0?[5,6,7]:[4,5,6,7]).map(n=>{const b=C('📍 '+Z.ZV[n],G===GP.slice(0,n),U(GP.slice(0,n)));b.dataset.k='k';return b;}):GE===1?[mk('span','MU_S','Para ver las notas de tu zona hace falta tu ubicacion'),BN('📍 Permitir ubicacion',UB,'k')]:[]);
      R2.hidden=!R2.childElementCount;
    }
    const w=BN('✍️ Escribir nota',()=>{FO.hidden=!FO.hidden;if(!FO.hidden){if(!FM)FO.append(FM=CP(null,null,()=>{FO.hidden=true;}));FM.a();FM.t.focus();}});
    if(SG){FO.hidden=true;R3.replaceChildren(mk('span','MU_S','Notas de quienes seguis'),BN('👥 '+Object.keys(SF).length,FD,'k'));}
    else{R3.replaceChildren(...G?[mk('span','MU_S',Z.ZN1(G)+' · #'+G+' y alrededores')]:[],w);if(!o.g)R3.append(BN('🔗',()=>CE(G)));}
    if(CC.size)R3.append(BN('💬 '+CC.size+(CC.size>1?' comentarios nuevos':' comentario nuevo'),CL));
  }
  function UB(){
    if(!navigator.geolocation)return;
    navigator.geolocation.getCurrentPosition(p=>{if(FI)return;GP=Z.GE1(p.coords.latitude,p.coords.longitude,8);GE=0;AJ();},e=>{if(FI)return;if(GE===1&&e.code===1)SY('Sin permiso: activa la ubicacion en los permisos del navegador o de la app');GE=e.code;CH();},{maximumAge:300000,timeout:15000});
  }
  function ZS(){
    const d=DG(),i=mk('input'),l=mk('div','MU_R');d.style.width='420px';
    i.placeholder='Codigo de zona, ej. 6ex0';i.maxLength=8;i.style.cssText='width:100%;max-width:none;margin:0 0 10px';
    const T=()=>{const f=i.value.trim().toLowerCase().replace(/^#/,''),c=f.length>1&&ZQ.test(f)?[f]:Object.keys(Z.ZP);l.replaceChildren(...c.map(g=>BN(Z.ZN1(g)+' #'+g,()=>{d.close();UZ=1;GO(g);})));};
    i.oninput=T;T();d.append(ST.cloneNode(true),i,l,BN('Cerrar',()=>d.close()));d.showModal();
  }
  (async()=>{
    MS.textContent='Conectando...';
    try{N=N||await SL_N1();}catch(e){MS.textContent='Error de conexion';return;}
    if(FI)return;
    if(!P)P=SL_R1({});
    MS.textContent='';
    P.s('mu-m',SL_PV,()=>[{kinds:[30078],authors:[MO],'#d':['cheagana:muro'],limit:1}],v=>{
      if(v.pubkey!==MO||v.created_at<=MT||!N.verifyEvent(v))return;
      try{const l=JSON.parse(v.content).filter(x=>IH.test(x));MT=v.created_at;HM=new Set(l);L2('mu_h',l);DR();if(HD)HD.u();}catch(e){}
    });
    const a=/^([0-9b-hjkmnp-z]{1,12})(?:\.([0-9a-f]{64}))?$/.exec(String(o.a||'').trim());
    const az=a&&a[1]!=='0'?a[1]:'';UZ=az?1:0;GO(o.g||az||GG);
    if(!o.g){Promise.resolve(window.__PL).then(()=>window.__ENV&&window.__ENV.cf).then(c=>{if(!FI){CY=c&&c.loc||'';AJ();}},()=>{});UB();}
    CS1();
    if(a&&a[2])OA(a[2]);
  })();
  const VI=()=>{if(!document.hidden&&P&&OP)P.v();};
  if(OP){document.addEventListener('visibilitychange',VI);window.addEventListener('online',VI);}
  return{fin(){
    if(FI)return;
    if(!o.g&&G===GG&&N&&NT.size)L2('mu_c',[G,LS().slice(0,60).map(n=>n.v)]);
    FI=1;clearTimeout(TD);clearTimeout(TS);AC.abort();
    document.querySelectorAll('dialog.MU').forEach(d=>d.close());
    document.removeEventListener('visibilitychange',VI);window.removeEventListener('online',VI);
    if(P)OP?P.fin():['mu-l','mu-h','mu-m','mu-a','mu-c'].forEach(P.x);
    B.replaceChildren();
  }};
}
