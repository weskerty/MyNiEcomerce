import{SM1,JU1,CL1,OR,AP,vale,HA,TPS}from'./Sim.js';
import{NI,ME as NM}from'./Mapas.js';
import{VI1,MD1}from'./Vista.js';
import{SN1}from'../Caca/Sonido.js';
import{RD1,RD_C,RD_T}from'../../js/lib/Red.js';
import{VZ1}from'../../js/lib/Voz.js';
import{SL_N1}from'../../js/lib/Salas.js';
import{AM_T as LI,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'../../js/lib/Amigos.js';
import{MN1}from'../../js/lib/Mando.js';
import{CZ1}from'../../js/lib/Atras.js';
const{sin,cos,PI,abs,min,max,hypot,exp,floor,random:RN}=Math,CL=(v,a,b)=>max(a,min(b,v)),RC=/^[A-Z0-9]{4,8}$/;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const LM=[0,1].map(m=>NM.map((x,i)=>i).filter(i=>NM[i].m===m)),MO=['🧠 Clasico','🐀 Ser la rata'],MX=[2,8],GR=['Facil','Medio','Dificil'],TE=['menulix','meadow-sunrise','assembly-line','foggy-streets-at-night','driving','beach-and-sailboats'],JJ=['anda','cae','trepa','frena','cava','lado','diag','pone'];
const HH=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h;},ti=s=>floor(s/60)+':'+String(floor(s%60)).padStart(2,'0');
const COL=[[1,1,1],[1.5,.75,.6],[.65,.95,1.6],[.7,1.5,.7],[1.6,1.35,.5],[1.4,.7,1.5],[.6,1.4,1.4],[.55,.55,.6]].map(c=>c.map(v=>.5+v/2)),CO=['#fff','#ff9c80','#7fc4ff','#8dea8d','#ffe06b','#f39aff','#7ff0f0','#aaa'];
export async function RF1(J){
  let fin=false,V=null,L=null,S=null,P=null,R=null,N=null,modo='menu',mo=0,sala='',solo=true,id=0,ul=0,ac=0,pf=null,nv=0,ron=1,log=[],pen=[],con=0,vel=1,ini='',atras=null,ocup=false,ga=0,hab=0,t0=0,tb=0,ts=0,ops=[],us=[],bo=[],sig=0,tmu=0,pp=false,cy=0,cp=.35,cd=7,lj=0,lis=null,mz={s:0,t:0,f:0},th=0,hov=null,rs=0,silb=0,esp=0,sh=0,PM=null,auto=null,qo=0;
  const GE=new Map(),RR=[null,null],TK=new Set(),TA={x:0,y:0,s:0},SO=SN1(),VZ=VZ1({ctx:()=>SO.salida,on:()=>micro()}),cam={x:10,y:20,z:26},pt={},VR=new Map(),LI0=[];
  const LO=(e,f,g,o)=>{e.addEventListener(f,g,o);LI0.push(()=>e.removeEventListener(f,g,o));};
  const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v);}catch(e){return null;}};
  const PG=new Set();try{for(const x of JSON.parse(LS('RF_G')))if(typeof x==='string')PG.add(x);}catch(e){}const ide=n=>NM[n].m+NM[n].n,hecho=n=>{PG.add(ide(n));LS('RF_G',JSON.stringify([...PG]));},toca1=m=>LM[m].find(n=>!PG.has(ide(n)))??LM[m][0];
  const au=new Audio();au.loop=true;au.volume=.22;au.preload='none';let mk=-1;const musica=()=>{if(fin||LS('RF_M')==='0'||document.hidden)return au.pause();const n=modo==='menu'?0:1+nv%5;if(n!==mk){mk=n;au.src='/web/recursos/audio/'+TE[n]+'.mp3';}if(au.paused)au.play().catch(()=>{});};
  J.replaceChildren();
  const lk=(t,u)=>{const a=el('a','',t);a.href=u;a.target='_blank';a.rel='noopener';return a;},cre=()=>{const p=el('p','RF_CR');p.append('Niveles, ideas y reglas: ',lk('Lix','https://github.com/SimonN/LixD'),' de Simon Naarmann y sus autores (CC0) y ',lk('openlem3d','https://github.com/danlehmann/openlem3d'),' de Daniel Lehmann (MIT) · Musica: Mike Spanner, Minim y mobius, de ',lk('Lix','https://www.lixgame.com'),' (CC0) · Rata, ratonera y texturas CC0: ',lk('Poly Haven','https://polyhaven.com'),' · ',lk('Three.js','https://threejs.org'),' (MIT)');return p;};
  const cv=el('canvas','RF_C'),hu=el('div','RF_H'),me=el('div','RF_M'),cg=el('div','RF_K');cg.append(el('b','','🐀 Ratas en Fuga'),el('span','RF_G','Cargando'),cre());J.append(cv,hu,me,cg);
  const H={pa:el('div','RF_PN'),ni:el('div','RF_NI'),ra:el('div','RF_RA'),no:el('div','RF_NO'),av:el('div','RF_AV'),ba:el('div','RF_BA'),hi:el('div','RF_HI'),bl:el('div','RF_BL'),ay:el('div','RF_AY'),mi:el('div','RF_MI')};H.no.setAttribute('aria-live','polite');
  const f1=el('div','RF_F1');H.a=el('span');H.b=el('span');H.c=el('span');f1.style.marginTop=0;f1.append(H.a,H.b,H.c);H.pa.append(f1);
  const Bt=(c,t,n,f)=>{const b=el('button','RF_B '+c,t);b.type='button';b.setAttribute('aria-label',n);if(f)b.onclick=f;return b;};
  const bv=Bt('RF_BV','🎤','Microfono',()=>voz());hu.append(H.pa,H.ni,H.ra,H.no,H.av,H.hi,H.ba,H.bl,H.ay,H.mi,Bt('RF_BM','⚙️','Menu',()=>opciones()),Bt('RF_BC','💬','Chat',()=>charla()),bv,Bt('RF_BJ','🧑','Jugadores',()=>jugadores()));
  const HB=HA.map((h,i)=>{const b=el('button','RF_HB',h[1]);b.type='button';b.setAttribute('aria-label',h[2]);b.title=h[2]+' ('+(i+1)+')';b.append(el('small'));b.onclick=()=>{b.blur();if(mo&&hab===i&&!TO())usa();else elige(i);};H.ba.append(b);return b;});
  const BP=Bt('','⏸️','Pausa',()=>pide('p')),BF=Bt('','⏩','Rapido',()=>pide('f')),BU=Bt('','⏪','Volver 5 segundos',()=>pide('u')),BO=Bt('','💥','Explotar todas',()=>{if(performance.now()-qo<2500)orden(['n']);else{qo=performance.now();aviso('Toca otra vez para explotar todas',2000);}}),BR=Bt('','🔄','Reiniciar',()=>pide('r')),BV=Bt('','👁️','Primera persona',()=>{pp=!pp;}),BQ=Bt('','📣','Silbar',()=>silba());
  const vd=document.getElementById('bg-video');vd?.pause();
  const FIN=()=>{if(fin)return;fin=true;vd?.play().catch(()=>{});cancelAnimationFrame(id);LI0.forEach(f=>f());au.pause();au.removeAttribute('src');VZ.fin();RR.forEach(r=>r?.fin());SO.cierra();V?.fin();document.body.classList.remove('RF_ON');if(document.pointerLockElement)document.exitPointerLock();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});};
  LO(document,'contentUnload',FIN,{once:true});
  const mob=matchMedia('(pointer:coarse)').matches,tope=mob?1:2,TO=()=>J.classList.contains('RF_TO');
  const man=LS('RF_Q'),n0=man!=null?+man:LS('perf')==='low'||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=2?0:LS('RF_A')!=null?min(tope,+LS('RF_A')):1;
  const g2=cv.getContext('webgl2',{alpha:false,antialias:n0>0,powerPreference:'high-performance'});if(!g2){cg.replaceChildren(el('b','','Activa WebGL en tu navegador para jugar'));return FIN;}
  const md=await MD1();if(fin)return FIN;V=VI1(cv,g2,n0,md);
  const med=()=>V.medida(J.clientWidth||innerWidth,J.clientHeight||innerHeight);LO(window,'resize',med);med();
  const yo=()=>R?.yo||'yo',nom=p=>GE.get(p)?.n||'Invitado '+(100+HH(p)%900),mn=()=>pf?pf.n:'Invitado '+(100+HH(yo())%900),co=p=>HH(p)%8,vib=(m,f=.6)=>{if(TO())navigator.vibrate?.(m);PA.vibra(f,Array.isArray(m)?200:m);};
  const todos=d=>{if(R&&!solo)R.todos(d);},jefe=()=>{let b=yo(),t=t0;for(const[p,g]of GE)if(g.t0&&(g.t0<t||g.t0===t&&p<b)){t=g.t0;b=p;}return b;},soy=()=>solo||jefe()===yo();
  const nota=(t,c)=>{const d=el('div',c||'',t);H.no.append(d);while(H.no.childElementCount>4)H.no.firstChild.remove();setTimeout(()=>d.remove(),c?9000:4500);};
  let avt=0;const aviso=(t,s=3500)=>{H.av.textContent=t;H.av.classList.add('on');clearTimeout(avt);avt=setTimeout(()=>H.av.classList.remove('on'),s);};
  const micro=()=>{bv.classList.toggle('no',!VZ.on);bv.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');},habla=async()=>{if(await VZ.abre()===false&&modo==='juego')aviso('Sin permiso de microfono, igual escuchas a los demas',4000);};micro();
  const voz=()=>VZ.on?VZ.calla():habla();
  const lej=(x,y,z)=>mo&&P?hypot(x-P.x,y-P.y,z-P.z)*.5:abs(x-cam.x)*.35;
  const EV=(k,x,y,z,a,r)=>{
    if(modo!=='juego'||ga&&k!=='sale')return;const d=lej(x,y,z);
    if(k==='obra'){if(a){SO.boton(d);}else{SO.golpe(d+3);V.chor(x+.5,y+.6,z+.5,6,5,[.35,.25,.16]);}}
    else if(k==='muere'){SO.rata(d);V.chor(x+.5,y+.8,z+.5,a==='agua'?16:12,6,a==='agua'?[.3,.55,.42]:[.35,.05,.04]);if(a==='agua')SO.chap(8,d);if(r===P&&P){SO.muere();vib([120,60,200],1);muero(a);}}
    else if(k==='boom'){SO.golpe(d);SO.rompe();V.chor(x+.5,y+1,z+.5,50,14,[1,.55,.15]);V.chor(x+.5,y+1,z+.5,40,10,[.35,.27,.2]);sh=max(sh,.6*max(0,1-d/14));if(r===undefined&&mo&&P&&hypot(x-P.x,z-P.z)<1.5&&P.j==='boom'){muero('boom');}else if(mo&&P?.v&&hypot(x+.5-P.x,y-P.y,z+.5-P.z)<4.2){P.vy=11;P.vx=(P.x-x-.5)*5;P.vz=(P.z-z-.5)*5;P.s=false;}}
    else if(k==='sale'){SO.maiz(S.sal);V.chor(x+.5,y+1,z+.5,14,5,[.4,1,.55]);if(r===P&&P)llego();}
    else if(k==='gasta'){if(r===P&&P&&a!==3){us[a]++;todos({k:'u',r:ron,h:a});barra();}}else if(k==='vano'){if(r===P&&P){SO.nada();aviso('Aca no se puede',1200);}}
    else if(k==='trampa')SO.trampa(d);else if(k==='salto')SO.ritmo();else if(k==='cae'){if(a>6)SO.cae(min(18,a));}else if(k==='orden')SO.marca();else if(k==='listo'||k==='duro')SO.nada();else if(k==='tabla'&&a>9)SO.trampa(d+4);
  };
  const OP=o=>{V.cambia(o);if(mo){ops.push(o);todos({k:'t',r:ron,o});}};
  const nivel=(n,o={})=>{
    nv=CL(n|0,0,NI.length-1);mo=NM[nv].m;ga=0;ac=0;pen=[];VR.clear();hov=null;sig=tmu=0;esp=0;bo=[];cierra();ts=performance.now();J.classList.toggle('RF_R1',!!mo);J.classList.toggle('RF_R0',!mo);
    L=NI[nv]();ron=o.r??(ron+1)%60000;P=null;
    if(mo){ops=o.ops||[];for(const q of ops)AP(L,q);us=o.us||HA.map(()=>0);S=SM1(L,EV,OP);P=JU1(L,S,EV);{const i=[yo(),...GE.keys()].sort().indexOf(yo()),a=P.x+floor(i/3)*1.6,b=P.z+(i%3-1)*1.6;let k=1;for(const u of[-.45,.45])for(const w of[-.45,.45])for(const y of[0,1])if(S.so(floor(a+u),floor(P.y)+y,floor(b+w)))k=0;if(k){P.x=a;P.z=b;}}P.ot=[];cy=-L.in[3]*PI/2;cp=.35;
      if(soy()&&!o.ops)for(let i=0;i<max(0,L.bo-GE.size);i++)S.nace({z:L.in[2]+(S.so(L.in[0],L.in[1],L.in[2]+i-1)||S.so(L.in[0],L.in[1]+1,L.in[2]+i-1)?0:i-1)});guia();if(o.g)sig=performance.now()+o.g;cam.x=P.x;cam.y=P.y+2;cam.z=P.z;
    }else{log=o.log||[];con=o.t||0;vel=o.v??1;S=CL1(L,log,con,()=>{});log.pos=log.findIndex(o=>o[0]>=con);if(log.pos<0)log.pos=log.length;S=resa(S);cam.x=L.in[0]+8;cam.y=L.in[1]-4;cam.z=innerWidth<innerHeight?34:20;}
    if(!(L.ha[hab]>0))hab=max(0,[4,5,7,6,0,1,2,3].find(i=>L.ha[i]>0)??3);V.nivel1(L);barra();if(mk>=0)musica();if(modo==='juego'){const l=L;setTimeout(()=>modo==='juego'&&L===l&&!ga&&aviso(L.n+'\n'+(mo?L.h:'Salva '+L.nec+' de '+L.tot+'\n'+L.h),4500),300);}
  };
  const resa=s=>{const q=SM1(L,EV,OP),{R:rr,T,sal,mue,ha,vel:v,sp,cu,nuke,tr}=s;Object.assign(q,{R:rr,T,sal,mue,ha,vel:v,sp,cu,nuke,tr});return q;};
  const guia=()=>{
    S.tope=(r,x,z)=>{for(const t of S.tr)if(abs(x-t.x)<=1&&abs(z-t.z)<=2&&abs(r.y-t.y)<3)return true;let k=1;while(k<10&&!S.so(x,r.y-k,z))k++;return k>=10||r.y-k<=L.ag;};
    S.guia=r=>{if(silb)return true;let b=null,d=26;for(const q of vivos()){const e=hypot(q.x-r.x-.5,(q.y-r.y)*1.5,q.z-r.z-.5);if(e<d){d=e;b=q;}}if(!b)return false;const dx=b.x-r.x-.5,dz=b.z-r.z-.5;if(d<2.6+r.i*.9)return true;if(RN()<.82)r.d=abs(dx)>abs(dz)?dx>0?0:2:dz>0?1:3;else r.d=RN()*4|0;return false;};
  };
  const vivos=()=>[...(P?.v?[P]:[]),...[...GE.values()].filter(g=>g.ve&&g.vv)];
  const elige=i=>{hab=i;SO.boton(9);barra();H.hi.textContent=HA[i][2]+': '+HA[i][3];H.hi.style.opacity=1;clearTimeout(elige.t);elige.t=setTimeout(()=>H.hi.style.opacity=0,2600);};
  const queda=i=>mo?max(0,L.ha[i]-us[i]):S.ha[i],barra=()=>{HB.forEach((b,i)=>{const q=queda(i);b.classList.toggle('on',i===hab);b.classList.toggle('ce',!q);b.classList.toggle('ac',!!(mo&&P&&(i===0&&P.tr||i===1&&P.pa)));b.lastChild.textContent=q>90?'∞':q;});};
  const usa=()=>{if(!P?.v||ga||modo!=='juego')return;if(P.r)return P.corta();if(hab===3&&P.fr){P.usa(3);return;}if(!queda(hab)&&!(hab===0&&P.tr||hab===1&&P.pa)){SO.nada();aviso('No quedan',900);return;}if(P.usa(hab)){vib(20,.3);barra();if(hab===0&&P.tr)aviso('🧗 Empuja contra una pared',1600);if(hab===1&&P.pa)aviso('☂️ Se abre en la proxima caida',1600);}else{SO.nada();if(!P.s)aviso('Hay que estar en el piso',1000);}};
  const silba=()=>{if(soy()){silb=silb?0:1;todos({k:'w',s:silb});}else R.a(jefe(),{k:'w'});SO.alza();nota(silb?'📣 Las ratas esperan':'📣 Las ratas te siguen');};
  const muero=k=>{todos({k:'m',r:ron});aviso(({agua:'💧 Te ahogaste',trampa:'🪤 Caiste en la trampa',golpe:'💥 Muy alto sin paraguas',boom:'💣 Boom'})[k]+(vivos().length?'\nMiras hasta el proximo nivel':''),3500);},llego=()=>{todos({k:'g',r:ron});meta(yo(),ron);};
  const meta=(p,r)=>{if(r!==ron||!mo)return;const q=p===yo(),g=GE.get(p);if(g)g.vv=0;SO.gana();if(!sig){sig=performance.now()+3e4;hecho(nv);}aviso('🎉 '+(q?'Llegaste!':nom(p)+' llego!')+(vivos().length?'\nLas demas tienen '+max(1,Math.ceil((sig-performance.now())/1e3))+' s para llegar':'\nPasan todas'),4000);};
  const pasa=()=>{const l=LM[mo],i=l.indexOf(nv);return l[(i+1)%l.length];};
  const estado=()=>mo?{k:'S',n:nv,r:ron,ops,us,g:sig?max(1,sig-performance.now()|0):0}:{k:'S',n:nv,r:ron,log:[...log],t:S.T,v:vel},manda1=()=>todos(estado());
  const orden=o=>{if(ga||modo!=='juego')return;if(!soy())return R.a(jefe(),{k:'o',r:ron,o});const q=[S.T,...o];if(o[0]==='h'&&!S.bien(S.R[o[1]],o[2]))return SO.nada();if(o[0]==='h'&&!(S.ha[o[2]]>0))return SO.nada();OR(S,q);log.push(q);log.pos=log.length;pen.push(q);barra();},valo=o=>Array.isArray(o)&&(o[0]==='n'||o[0]==='v'&&abs(o[1])===1||o[0]==='h'&&Number.isInteger(o[1])&&o[1]>=0&&o[1]<200&&Number.isInteger(o[2])&&o[2]>=0&&o[2]<8);
  const pide=(q,n)=>{
    if(!soy())return R.a(jefe(),{k:'q',q,n});if(modo!=='juego'&&q!=='n')return;
    if(q==='p'){vel=vel?0:1;manda1();}else if(q==='f'){vel=vel===3?1:3;manda1();}
    else if(q==='u'&&!mo){const t=max(0,S.T-75);nivel(nv,{r:ron,log:log.filter(o=>o[0]<t).map(o=>[...o]),t,v:vel});manda1();}
    else if(q==='r'||q==='n'){nivel(q==='n'?n:nv);manda1();}
    botones();
  };
  const botones=()=>{BP.textContent=vel?'⏸️':'▶️';BP.classList.toggle('on',!vel);BF.classList.toggle('on',vel===3);};
  const final=()=>{if(ga)return;ga=1;const g=S.sal>=L.nec;if(g){SO.gana();hecho(nv);}else SO.muere();setTimeout(()=>{if(!ga||modo!=='juego'||mo)return;caja(el('h2','',g?'🎉 Escaparon!':'😿 No alcanzo'),el('p','RF_GT','🐀 '+S.sal+' de '+L.tot+' (hacian falta '+L.nec+')'),el('p','','⏱️ '+ti(S.T/TPS)),...(g?[BT('▶ Siguiente',()=>pide('n',pasa()),'RD_B1 RF_GR')]:[]),BT('🔄 Otra vez',()=>pide('r'),g?'RD_B1':'RD_B1 RF_GR'),...(g?[]:[BT('⏪ Volver 5 segundos',()=>pide('u'))]),BT('Elegir nivel',()=>niveles()));},g?1200:700);};
  const PA=MN1({menu:()=>me.classList.contains('on')?me:null,pulsa:i=>{if(modo!=='juego')return;if(i===9)opciones();else if(i===8)jugadores();else if(i===4||i===5)elige((hab+(i===5?1:7))%8);else if(mo){if(i===2||i===7)usa();else if(i===3)pp=!pp;else if(i===12)silba();}else if(i===0)clic();else if(i===2)pide('p');else if(i===3)pide('f');else if(i===12)pide('u');},conecta:v=>v&&nota('🎮 Mando conectado')});
  LO(window,'keydown',e=>{
    if(modo!=='juego'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(me.classList.contains('on')){if(e.key==='Escape')me.querySelector('[data-atras]')?.click();return;}if(e.ctrlKey||e.metaKey||e.altKey)return;
    const c=e.code;if(/^(Arrow|Space)/.test(c))e.preventDefault();TK.add(c);if(e.repeat)return;const n=/^(?:Digit|Numpad)([1-8])$/.exec(c);if(n)elige(+n[1]-1);else if(c==='Escape'||c==='KeyP')opciones();else if(c==='KeyT'||c==='Enter'){e.preventDefault();charla();}else if(c==='KeyM')voz();else if(c==='Tab'){e.preventDefault();jugadores();}
    else if(mo){if(c==='KeyE')usa();else if(c==='KeyV')pp=!pp;else if(c==='KeyQ')silba();}else if(c==='Space')pide('p');else if(c==='KeyF')pide('f');else if(c==='KeyZ')pide('u');else if(c==='Equal'||c==='NumpadAdd')orden(['v',1]);else if(c==='Minus'||c==='NumpadSubtract')orden(['v',-1]);
  });
  LO(window,'keyup',e=>TK.delete(e.code));LO(window,'blur',()=>{TK.clear();TA.x=TA.y=TA.s=0;});
  const PT=new Map();let mvd=0,pz=0,rat=[innerWidth/2,innerHeight/2];
  const clic=()=>{if(!hov)return SO.nada();orden(['h',hov.i,hab]);vib(15,.3);};
  LO(cv,'contextmenu',e=>e.preventDefault());
  LO(cv,'pointerdown',e=>{if(modo!=='juego')return;document.activeElement?.blur?.();e.preventDefault();if(mo&&e.pointerType==='mouse'){if(!P?.v){esp++;return;}if(!document.pointerLockElement){const q=cv.requestPointerLock?.();q?.catch?.(()=>{});return;}if(e.button===0)usa();return;}try{cv.setPointerCapture(e.pointerId);}catch(x){}PT.set(e.pointerId,[e.clientX,e.clientY]);mvd=PT.size>1?99:0;pz=0;rat=[e.clientX,e.clientY];});
  LO(cv,'pointermove',e=>{
    if(mo&&document.pointerLockElement===cv){gira(e.movementX*.0026,e.movementY*.0024);return;}rat=[e.clientX,e.clientY];const p=PT.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;mvd+=abs(dx)+abs(dy);
    if(mo)return gira(dx*.006,dy*.005);if(PT.size===2){const[a,b]=[...PT.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(pz)cam.z=CL(cam.z*pz/d,10,70);pz=d;}if(mvd>7){const k=cam.z*.95/innerHeight;cam.x-=dx*k/PT.size;cam.y+=dy*k/PT.size;}
  });
  for(const f of['pointerup','pointercancel'])LO(cv,f,e=>{if(!PT.delete(e.pointerId)||f==='pointercancel')return;pz=0;if(!mo&&mvd<=7&&modo==='juego'){busca(e.pointerType==='touch'?64:40);clic();}});
  LO(cv,'wheel',e=>{e.preventDefault();if(mo)cd=CL(cd*(1+Math.sign(e.deltaY)*.12),3,14);else cam.z=CL(cam.z*(1+Math.sign(e.deltaY)*.1),10,70);},{passive:false});
  const gira=(x,y)=>{cy-=x;cp=CL(cp+y,-1.2,1.35);};
  const pal=el('div','RF_PA'),nub=el('i'),bts=el('div','RF_BT');pal.append(nub);hu.append(pal,bts);
  const Tb=(k,t,n,f,g)=>{const b=Bt('RF_T'+k,t,n);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(x){}f();});if(g)for(const q of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(q,g);bts.append(b);return b;};
  Tb('s','⬆️','Saltar',()=>TA.s=1,()=>TA.s=0);const bu=Tb('u','⛏️','Usar',()=>usa());Tb('v','👁️','Primera persona',()=>pp=!pp);Tb('q','📣','Silbar',()=>silba());
  const mv=e=>{const r=pal.getBoundingClientRect(),q=r.width/2;let x=(e.clientX-r.left-q)/q,y=(e.clientY-r.top-q)/q;const n=hypot(x,y);if(n>1){x/=n;y/=n;}TA.x=abs(n)<.18?0:x;TA.y=abs(n)<.18?0:y;nub.style.transform=`translate(${x*q*.6}px,${y*q*.6}px)`;};
  pal.addEventListener('pointerdown',e=>{e.preventDefault();pal.setPointerCapture(e.pointerId);mv(e);});pal.addEventListener('pointermove',e=>{if(pal.hasPointerCapture(e.pointerId))mv(e);});for(const f of['pointerup','pointercancel','lostpointercapture'])pal.addEventListener(f,()=>{TA.x=TA.y=0;nub.style.transform='';});
  const toca=()=>J.classList.add('RF_TO');if(mob)toca();LO(window,'pointerdown',e=>{if(e.pointerType==='touch')toca();});LO(window,'pointerup',()=>{if(mk<0)musica();},{once:true});
  const charla=()=>{if(solo)return aviso('Sin otros jugadores',1800);if(H.in)return H.in.focus();if(document.pointerLockElement)document.exitPointerLock();const i=H.in=el('input','RF_IN');i.maxLength=120;i.placeholder='Mensaje para la sala';i.enterKeyHint='send';TK.clear();const c=()=>{if(H.in!==i)return;H.in=null;i.remove();};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const t=LI(i.value,120);if(t){todos({k:'t1',t});nota(mn()+': '+t,'ch');}c();}else if(e.key==='Escape')c();};i.onblur=c;hu.append(i);i.focus();};

  const D1=new DataView(new ArrayBuffer(18));
  const manda=()=>{if(!R||solo||modo!=='juego'||!GE.size)return;const d=D1;d.setUint16(0,ron);if(mo){d.setUint8(2,JJ.indexOf(P.j)<0?0:JJ.indexOf(P.j));d.setUint8(3,(P.v?1:0)|(P.pab?2:0)|(P.ex?4:0));d.setFloat32(4,P.x);d.setFloat32(8,P.y);d.setFloat32(12,P.z);d.setInt16(16,Math.atan2(sin(P.a),cos(P.a))*1e4);}else{const c=V.plano(rat[0],rat[1],L.D);d.setUint8(2,hab);d.setUint8(3,1);d.setFloat32(4,CL(c[0],-50,200));d.setFloat32(8,CL(c[1],-50,200));d.setFloat32(12,0);d.setInt16(16,0);}R.rapido(new Uint8Array(D1.buffer).slice());};
  const llega=(p,u)=>{const g=GE.get(p);if(!g||u.length!==18)return;const d=new DataView(u.buffer,u.byteOffset,18),x=d.getFloat32(4),y=d.getFloat32(8),z=d.getFloat32(12);if(![x,y,z].every(v=>Number.isFinite(v)&&abs(v)<=300)||d.getUint8(2)>7)return;const f=d.getUint8(3);if(d.getUint16(0)!==ron){g.ve=0;return;}if(!g.ve){g.x=x;g.y=y;g.z=z;}g.ve=1;g.vi=performance.now();g.tx=x;g.ty=y;g.tz=z;g.j=JJ[d.getUint8(2)];g.hb=d.getUint8(2);g.vv=f&1;g.pa=f&2;g.ex=f&4;g.ta=d.getInt16(16)/1e4;};
  const NU=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
  const dato=(p,d)=>{
    if(!d||typeof d!=='object')return;const g=GE.get(p),w=performance.now();if(!g)return;const j=jefe()===p,k=d.k;
    if(k==='y'){const v=AM_V(N,d.e,'ratas',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;}if(Number.isFinite(d.t)&&!g.t0)g.t0=CL(d.t,1,RD_T()+5e3);if(soy()&&modo==='juego')R.a(p,estado());}
    else if(k==='t1'){if(w-(g.ch||0)<700)return;g.ch=w;const t=LI(d.t,120);if(t)nota(nom(p)+': '+t,'ch');}
    else if(modo!=='juego')return;
    else if(k==='S'){if(!j||!NU(d.n,0,NI.length-1)||NM[d.n].m!==mo||!NU(d.r,0,60000))return;
      if(mo){if(d.r===ron&&ops.length)return;const l=NI[d.n](),q=Array.isArray(d.ops)?d.ops.slice(0,6000).filter(o=>vale(l,o)):[];nivel(d.n,{r:d.r,ops:q,us:HA.map((h,i)=>NU(d.us?.[i],0,999)?d.us[i]:0),g:NU(d.g,1,3e4)?d.g:0});}
      else{const q=Array.isArray(d.log)?d.log.slice(0,3000).filter(o=>Array.isArray(o)&&NU(o[0],0,2e4)&&valo(o.slice(1))):[],t=NU(d.t,0,2e4)?d.t:0,v=[0,1,3].includes(d.v)?d.v:1;if(d.r===ron&&t>=S.T&&q.length===log.length){vel=v;con=max(con,t);botones();}else nivel(d.n,{r:d.r,log:q,t,v});botones();}}
    else if(k==='c'&&!mo){if(!j||d.r!==ron||!NU(d.t,0,2e4))return;if(Array.isArray(d.o))for(const o of d.o.slice(0,50))if(Array.isArray(o)&&NU(o[0],0,2e4)&&valo(o.slice(1)))log.push(o);con=max(con,min(d.t,L.ti*TPS+60));if(NU(d.h,0,4294967295)&&d.ht===S.T&&d.h!==S.suma())R.a(p,{k:'q',q:'s'});}
    else if(k==='o'&&!mo){if(soy()&&d.r===ron&&valo(d.o)){g.cu=g.cu>w-1e3?g.cu+80:w-920;if(g.cu<w+400)orden(d.o);}}
    else if(k==='q'){if(!soy()||w-(g.qt||0)<250)return;g.qt=w;if(d.q==='s')R.a(p,estado());else if('pfurn'.includes(d.q)&&typeof d.q==='string'&&d.q.length===1){if(d.q==='n'&&!(NU(d.n,0,NI.length-1)&&NM[d.n].m===mo))return;if(mo&&d.q!=='n'&&d.q!=='r')return;if(mo&&vivos().length>1&&!sig)return;pide(d.q,d.n);}}
    else if(!mo||k==='w'&&!mo)return;
    else if(k==='w'){if(soy()&&d.s===undefined){if(w-(g.wt||0)<400)return;g.wt=w;silba();}else if(j){silb=d.s?1:0;nota(silb?'📣 Las ratas esperan':'📣 Las ratas te siguen');}}
    else if(d.r!==ron)return;
    else if(k==='t'){g.op=g.op>w-1e3?g.op+25:w-975;if(g.op<w+200&&vale(L,d.o)){const n=AP(L,d.o);ops.push(d.o);if(n){V.cambia(d.o);const o=d.o;if(o[0]===9)EV('boom',o[1],o[2],o[3]);else EV('obra',o[1],o[2],o[3],o[0]);}}}
    else if(k==='u'){if(NU(d.h,0,7)&&d.h!==3){us[d.h]++;barra();}}
    else if(k==='g')meta(p,ron);else if(k==='m'){g.vv=0;nota('💀 '+nom(p));}
    else if(k==='b'&&j&&Array.isArray(d.l)){d.l.slice(0,4).forEach((q,i)=>{if(!Array.isArray(q)||!q.slice(0,3).every(v=>NU(v,-9,200))||!NU(q[3],0,3)||!NU(q[4],0,7))return;const r=bo[i]=bo[i]||{i,x:q[0],y:q[1],z:q[2],v:1};r.x=q[0];r.y=q[1];r.z=q[2];r.d=q[3];r.j=JJ[q[4]];r.v=q[5]?1:0;});}
  };
  const quien=async()=>{pf=await AM_Y().catch(()=>null);};
  const red=async m=>{if(!RR[m]){await window.__PL;N=N||await SL_N1();}
    return RR[m]=RR[m]||RD1({j:m?'ratasr2':'ratasc2',max:MX[m],conecta:(p,c)=>VZ.une(p,c),sala:c=>{sala=c;},entra:p=>{GE.set(p,{id:p,n:'',x:0,y:0,z:0,a:0});R.a(p,{k:'y',e:AM_F(pf,'ratas',R.yo),t:t0});if(lj)setTimeout(()=>lj&&jugadores(),900);if(modo==='juego')setTimeout(()=>GE.has(p)&&nota('👋 Entro '+nom(p)),1200);},
      sale:p=>{const g=GE.get(p);if(!g)return;const h=jefe()===p;if(modo==='juego')nota('🚪 Salio '+nom(p));g.e?.remove();GE.delete(p);VZ.MU.delete(p);if(h&&soy()&&modo==='juego'){if(mo){S.R=bo.filter(r=>r.v).map((r,i)=>({f:0,c:0,tr:0,pa:0,ex:0,n:0,...r,i,j:'cae'}));}else{pen=[];}}if(lj)jugadores();},
      lleno:()=>{solo=true;sala='';aviso('Sala llena, seguis solo');},rapido:llega,dato});};
  let vz1=0;const SU=()=>{TK.clear();TA.x=TA.y=TA.s=0;};
  const vuelve=()=>{SU();vz1++;if(atras){const f=atras;atras=null;f();}if(document.pointerLockElement)document.exitPointerLock();VZ.calla();R?.salir();solo=true;sala='';modo='menu';for(const g of GE.values())g.e?.remove();GE.clear();silb=0;J.classList.remove('RF_JU');document.body.classList.remove('RF_ON');nivel(0);musica();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});};
  const juega=async(m,f,n)=>{
    if(ocup)return;SO.inicia();habla();if(mob&&!document.fullscreenElement)document.documentElement.requestFullscreen?.({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{});
    const q=++vz1;R=RR[m];modo='juego';solo=true;t0=RD_T();J.classList.add('RF_JU');document.body.classList.add('RF_ON');hab=m?5:7;H.bl.replaceChildren(...(m?[BV,BQ,BR]:[BP,BF,BU,BR,BO]));H.ay.textContent='';H.ay.append(...(m?['WASD mover · Espacio saltar','1 a 8 elegir · Clic o E usar','V primera persona · Q silbar']:['1 a 8 elegir · Clic en una rata','Arrastrar o flechas: mover · Rueda: zoom','Espacio pausa · F rapido · Z volver 5 s']).map(t=>el('div','',t)));nivel(n??toca1(m));vel=1;musica();botones();atras=CZ1(()=>{atras=null;vuelve();menu();});
    ocup=true;try{if(!('RTCPeerConnection'in window))throw 0;R=await red(m);await quien();if(q!==vz1||fin)return;sala='';await Promise.race([f(R),new Promise((o,n)=>setTimeout(n,15000))]);if(q!==vz1){if(modo==='menu')R.salir();return;}if(!sala)throw 0;solo=false;}
    catch(e){if(q===vz1&&!fin){solo=true;sala='';VZ.calla();nota('Sin conexion con otros, jugas solo');}}finally{ocup=false;}
  };
  const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=f;if(/RF_GR/.test(c))b.dataset.mando=1;if(/^(Volver|Seguir)$/.test(t))b.dataset.atras=1;return b;};
  const caja=(...a)=>{lj=0;SU();if(document.pointerLockElement)document.exitPointerLock();const d=el('div','RF_CA');d.append(...a);me.replaceChildren(d);me.classList.add('on');return d;},cierra=()=>{lj=0;lis=null;me.replaceChildren();me.classList.remove('on');};
  const menu=t=>{
    if(fin)return;const q=el('p','RF_QN');q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ',BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'RF_L'));const i=el('input');i.placeholder='Codigo de sala';i.maxLength=8;i.autocapitalize='characters';i.autocomplete='off';i.value=ini;ini='';i.setAttribute('aria-label','Codigo de sala');const un=()=>{const c=i.value.trim().toUpperCase();if(!RC.test(c))return i.focus();juega(c.length===6?0:1,r=>r.entrar(c,false));};i.onkeydown=e=>{if(e.key==='Enter')un();};const f=el('div','RF_F'),l=el('div','RF_LI');f.append(i,BT('Unirse',un));
    caja(el('h2','','🐀 Ratas en Fuga'),...(t?[el('p','RF_ER',t)]:[]),BT('🧠 Clasico: guialas (1 o 2)',()=>juega(0,r=>pub(r,6)),'RD_B1 RF_GR'),BT('🐀 Ser la rata (1 a 8)',()=>juega(1,r=>pub(r,5)),'RD_B1 RF_GR'),l,BT('🗺️ Elegir nivel',()=>niveles()),BT('🔒 Crear sala privada',()=>caja(el('h2','','🔒 Sala privada'),...[0,1].map(m=>BT(MO[m],()=>juega(m,r=>r.entrar(RD_C(m?5:6),false,true)),'RD_B1 RF_GR')),BT('Volver',()=>menu()))),f,q,BT('⚙️ Opciones y creditos',opciones,'RF_L'));lis=l;const pu=[[],[]];
    [0,1].forEach(m=>red(m).then(r=>!fin&&lis===l&&r.ver(x=>{if(lis!==l||modo!=='menu')return;pu[m]=x.filter(x=>x.n<x.m).slice(0,3);const y=pu.flatMap((x,m)=>x.map(x=>BT(MO[m]+' · '+x.n+' de '+x.m,()=>juega(m,r=>r.entrar(x.c,true)))));l.replaceChildren(...(y.length?[el('p','','Partidas abiertas')]:[]),...y);})).catch(()=>{}));
  };
  const pub=async(r,l)=>{let x=r.lista().find(x=>x.n<x.m);if(!x){await r.ver(()=>{});await new Promise(o=>setTimeout(o,1800));x=r.lista().find(x=>x.n<x.m);}return r.entrar(x?x.c:RD_C(l),true,!x);};
  const niveles=(m=mo,g)=>{const ju=modo==='juego';if(ju)m=mo;g??=NM[toca1(m)].g;const T=(t,f,o)=>{const b=BT(t,f);b.setAttribute('aria-pressed',o);return b;},t1=el('div','RF_TB'),t2=el('div','RF_TB'),l=el('div','RF_LV'),x=LM[m].filter(n=>NM[n].g===g);
    if(!ju)t1.append(...MO.map((t,i)=>T(t,()=>niveles(i),i===m)));t2.append(...GR.map((t,i)=>T(t,()=>niveles(m,i),i===g)));l.append(...x.map((n,i)=>{const b=BT((PG.has(ide(n))?'✅ ':'')+(i+1)+'. '+NM[n].n,()=>{if(ju){cierra();pide('n',n);}else juega(m,r=>r.entrar(RD_C(m?5:6),true,true),n);});b.title=NM[n].n;return b;}));
    caja(el('h2','','Elegir nivel'),...(ju?[]:[t1]),t2,l,el('p','RF_CR',LM[m].filter(n=>PG.has(ide(n))).length+' de '+LM[m].length+' pasados'),BT('Volver',()=>ju?(ga&&!mo?(cierra(),ga=0,final()):cierra()):menu(),'RD_B1 RF_GR'));};
  const apodo=()=>{const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=LS('cw_n')||'';const ok=async()=>{const x=LI(i.value,24);if(!x)return i.focus();AM_G(x);await quien();menu();};i.onkeydown=e=>{if(e.key==='Enter')ok();};caja(el('h2','','Tu apodo'),el('p','','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',ok),BT('Volver',()=>menu(),'RF_L'));i.focus();};
  const jugadores=()=>{if(ga&&!mo)return;caja(el('h2','','🧑 Jugadores'),...(GE.size?[]:[el('p','','Todavia no hay otras personas')]),...[...GE].map(([p,g])=>{const d=el('div','RF_JG'),m=BT(VZ.MU.has(p)?'🔇':'🔊',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);jugadores();});m.setAttribute('aria-label',VZ.MU.has(p)?'Escuchar':'Silenciar');d.append(el('span','',nom(p)),m);if(g.p)d.append(BT(AM_S(g.p)?'Siguiendo':'👤 Seguir',()=>{AM_C(g.p,g.n.slice(0,-6));jugadores();}));return d;}),el('p','RF_CR','La voz y el chat llegan a toda la sala.'),...(solo?[]:[BT('📨 Invitar con QR o enlace',()=>caja(el('h2','','📨 Sala '+sala),AM_P(sala,'Ratas en Fuga'),BT('Volver',cierra,'RD_B1 RF_GR')))]),BT('Volver',cierra,'RD_B1 RF_GR'));lj=1;};
  const opciones=()=>{if(ga&&!mo&&modo==='juego')return;const ju=modo==='juego',s=el('select');[['a','Automatica'],['0','Baja'],['1','Media'],['2','Alta']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;s.append(o);});s.value=LS('RF_Q')??'a';s.setAttribute('aria-label','Calidad');s.onchange=()=>{const a=s.value==='a';LS('RF_Q',a?null:s.value);mz={s:0,t:0,f:0};if(!a){V.escalar(1);V.nivelar(+s.value);}};const l=el('label','RF_F');l.append(el('span','','Calidad'),s);const pr=(t,v,f)=>{const b=BT(t,()=>{f(b.getAttribute('aria-pressed')!=='true');b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');});b.setAttribute('aria-pressed',v);return b;},so1=el('div','RF_TB');so1.append(pr('🎵 Musica',LS('RF_M')!=='0',v=>{LS('RF_M',v?null:'0');musica();}),pr('🔊 Sonidos',!SO.mudo,v=>{SO.mudo=!v;}));
    caja(el('h2','','⚙️ Opciones'),...(ju?[BT('🗺️ Elegir nivel',()=>niveles())]:[]),so1,l,...(ju?[BT('Salir de la partida',()=>{vuelve();menu();})]:[]),cre(),BT(ju?'Seguir':'Volver',()=>ju?cierra():menu(),'RD_B1 RF_GR'));};
  const busca=px=>{let b=null,d=px;for(const r of S.R){if(!r.v||!S.bien(r,hab))continue;const v=VR.get(r.i);if(!v||!V.pantalla(v.x,v.y+.6,v.z,pt).v)continue;const e=hypot(pt.x-rat[0],pt.y-rat[1])-(r.j==='anda'?0:4);if(e<d){d=e;b=r;}}hov=b;};
  const rot=(o,x,y,z,t,v)=>{if(!o.e){o.e=el('div','RF_N');hu.append(o.e);}const k=v&&V.pantalla(x,y,z,pt).v;o.e.style.display=k?'':'none';if(k){if(o.et!==t)o.e.textContent=o.et=t;o.e.style.transform=`translate(${pt.x|0}px,${pt.y|0}px) translate(-50%,-100%)`;}};
  const hud=()=>{
    if(mo){H.a.textContent='🐀 '+vivos().length+'/'+(GE.size+1);H.b.textContent='🐾 '+bo.filter(r=>r.v).length;H.c.textContent=sig?'⏳ '+max(0,Math.ceil((sig-performance.now())/1e3)):'⏱️ '+ti((performance.now()-ts)/1e3);barra();bu.textContent=P?.r?'⏹️':HA[hab][1];}else{H.a.textContent='🏁 '+S.sal+'/'+L.nec;H.b.textContent='🐀 '+S.viv+(S.cu<L.tot?' +'+(L.tot-S.cu):'');H.c.textContent='⏱️ '+ti(max(0,L.ti-S.T/TPS));barra();}
    H.ni.textContent=(ocup?'🔎 Buscando jugadores':solo?'Solo':'Sala '+sala)+' · '+L.n;H.ra.style.display=GE.size?'':'none';H.ra.replaceChildren(...[...GE].map(([p,g])=>{const d=el('div','aq');const s=el('span','',(mo&&!g.vv?'💀 ':'')+nom(p).replace(/ #\w{4}$/,''));s.style.color=CO[co(p)];d.append(s);if(VZ.habla(p))d.append(el('i','','🔊'));return d;}));for(const p of GE.keys())VZ.lugar(p,0,0,0);bv.classList.toggle('ha',VZ.on&&VZ.habla());
  };
  const calidad=ms=>{
    if(LS('RF_Q')!=null||document.hidden||ms>400)return;mz.t+=ms;if(mz.t<1500)return;mz.s+=ms;mz.f++;if(mz.s<2200)return;const m=mz.s/mz.f,ju=modo==='juego';mz.s=mz.f=0;
    if(m>(ju?30:26)){mz.no=1;if(V.niv>0&&(!ju||V.e1<.7)){V.nivelar(V.niv-1);V.escalar(1);mz.t=0;}else if(V.e1>.5)V.escalar(V.e1*.82);LS('RF_A',String(V.niv));}else if(!ju&&!mz.no&&m<18.5&&V.niv<tope){V.nivelar(V.niv+1);mz.t=0;LS('RF_A',String(V.niv));}
  };
  const apl=()=>{while((log.pos||0)<log.length&&log[log.pos||0][0]<=S.T){OR(S,log[log.pos||0]);log.pos=(log.pos||0)+1;}};
  const paso0=(dt,n)=>{
    const h=soy();if(!ga&&modo==='juego'){
      ac=min(8,ac+dt*TPS*max(vel,h?0:1));
      if(h){while(ac>=1&&!S.fin&&S.T<L.ti*TPS){ac--;apl();S.paso();}if(n-tb>100&&!solo){tb=n;const c={k:'c',r:ron,t:S.T,o:pen};if(n-rs>4000){rs=n;c.h=S.suma();c.ht=S.T;}todos(c);pen=[];}}
      else{if(con-S.T>12)ac+=2;while(ac>=1&&S.T<con){ac--;apl();S.paso();}}
      if(S.fin||S.T>=L.ti*TPS)final();
    }else if(modo==='menu'){ac+=dt*TPS;while(ac>=1&&S.T<600){ac--;S.paso();}}
    const m=PA.lee(),k=c=>TK.has(c)?1:0,v=cam.z*1.1*dt,mx=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft'),my=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown');if(modo==='juego'){cam.x+=(mx+(m?.rx||0))*v;cam.y+=(my-(m?.ry||0))*v;if(m){rat[0]=CL(rat[0]+m.x*620*dt,0,innerWidth);rat[1]=CL(rat[1]+m.y*620*dt,0,innerHeight);H.mi.style.cssText=PA.on?`display:block;left:${rat[0]}px;top:${rat[1]}px`:'';}}
    cam.x=CL(cam.x,4,L.W-4);cam.y=CL(cam.y,4,L.H-2);const me1=modo==='menu',X=me1?16+sin(n/9e3)*8:cam.x,Y=me1?24:cam.y,Z=me1?26:cam.z;V.ca.position.set(X+(rat[0]/innerWidth-.5)*Z*.12,Y+Z*.13,L.D+Z);V.ca.lookAt(X,Y,L.D/2);
    const l=[];for(const r of S.R){let q=VR.get(r.i);if(!r.v){VR.delete(r.i);continue;}const z=L.D/2+((r.i*7)%5-2)*.42,tx=r.x+.5;if(!q){q={i:r.i,x:tx,y:r.y,z,a:0,vl:0,c:null};VR.set(r.i,q);}const d=hypot(tx-q.x,r.y-q.y),s=min(d,dt*max(vel,1)*(r.j==='cae'?15:d>1.6?16:5.4)*(vel?1:0||me1));if(d>.001){q.x+=(tx-q.x)/d*s;q.y+=(r.y-q.y)/d*s;}q.vl+=((s/max(dt,.001))-q.vl)*min(1,dt*8);const a=r.d?PI:0;q.a+=(a-q.a)*min(1,dt*12);q.k=r.j;q.pa=r.pa;q.ex=r.ex?r.ex/TPS:0;l.push(q);}
    if(modo==='juego'&&!TO())busca(44);V.ratas(l,dt,hov&&!ga&&VR.get(hov.i));let c1=null;for(const[p,g]of GE){if(g.ve&&n-g.vi<3000){g.x+=(g.tx-g.x)*min(1,dt*14);g.y+=(g.ty-g.y)*min(1,dt*14);c1=[g.x,g.y];rot(g,g.x,g.y+1,L.D,HA[g.hb||0][1]+' '+nom(p).replace(/ #\w{4}$/,''),modo==='juego');}else if(g.e)g.e.style.display='none';}V.cursor(c1);
    S.tr.forEach((t,i)=>V.trampa(i,t.c));V.pinta(dt,{x:X,y:Y-8,z:L.D/2});
  };
  const paso1=(dt,n)=>{
    const h=soy(),m=PA.lee(),k=c=>TK.has(c)?1:0;if(m)gira(m.rx*3*dt,m.ry*2.4*dt);
    let x=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft')+(m?.x||0)+TA.x,y=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown')-(m?.y||0)-TA.y;const q=max(1,hypot(x,y));x/=q;y/=q;let I={x:cos(cy)*y+sin(cy)*x,z:-sin(cy)*y+cos(cy)*x,s:k('Space')||TA.s||(m?.b[0]>.5?1:0)};if(auto)I=auto(P,I);if(me.classList.contains('on')&&!auto)I={x:0,z:0,s:0};
    P.ot=[...GE.values()].filter(g=>g.ve&&g.vv&&g.j==='frena');if(!(ga&&!P.v)){let r=dt;while(r>0){const s=min(r,1/60);P.paso(s,I);r-=s;}}
    ac=min(4,ac+dt*TPS);while(ac>=1){ac--;S.T++;for(const t of S.tr)if(t.c)t.c--;if(h)for(const r of S.R)S.unr(r);}
    if(h&&!solo&&n-tb>120){tb=n;todos({k:'b',r:ron,l:S.R.map(r=>[r.x,r.y,r.z,r.d,max(0,JJ.indexOf(r.j)),r.v])});}
    if(sig&&!vivos().length)sig=min(sig,n+3500);if(h){bo=S.R;if(sig&&n>sig){pide('n',pasa());return;}else if(!sig&&!vivos().length){tmu=tmu||n;if(n-tmu>3200){nota('💀 Cayeron todas, de nuevo');pide('r');return;}}else tmu=0;}else if(sig&&n>sig+4000&&GE.size){R.a(jefe(),{k:'q',q:'n',n:pasa()});sig=n;}
    const l=[],ve=vivos(),mi=P.v?P:ve[esp%max(1,ve.length)]||P;for(const[p,g]of GE){if(!g.ve||n-g.vi>4000){if(g.e)g.e.style.display='none';g.ve=n-(g.vi||0)>4000?0:g.ve;continue;}const f=min(1,dt*13),dx=g.tx-g.x,dy=g.ty-g.y,dz=g.tz-g.z;if(hypot(dx,dy,dz)>8){g.x=g.tx;g.y=g.ty;g.z=g.tz;}else{g.x+=dx*f;g.y+=dy*f;g.z+=dz*f;}let a=g.ta-g.a;g.a+=Math.atan2(sin(a),cos(a))*f;g.i=HH(p)%50;if(g.vv)l.push(Object.assign(g,{k:g.j,vl:hypot(dx,dz)*13,c:COL[co(p)]}));rot(g,g.x,g.y+1.9,g.z,nom(p).replace(/ #\w{4}$/,''),g.vv&&g!==(pp?mi:null));}
    for(const r of bo){if(!r.v){VR.delete(r.i);continue;}let q=VR.get(r.i);const X=r.x+.5,Z=r.z+.5;if(!q)VR.set(r.i,q={i:r.i,x:X,y:r.y,z:Z,a:0,vl:0});const d=hypot(X-q.x,r.y-q.y,Z-q.z),s=min(d,dt*(d>2?18:5.6));if(d>.001){q.x+=(X-q.x)/d*s;q.y+=(r.y-q.y)/d*s;q.z+=(Z-q.z)/d*s;}q.vl+=(s/max(dt,.001)-q.vl)*min(1,dt*8);const a=-(r.d||0)*PI/2-q.a;q.a+=Math.atan2(sin(a),cos(a))*min(1,dt*9);q.k=r.j;q.pa=r.pa;q.c=[.8,.78,.75];l.push(q);}
    const hx=mi.x,hy=mi.y+(pp?1.05:1.5),hz=mi.z,dx=-cos(cy)*cos(cp),dy=sin(cp),dz=sin(cy)*cos(cp);let d=0;if(!pp)while(d<cd&&!S.so(floor(hx+dx*(d+.5)),floor(hy+dy*(d+.5)),floor(hz+dz*(d+.5))))d+=.15;const e=cam.d=d<(cam.d??d)?d:(cam.d??d)+(d-(cam.d??d))*min(1,dt*5),cl=pp||e<1.3;sh*=exp(-6*dt);
    cam.x+=(hx-cam.x)*min(1,dt*22);cam.y+=(hy-cam.y)*min(1,dt*16);cam.z+=(hz-cam.z)*min(1,dt*22);if(hypot(hx-cam.x,hy-cam.y,hz-cam.z)>12){cam.x=hx;cam.y=hy;cam.z=hz;}const u=cl?.55:0;V.ca.position.set(cam.x+dx*e-dx*u*.4+(RN()-.5)*sh,cam.y+dy*e+(RN()-.5)*sh,cam.z+dz*e-dz*u*.4);V.ca.lookAt(cam.x-dx*9,cam.y-dy*9,cam.z-dz*9);
    if(P.v&&!cl)l.push({...PM,i:0,x:P.x,y:P.y,z:P.z,a:P.a,k:P.j,vl:hypot(P.vx,P.vz),pa:P.pab,ex:P.ex,c:COL[co(yo())]});V.ratas(l,dt,null);const v=l.at(-1);if(P.v&&!cl)PM={ic:v.ic,f:v.f};V.cursor(null);S.tr.forEach((t,i)=>V.trampa(i,t.c));V.pinta(dt,{x:mi.x,y:mi.y,z:mi.z,r:22});
  };
  const cuadro=n=>{if(fin)return;id=requestAnimationFrame(cuadro);const ms=n-ul,dt=min(.1,ms/1e3);ul=n;z.n++;mo&&modo==='juego'?paso1(dt,n):paso0(dt,n);if(modo==='juego'){SO.ambiente(dt,{e:'n',roza:0,agua:0,vapor:0,zum:0,sm:1});if(n-ts1>66){ts1=n;manda();}}if(n-th>160){th=n;if(modo==='juego')hud();}calidad(ms);};let ts1=0;
  LO(document,'visibilitychange',()=>{SO.pausa(document.hidden&&solo);if(mk>=0)musica();});
  const z={n:0,au,get sig(){return sig;},get us(){return us;},V,GE,PG,LM,get S(){return S;},get L(){return L;},get P(){return P;},get R(){return R;},get cam(){return cam;},get modo(){return modo;},get ron(){return ron;},get ga(){return ga;},get con(){return con;},get log(){return log;},get bo(){return bo;},get sala(){return sala;},get vel(){return vel;},set auto(f){auto=f;},set pp(v){pp=v;},set cy(v){cy=v;},set cp(v){cp=v;},soy,orden,pide,usa,elige,juega,menu,niveles,nivel,vuelve};FIN.z=z;
  await quien();nivel(0);cg.remove();const an=String(window.__AN1||'').toUpperCase();if(RC.test(an))ini=an;menu(ini?'Toca Unirse para entrar a la sala '+ini:'');id=requestAnimationFrame(cuadro);return FIN;
}
