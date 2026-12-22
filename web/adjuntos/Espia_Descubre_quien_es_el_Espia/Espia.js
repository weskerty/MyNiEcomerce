import{RD1,RD_C,RD_T}from'../../js/lib/Red.js';
import{VZ1}from'../../js/lib/Voz.js';
import{CZ1}from'../../js/lib/Atras.js';
import{AM_T,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'../../js/lib/Amigos.js';
const MN=3,MX=10,TP=45,TV=60,TA=30,VU=2,NJ='Espia',RC=/^[A-Z0-9]{4,8}$/,IH=/^[0-9a-f]{64}$/;
const CO=['#d9534f','#d98a1f','#2f9e55','#8b5cd6','#d1558f','#3a6fd0','#c9621f','#17998c','#7a8a2a','#6b7785'];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=f;return b;};
const NZ=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const AZ=l=>{for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]];}return l;};
const HA=s=>{let h=7;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};

export function ES1(J,ini){
  let R=null,pf=null,fin=false,sala='',atras=null,S=null,Z=null,A=null,iv=0,tb=0,oc=false,voto='',ocup=false,uj='',dg=null,NN=null;
  const GE=new Map(),SE=new Map(),US=new Set(),CH=[];let PT={};
  const ctx=()=>{if(!A)try{const c=new AudioContext(),g=c.createGain();g.connect(c.destination);A={c,g};}catch(e){return null;}return A;};
  const VZ=VZ1({ctx,on:()=>pinta()});
  const yo=()=>R?.yo||'',nom=p=>p===yo()?(pf?pf.n:'Vos'):GE.get(p)?.n||'Invitado '+(100+HA(p)%900),gente=()=>[yo(),...GE.keys()];
  const pip=()=>{navigator.vibrate?.(120);const a=ctx();if(!a)return;const o=a.c.createOscillator(),g=a.c.createGain(),t=a.c.currentTime;o.frequency.value=660;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(a.g);o.start(t);o.stop(t+.3);};

  const nota=(t,q)=>{CH.push({t,q});if(CH.length>40)CH.shift();charla();};
  const lee=async()=>{pf=await AM_Y().catch(()=>null);};
  const ficha=()=>({k:'y',e:AM_F(pf,'espia',yo())});
  const activa=()=>S&&S.f!=='r',mio=()=>Z&&S&&S.d===yo();

  const manda=()=>{if(mio()){tb=Date.now();S.P=PT;R.todos({k:'e',s:S});}};
  const cambia=()=>{manda();pinta();};
  const empieza=async()=>{
    if(activa()||gente().length<MN)return;
    if(!NN)try{NN=(await(await fetch(new URL('palabras.txt',import.meta.url))).text()).split('\n').map(l=>l.split(':').map(x=>x.trim())).filter(x=>x[0]&&x[1]);}catch(e){return nota('Error Palabras');}
    if(activa()||gente().length<MN)return;
    let l=NN.filter(x=>!US.has(x[0]));if(!l.length){US.clear();l=NN;}
    const[w,h]=l[Math.random()*l.length|0],o=AZ(gente()).slice(0,MX),e=o[Math.random()*o.length|0],r=RD_T();US.add(w);
    Z={w,h,e,v:new Map()};S={r,d:yo(),f:'p',o,i:0,v:0,q:r+TP*1e3+4e3,c:[],n:[],P:PT};SE.clear();
    o.forEach(p=>{const m=p===e?{k:'s',r,h}:{k:'s',r,w};p===yo()?SE.set(r,m):R.a(p,m);});
    oc=false;voto='';cambia();
  };
  const sigue=()=>{S.i++;if(S.i>=S.o.length){S.i=0;S.v++;}if(S.v>=VU){S.f='v';S.q=RD_T()+TV*1e3;}else S.q=RD_T()+TP*1e3;cambia();};
  const cierra=(g,x)=>{
    if(g==='g')S.o.forEach(p=>{if(p!==Z.e)PT[p]=(PT[p]||0)+1;});else if(g==='e')PT[Z.e]=(PT[Z.e]||0)+2;
    S.f='r';S.q=0;S.R={g,e:Z.e,w:Z.w,x:x||'',a:S.a||'',v:[...Z.v]};cambia();Z=null;
  };
  const cuenta=()=>{
    const m={};Z.v.forEach(t=>m[t]=(m[t]||0)+1);const l=Object.entries(m).sort((a,b)=>b[1]-a[1]),x=l.length&&(l.length<2||l[0][1]>l[1][1])?l[0][0]:'';
    if(x!==Z.e)return cierra('e',x);S.x=x;S.f='a';S.q=RD_T()+TA*1e3;cambia();
  };
  const oye=(p,d)=>{
    if(!mio()||d.r!==S.r)return;
    if(d.k==='p'&&S.f==='p'&&S.o[S.i]===p){S.c.push([p,AM_T(d.x,40)]);sigue();}
    else if(d.k==='v'&&S.f==='v'&&S.o.includes(p)&&S.o.includes(d.t)&&d.t!==p){Z.v.set(p,d.t);S.n=[...Z.v.keys()];S.o.every(q=>Z.v.has(q))?cuenta():cambia();}
    else if(d.k==='a'&&S.f==='a'&&p===Z.e){S.a=AM_T(d.x,40);cierra(NZ(S.a)===NZ(Z.w)?'e':'g',S.x);}
  };
  const dice=d=>{if(!S)return;d.r=S.r;mio()?oye(yo(),d):R.a(S.d,d);};
  const seva=p=>{
    if(!S)return;
    if(S.d===p&&activa()){S=null;Z=null;nota('Se fue quien repartio las palabras, empiecen otra ronda');return;}
    if(!mio()||!activa()||!S.o.includes(p))return;
    const i=S.o.indexOf(p);S.o=S.o.filter(q=>q!==p);Z.v.delete(p);Z.v.forEach((t,q)=>{if(t===p)Z.v.delete(q);});S.n=[...Z.v.keys()];
    if(p===Z.e||S.o.length<MN)return cierra('n');
    if(S.f==='p'){if(i<S.i)S.i--;else if(i===S.i){S.i--;return sigue();}}
    else if(S.f==='v'&&S.o.every(q=>Z.v.has(q)))return cuenta();
    cambia();
  };
  const pulso=()=>{
    if(!sala)return;
    GE.forEach((g,p)=>{VZ.lugar(p,0,0,0);});
    J.querySelectorAll('[data-p]').forEach(e=>{const p=e.dataset.p;e.classList.toggle('ha',p===yo()?VZ.on&&VZ.habla():VZ.habla(p));});
    if(S?.q){const e=J.querySelector('.ES_T'),s=Math.max(0,Math.ceil((S.q-RD_T())/1e3));if(e&&e.textContent!==s+' s')e.textContent=s+' s';}
    if(!mio())return;
    if(activa()&&RD_T()>S.q){if(S.f==='p'){S.c.push([S.o[S.i],'']);sigue();}else if(S.f==='v')cuenta();else cierra('g',S.x);}
    else if(Date.now()-tb>3000)manda();
  };
  const estado=(p,s)=>{
    const L=l=>Array.isArray(l)?l.slice(0,MX).filter(q=>typeof q==='string'&&IH.test(q)):[];
    if(!s||s.d!==p||!Number.isFinite(s.r)||!/^[pvar]$/.test(s.f)||!Number.isFinite(s.q)||Math.abs(s.r-RD_T())>72e5)return;
    if(activa()&&S.d!==p&&GE.has(S.d)&&!(p<S.d&&Math.abs(s.r-S.r)<6000))return;
    if(activa()&&S.d===yo()&&!(p<yo()&&Math.abs(s.r-S.r)<6000))return;
    const o=L(s.o),n={r:s.r,d:p,f:s.f,o,i:s.i|0,v:s.v|0,q:s.q,c:(Array.isArray(s.c)?s.c:[]).slice(0,MX*VU).filter(x=>Array.isArray(x)&&IH.test(x[0])).map(x=>[x[0],AM_T(x[1],40)]),n:L(s.n)};
    if(s.f==='r'){const q=s.R||{};n.R={g:q.g,e:String(q.e),w:AM_T(q.w,40),x:String(q.x),a:AM_T(q.a,40),v:(Array.isArray(q.v)?q.v:[]).slice(0,MX).filter(x=>Array.isArray(x)&&IH.test(x[0])&&IH.test(x[1]))};}
    if(s.P&&typeof s.P==='object'){PT={};Object.entries(s.P).slice(0,40).forEach(([q,v])=>{if(IH.test(q)&&v>0&&v<1e4)PT[q]=v|0;});}
    if(Z){Z=null;}if(S?.r!==n.r){oc=false;voto='';}
    if(JSON.stringify([S,uj])===JSON.stringify([n,JSON.stringify(PT)]))return;uj=JSON.stringify(PT);S=n;pinta();
  };
  const dato=(p,d)=>{
    const g=GE.get(p);if(!g||!d||typeof d!=='object')return;
    if(d.k==='y'){const v=AM_V(NB,d.e,'espia',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;pinta();}}
    else if(d.k==='e')estado(p,d.s);
    else if(d.k==='s'){if(Number.isFinite(d.r)){SE.set(d.r,{w:d.w?AM_T(d.w,40):'',h:AM_T(d.h,80),d:p});if(SE.size>4)SE.delete(SE.keys().next().value);pinta();}}
    else if(d.k==='t'){const n=Date.now();if(n-(g.ch||0)<600)return;g.ch=n;const t=AM_T(d.t,160);if(t)nota(t,nom(p));}
    else oye(p,d);
  };
  let NB=null;
  const red=async()=>{
    if(R)return R;await window.__PL;NB=await(await import('../../js/lib/Salas.js')).SL_N1();
    return R=RD1({j:'espia1',max:MX,sala:c=>{if(sala&&sala!==c){sala=c;S=Z=null;pinta();}else sala=c;},conecta:(p,c)=>VZ.une(p,c),
      entra:p=>{GE.set(p,{n:''});R.a(p,ficha());if(mio())R.a(p,{k:'e',s:{...S,P:PT}});setTimeout(()=>GE.has(p)&&sala&&nota('👋 Entro '+nom(p)),900);pinta();},
      sale:p=>{if(!GE.has(p))return;if(sala)nota('🚪 Salio '+nom(p));GE.delete(p);VZ.MU.delete(p);seva(p);pinta();},
      lleno:()=>{sale();menu('Sala llena');},dato});
  };
  const entra=async(f,t)=>{
    if(ocup)return;if(!('RTCPeerConnection'in window))return menu('Este navegador no permite jugar en linea');
    ocup=true;ctx()?.c.resume();VZ.abre().then(k=>{if(k===false&&sala)nota('Sin permiso de microfono: escuchas y jugas escribiendo');});
    J.replaceChildren(el('h2','','🕵️ Espia'),el('p','ES_C',t));
    try{await red();if(fin)return;await lee();await Promise.race([f(R),new Promise((o,n)=>setTimeout(n,20000))]);if(!sala)throw 0;}
    catch(e){ocup=false;if(!fin){sale();menu('Error de conexion, proba de nuevo');}return;}
    ocup=false;if(fin)return;CH.length=0;PT={};S=Z=null;clearInterval(iv);iv=setInterval(pulso,200);atras=CZ1(()=>{atras=null;sale();menu();});pinta();
  };
  const sale=()=>{sala='';if(atras){const f=atras;atras=null;f();}clearInterval(iv);VZ.calla();if(R)R.salir();GE.clear();SE.clear();S=Z=null;dg?.close();};

  const abre=(...a)=>{
    dg?.close();const d=dg=el('dialog','ES_D'),q=CZ1(()=>d.close());d.append(...a,BT('Cerrar',()=>d.close()));d.onclick=e=>{if(e.target===d)d.close();};
    d.onclose=()=>{q();d.remove();if(dg===d)dg=null;};J.parentNode.append(d);d.showModal();
  };
  const persona=p=>{
    const g=GE.get(p);if(!g)return;const m=BT(VZ.MU.has(p)?'🔊 Escuchar':'🔇 Silenciar',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);m.textContent=VZ.MU.has(p)?'🔊 Escuchar':'🔇 Silenciar';pinta();}),a=[el('h3','',nom(p)),m];
    if(g.p){const T=()=>AM_S(g.p)?'Dejar de seguir':'👤 Seguir',s=BT(T(),()=>{AM_C(g.p,g.n.slice(0,-6));s.textContent=T();});a.push(s,el('p','ES_G','Seguir: ves sus notas en Notas Anonimas y lo podes invitar a jugar'));}
    abre(...a);
  };
  const cara=p=>{const c=el('span','ES_A',[...nom(p)][0].toUpperCase());c.style.background=CO[HA(p)%CO.length];return c;};
  let cb=null;
  const charla=()=>{if(!cb)return;cb.replaceChildren(...CH.map(m=>{const d=el('div');if(m.q)d.append(el('b','',m.q+': '));d.append(m.t);return d;}));cb.scrollTop=1e6;};

  const pista=(ph,t,f)=>{const i=el('input'),b=BT(t,()=>f(i));i.id='ES_I';i.maxLength=40;i.placeholder=ph;i.autocomplete='off';i.enterKeyHint='send';i.setAttribute('aria-label',ph);i.onkeydown=e=>{if(e.key==='Enter')f(i);};const d=el('div','ES_F');d.append(i,b);return d;};
  const fase=()=>{
    const P=el('div','ES_P'),me=yo(),H=(t,q)=>{const d=el('div','ES_H');d.append(el('b','',t));if(q)d.append(el('span','ES_T'));return d;};
    if(!S){
      const f=MN-gente().length;P.append(el('p','ES_C',f>0?(f===1?'Falta 1 persona':'Faltan '+f+' personas')+' para empezar':'Ya se puede empezar'),f>0?BT('📨 Invitar',invita):BT('▶ Empezar ronda',empieza,'RD_B1 ES_M'));return[P];
    }
    const j=S.o.includes(me),m=SE.get(S.r),s=m&&!m.w,r=[];
    if(S.f==='r'){
      const q=S.R;P.append(el('div','ES_W',q.g==='g'?'🎉 Gano el grupo':q.g==='e'?'🕵️ Gano el espia':'Ronda sin ganador'));
      P.append(el('p','ES_C','El espia era '+nom(q.e)+'. La palabra era '+q.w+'.'));
      if(q.g==='n')P.append(el('p','ES_G','Se fue gente y la ronda no pudo seguir'));
      else P.append(el('p','ES_G',q.x!==q.e?(q.x?'Votaron a '+nom(q.x)+', que no era':'Los votos no acusaron a nadie'):q.g==='e'?'Lo descubrieron, pero adivino la palabra':q.a?'Lo descubrieron y dijo '+q.a:'Lo descubrieron y no adivino'));
      q.v.forEach(([a,b])=>P.append(el('p','ES_G',nom(a)+' voto a '+nom(b))));
      const f=MN-gente().length;P.append(f>0?BT('📨 Invitar, faltan '+f,invita):BT('▶ Otra ronda',empieza,'RD_B1 ES_M'));r.push(P);
    }else{
      if(j&&m){
        const c=el('button','ES_K'+(oc?' oc':''));c.type='button';c.setAttribute('aria-label',oc?'Mostrar':'Ocultar');c.onclick=()=>{oc=!oc;pinta();};
        if(oc)c.append(el('b','','🙈'),el('span','','Toca para ver'));else c.append(el('span','',s?'Sos el espia. Disimula, tu pista es':'Tu palabra secreta es'),el('b','',s?m.h:m.w),el('span','','Toca para ocultar'));r.push(c);
      }else if(!j)r.push(el('p','ES_C','Hay una ronda en juego, entras en la proxima'));
      if(S.f==='p'){
        const t=S.o[S.i],y=t===me;P.append(H(y?'🎤 Es tu turno':'🎤 Habla '+nom(t),1),el('p','ES_G','Vuelta '+(S.v+1)+' de '+VU+(y?'. Deci o escribi una pista, sin nombrar la palabra':'')));
        if(y)P.append(pista('Tu pista','Listo',i=>{const x=AM_T(i.value,40);if(x&&m?.w&&NZ(x).includes(NZ(m.w))){i.value='';i.placeholder='No podes decir la palabra';return;}i.value='';dice({k:'p',x});}));
      }else if(S.f==='v'){
        P.append(H('🗳️ Quien es el espia?',1),el('p','ES_G',S.n.length+' de '+S.o.length+' votaron'));
        if(j){const g=el('div','ES_V');S.o.filter(p=>p!==me).forEach(p=>{const b=BT('',()=>{voto=p;dice({k:'v',t:p});pinta();});b.append(cara(p),el('span','',nom(p)));b.setAttribute('aria-pressed',voto===p);g.append(b);});P.append(g);}
      }else{P.append(H(s?'Te descubrieron. Adivina la palabra y ganas':'🕵️ Descubrieron al espia, puede adivinar la palabra',1));if(s)P.append(pista('La palabra es','Adivinar',i=>{const x=AM_T(i.value,40);if(x)dice({k:'a',x});}));}
      r.push(P);
    }
    if(S.c.length){const l=el('div','ES_L');S.c.forEach(([p,x])=>{const d=el('div');d.append(cara(p),el('b','',nom(p)),el('span','',x||'🎤'));l.append(d);});r.push(l);}
    return r;
  };
  const invita=()=>abre(el('h3','','📨 Invitar a la sala '+sala),AM_P(sala,NJ));
  let ut='';
  const pinta=()=>{
    if(!sala||fin||ocup)return;const vi=J.querySelector('#ES_I'),v0=vi?.value,f0=document.activeElement===vi&&vi,ci=J.querySelector('#ES_X'),c0=ci?.value,f1=document.activeElement===ci&&ci;
    const h=el('div','ES_B'),mi=BT(VZ.on?'🎤':'🎤🚫',()=>VZ.on?VZ.calla():VZ.abre());mi.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');
    h.append(el('b','','Sala '+sala),mi,BT('📨',invita),BT('🚪 Salir',()=>{sale();menu();}));h.children[2].setAttribute('aria-label','Invitar');
    const g=el('div','ES_J');gente().forEach(p=>{const b=el(p===yo()?'div':'button','ES_N'+(S?.f==='p'&&S.o[S.i]===p?' tu':'')+(S?.f==='v'&&S.n.includes(p)?' vo':''));b.dataset.p=p;if(p!==yo()){b.type='button';b.onclick=()=>persona(p);}b.append(cara(p),el('span','',(VZ.MU.has(p)?'🔇 ':'')+nom(p)),el('i','',String(PT[p]||0)));g.append(b);});
    cb=el('div','ES_CH');const x=el('input'),e=()=>{const t=AM_T(x.value,160);x.value='';if(t){R.todos({k:'t',t});nota(t,nom(yo()));}},f=el('div','ES_F');x.id='ES_X';x.maxLength=160;x.placeholder='Mensaje para la sala';x.autocomplete='off';x.enterKeyHint='send';x.setAttribute('aria-label',x.placeholder);x.onkeydown=k=>{if(k.key==='Enter')e();};f.append(x,BT('Enviar',e));
    J.replaceChildren(h,g,...fase(),cb,f);charla();
    const ni=J.querySelector('#ES_I');if(ni&&v0){ni.value=v0;}if(ni&&f0)ni.focus({preventScroll:true});if(c0)x.value=c0;if(f1)x.focus({preventScroll:true});
    const t=S?.f==='p'&&S.o[S.i]===yo()?S.r+'.'+S.v:'';if(t&&t!==ut)pip();ut=t;pulso();
  };

  let lis=null;
  const menu=t=>{
    if(fin)return;cb=null;const co=el('input');co.placeholder='Codigo de sala';co.maxLength=8;co.autocapitalize='characters';co.autocomplete='off';co.value=ini;co.setAttribute('aria-label',co.placeholder);
    const un=()=>{const c=co.value.trim().toUpperCase();if(!RC.test(c))return co.focus();ini='';entra(r=>r.entrar(c,false),'Entrando a la sala '+c);};co.onkeydown=e=>{if(e.key==='Enter')un();};
    const f=el('div','ES_F'),q=el('p','ES_C');f.append(co,BT('Unirse',un,ini?'RD_B1 ES_M':0));q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ');q.append(BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'ES_U'));lis=el('div','ES_LI');
    const c=el('details'),o=el('ol');['Todos reciben la misma palabra secreta, menos el espia: a el solo le toca una pista.','Por turnos, cada uno dice o escribe una pista sin nombrar la palabra. Son '+VU+' vueltas.','Despues votan quien es el espia. Si no lo descubren, gana el.','Si lo descubren, tiene una oportunidad de adivinar la palabra y ganar igual.'].forEach(x=>o.append(el('li','',x)));c.append(el('summary','','Como se juega'),o);
    J.replaceChildren(el('h2','','🕵️ Espia'),el('p','ES_C','Uno no sabe la palabra. Descubran quien es, de '+MN+' a '+MX+' personas.'),...(t?[el('p','ES_C',t)]:[]),q,BT('▶ Jugar',()=>entra(r=>r.jugar(),'Buscando partida'),'RD_B1 ES_M'),BT('🔒 Crear sala',()=>entra(r=>r.entrar(RD_C(),false,true),'Creando sala')),f,lis,c);
    red().then(r=>!fin&&!sala&&r.ver(l=>{if(!sala&&lis)lis.replaceChildren(...l.filter(x=>x.n<x.m).slice(0,5).map(x=>BT(x.c+' · '+x.n+' de '+x.m,()=>entra(r=>r.entrar(x.c,true),'Entrando a la sala '+x.c))));})).catch(()=>{});
  };
  const apodo=()=>{const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=pf?pf.n:'';const g=async()=>{const x=AM_T(i.value,24);if(!x)return i.focus();AM_G(x);await lee();dg?.close();menu();};i.onkeydown=e=>{if(e.key==='Enter')g();};abre(el('h3','','Tu apodo'),el('p','ES_G','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',g,'RD_B1 ES_M'));i.focus();};

  const FIN=()=>{if(fin)return;fin=true;sale();VZ.fin();if(R)R.fin();if(A)A.c.close();A=null;};
  document.addEventListener('contentUnload',FIN,{once:true});
  lee().then(()=>menu(ini?'Te invitaron a la sala '+ini:''));
  FIN.z={get S(){return S;},get Z(){return Z;},get R(){return R;},get sala(){return sala;},get PT(){return PT;},GE,SE,VZ,CH};
  return FIN;
}
