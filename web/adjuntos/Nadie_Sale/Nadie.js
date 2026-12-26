import{MP1,PU,PO,CL,LP,AN,HA,IT,cosas,zona}from'./Mapa.js';
import{MO1}from'./Monstruos.js';
import{CA1,VI1,CO}from'./Vista.js';
import{NO,EP,CI,TE as TF}from'./Notas.js';
import{SN1}from'./Sonido.js';
import{RD1,RD_C,RD_T}from'../../js/lib/Red.js';
import{VZ1}from'../../js/lib/Voz.js';
import{SL_N1}from'../../js/lib/Salas.js';
import{AM_T as LI,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'../../js/lib/Amigos.js';
import{MN1}from'../../js/lib/Mando.js';
import{CZ1}from'../../js/lib/Atras.js';
const{sin,cos,PI,abs,min,max,hypot,atan2,exp,floor,random:RN}=Math,NF=Number.isFinite;
const RC=/^[A-Z0-9]{4,8}$/,JN='Nadie Sale',JV='nadie8',DV=14,EN=['pu','tr','va','it','co','cp','rd'];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const SK='https://sketchfab.com/3d-models/';
const CR=[['Calle','PolyNeast','abandoned-horror-city-night-street-for-game-d5531eaf5759476db548fd44daa1022a'],['Departamentos','SrMonteiro','apartments-6b81c0e9b2b34f9f892670a673f254db'],['Backrooms','carlcapu9','backrooms-vr-d9b98eca8d064d0eafcd7f5484bb61ed'],['Casona','Renend Studio','modular-vintage-living-room-game-ready-pbr-d83c3f837bae4c9aa52fafc476500386'],['Guardia','Willy Decarpentrie','biped-robot-801d2a245e4a4405a0c2152b35b5e486'],['Custodio','ILUSHANDRO','combat-robot-55fe65bbb4074979ac0cb44850df4ddc'],['Luison','Pigcraft','skinless-hound-exposed-muscle-beast-571d10257011423fa4c4d450e36b350c'],['Risa','Bento','smily-horror-monster-3d3fc31eddaa409a8f2df564823154e1'],['La Dama','PurplePoint','terrifying-hooded-horror-woman-f59d17be392f4494a5b85d927df48ffd'],['El Quemado','GerardoA400','horror-monster-1dbd7d0a89274df08697314d694e090a'],['Perro robot','Renata Mishra','robot-dog-png-to-stl-snapshapy-3a232aaec1df4de49b53d756dc01eeed'],['Barriles','Sousinho','post-apocalyptic-toxic-waste-barrel-15b7ca261f874c568905ba2cf768c29e'],['Diarios','karlwirbelwind','cc0-newspaper-stack-ready-to-unity-hdrp-c4311a0b918643af97904e10c7a34efc'],['Maletin','TampaJoey','briefcase-with-money-low-poly-game-ready-875a8474ced44d59944371da837a23ba'],['Candado','NollieInward','game-ready-pbr-padlock-ffa837e22c384798956385c1deefaa15'],['KP Saurio','Marcel Schanz','tyrant-king-tyrannosaurus-6465a297fa784598adc49f6e0042d449'],['Uzi','creationwasteland','uzi-fde60adc8aff4c61b6a8bea1f9e0743f']];

export async function NS1(J){
  let fin=false,V=null,M,O,R=null,N=null,ES=null,modo='menu',sala='',solo=false,yo=null,id=0,ul=0,ac=0,ta=0,te=0,t1=0,pf=null,mz={n:0,s:0,t:0,f:0},jf='yo',caj='',atras=null,ocup=false,us=null,usT=0,gira=-1,mir=null,ro={k:0},cd={},pel=0,vis=0,an0=0,pcab=0,llego=0,lj=0,avL=0,CS={it:[],la:[],no:[],ra:[],si:[]},LT=[],ra=0,rt=14,zn='',jd=0,ltr=0,nt=null,som=null,sot=50,pas=null,RU=[];
  const HI=new Set();
  const GE=new Map(),B=new Map(),SO=SN1(),VZ=VZ1({ctx:()=>SO.salida,on:()=>micro(),cerca:4,lejos:24}),TE=new Set(),TA={x:0,y:0,co:0,ag:0},RT={n:0,id:null,b:0},pt={},cam={x:0,y:1.6,z:29,yaw:0,pitch:0},LI0=[];
  const T=()=>RD_T()/1e3,LO=(e,f,g,o)=>{e.addEventListener(f,g,o);LI0.push(()=>e.removeEventListener(f,g,o));};
  const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v);}catch(e){return null;}};

  try{for(const i of JSON.parse(LS('NS_HI')||'[]'))if(NO[i])HI.add(i);}catch(e){}
  J.replaceChildren();
  const cv=el('canvas','NS_C'),hu=el('div','NS_H'),me=el('div','NS_M'),cg=el('div','NS_K'),gc=el('span','NS_G','Cargando');
  cg.append(el('b','','🔦 '+JN),gc);
  const cre=()=>{const p=el('p','NS_CR'),a=(t,u)=>{const x=el('a','',t);x.href=u;x.target='_blank';x.rel='noopener';return x;};p.append('Modelos de Sketchfab, simplificados y con cambios: ');CR.forEach(([n,q,u],i)=>p.append(i?', ':'',n+' de ',a(q,SK+u)));p.append('. Todos ',a('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),'. Muebles y objetos de ',a('Poly Haven','https://polyhaven.com/'),' (CC0). Personas: ',a('Microsoft Rocketbox','https://github.com/microsoft/Microsoft-Rocketbox'),' (MIT). Sonidos: Horror Sound Effects Library de ',a('Little Robot Sound Factory','https://opengameart.org/content/horror-sound-effects-library'),' (CC BY 3.0) y rubberduck y TinyWorlds de OpenGameArt (CC0). ',a('Textos completos','/web/adjuntos/Nadie_Sale/LICENCIAS.txt'),'. 3D con ',a('Three.js','https://threejs.org/'),'.');return p;};
  cg.append(cre());J.append(cv,hu,me,cg);
  const vd=document.getElementById('bg-video');vd?.pause();
  const FIN=()=>{
    if(fin)return;fin=true;vd?.play().catch(()=>{});cancelAnimationFrame(id);LI0.forEach(f=>f());
    VZ.fin();if(R)R.fin();SO.fin();if(V)V.fin();document.body.classList.remove('NS_ON');
    if(document.pointerLockElement===cv)document.exitPointerLock();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  };
  LO(document,'contentUnload',FIN,{once:true});
  const mob=matchMedia('(pointer:coarse)').matches,tope=mob?1:2;
  const man=LS('NS_Q'),n0=man!=null?+man:LS('perf')==='low'||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=2?0:LS('NS_A')!=null?min(tope,+LS('NS_A')):mob?0:1;
  const g2=cv.getContext('webgl2',{alpha:false,antialias:n0>0,powerPreference:'high-performance'});
  if(!g2){cg.replaceChildren(el('b','','Activa WebGL en tu navegador para jugar'));return FIN;}
  const D=await CA1(v=>{gc.textContent='Cargando '+Math.round(v*100)+'%';});if(fin)return FIN;
  M=MP1(D.c.gr,new Uint8Array(D.a,D.o+D.c.gr.o,D.c.gr.n));const AR=D.c.ar.map(([x,z,d])=>{const s=[[0,1],[1,0],[0,-1],[-1,0]][d];return{x,z,fx:x+s[0]*.75,fz:z+s[1]*.75,a:atan2(s[0],s[1])};});
  V=VI1(cv,g2,n0,D);D.a=D.P=null;
  const med=()=>V.medida(J.clientWidth||innerWidth,J.clientHeight||innerHeight);LO(window,'resize',med);med();
  Promise.all([import('../Guerra_Lanchas/Modelos.js'),import('../Guerra_Lanchas/Tirano.js')]).then(async([a,b])=>{const m=await a.MD2();if(!fin)V.kp(m,b.TN1(m));}).catch(()=>{});

  const yoI=()=>R?.yo||'yo',LC=k=>k===yoI()?'yo':k,mn=()=>pf?pf.n:'Invitado '+(100+HA(yoI())%900);
  const nom=k=>k==='yo'||k===yoI()?mn():GE.get(k)?.n||'Invitado '+(100+HA(k)%900);
  const col=k=>CO[HA(k)%CO.length];
  const quieto=()=>({x:0,z:30,y:.05,yaw:PI,pitch:0,v:0,luz:false,agacha:false,oculto:0,esc:false,muerto:false,mira:false,fus:false,at:0,hab:false,co:false});
  const nuevo=()=>({f:'espera',na:T(),n:0,du:yoI(),mi:20,mo:'auto',t0:0,tf:0,luz:0,lu2:0,pu:PU.map(()=>1),tr:PU.map(()=>0),va:[0,0],bov:0,fu:{e:0,p:'',x:0,z:0},it:Array(IT).fill(0),co:[0,0,0,0],cp:[0,0,0,0],rd:[0,0,0,0],ga:0,ki:0,sal:0,as:'',g:0});
  const vivos=()=>[...GE.entries()].filter(([p,g])=>performance.now()-g.vi<3500);
  const jefe=()=>{if(!R||solo||modo==='menu')return'yo';const l=vivos().filter(([,g])=>g.es).map(e=>e[0]);if(!document.hidden&&ES)l.push(R.yo);if(!l.length)return ES?'yo':'';l.sort();return LC(l[0]);};
  const todos=d=>{if(R&&!solo&&modo!=='menu')R.todos(d);},miro=()=>!!(yo&&(yo.esc||yo.mira)),caido=()=>!!yo?.muerto&&!miro(),soyA=()=>ES?.f==='juego'&&ES.as===yoI()&&yo&&!yo.muerto;
  const gente=()=>[...B.values()].filter(b=>!b.fuera);

  const jala=i=>{const n=performance.now();if(!yo||yo.muerto||yo.esc||yo.oculto||ES?.f!=='juego'||n<(yo.inv||0))return;if(!(yo.ja?.t>n)){SO.atrae(O.L[i]);vb(200,1);}yo.ja={i,t:n+450};};
  const lanza=()=>{
    const c=ES.sal,X=yo.x,Z=yo.z;let b=null,n=-1;for(let i=0;i<70&&n<10;i++){const p=M.azar(RN,...(c?[-6,6,-60,14]:[-67,38,22.6,56]),2),z=zona(p[0],p[1]);if(c?z!=='Calle':/Calle|Iglesia|Boveda/.test(z)||hypot(p[0]-X,p[1]-Z)<15)continue;const q=O.L.reduce((a,m)=>m.T.pe||m.st>2?a:min(a,hypot(m.x-p[0],m.z-p[1])),99);if(q>n){n=q;b=p;}}
    yo.ja=null;if(!b)return;Object.assign(yo,{x:b[0],z:b[1],vx:0,vz:0,yaw:RN()*6-3,pitch:0,inv:performance.now()+2500,tl:performance.now()});yo.y=M.alt(b[0],b[1])??yo.y;SO.lanza();vb([80,40,300],1);PA.vibra(1,350);
  };
  const aplica=()=>{ES.pu.forEach((v,i)=>M.puerta(i,v?7:0));};
  let ant=null;
  const cambio=()=>{
    if(!ES)return;const a=ant||{};aplica();
    if(a.f!==ES.f||a.t0!==ES.t0){if(ES.f==='juego')empieza();else if(ES.f==='fin')acaba();else if(ES.f==='espera'){if(modo!=='menu')espera();}}
    else if(ES.f==='juego'){
      if(a.luz!==ES.luz){SO.luz(ES.luz);}
      if(!a.bov&&ES.bov){SO.puerta({x:PU[1].x,z:PU[1].z},1);SO.bien();aviso('🔓 Boveda abierta',2500);}
      if(a.fu?.e!==2&&ES.fu.e===2){SO.bien();}
      if(!a.ki&&ES.ki)SO.bien();
      if(a.ga<ES.ga){SO.carga();if(ES.ga>1)SO.arranca({x:PO.gen[0],z:PO.gen[1]});}
      ES.rd.forEach((v,i)=>{if(!a.rd||a.rd[i]===v)return;SO.perilla(CS.ra[i]&&{x:CS.ra[i][0],z:CS.ra[i][1]});});
      if(!a.sal&&ES.sal){SO.puerta({x:0,z:22},1);SO.alarma();vb([200,80,200,80,400],1);aviso('🚨 ¡Corran a la iglesia!',4000);}
      ES.pu.forEach((v,i)=>{if(!PU[i].t&&a.pu&&a.pu[i]!==v)v>1?SO.traba(PU[i]):a.pu[i]<2&&SO.puerta(PU[i]);});
      ES.va.forEach((v,i)=>{if(a.va&&v>a.va[i])SO.valvula({x:PO[i?'valB':'valA'][0],z:PO[i?'valB':'valA'][1]});});
    }
    if(ES.f==='espera'&&caj==='espera')espera();
    ant=structuredClone(ES);
  };
  const marca=()=>{ES.n++;cambio();todos({k:'e',e:ES});te=performance.now();};
  const limpia=d=>{
    const q=(v,a,b)=>NF(v)?CL(v,a,b):null,s=(v,n)=>String(v??'').slice(0,n),e={f:['espera','juego','fin'].includes(d?.f)?d.f:null,mo:['auto','no'].includes(d?.mo)?d.mo:'auto',du:s(d?.du,80),as:s(d?.as,80)};
    for(const[k,a,b]of[['na',0,1e11],['n',0,1e9],['mi',1,60],['t0',0,1e11],['tf',0,1e11],['luz',0,1],['lu2',0,1e11],['bov',0,1],['sal',0,1],['ki',0,1],['ga',0,2],['g',0,2]])e[k]=q(d?.[k],a,b);
    for(const k of EN){const l=k==='va'?2:k==='it'?IT:k==='co'||k==='cp'||k==='rd'?4:PU.length;e[k]=Array.isArray(d?.[k])&&d[k].length===l?d[k].map(v=>k==='pu'||k==='it'||k==='co'||k==='cp'?Number.isInteger(v)?q(v,0,{pu:2,it:1,co:9,cp:2}[k]):null:q(v,0,1e11)):[null];}
    const f=d?.fu||{};e.fu={e:q(f.e,0,2),p:s(f.p,80),x:q(f.x,-90,45),z:q(f.z,-95,60)};
    return Object.values(e).includes(null)||EN.some(k=>e[k].includes(null))||Object.values(e.fu).includes(null)?null:e;
  };

  const prende=i=>{const m=O.L[i],n=performance.now();if(!m)return;if(yo?.pr?.i===i)return;if(!yo||yo.muerto||yo.esc||yo.oculto||yo.pr||n<(yo.inv||0)||ES?.f!=='juego')return void accion('yo','zaf',i);cierraP();cierraN();yo.pr={i,n:0,t:n,u:0};yo.ja=null;yo.vx=yo.vz=0;SO.grito(m.t);vb([250,60,250],1);PA.vibra(1,500);};
  const forcejea=()=>{const n=performance.now(),q=yo.pr;if(!q||n-q.u<75)return;q.u=n;q.n++;SO.forceja();vb(25);if(q.n<9)return;yo.pr=null;yo.inv=n+2200;yo.est=max(yo.est,55);yo.can=false;accion('yo','zaf',q.i);SO.golpe();};
  const golpe=(o,d,m,saca,ag)=>{
    if(!o.j)return O.dana(o,d,m);
    if(o===yo){dano(d,m.i,saca);if(ag)prende(m.i);}else R?.a(o.id,{k:'g',d,m:m.i,s:saca?1:0,a:ag?1:0});
    if(!saca&&ES.fu.e===1&&LC(ES.fu.p)===o.id&&d>20)suelta(o);
  };
  const oye=(s,m,b)=>{
    if(s==='tiro')return;if(s==='vio'||s==='alto'){SO.voz(m.t,m);if(s==='vio'&&yo&&b&&(b===yo||b.id===yoI())){yo.vi=(yo.vi||0)+1;SO.susto();}}else if(s==='golpea'){const q=PU[b?.id];if(q){SO.golpea(q);const x=q.ej==='x';if(yo&&!yo.muerto&&hypot(yo.x-CL(yo.x,q.x-(x?q.w/2:0),q.x+(x?q.w/2:0)),yo.z-CL(yo.z,q.z-(x?0:q.w/2),q.z+(x?0:q.w/2)))<1.6){pel=max(pel,.35);vb(45);}}}else if(s==='huye')SO.voz(m.t,m);else if(s==='roto')SO.roto(m);else if(s==='susurro')SO.susurro(m);else if(s==='mirame')SO.mirame(m);
    if(s==='prepara')SO.grune(m);else if(s==='salta')SO.salta(m);
    else if(s==='chilla'){SO.chilla(m);if(yo&&!yo.muerto&&hypot(m.x-yo.x,m.z-yo.z)<7.5&&!yo.oculto){yo.le=performance.now()+1900;pel=1;vb([120,40,120],1);}}
    else if(s==='pisa'){SO.pisa(m);const d=yo?hypot(m.x-yo.x,m.z-yo.z):99;if(d<11){pel=max(pel,1.2-d/11);vb(160,1);}}
    if(s==='ladra')SO.ladra(m);else if(s==='muerde')SO.muerde(m);
  };
  O=MO1(M,{golpe,atrae:(o,m)=>o===yo?jala(m.i):R?.a(o.id,{k:'h',m:m.i}),suena:(s,m,b)=>{oye(s,m,b);if(s!=='tiro')todos({k:'s',s,i:m.i,b:s==='golpea'?b.id:b?.j?(b===yo?yoI():b.id):0});},abre:i=>{if(ES.pu[i]===1){ES.pu[i]=0;marca();}}});
  O.ce=i=>ES?ES.pu[i]:0;O.nace();
  const suelta=o=>{ES.fu={e:0,p:'',x:o.x,z:o.z};marca();};

  let vt=0;const vb=(m,f)=>{const n=performance.now();if(!f&&n<vt)return;vt=n+[].concat(m).reduce((a,b)=>a+b,0);navigator.vibrate?.(m);};
  const dano=(d,i,saca)=>{
    if(!yo||yo.muerto||yo.esc||ES?.f!=='juego'||performance.now()<(yo.inv||0)||d>15&&performance.now()-(yo.gg||0)<900)return;yo.hp-=d;yo.go=performance.now();if(d>15)yo.gg=yo.go;pel=1;SO.golpe();if(d>9&&i!=null&&!O.L[i]?.T.ro)rasga();vb(d>15?min(350,140+d*5):50,d>15);PA.vibra(min(1,d/30),min(320,80+d*8));
    if(saca&&yo.oculto)sale();if(yo.hp<=0)muere(O.L[i]?.T.n,O.L[i]);
  };
  const muere=(q,m)=>{
    if(yo.muerto)return;if(yo.oculto)sale();yo.hp=0;yo.muerto=true;yo.pr=null;cierraN();yo.luz=false;yo.mt=performance.now();yo.mq=q||'';yo.mm=m&&!m.T.ro?m:null;if(yo.mm)SO.grito(m.t);cierraP();vb([300,80,450],1);SO.muere();mir=null;TA.ag=TA.co=0;pone();
    if(jf==='yo'){if(ES.fu.e===1&&LC(ES.fu.p)==='yo')suelta(yo);}aviso('🩸 Te derribo '+(q||'algo')+(gente().some(b=>!b.muerto&&!b.esc)?'. Pedi ayuda, te pueden levantar':''),4500);
  };
  const revive=p=>{Object.assign(yo,{muerto:false,hp:45,est:60,mm:null,go:performance.now(),inv:performance.now()+4000,luz:yo.bat>4});SO.bien();vb(120,1);aviso('💪 '+nom(p)+' te levanto',2000);};
  const cayo=b=>{SO.muere(b);nota('🆘 '+nom(b.id)+' cayo, anda a levantarlo');if(jf==='yo'&&ES.fu.e===1&&ES.fu.p===b.id)suelta(b);};

  const cerca=(p,i,d)=>{const o=p==='yo'?yo:B.get(p);return o&&!o.muerto&&!o.esc&&hypot(o.x-i[0],o.z-i[1])<d;};
  const accion=(p,a,i)=>{
    if(jf!=='yo'){if(p==='yo')R?.a(jf,{k:'a',a,i});return;}
    if(ES?.f!=='juego')return;const t=T(),g=p==='yo'?yoI():p,as=ES.as===g,o=p==='yo'?yo:B.get(p);if(!o||o.muerto||o.esc)return;
    if(a==='pu'&&PU[i]&&!PU[i].t&&ES.pu[i]<2&&cerca(p,[PU[i].x,PU[i].z],3)&&(ES.pu[i]||![...O.L.filter(m=>m.st<3),...gente().filter(b=>!b.mira&&!b.esc),...(miro()?[]:[yo])].some(q=>[-.25,0,.25].some(e=>M.en(i,q.x+e,q.z)||M.en(i,q.x,q.z+e))))){ES.pu[i]=ES.pu[i]?0:1;O.ruido(PU[i].x,PU[i].z,6);marca();}
    else if(a==='tr'&&as&&PU[i]&&!PU[i].t&&ES.pu[i]<2&&cerca(p,[PU[i].x,PU[i].z],4)&&t>(ro.tr||0)){ro.tr=t+25;ES.pu[i]=2;ES.tr[i]=t+20;marca();}
    else if(a==='cor'&&as&&ES.luz&&!ES.sal&&t>ES.lu2){ES.luz=0;ES.lu2=t+90;marca();}
    else if(a==='ga'&&ES.ga<2&&cerca(p,PO.gen,3)){ES.ga++;O.ruido(o.x,o.z,ES.ga>1?32:12);marca();}
    else if(a==='rad'&&i>=0&&i<3&&CS.ra?.[i]&&cerca(p,CS.ra[i],2.6)){ES.rd[i]=ES.rd[i]>t?0:t+26;marca();}
    else if(a==='tel'&&ES.rd[3]>t&&CS.ra?.[3]&&cerca(p,CS.ra[3],2.6)){ES.rd[3]=0;marca();}
    else if(a==='zaf'&&O.L[i]?.ak===3&&(O.L[i].ob===o||cerca(p,[O.L[i].x,O.L[i].z],3.2)))O.zafa(i);
    else if(a==='luz'&&!ES.luz&&ES.ga>1&&cerca(p,PO.panel,3)){ES.luz=1;ES.lu2=max(ES.lu2,t+60);marca();}
    else if(a==='va'&&(i===0||i===1)&&!ES.bov&&cerca(p,i?PO.valB:PO.valA,3)){ES.va[i]=t+(B.size?DV:45);O.ruido(o.x,o.z,9);if(ES.va[1-i]>t){ES.bov=1;ES.pu[1]=0;}marca();}
    else if(a==='fu'&&ES.fu.e===0&&hypot(o.x-ES.fu.x,o.z-ES.fu.z)<2.6){ES.fu={e:1,p:g,x:0,z:0};marca();}
    else if(a==='su'&&ES.fu.e===1&&ES.fu.p===g)suelta(o);
    else if(a==='po'&&ES.fu.e===1&&ES.fu.p===g&&cerca(p,PO.gen,3)){ES.fu={e:2,p:'',x:0,z:0};O.ruido(o.x,o.z,16);marca();}
    else if(a==='ob'&&CS.it[i]&&!ES.it[i]&&cerca(p,CS.it[i].p,2.4)){ES.it[i]=1;marca();}
    else if(a==='cod'&&!ES.ki&&cerca(p,PO.pal,3)){if(i===+ES.co.join('')){ES.ki=1;marca();}else O.ruido(o.x,o.z,24);}
    else if(a==='sal'&&!ES.sal&&ES.ki&&ES.luz&&ES.fu.e===2&&cerca(p,PO.pal,3)){ES.sal=1;ES.pu[0]=0;ES.tf=max(ES.tf,t+150);O.final();marca();}
    else if(a==='ru')O.ruido(o.x,o.z,14);
  };
  const reglas=()=>{
    const t=T();let c=0;if(t>(ro.so||0)){ro.so=t+1.2;ES.rd.forEach((v,i)=>{if(v>t&&CS.ra?.[i])O.ruido(CS.ra[i][0],CS.ra[i][1],i>2?16:22);});}
    ro.tel??=t+75+RN()*50;if(t>ro.tel&&!ES.sal){ro.tel=t+100+RN()*90;ES.rd[3]=t+17;c=1;}
    if(ES.ga<2)CS.it.forEach(({t:k},i)=>{if(k!=='g'||!ES.it[i])return;const q=ro.gs??={};q[i]??=t+75;if(t>q[i]){delete q[i];ES.it[i]=0;c=1;}});
    ro.po??=t+45;if(t>ro.po&&!ES.sal){ro.po=t+35+RN()*50;const Q=[yo,...gente()].filter(o=>!o.mira&&!o.esc),q=PU.map((_,i)=>i).filter(i=>!PU[i].t&&ES.pu[i]===0&&Q.some(o=>hypot(o.x-PU[i].x,o.z-PU[i].z)<13)&&![...Q,...O.L].some(o=>hypot(o.x-PU[i].x,o.z-PU[i].z)<1.6));if(q.length){ES.pu[q[RN()*q.length|0]]=1;c=1;}}
    ES.tr.forEach((v,i)=>{if(ES.pu[i]>1&&t>v){ES.pu[i]=1;c=1;}});if(c)marca();
    const L=[...(yo.mira?[]:[yo]),...gente().filter(b=>!b.mira)],S=L.filter(o=>(o===yo?yoI():o.id)!==ES.as);
    for(const o of L)if(!o.muerto&&!o.esc&&!o.oculto){const r=o.hab&&!o.muerto?9:0,q=o.agacha?.8:o.v>3?11:o.v>.5?3:0;if(max(r,q))O.ruido(o.x,o.z,max(r,q));}
    if(ES.fu.e===1&&LC(ES.fu.p)!=='yo'&&!B.has(ES.fu.p))suelta(ES.fu.x?ES.fu:{x:PO.gen[0]+2,z:PO.gen[1]});
    const w=S.some(o=>o.esc);const z=S.length&&S.every(o=>o.muerto||o.esc);ro.z=z?ro.z??t:null;if(t>ES.tf||z&&(S.every(o=>o.esc)||t-ro.z>4.5)){ES.f='fin';ES.g=w?1:0;marca();}
  };
  const inicia=()=>{
    if(jf!=='yo'||ES.f==='juego')return;const L=['yo',...gente().map(b=>b.id)],t=T(),n=nuevo();
    let as='';if(ES.mo==='auto'&&L.length>2){const k=L[RN()*L.length|0];as=k==='yo'?yoI():k;}
    const f=PO.fus[RN()*PO.fus.length|0];Object.assign(n,{co:n.co.map(()=>RN()*10|0),cp:n.cp.map(()=>RN()*3|0),f:'juego',na:ES.na,n:ES.n,du:ES.du,mi:ES.mi,mo:ES.mo,t0:t,tf:t+ES.mi*60,as,lu2:t+45,fu:{e:0,p:'',x:f[0],z:f[1]}});ES=n;ro={k:0};O.nace(20);marca();
  };

  const empieza=()=>{
    const tar=!llego&&T()-ES.t0>12;caj='';lj=0;me.replaceChildren();me.classList.remove('on');
    const L=(CS=cosas(M,floor(ES.t0*10)%1e9|0),LT=CS.la.map(([x,z])=>({x,z,y:M.alt(x,z)??0,vx:0,vz:0,ro:0,tu:0,s:0})),V.objetos(CS,ES,D.c.co),zn='',[yoI(),...gente().map(b=>b.id)].sort()),p=(L.forEach((k,i)=>{const b=B.get(k);if(b){b.pj=i+floor(ES.t0);V.saca(k);}}),PO.ini[L.indexOf(yoI())%PO.ini.length]),q=M.cerca(p[0],p[1],2);
    yo=Object.assign(quieto(),{id:'yo',j:1,ga:0,hp:100,bat:100,est:100,bo:0,me:0,vi:0,cg:{},x:q[0],z:q[1],luz:true});yo.y=M.alt(yo.x,yo.z)??.05;if(tar){yo.muerto=yo.mira=true;yo.luz=false;}
    mir=null;TA.ag=TA.co=0;pone();cd={mat:T()+30,pie:T()+8,tr:T()+15};for(const b of B.values()){b.muerto=b.esc=false;b.bf.length=0;}if(jf!=='yo')O.nace();
    J.classList.add('NS_JU');J.classList.toggle('NS_AS',soyA());agarra();llego=1;
    RU=CS.si.map(({t,p})=>({t,x:p[0],z:p[1],y:p[2],a:RN()*6,vx:0,vz:0,ro:0,ya:0}));cierraN();som=pas=null;sot=T()+45+RN()*30;
    if(tar)aviso('La partida ya empezo, miras hasta la proxima',5000);
    else if(soyA())aviso('🔪 Sos el ASESINO. Que nadie llegue a la iglesia',5000);
    else if(!LS('NS_TU')&&(LS('NS_TU','1'),1))aviso(J.classList.contains('NS_TO')?'Palanca para moverte, desliza para mirar. ✋ usa, 🔦 linterna, 🏃 corre, 🧎 agacha':'WASD mover · Raton mira · E o clic usa · F linterna · Shift corre · C esconderse · G tirar botella',7000);
    voces();
  };
  const acaba=()=>{
    if(!yo)return;if(yo.oculto)sale();yo.pr=null;cierraN();J.classList.remove('NS_JU','NS_AS');SU();cierraP();TE.clear();const L=[yo,...gente()].filter(o=>!o.mira),ob=ES.as?nom(LC(ES.as)):'';
    ES.g?SO.gana():SO.pierde();const gano=ES.as===yoI()?!ES.g:yo.esc;
    caja('fin',el('h2','',yo.mira?(ES.g?'Hubo sobrevivientes':'Nadie salio'):gano?'🎉 Ganaste':'💀 Perdiste'),el('p','',ES.g?'Alguien llego a la iglesia':T()>ES.tf?'Se acabo el tiempo, nadie salio':'Cayeron todos'),...(yo.mira?[]:[el('p','NS_CR','👣 '+floor(yo.me||0)+' m · 👁️ Te vieron '+(yo.vi||0)+(yo.vi===1?' vez':' veces')+' · 🔢 '+Object.keys(yo.cg||{}).length+' de 4 numeros'+(yo.mq?' · 🩸 '+yo.mq:''))]),...L.map(o=>{const d=el('div','NS_JG'),k=o===yo?yoI():o.id;d.append(el('span','',nom(k)),el('span','v',k===ES.as?'🔪 Asesino':o.esc?'⛪ Escapo':'🩸 No salio'));return d;}),...(ES.as&&!L.some(o=>(o===yo?yoI():o.id)===ES.as)?[el('p','','El asesino se fue de la sala')]:[]),jf==='yo'?BT('Otra partida',()=>{if(jf!=='yo')return;ES.f='espera';marca();},'RD_B1 NS_GR'):el('p','','Esperando a que '+nom(jf)+' arme otra partida'),BT('Salir de la sala',()=>{vuelve();menu();}));
  };

  const mov=c=>{
    const o=yo,d=1/60,nm=performance.now(),ad=nm<(o.ad||0);if(o.pr){o.v=o.vx=o.vz=0;return;}if(ad){o.est=100;o.can=false;}const ag=c.ag&&!o.fus,fz=hypot(c.x,c.y);let q=c.co&&fz>.5&&!ag&&!o.fus&&!o.can&&o.est>0;if(o.est<=0)o.can=true;if(o.est>30)o.can=false;
    o.est=CL(o.est+(q?-17:fz<.1?16:10)*d,0,100);o.agacha=ag;const ve=min(1,fz)*(o.fus?(B.size?1.65:2.1):ag?1.15:q?4.7:2.35)*(ES.sal&&q?1.06:1)*(c.y<-.3?.75:1)*(o.muerto?.3:1)*(ad?1.12:1)*(nm<(o.le||0)?.5:1);
    if(fz>.05){const s=sin(o.yaw),k=cos(o.yaw),x=(s*c.y-k*c.x)/fz,z=(k*c.y+s*c.x)/fz;o.vx=LP(o.vx||0,x*ve,.2);o.vz=LP(o.vz||0,z*ve,.2);}else{o.vx=(o.vx||0)*.8;o.vz=(o.vz||0)*.8;}
    if(o.ja){const m=O.L[o.ja.i],x=m.x-o.x,z=m.z-o.z,q=hypot(x,z);if(performance.now()>o.ja.t||o.muerto)o.ja=null;else if(q<1.5)return lanza();else{pel=max(pel,.22);M.mueve(o,x/q*3.1*d,z/q*3.1*d,.15);}}
    const X=o.x,Z=o.z;M.mueve(o,o.vx*d,o.vz*d,.15);o.v=LP(o.v,hypot(o.x-X,o.z-Z)/d,.3);o.co=q;const h=M.alt(o.x,o.z);if(h!=null)o.y=LP(o.y,h,.18);
    const f=o.fa||0;o.fa=f+o.v*d;if(floor(o.fa/(q?1.15:.8))!==floor(f/(q?1.15:.8))&&o.v>.6)SO.paso(null,ag?.05:q?.5:.2,0,suelo(o.x,o.z));o.me=(o.me||0)+o.v*d;if(o.est<28&&performance.now()-jd>1500){jd=performance.now();SO.jadea();}
  };
  const suelo=(x,z)=>{const n=zona(x,z);return n==='Casona'?'pm':n==='Calle'?'pg':'pi';};
  const patea=dt=>{const n=performance.now();for(const l of LT){for(const o of[yo,...gente()]){if(o.muerto||o.esc||o.oculto||!(o.v>.5))continue;const x=l.x-o.x,z=l.z-o.z,d=hypot(x,z);if(d>.34||n-l.s<350)continue;l.s=n;const f=o.agacha?.5:1+o.v*.75,a=d>.05?atan2(x,z):o.yaw,g=a+(RN()-.5)*.5;l.vx=sin(g)*f;l.vz=cos(g)*f;l.tu=1;SO.lata(l,o.agacha?.12:.5);if(o===yo&&!o.agacha&&n-ltr>1200){ltr=n;accion('yo','ru');}}const v=hypot(l.vx,l.vz);if(v<.05)continue;const x=l.x,z=l.z;if(M.mueve(l,l.vx*dt,l.vz*dt,.05)){if(abs(l.x-x)<abs(l.vx*dt)*.5)l.vx*=-.45;if(abs(l.z-z)<abs(l.vz*dt)*.5)l.vz*=-.45;if(v>1)SO.lata(l,.2);}l.vx*=exp(-1.1*dt);l.vz*=exp(-1.1*dt);l.y=M.alt(l.x,l.z)??l.y;}};
  const lee=()=>{if(!yo||yo.muerto||yo.esc||yo.oculto||!yo.luz&&!ES.luz||ES.ki)return;D.c.co.forEach((L,i)=>{if(yo.cg[i]!=null)return;const r=L[ES.cp[i]],x=r[0]-yo.x,z=r[2]-yo.z,d=hypot(x,z);if(d<4&&(x*sin(yo.yaw)+z*cos(yo.yaw))/max(d,.01)>.8&&x*sin(r[3])+z*cos(r[3])<0&&M.choca(yo.x,yo.z,atan2(x,z),d)>d-.75){yo.cg[i]=ES.co[i];SO.papel();aviso('🩸 Numero '+(i+1)+' del codigo: '+ES.co[i]+'',4500);}});};
  const vida=dt=>{
    if(yo.luz){yo.bat=max(0,yo.bat-dt*.62);if(yo.bat<=0){yo.luz=false;SO.clic();}}else yo.bat=min(100,yo.bat+dt*(ES.luz?2.6:1.5));
    if(yo.hp<100&&performance.now()-(yo.go||0)>9000)yo.hp=min(100,yo.hp+dt*1.6);
    if(ES.sal&&yo.z<PO.meta&&!yo.esc&&ES.as!==yoI()){yo.esc=true;yo.luz=false;SO.bien();aviso('⛪ Te salvaste',5000);todos({k:'v'});}
  };
  const linterna=()=>{if(ES?.f!=='juego'||yo.muerto||yo.esc||yo.oculto)return;if(!yo.luz&&yo.bat<4)return SO.clic();yo.luz=!yo.luz;yo.la=false;SO.clic();};
  const agacha=()=>{if(ES?.f!=='juego'||yo.muerto||yo.esc||yo.oculto)return;if(!TA.ag&&yo.fus)return SO.clic();TA.ag^=1;if(TA.ag){TA.co=0;yo.la=yo.luz;yo.luz=false;}else{if(yo.la&&yo.bat>0)yo.luz=true;yo.la=false;}pone();};

  const opcU=()=>{
    if(!yo||yo.muerto||yo.esc||yo.pr||ES.f!=='juego')return null;if(yo.oculto)return{t:'Salir del armario',f:sale};
    const s=sin(yo.yaw),k=cos(yo.yaw),L=[],P=(x,z,r,o,mi=.35)=>{const a=x-yo.x,b=z-yo.z,d=hypot(a,b);if(d<r&&(d<.5||(a*s+b*k)/d>mi))L.push({d:d-(o.pr||0),...o});},t=T(),fu=ES.fu.e===1&&LC(ES.fu.p)==='yo';
    PU.forEach((p,i)=>{if(p.t)return;const e=p.w/2,x=p.ej==='x'?CL(yo.x,p.x-e,p.x+e):p.x,z=p.ej==='z'?CL(yo.z,p.z-e,p.z+e):p.z,l=(p.ej==='x'?yo.z-p.z:yo.x-p.x)>0,c=yo.cr??={};if(c[i]&&c[i].l!==l&&hypot(x-yo.x,z-yo.z)<1)c[i].t=t+2;c[i]={l,t:c[i]?.t||0};P(x,z,1.7,ES.pu[i]>1?{t:'🔒 Trabada '+Math.ceil(max(0,ES.tr[i]-t))+' s'}:{t:ES.pu[i]?'Abrir':'Cerrar',f:()=>accion('yo','pu',i),pr:ES.pu[i]?0:c[i].t>t?1.5:-.6},ES.pu[i]?.3:-1.1);});
    if(!fu)AR.forEach((a,i)=>P(a.x,a.z,1.35,gente().some(b=>b.oculto===i+1)?{t:'Ocupado'}:{t:'Esconderse',f:()=>entra(i)},.55));
    if(!ES.luz)P(...PO.panel,1.8,{pr:.6,...(ES.ga<2?{t:'Sin corriente'}:{t:'Conectar los cables',f:cables})});
    if(ES.ga<2&&!fu)P(...PO.gen,2.1,{pr:.6,...(yo.ga?{t:'Cargar gasolina',m:2.6,f:()=>{if(yo.ga){yo.ga--;accion('yo','ga');}}}:{t:'⛽ Tanque '+ES.ga+' de 2'})});
    CS.no.forEach((q,i)=>P(q[0],q[1],1.5,{pr:.1,t:HI.has(i)?'Releer':'Leer',f:()=>leeN(i)}));
    CS.ra.forEach((q,i)=>{const on=ES.rd[i]>t;if(i<3)P(q[0],q[1],1.6,{pr:.1,t:on?'Apagar':'Escuchar la cinta',f:()=>accion('yo','rad',i)});else if(on)P(q[0],q[1],1.7,{pr:.5,t:'Atender',f:()=>{accion('yo','tel');SO.perilla();SO.susurro({x:yo.x-sin(yo.yaw),z:yo.z-cos(yo.yaw)});dice(TF[RN()*TF.length|0],4500);}});});
    O.L.forEach((m,i)=>{if(m.ak===3)P(m.x,m.z,2.4,{pr:3,t:'Sacarselo de encima',m:.8,f:()=>accion('yo','zaf',i)},.2);});
    if(!ES.bov)P(PU[1].x,PU[1].z,2,{pr:-1,t:'🔒 Boveda: se abre con las 2 valvulas'});
    if(!ES.bov)[PO.valA,PO.valB].forEach((v,i)=>P(...v,1.8,{pr:.5,...(ES.va[i]>t?{t:'Abierta '+Math.ceil(ES.va[i]-t)+' s, falta la otra'}:{t:'Girar la valvula',m:1.8,g:i,f:()=>accion('yo','va',i)})}));
    if(ES.fu.e===0)P(ES.fu.x,ES.fu.z,1.7,{pr:.5,t:'Levantar el fusible',f:()=>accion('yo','fu')});
    if(fu)P(...PO.gen,2.1,{pr:1,t:'Poner el fusible',m:2,f:()=>accion('yo','po')});
    if(!ES.sal)P(...PO.pal,1.8,{pr:.5,...(!ES.ki?{t:'Escribir el codigo',f:teclado}:ES.luz&&ES.fu.e===2?{t:'Abrir el porton',m:2.5,f:()=>accion('yo','sal')}:{t:'Sin energia: falta '+[...(ES.luz?[]:['la luz']),...(ES.fu.e===2?[]:['el fusible'])].join(' y ')})});
    CS.it.forEach(({t:k,p},i)=>{if(ES.it[i])return;P(p[0],p[1],1.6,{pr:.2,...(k==='b'?yo.hp>95?{t:'🩹 Botiquin, no te hace falta'}:{t:'Curarse',m:1.6,f:()=>junta(i,k)}:k==='g'?yo.ga>1?{t:'⛽ Ya llevas 2'}:{t:'Levantar el bidon',f:()=>junta(i,k)}:k==='j'?{t:'Inyectarse adrenalina',m:.9,f:()=>junta(i,k)}:yo.bo>1?{t:'🍾 Ya llevas 2'}:{t:'Levantar la botella',f:()=>junta(i,k)})});});
    for(const b of gente())if(b.muerto&&!b.mira&&!b.esc&&abs((b.y||0)-yo.y)<1.5)P(b.x,b.z,1.9,{pr:2,t:'Levantar a '+nom(b.id),m:4,f:()=>R?.a(b.id,{k:'l'})},.2);
    if(!L.length&&fu)return{t:'Soltar el fusible',f:()=>accion('yo','su')};
    return L.sort((a,b)=>a.d-b.d)[0]||null;
  };
  const junta=(i,k)=>{if(ES.it[i])return;if(jf!=='yo')ES.it[i]=1;accion('yo','ob',i);if(k==='b'){yo.hp=min(100,yo.hp+60);SO.papel();}else if(k==='g'){yo.ga=(yo.ga||0)+1;SO.carga();}else if(k==='j'){yo.ad=performance.now()+14e3;SO.jadea();pel=.5;}else{yo.bo++;SO.vaso();}};
  const cierraN=()=>{if(!nt)return;nt=null;H.nt.classList.remove('on');},hoja=(d,i)=>d.replaceChildren(el('b','',NO[i][0]),el('p','',NO[i][1]),el('i','',(i+1)+' de '+NO.length));
  const leeN=i=>{const q=CS.no[i];nt={i,x:q[0],z:q[1]};hoja(H.nt,i);H.nt.classList.add('on');SO.papel();if(!HI.has(i)){HI.add(i);LS('NS_HI',JSON.stringify([...HI]));if(HI.size===NO.length)dice('Tenes la historia completa en el diario',5000);}};
  const diario=(i)=>{SU();const v=modo==='menu'?opciones:()=>cierra();if(i!=null){const d=el('div','NS_HO');i<0?d.replaceChildren(el('b','','Despues'),el('p','',EP)):hoja(d,i);return caja('diario',d,BT('Volver',()=>diario()));}caja('diario',el('h2','','📖 Diario'),el('p','',HI.size+' de '+NO.length+' notas'),...NO.map((n,k)=>HI.has(k)?BT((k+1)+'. '+n[0],()=>diario(k)):el('p','NS_CR',(k+1)+'. Sin encontrar')),...(HI.size===NO.length?[BT('Despues',()=>diario(-1))]:[]),BT('Volver',v,'RD_B1 NS_GR'));};
  let dit=0;const dice=(t,s=3500)=>{H.su.textContent=t;H.su.classList.add('on');clearTimeout(dit);dit=setTimeout(()=>H.su.classList.remove('on'),s);};
  const rasga=()=>{H.ra.classList.remove('on');void H.ra.offsetWidth;H.ra.style.setProperty('--g',(RN()*50-25|0)+'deg');H.ra.classList.add('on');};
  const casos=dt=>{
    const t=T(),n=performance.now(),q=yo.pr;
    if(q){const m=O.L[q.i];if(!m||yo.muerto||n-q.t>7500||(m.st>1||m.ak!==3)&&n-q.t>900)yo.pr=null;else{const h=m.hb||[m.x,yo.y+1.5,m.z],x=h[0]-yo.x,z=h[2]-yo.z;yo.yaw=AN(yo.yaw+AN(atan2(x,z)-yo.yaw)*min(1,dt*9));yo.pitch=LP(yo.pitch,CL(atan2(h[1]-cam.y,max(.35,hypot(x,z))),-.6,.6),min(1,dt*8));pel=max(pel,.42);if(floor(n/420)!==floor((n-dt*1e3)/420))SO.grune(m);}}
    if(nt&&(hypot(nt.x-yo.x,nt.z-yo.z)>3||yo.muerto||yo.oculto))cierraN();
    CS.ra.forEach((r,i)=>{const v=ES.rd[i]-t;if(v<=0)return;const o={x:r[0],z:r[1]},f=n/(i<3?230:2600);if(floor(f)!==floor((n-dt*1e3)/(i<3?230:2600)))i<3?SO.cinta(o):SO.timbre(o);if(i<3&&hypot(r[0]-yo.x,r[1]-yo.z)<9){const L=CI[i],k=min(L.length-1,floor((26-v)/5.2));if(r.k!==k){r.k=k;dice('📼 '+L[k],4900);}}});
    for(const r of RU){const x=r.x-yo.x,z=r.z-yo.z,d=hypot(x,z);if(!r.ya&&d<(r.t==='s'?5:7)&&d>1.8&&M.ve(yo.x,yo.z,r.x,r.z)&&(x*sin(yo.yaw)+z*cos(yo.yaw))/d>.8){r.ya=1;let b=0,g=0;for(let i=0;i<12;i++){const a=i*PI/6,l=M.choca(r.x,r.z,a,4.5);if(l>g){g=l;b=a;}}const v=r.t==='s'?1.7:2.6;r.vx=sin(b)*v;r.vz=cos(b)*v;SO.rueda(r);}
      const v=hypot(r.vx,r.vz);if(v<.06){if(d<.4&&yo.v>.5){r.vx=sin(yo.yaw)*1.6;r.vz=cos(yo.yaw)*1.6;SO.rueda(r);}continue;}const X=r.x,Z=r.z;if(M.mueve(r,r.vx*dt,r.vz*dt,.12)){if(abs(r.x-X)<abs(r.vx*dt)*.5)r.vx*=-.4;if(abs(r.z-Z)<abs(r.vz*dt)*.5)r.vz*=-.4;}r.vx*=exp(-.55*dt);r.vz*=exp(-.55*dt);r.ro+=v*dt;r.a+=v*dt*.25;r.y=M.alt(r.x,r.z)??r.y;}
    if(som){som.t-=dt;const x=som.x-yo.x,z=som.z-yo.z,d=hypot(x,z),m=(x*sin(yo.yaw)+z*cos(yo.yaw))/max(d,.01)>.9;if(m&&!som.v){som.v=1;som.t=min(som.t,.75);SO.susto();}if(som.t<=0||d<4){som=null;SO.susurro(yo);}}
    if(pas){pas.t-=dt;if(pas.t<=0){pas.t=.42;const a=yo.yaw+PI,k=2.6;SO.paso({x:yo.x+sin(a)*k,z:yo.z+cos(a)*k},.8,0);if(--pas.n<=0||!M.libre(yo.x+sin(a)*k,yo.z+cos(a)*k))pas=null;}}
    if(t>sot&&pcab<.15&&!ES.sal&&!yo.muerto&&!yo.oculto){sot=t+38+RN()*45;if(RN()<.5)pas={n:4+RN()*4|0,t:0};else for(let i=0;i<16;i++){const a=yo.yaw+(RN()-.5)*2.4,d=7+RN()*6,x=yo.x+sin(a)*d,z=yo.z+cos(a)*d;if(M.libre(x,z)&&M.cabe(x,z,.3)&&M.ve(yo.x,yo.z,x,z)){som={x,z,y:M.alt(x,z)??0,t:7};break;}}}
  };
  const teclado=()=>{SU();let s='';const v=el('div','NS_TV'),g=el('div','NS_TG'),er=el('p','',Object.keys(yo.cg).length<4?'Los 4 numeros estan pintados en las paredes: Casona, Hospital, Carcel y Backrooms':'Ya tenes los 4'),pi=()=>{v.textContent=(s+'____').slice(0,4).split('').join(' ');},no=el('p','NS_CR','Tus notas: '+[0,1,2,3].map(i=>yo.cg[i]??'?').join(' '));
    for(const n of[1,2,3,4,5,6,7,8,9,'⌫',0,'OK'])g.append(BT(String(n),()=>{SO.tecla();if(n==='⌫')s=s.slice(0,-1);else if(n!=='OK'){if(s.length<4)s+=n;}else if(s.length===4){if(+s===+ES.co.join('')){accion('yo','cod',+s);return cierra();}accion('yo','cod',+s);SO.mal();vb(120);er.textContent='Codigo incorrecto, eso hizo mucho ruido';s='';}pi();}));
    pi();caja('teclado',el('h2','','🔢 Porton'),er,no,v,g,BT('Volver',cierra));};
  const usa=()=>{if(yo?.pr)return forcejea();if(nt)return cierraN();const u=us;if(!u?.f)return;if(!u.m){u.f();SO.clic();}else usT=max(usT,.001);};
  const entra=i=>{const a=AR[i];Object.assign(yo,{lu:yo.luz,oculto:i+1,x:a.x,z:a.z,yaw:a.a,pitch:0,v:0,vx:0,vz:0,luz:false});SO.puerta(a);};
  function sale(){const a=AR[yo.oculto-1];yo.oculto=0;yo.luz=!!yo.lu&&yo.hp>0;const q=M.cerca(a.fx,a.fz,1);yo.x=q[0];yo.z=q[1];SO.puerta(a);}
  const cierraP=()=>{if(/^(cables|teclado|diario)$/.test(caj)&&modo!=='menu')cierra();};
  const cables=()=>{
    SU();const C=[['🔴','Rojo'],['🔵','Azul'],['🟢','Verde'],['🟡','Amarillo']].slice(0,ro.co?2:4),me1=l=>l.map(v=>[RN(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),g=el('div','NS_CB');let s=null,n=0;
    const bo=(c,l)=>{const b=BT(c[0],()=>{if(!l){s?.classList.remove('on');s=b;b.classList.add('on');return SO.clic();}if(!s)return;if(s.c===c[1]){for(const x of[s,b]){x.disabled=true;x.classList.add('ok');}s.classList.remove('on');s=null;SO.clic();if(++n===C.length){ro.co=1;cierra();accion('yo','luz');}}else{s.classList.remove('on');s=null;SO.chispa();vb(60);accion('yo','ru');er.textContent='⚡ Chispazo, eso hizo ruido';}});b.c=c[1];b.setAttribute('aria-label',c[1]+(l?' derecha':' izquierda'));return b;},er=el('p','NS_ER','Toca un cable y despues su par');
    const I=me1(C),E=me1(C);C.forEach((_,i)=>g.append(bo(I[i],0),el('i'),bo(E[i],1)));caja('cables',el('h2','','Tablero electrico'),er,g,BT('Volver',cierra));
  };

  const AS={
    ma(){const t=T();if(!soyA()||yo.oculto||t<cd.mat)return;const s=sin(yo.yaw),k=cos(yo.yaw);let b=null,n=1.7;for(const o of gente()){if(o.muerto||o.esc||o.mira||o.oculto)continue;const x=o.x-yo.x,z=o.z-yo.z,d=hypot(x,z);if(d<n&&(d<.5||(x*s+z*k)/d>.5)&&M.ve(yo.x,yo.z,o.x,o.z)){n=d;b=o;}}if(!b)return aviso('Acercate mas a alguien',1200);cd.mat=t+40;yo.at=1;R?.a(b.id,{k:'k'});SO.golpe();vb(120);},
    pi(){const t=T(),b=yo?.bo>0?1:0;if(ES?.f!=='juego'||!yo||yo.muerto||yo.esc||yo.oculto||!b&&(!soyA()||t<cd.pie)||t<(cd.bot||0))return;if(b){yo.bo--;cd.bot=t+.8;}else cd.pie=t+12;const q=[yo.x,yo.z,yo.yaw,CL(yo.pitch,-.6,.9)];tira(q,b);todos({k:'p',q,b});},
    tr(){const t=T();if(!soyA()||yo.oculto||t<cd.tr)return;let b=-1,n=3;PU.forEach((p,i)=>{const d=hypot(p.x-yo.x,p.z-yo.z);if(!p.t&&ES.pu[i]<2&&d<n){n=d;b=i;}});if(b<0)return aviso('Acercate a una puerta',1200);cd.tr=t+25;accion('yo','tr',b);},
    co(){if(!soyA()||!ES.luz||ES.sal||T()<ES.lu2)return;accion('yo','cor');}
  };
  const tira=(q,bo)=>{const[x,z,a,p]=q,v=9.5,t=(v*sin(p)+Math.sqrt((v*sin(p))**2+2*9.8*1.5))/9.8,al=v*cos(p)*t,d=max(.3,M.choca(x,z,a,al)-.25),k=min(1,d/al),y=M.alt(x,z)??0;V.piedra(x+sin(a)*.4,y+1.5,z+cos(a)*.4,sin(a)*v*cos(p)*k,v*sin(p),cos(a)*v*cos(p)*k,bo);const o={x:x+sin(a)*d,z:z+cos(a)*d};setTimeout(()=>{if(fin||ES?.f!=='juego')return;bo?SO.vidrio(o):SO.piedra(o);if(jf==='yo')O.ruido(o.x,o.z,26);},t*1e3);};

  const DW=new DataView(new ArrayBuffer(32)),D2=new DataView(new ArrayBuffer(2+11*O.L.length));
  const manda=()=>{
    if(!R||solo||modo==='menu')return;const o=yo||quieto();DW.setUint8(0,1);DW.setFloat64(1,performance.now()/1e3);[o.x,o.z,o.yaw].forEach((v,i)=>DW.setFloat32(9+i*4,v));DW.setInt8(21,CL(o.pitch*80,-127,127));DW.setUint8(22,CL(o.v*30,0,255));
    DW.setUint8(23,(o.luz?1:0)|(o.agacha?2:0)|(o.esc?4:0)|(o.muerto?8:0)|(o.fus?16:0)|(o.mira?32:0)|(VZ.on&&VZ.habla()?64:0)|(ES?128:0));DW.setUint8(24,o.oculto||0);DW.setUint8(25,o.at>0?1:0);DW.setUint8(26,ES?.f==='juego'?1:0);R.rapido(new Uint8Array(DW.buffer.slice(0,27)));
    if(jf==='yo'&&ES?.f==='juego'){D2.setUint8(0,2);D2.setUint8(1,ES.sal);O.L.forEach((m,i)=>{const q=2+i*11;D2.setUint8(q+10,m.ak||0);D2.setInt16(q,m.x*100);D2.setInt16(q+2,m.z*100);D2.setInt8(q+4,m.yaw*40);D2.setInt8(q+5,CL(m.v*20,-127,127));D2.setUint8(q+6,m.st|(m.fi?8:0)|(m.at>0?16:0)|(m.ap1>.05?32:0)|(m.ob?64:0));D2.setUint8(q+7,m.T.vi?max(0,m.hp/m.T.vi*255):0);D2.setUint8(q+8,min(255,max(0,m.te*4)));D2.setInt8(q+9,CL(m.ap*80,-127,127));});R.rapido(new Uint8Array(D2.buffer.slice(0)));}
  };
  const llega=(p,u)=>{
    const g=GE.get(p);if(!g||modo==='menu')return;const n=performance.now(),d=new DataView(u.buffer,u.byteOffset,u.length);
    if(u[0]===2&&u.length===2+11*O.L.length&&p===jf&&ES?.f==='juego'){
      O.L.forEach((m,i)=>{const q=2+i*11,x=d.getInt16(q)/100,z=d.getInt16(q+2)/100,f=d.getUint8(q+6),s=min(4,f&7);if(abs(x)>95||abs(z)>95)return;const e=!!d.getUint8(1)&&m.t==='kp'?.42:m.t==='kp'?.26:1;m.es=e;if(!m.re||hypot(x-m.x,z-m.z)>6||m.st===3){m.x=x;m.z=z;}m.re={x,z,a:d.getInt8(q+4)/40,v:d.getInt8(q+5)/20,t:n};m.st=s;m.fi=f&8?1:0;if(f&16){if(!(m.at>0)&&!m.atk)m.at=.6;m.atk=1;}else m.atk=0;m.ap1=f&32?1:0;m.obv=!!(f&64);if(m.T.vi)m.hp=d.getUint8(q+7)/255*m.T.vi;m.te=d.getUint8(q+8)/4;m.ak=min(8,d.getUint8(q+10));m.ap=d.getInt8(q+9)/80;});return;
    }
    if(u[0]!==1||u.length!==27)return;const t=d.getFloat64(1),x=d.getFloat32(9),z=d.getFloat32(13),a=d.getFloat32(17),f=d.getUint8(23);if(![t,x,z,a].every(NF)||abs(x)>95||abs(z)>95||abs(a)>7)return;
    g.vi=n;g.es=!!(f&128);let b=B.get(p);if(!b){b=Object.assign(quieto(),{id:p,j:1,col:col(p),bf:[],of:null,x,z,yaw:a});b.et=el('div','NS_N');b.et.style.display='none';hu.append(b.et);B.set(p,b);if(caj==='espera')espera();}
    if(b.fuera){b.fuera=false;b.bf.length=0;b.of=null;}b.vi=n;const e=n/1e3-t;b.of=b.of==null||abs(e-b.of)>2?e:min(b.of+.0006,e);if(b.bf.length&&t<=b.bf.at(-1).t)return;b.bf.push({t,x,z,a});if(b.bf.length>12)b.bf.shift();
    const ju=d.getUint8(26);b.pitch=d.getInt8(21)/80;b.v=d.getUint8(22)/30;b.luz=!!(f&1);b.agacha=!!(f&2);b.fus=!!(f&16);b.mira=!!(f&32);b.hab=!!(f&64);b.oculto=min(AR.length,d.getUint8(24));if(d.getUint8(25)&&!(b.at>0)&&n-(b.atn||0)>900){b.at=1;b.atn=n;}
    if(ju&&ES?.f==='juego'){b.esc=!!(f&4);const mu=!!(f&8);if(mu&&!b.muerto&&!b.mira&&yo)cayo(b);if(!mu&&b.muerto&&!b.mira&&yo)nota('💪 '+nom(p)+' se levanto');b.muerto=mu;}
  };
  const ajeno=(b,dt)=>{
    const n=performance.now();if(n-b.vi>4000){b.fuera=true;b.et.style.display='none';return;}b.at=max(0,b.at-dt*1.6);
    const L=b.bf;if(!L.length)return;const t=n/1e3-b.of-.13;while(L.length>2&&L[1].t<=t)L.shift();const a=L[0],c=L[1];let x=a.x,z=a.z,y=a.a;if(c){const f=CL((t-a.t)/(c.t-a.t||1),0,1.3);if(hypot(c.x-a.x,c.z-a.z)<4){x=LP(a.x,c.x,f);z=LP(a.z,c.z,f);}else{x=c.x;z=c.z;}y=a.a+AN(c.a-a.a)*f;}
    const k=1-exp(-18*dt);if(hypot(x-b.x,z-b.z)>4){b.x=x;b.z=z;b.yaw=y;}else{b.x+=(x-b.x)*k;b.z+=(z-b.z)*k;b.yaw=AN(b.yaw+AN(y-b.yaw)*k);}b.y=LP(b.y,M.alt(b.x,b.z)??b.y,min(1,dt*9));
    const f=b.fa||0,s=b.v>3?1.15:.8;b.fa=f+b.v*dt;if(!b.muerto&&!b.esc&&!b.oculto&&b.v>.6&&floor(b.fa/s)!==floor(f/s))SO.paso(b,b.agacha?.05:b.v>3?.7:.3,0,suelo(b.x,b.z));
  };
  const dato=(p,d)=>{
    if(!d||typeof d!=='object'||modo==='menu')return;const g=GE.get(p);if(!g)return;const n=performance.now();
    if(d.k==='y'){const v=AM_V(N,d.e,'nadie',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;if(caj==='espera')espera();}}
    else if(d.k==='e'){const e=limpia(d.e);if(!e)return;g.es=true;if(!ES||e.na<ES.na||e.na===ES.na&&e.n>=ES.n&&(p===jf||e.n>ES.n)){ES=e;cambio();}}
    else if(d.k==='a'){if(typeof d.a==='string'&&d.a.length<4&&(d.i==null||Number.isInteger(d.i))&&n-(g.ac||0)>60){g.ac=n;accion(p,d.a,d.i);}}
    else if(d.k==='g'){if(p===jf&&NF(d.d)&&d.d>0){dano(min(60,d.d),d.m|0,d.s);if(d.a===1&&O.L[d.m]&&!O.L[d.m].T.ro&&!O.L[d.m].T.pe)prende(d.m);}}
    else if(d.k==='h'){if(p===jf&&O.L[d.m]?.T.fl)jala(d.m);}
    else if(d.k==='k'){const b=B.get(p);if(ES?.f==='juego'&&ES.as===p&&b&&!b.muerto&&n-(g.ma||0)>25e3&&yo&&!yo.muerto&&!yo.esc&&!yo.oculto&&performance.now()>(yo.inv||0)&&hypot(b.x-yo.x,b.z-yo.z)<4.5){g.ma=n;yo.hp=0;pel=1;SO.golpe();muere('el asesino');}}
    else if(d.k==='l'){const b=B.get(p);if(ES?.f==='juego'&&caido()&&b&&!b.muerto&&!b.esc&&!b.mira&&performance.now()-yo.mt>3500&&hypot(b.x-yo.x,b.z-yo.z)<4)revive(p);}
    else if(d.k==='p'){if(ES?.f==='juego'&&yo&&!B.get(p)?.muerto&&n-(g.pi||0)>700&&Array.isArray(d.q)&&d.q.length===4&&d.q.every(NF)&&abs(d.q[0])<95&&abs(d.q[1])<95&&abs(d.q[3])<1){g.pi=n;tira(d.q,d.b?1:0);}}
    else if(d.k==='s'){const m=O.L[d.i];if(p===jf&&m&&typeof d.s==='string')oye(d.s,m,typeof d.b==='string'||Number.isInteger(d.b)?{id:d.b}:null);}
    else if(d.k==='v'){if(yo&&ES?.f==='juego'&&n-(g.sa||0)>5e3){g.sa=n;nota('⛪ '+nom(p)+' llego a la iglesia');}}
    else if(d.k==='t'){if(n-(g.ch||0)<700||B.get(p)?.mira&&ES?.f==='juego'&&!yo?.mira)return;g.ch=n;const t=LI(d.t,120);if(t)nota(nom(p)+': '+t,'ch');}
  };

  const quien=async()=>{pf=await AM_Y().catch(()=>null);};
  const red=async()=>{
    if(R)return R;await window.__PL;N=N||await SL_N1();
    R=RD1({j:JV,max:8,conecta:(p,c)=>VZ.une(p,c),sala:c=>{sala=c;},
      entra:p=>{GE.set(p,{vi:performance.now(),es:false,n:''});R.a(p,{k:'y',e:AM_F(pf,'nadie',R.yo)});if(ES&&jf==='yo')R.a(p,{k:'e',e:ES});if(modo!=='menu')setTimeout(()=>GE.has(p)&&nota('👋 Entro '+nom(p)),900);if(caj==='espera')espera();},
      sale:p=>{if(modo!=='menu'&&GE.has(p)&&ES?.f!=='juego')nota('🚪 Salio '+nom(p));GE.delete(p);VZ.MU.delete(p);B.get(p)?.et.remove();B.delete(p);V.saca(p);if(caj==='espera')espera();else if(lj)jugadores();},
      lleno:()=>{vuelve();menu('Sala llena');},rapido:llega,dato});
    return R;
  };
  const vuelve=()=>{
    SU();if(atras){const f=atras;atras=null;f();}VZ.calla();if(R)R.salir();solo=false;sala='';modo='menu';ES=ant=null;llego=0;for(const[p,b]of B){b.et.remove();V.saca(p);}B.clear();GE.clear();yo=null;TE.clear();ro={k:0};jf='yo';PU.forEach((_,i)=>M.puerta(i,0));O.nace();
    J.classList.remove('NS_JU','NS_AS');document.body.classList.remove('NS_ON');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  };
  const juega=async(f,t)=>{
    if(ocup)return;ocup=true;SO.inicia();habla();
    if(mob&&!document.fullscreenElement)document.documentElement.requestFullscreen?.({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{});
    menu(t,1);
    try{if(!('RTCPeerConnection'in window))throw 0;await red();if(fin)return;await quien();ES=ant=null;modo='sala';await Promise.race([f(R),new Promise((o,n)=>setTimeout(n,15000))]);if(!sala)throw 0;}
    catch(e){if(fin)return;solo=true;sala='SOLO';VZ.calla();modo='sala';}
    if(fin)return;document.body.classList.add('NS_ON');
    if(!solo)for(let i=0;i<26&&!ES&&!fin&&modo!=='menu'&&(i<10||GE.size);i++)await new Promise(r=>setTimeout(r,250));
    ocup=false;if(fin||modo==='menu')return;modo='juego';atras=CZ1(()=>{atras=null;vuelve();menu();});
    if(!ES){ES=nuevo();jf=jefe();marca();}else if(ES.f==='espera')espera();else if(ES.f==='fin'){yo=yo||Object.assign(quieto(),{mira:true,muerto:true});acaba();}
    if(solo)nota('Sin conexion, jugas en solitario');
  };

  const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=f;if(/NS_GR/.test(c))b.dataset.mando=1;if(/^(Volver|Seguir)$/.test(t))b.dataset.atras=1;return b;};
  const caja=(k,...a)=>{caj=k;lj=0;const d=el('div','NS_CA');d.append(...a);me.replaceChildren(d);me.classList.add('on');return d;};
  const cierra=()=>{if(ES?.f==='espera')return espera();if(ES?.f==='fin')return acaba();caj='';lj=0;me.replaceChildren();me.classList.remove('on');agarra();};
  let ini=RC.test((window.__AN1||'').toUpperCase())?window.__AN1.toUpperCase():'',lis=null;
  const menu=(t,esp)=>{
    if(fin)return;lis=null;if(esp)return caja('menu',el('h2','','🔦 '+JN),el('p','',t),el('div','NS_ES'));
    const an=ini;ini='';const q=el('p','NS_Q');q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ',BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'NS_L'));
    lis=el('div','NS_LI');const co=el('input');co.placeholder='Codigo de sala';co.maxLength=8;co.autocapitalize='characters';co.autocomplete='off';co.value=an;co.setAttribute('aria-label','Codigo de sala');
    const un=()=>{const c=co.value.trim().toUpperCase();if(!RC.test(c))return co.focus();juega(r=>r.entrar(c,false),'Entrando a la sala '+c);};co.onkeydown=e=>{if(e.key==='Enter')un();};const f=el('div','NS_F');f.append(co,BT('Unirse',un));
    caja('menu',el('h2','','🔦 '+JN),...(t?[el('p','NS_ER',t)]:[]),el('p','','Completen las misiones y lleguen a la iglesia. Uno puede ser el asesino.'),q,BT('▶ Jugar',()=>juega(r=>r.jugar(),'Buscando partida'),'RD_B1 NS_GR'),BT('🔒 Crear sala',()=>juega(r=>r.entrar(RD_C(),false,true),'Creando sala')),f,lis,BT('⚙️ Opciones y creditos',opciones,'NS_L'));
    red().then(r=>!fin&&modo==='menu'&&lis&&r.ver(l=>pinta(l))).catch(()=>{});
  };
  const pinta=l=>{if(!lis)return;l=l.filter(x=>x.n<x.m).slice(0,5);lis.replaceChildren(...(l.length?[el('p','','Partidas abiertas')]:[]),...l.map(x=>BT(x.c+' · '+x.n+' de '+x.m,()=>juega(r=>r.entrar(x.c,true),'Entrando a la sala '+x.c))));};
  const apodo=()=>{const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=LS('cw_n')||'';const ok=async()=>{const x=LI(i.value,24);if(!x)return i.focus();AM_G(x);await quien();menu();};i.onkeydown=e=>{if(e.key==='Enter')ok();};caja('apodo',el('h2','','Tu apodo'),el('p','','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',ok),BT('Volver',()=>menu(),'NS_L'));i.focus();};
  const elige=(n,l,v,f)=>{const s=el('select'),b=el('label','NS_F');l.forEach(([a,t])=>{const o=el('option','',t);o.value=a;s.append(o);});s.value=v;s.setAttribute('aria-label',n);s.onchange=()=>f(s.value);b.append(el('span','',n),s);return b;};
  const espera=()=>{
    if(!ES||ES.f!=='espera')return;J.classList.remove('NS_JU','NS_AS');yo=null;const mio=jf==='yo',L=[yoI(),...gente().map(b=>b.id)];if(mio&&LC(ES.du)!=='yo'&&!B.has(ES.du))ES.du=yoI();
    const op=mio?[elige('Tiempo',[[10,'10 minutos'],[15,'15 minutos'],[20,'20 minutos'],[30,'30 minutos']],ES.mi,v=>{ES.mi=+v;marca();}),elige('Asesino',[['auto','Al azar desde 3'],['no','Sin asesino']],ES.mo,v=>{ES.mo=v;ES.du=yoI();marca();}),BT('▶ Empezar',inicia,'RD_B1 NS_GR')]:[el('p','',ES.mi+' minutos · Esperando a que '+nom(jf)+' empiece')];
    caja('espera',el('h2','',solo?'Sin conexion':'Sala '+sala),el('p','',L.length+' de 8 jugadores'),...L.map(k=>{const d=el('div','NS_JG'),i=el('i');i.style.background=col(k);d.append(i,el('span','',nom(k)+(k===yoI()?' (vos)':'')));return d;}),...op,...(solo?[]:[BT('📨 Invitar',invita)]),BT('Salir',()=>{vuelve();menu();},'NS_L'));
  };
  const jugadores=()=>{
    SU();caja('jug',el('h2','','🧑 Jugadores'),...(GE.size?[]:[el('p','','Todavia no hay otras personas')]),...[...GE].map(([p,g])=>{const d=el('div','NS_JG'),m=BT(VZ.MU.has(p)?'🔇':'🔊',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);jugadores();});m.setAttribute('aria-label',VZ.MU.has(p)?'Escuchar':'Silenciar');d.append(el('span','',nom(p)),m);if(g.p)d.append(BT(AM_S(g.p)?'Siguiendo':'👤 Seguir',()=>{AM_C(g.p,g.n.slice(0,-6));jugadores();}));return d;}),...(solo?[]:[BT('📨 Invitar con QR o enlace',invita)]),BT('Volver',cierra,'RD_B1 NS_GR'));lj=1;
  };
  const invita=()=>{SU();caja('inv',el('h2','','📨 Sala '+sala),AM_P(sala,JN),BT('Volver',cierra,'RD_B1 NS_GR'));};
  const opciones=()=>{
    SU();const ju=modo!=='menu',m=BT(SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido',()=>{SO.mudo=!SO.mudo;m.textContent=SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido';});
    caja('opc',el('h2','',ju?(solo?'Sin conexion':'Sala '+sala):'Opciones'),BT(ju?'Seguir':'Volver',()=>ju?cierra():menu(),'RD_B1 NS_GR'),...(ju&&!solo?[BT('📨 Invitar',invita)]:[]),BT('📖 Diario · '+HI.size+' de '+NO.length,()=>diario()),elige('Calidad',[['a','Automatica'],['0','Baja'],['1','Media'],['2','Alta']],LS('NS_Q')??'a',v=>{const a=v==='a';LS('NS_Q',a?null:v);mz={n:0,s:0,t:0,f:0};if(!a){V.escalar(1);V.nivelar(+v);}}),m,...(ju?[BT('Salir de la sala',()=>{vuelve();menu();})]:[]),
      el('p','NS_CR','Misiones: juntar 2 bidones y cargar el generador del hall, conectar los cables en el Departamento 2, girar las 2 valvulas de los Backrooms casi a la vez, sacar el fusible de la Boveda, llevarlo al generador del hall, juntar los 4 numeros pintados en las paredes (Casona, Hospital, Carcel y Backrooms), escribirlos en el porton y abrirlo. Despues corran a la iglesia. Agachado y con la linterna apagada los monstruos no te ven, salvo que estes muy cerca; El Quemado va detras de las linternas: apagala. El Visitante flota y no golpea, pero si te mira te atrae y te tira a cualquier lugar: corre o ponete detras de una pared. Los perros robot estan apagados: acercate a uno y te sigue, pelea con los monstruos y los distrae hasta romperse. Los robots ven igual con o sin luz, pero solo hacia adelante. Si cierras una puerta y te quedas al lado, el monstruo golpea y al rato se va. Si escuchas que te dicen mirame, no mires: es La Dama y solo ataca si la miras; cuando vuelve la luz desaparece. El Paciente del Hospital es ciego pero escucha todo: pasos, voces y latas. Los Maniquies de la Carcel solo se mueven cuando nadie los mira: no les saques la vista de encima y sali caminando hacia atras. Una botella tirada lejos lo distrae a el y a los demas. Los robots solo cuidan su lugar: si un monstruo te sigue, llevalo hasta ellos: le disparan y huye un rato. Si uno te agarra, apreta usar muchas veces para zafarte; otra persona tambien te lo puede sacar de encima. Las cintas y el telefono hacen ruido: sirven para llevar a los monstruos a otro lado. Nadie muere, solo cae: acercate a quien cayo y mantene usar 4 segundos para levantarlo. Si caen todos a la vez, pierden.'),
      el('p','NS_CR','WASD: mover · Raton: mirar · E o clic: usar (mantener en valvulas y generador) · F o clic derecho: linterna · Shift: correr · C: agacharse o pararse (apaga la linterna y la vuelve a prender), haces menos ruido · G: tirar botella · N: diario · Enter: chat · M: microfono · Esc: soltar el raton. Asesino: Q derribar · G piedra · T trabar puerta · R cortar la luz'),
      el('p','NS_CR','🎮 Mando: palancas mover y mirar · X usar · Cuadrado linterna · L2 o L3 correr · O agacharse · L1 tirar botella · Triangulo microfono · Asesino: R1 derribar, L1 piedra, cruceta arriba trabar, cruceta abajo cortar la luz'),cre());
  };

  const girar=(x,y,s)=>{if(!yo)return;yo.yaw=AN(yo.yaw-x*s);yo.pitch=CL(yo.pitch-y*s,-1.35,1.35);if(yo.oculto){const a=AR[yo.oculto-1].a;yo.yaw=AN(a+CL(AN(yo.yaw-a),-.7,.7));yo.pitch=CL(yo.pitch,-.4,.4);}};
  const AT=()=>document.pointerLockElement===cv;function SU(){if(AT())document.exitPointerLock();}
  function agarra(){if(mob||!cv.requestPointerLock||modo==='menu'||ES?.f!=='juego')return;try{cv.requestPointerLock()?.catch?.(()=>{});}catch(e){}}
  LO(document,'pointerlockerror',()=>{RT.n=1;});LO(document,'pointerlockchange',()=>{if(AT())RT.n=0;else{TE.delete('KeyE');RT.b=0;}});
  LO(cv,'contextmenu',e=>e.preventDefault());LO(hu,'contextmenu',e=>e.preventDefault());
  const otro=k=>{const L=gente().filter(b=>!b.muerto&&!b.esc&&!b.mira);if(!L.length){mir=null;return;}mir=L[(max(0,L.findIndex(b=>b.id===mir))+k+L.length)%L.length].id;};
  LO(cv,'pointerdown',e=>{
    e.preventDefault();if(modo==='menu'||ES?.f!=='juego')return;document.activeElement?.blur?.();if(miro())otro(1);
    if(e.pointerType==='mouse'){if(!AT()){agarra();if(!RT.n)return;}if(e.button===2)linterna();else if(e.button===0){RT.b=1;usa();}return;}
    if(RT.id==null){RT.id=e.pointerId;RT.x=e.clientX;RT.y=e.clientY;}
  });
  LO(window,'mousemove',e=>{if(AT()||RT.n&&e.buttons)if(abs(e.movementX)<400&&!me.classList.contains('on'))girar(e.movementX,e.movementY,.0022);});
  LO(window,'mouseup',()=>{RT.b=0;});
  LO(cv,'pointermove',e=>{if(e.pointerId===RT.id&&e.pointerType!=='mouse'){girar(e.clientX-RT.x,e.clientY-RT.y,.0058);RT.x=e.clientX;RT.y=e.clientY;}});
  for(const f of['pointerup','pointercancel'])LO(cv,f,e=>{if(e.pointerId===RT.id)RT.id=null;});
  const abreD=()=>{if(ES?.f==='juego'&&!yo?.pr)diario();},TK=['KeyW','KeyA','KeyS','KeyD','KeyE','ShiftLeft','ShiftRight','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'],UN={KeyE:usa,Space:usa,KeyF:linterna,KeyC:agacha,KeyQ:AS.ma,KeyG:AS.pi,KeyT:AS.tr,KeyR:AS.co,KeyM:()=>voz(),KeyN:abreD};
  LO(window,'keydown',e=>{
    if(modo==='menu'||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey)return;if((e.code==='Escape'&&caj==='cables'||e.code==='KeyN'&&caj==='diario'))return cierra();if(me.classList.contains('on')||ES?.f!=='juego')return;
    if(e.code==='Enter'){e.preventDefault();return charla();}if(TK.includes(e.code)||UN[e.code])e.preventDefault();if(!e.repeat)UN[e.code]?.();if(TK.includes(e.code))TE.add(e.code);
  });
  LO(window,'keyup',e=>TE.delete(e.code));LO(window,'blur',()=>{TE.clear();RT.b=0;TA.x=TA.y=0;});
  LO(document,'visibilitychange',()=>{TE.clear();ul=0;mz.f=mz.s=0;SO.pausa(document.hidden);});
  const PA=MN1({menu:()=>me.classList.contains('on')?me:null,conecta:()=>{},pulsa:i=>{if(i===9)return opciones();if(modo!=='juego'||ES?.f!=='juego')return;if(i===8)return jugadores();if(miro()){if(i===0)otro(1);return;}({0:usa,2:linterna,3:()=>voz(),1:agacha,5:AS.ma,4:AS.pi,12:AS.tr,13:AS.co})[i]?.();}});

  const H={ti:el('div','NS_RE'),zo:el('div','NS_ZO'),br:el('div','NS_BU'),mi:el('div','NS_RA'),no:el('div','NS_NO'),av:el('div','NS_AV'),ba:el('div','NS_BA'),pu:el('div','NS_PU'),us:el('div','NS_US'),vi:el('div','NS_VI'),bl:el('div','NS_BL'),as:el('div','NS_HA'),nt:el('div','NS_HO NS_NT'),su:el('div','NS_SU'),ra:el('div','NS_GA')};
  const BR=(t,n,c)=>{const d=el('div','NS_BR '+c),p=el('div','NS_PI'),i=el('i'),s=el('span','',t);d.title=n;p.append(i);d.append(s,p);H.ba.append(d);return d;},BV=(d,v)=>d.style.setProperty('--v',v.toFixed(3));
  H.hp=BR('❤️','Vida','v');H.es=BR('🏃','Aire','f');H.bt=BR('🔋','Linterna','c');H.oc=el('span','NS_OC','🫥 Oculto');H.ba.append(H.oc);H.ut=el('span');H.up=el('i');H.us.append(H.ut,H.up);
  const bb=(c,t,n,f)=>{const b=el('button','NS_B '+c,t);b.setAttribute('aria-label',n);b.onclick=f;return b;},bv=bb('NS_BV no','🎤','Microfono',()=>voz());
  H.bf=el('i','','➤');H.bt2=el('span');H.br.append(H.bf,H.bt2);hu.append(el('div','NS_GN'),H.vi,H.ra,H.bl,H.su,H.ti,H.br,H.zo,H.mi,H.no,H.av,H.ba,H.nt,H.pu,H.us,H.as,bb('NS_BM','☰','Menu',()=>opciones()),bb('NS_BC','💬','Chat',()=>charla()),bv,bb('NS_BJ','🧑','Jugadores',()=>jugadores()));
  const HB=[['ma','🔪','Derribar','Q'],['pi','🪨','Tirar piedra','G'],['tr','🔒','Trabar puerta','T'],['co','🌑','Cortar la luz','R']].map(([k,t,n,q])=>{const b=bb('NS_HB','',n,()=>AS[k]());b.append(el('span','',t),el('u','',q),el('i'));H.as.append(b);return[k,b];});
  function micro(){bv.classList.toggle('no',!VZ.on);bv.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');}
  const habla=async()=>{if(await VZ.abre()===false&&modo!=='menu')nota('Sin permiso de microfono, igual escuchas a los demas');},voz=()=>{if(VZ.on)return VZ.calla();if(yo?.mira&&ES?.f==='juego')return aviso('Mientras miras no puedes hablar',1500);habla();};micro();
  const voces=()=>{const ju=ES?.f==='juego'&&yo;for(const p of GE.keys()){const b=B.get(p);if(!b||b.fuera||ju&&b.mira)VZ.lejos(p);else if(ju)VZ.lugar(p,b.x-cam.x,b.z-cam.z,cam.yaw);else VZ.lugar(p,0,0,0);}if(yo)yo.hab=VZ.on&&VZ.habla();bv.classList.toggle('ha',!!(VZ.on&&VZ.habla()));};
  const pal=el('div','NS_PA'),nub=el('i'),bts=el('div','NS_BT');pal.append(nub);hu.append(pal,bts);
  const bu=bb('NS_Tu','✋','Usar',null);bu.addEventListener('pointerdown',e=>{e.preventDefault();try{bu.setPointerCapture(e.pointerId);}catch(x){}if(miro())return otro(1);RT.b=1;usa();});for(const f of['pointerup','pointercancel','lostpointercapture'])bu.addEventListener(f,()=>{RT.b=0;});
  const bg=(c,t,n,k)=>{const b=bb(c,t,n,()=>{if(k==='ag')return agacha();TA.co^=1;pone();});return b;},bco=bg('NS_Tc','🏃','Correr','co'),bag=bg('NS_Ta','🧎','Agacharse','ag'),pone=()=>{bco.classList.toggle('on',!!TA.co);bag.classList.toggle('on',!!TA.ag);};
  const bbo=bb('NS_Tb','🍾','Tirar botella',()=>AS.pi());bts.append(bbo,bu,bb('NS_Tl','🔦','Linterna',linterna),bco,bag);
  const mv=e=>{const r=pal.getBoundingClientRect(),q=r.width/2;let x=(e.clientX-r.left-q)/q,y=(e.clientY-r.top-q)/q;const n=hypot(x,y);if(n>1){x/=n;y/=n;}const z=v=>abs(v)<.12?0:CL((abs(v)-.12)/.7,0,1)*Math.sign(v);TA.x=z(x);TA.y=z(-y);nub.style.transform=`translate(${x*q*.6}px,${y*q*.6}px)`;};
  pal.addEventListener('pointerdown',e=>{e.preventDefault();pal.setPointerCapture(e.pointerId);mv(e);});pal.addEventListener('pointermove',e=>{if(pal.hasPointerCapture(e.pointerId))mv(e);});for(const f of['pointerup','pointercancel'])pal.addEventListener(f,()=>{TA.x=TA.y=0;nub.style.transform='';});
  const toca=()=>J.classList.add('NS_TO');if(mob)toca();LO(window,'pointerdown',e=>{if(e.pointerType==='touch')toca();});
  const nota=(t,c)=>{const d=el('div',c||'',t);H.no.append(d);while(H.no.childElementCount>5)H.no.firstChild.remove();setTimeout(()=>d.remove(),c?9000:5000);};
  let avt=0;const aviso=(t,s=3500)=>{H.av.textContent=t;H.av.classList.add('on');clearTimeout(avt);avt=setTimeout(()=>H.av.classList.remove('on'),s);};
  const charla=()=>{
    if(H.in)return H.in.focus();if(yo?.mira&&ES?.f==='juego')return aviso('Mientras miras no puedes hablar',1500);const i=H.in=el('input','NS_IN');i.maxLength=120;i.placeholder='Mensaje para la sala';i.enterKeyHint='send';TE.clear();const c=()=>{if(H.in!==i)return;H.in=null;i.remove();};
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const t=LI(i.value,120);if(t){todos({k:'t',t});nota(mn()+': '+t,'ch');}c();}else if(e.key==='Escape')c();};i.onblur=c;hu.append(i);i.focus();
  };
  const TX=(e,t)=>{if(e.textContent!==t)e.textContent=t;},MI=[0,1,2,3,4,5,6,7,8,9].map(()=>{const d=el('div');H.mi.append(d);return d;});
  const bido=()=>{let b=null,n=1e9;CS.it.forEach(({t,p},i)=>{const d=hypot(p[0]-yo.x,p[1]-yo.z);if(t==='g'&&!ES.it[i]&&d<n){n=d;b=p;}});return b;};
  const hud=()=>{
    if(ES?.f!=='juego'||!yo)return;const t=T(),q=max(0,ES.tf-t),as=soyA(),fu=ES.fu.e===1,mf=fu&&LC(ES.fu.p)==='yo';
    TX(H.ti,(ES.sal?'🚨 ':'⏳ ')+floor(q/60)+':'+String(floor(q%60)).padStart(2,'0'));H.ti.classList.toggle('al',q<60);BV(H.hp,yo.hp/100);BV(H.es,yo.est/100);BV(H.bt,yo.bat/100);H.oc.classList.toggle('on',yo.agacha&&!yo.luz);H.hp.classList.toggle('al',yo.hp<35);H.es.classList.toggle('al',!!yo.can);H.bt.classList.toggle('al',yo.bat<15);
    const v=ES.va.map(x=>x>t?Math.ceil(x-t):0),L=ES.sal?['⛪ Corre a la iglesia, al final de la calle']:[(ES.ga>1?'✅ ':'⛽ ')+'Gasolina al generador del hall '+ES.ga+' de 2',(ES.luz?'✅ ':'💡 ')+'Volver la luz: Departamento 2',(ES.bov?'✅ ':'🔧 ')+'2 valvulas en Backrooms'+(ES.bov?'':v[0]||v[1]?' · '+(v[0]||v[1])+' s':''),(ES.fu.e===2?'✅ ':'🔋 ')+(mf?'Lleva el fusible al generador del hall':fu?'Alguien lleva el fusible':'Fusible de la Boveda al generador'),(ES.ki?'✅ Codigo del porton':'🔢 Codigo del porton: '+[0,1,2,3].map(i=>yo.cg?.[i]??'_').join(' ')),'🚪 Abrir el porton del hall'].filter(x=>x[0]!=='✅');if(yo.ga)L.push('⛽ Llevas '+yo.ga);if(yo.ad>performance.now())L.push('💉 '+Math.ceil((yo.ad-performance.now())/1e3)+' s');if(yo.bo)L.push('🍾 '+yo.bo+(yo.bo>1?' botellas':' botella'));
    const ob=yo.muerto||yo.esc?null:ES.sal?[-1,-74]:mf?PO.gen:ES.ga<2?yo.ga?PO.gen:bido():!ES.luz?PO.panel:!ES.bov?PO[ES.va[0]>t?'valB':ES.va[1]>t?'valA':hypot(PO.valA[0]-yo.x,PO.valA[1]-yo.z)<hypot(PO.valB[0]-yo.x,PO.valB[1]-yo.z)?'valA':'valB']:ES.fu.e===0?[ES.fu.x,ES.fu.z]:ES.ki&&ES.fu.e===2?PO.pal:null;H.br.classList.toggle('on',!!ob&&!as);if(ob){const x=ob[0]-yo.x,z=ob[1]-yo.z;H.bf.style.transform=`rotate(${-90-AN(atan2(x,z)-yo.yaw)*180/PI}deg)`;TX(H.bt2,floor(hypot(x,z))+' m');}bbo.hidden=!yo.bo;
    if(as)L.unshift('🔪 Sos el asesino');MI.forEach((d,i)=>{TX(d,L[i]||'');d.hidden=!L[i];});
    const vv=miro(),ca=caido(),m=mir&&B.get(mir);TX(H.ut,vv?(m?'👁️ '+nom(mir)+' · toca para cambiar':yo.esc?'Te salvaste':'Miras hasta la proxima'):ca?(performance.now()-yo.mt<1900?'':'🩸 Caiste. Arrastrate y pedi ayuda'):yo.pr?(J.classList.contains('NS_TO')?'✋':'E')+' ¡Rapido, zafate!':us?(us.m&&us.f?'Mantene · ':'')+us.t:'');H.us.classList.toggle('on',!!H.ut.textContent);H.us.classList.toggle('no',!vv&&!ca&&!us?.f&&!yo.pr);H.us.classList.toggle('pr',!!yo.pr);H.us.style.setProperty('--v',yo.pr?yo.pr.n/9:us?.m?min(1,usT/us.m):0);H.pu.classList.toggle('on',!!us?.f);
    J.classList.toggle('NS_MU',!!vv);J.classList.toggle('NS_AS',!!as);if(as)for(const[k,b]of HB){const r=k==='ma'?cd.mat-t:k==='pi'?cd.pie-t:k==='tr'?cd.tr-t:ES.luz&&!ES.sal?ES.lu2-t:-1,no=k==='co'&&(!ES.luz||ES.sal);TX(b.lastChild,r>0?Math.ceil(r)+'':'');b.classList.toggle('no',r>0||!!no);}
  };
  const nombres=()=>{for(const b of B.values()){const ok=ES?.f==='juego'&&!b.fuera&&!b.mira&&!b.esc&&!b.oculto&&(b.muerto||hypot(b.x-cam.x,b.z-cam.z)<8&&M.ve(cam.x,cam.z,b.x,b.z))&&V.pantalla(b.x,b.y+(b.muerto?.8:b.agacha?1.55:2.02),b.z,pt).v;b.et.style.display=ok?'':'none';if(ok){b.et.style.transform=`translate(${pt.x|0}px,${pt.y|0}px) translate(-50%,-100%)`;TX(b.et,(b.muerto?'🆘 '+floor(hypot(b.x-cam.x,b.z-cam.z))+' m · ':'')+nom(b.id)+(b.hab?' 🔊':''));}}};

  const calidad=ms=>{
    if(LS('NS_Q')!=null||document.hidden||ms>400||V.cargando)return;mz.t+=ms;if(mz.t<2500)return;mz.s+=ms;mz.f++;const m=mz.s/mz.f,ju=ES?.f==='juego';if(mz.s<2200)return;const lim=ju?34:27;mz.s=mz.f=0;
    if(m>lim){mz.no=1;if(V.nivel>0&&(!ju||V.escala<.7)){V.nivelar(V.nivel-1);V.escalar(1);mz.t=0;}else if(V.escala>.52)V.escalar(V.escala*.82);LS('NS_A',String(V.nivel));}
    else if(!ju&&!mz.no&&m<18.5&&V.nivel<tope){V.nivelar(V.nivel+1);mz.t=0;LS('NS_A',String(V.nivel));}
  };
  const tiros=dt=>{for(const m of O.L)if(m.fi&&m.st<4){m.rf=(m.rf||0)-dt;if(m.rf<=0){m.rf=m.T.ti[1];const o=m.ob,d=o?0:M.choca(m.x,m.z,m.yaw,14);V.tiro(m,o?o.x:m.x+sin(m.yaw)*d,(o?o.y||0:m.y)+1.1,o?o.z:m.z+cos(m.yaw)*d);SO.tiro(m);}}else m.rf=0;};
  const monstruos=dt=>{
    if(ES?.f==='juego'){
      if(jf==='yo'){const L=[yo,...gente()].filter(o=>!o.mira);O.paso(dt,L,!!ES.luz);}
      else for(const m of O.L){m.at=max(0,m.at-dt);const r=m.re;if(!r)continue;const f=min(.35,(performance.now()-r.t)/1e3),x=r.x+sin(r.a)*r.v*f,z=r.z+cos(r.a)*r.v*f,k=1-exp(-10*dt);m.x+=(x-m.x)*k;m.z+=(z-m.z)*k;m.yaw=AN(m.yaw+AN(r.a-m.yaw)*k);m.v+=(r.v-m.v)*k;}
      tiros(dt);
    }
    let c=0;for(const m of O.L){m.y=LP(m.y??0,M.alt(m.x,m.z)??m.y??0,min(1,dt*9));if(ES?.f!=='juego'||m.st>2)continue;const f=m.pf||0,s=m.t==='jefe'||m.t==='kp'?1.1:m.t==='dama'||m.T.fl?99:m.T.pe?.5:m.T.ma?.55:.8;m.pf=f+abs(m.v)*dt;if(floor(m.pf/s)!==floor(f/s))SO.paso(m,m.t==='kp'?.9:m.t==='jefe'?.8:m.t==='guardia'?.5:m.T.pe?.22:.35,m.t==='kp'||m.t==='jefe'?1:0);if(!m.T.ro&&!m.T.pe){const d=hypot(m.x-cam.x,m.z-cam.z);c=max(c,CL(1-(d-3)/13,0,1)*(m.obv||m.ob?1:.6));if(d<20&&m.st<2&&RN()<dt*.05)SO.voz(m.t,m);}}
    pcab=LP(pcab,c,min(1,dt*2));
  };

  const camara=dt=>{
    const ju=ES?.f==='juego'&&yo;if(!ju){an0+=dt*.09;cam.x=sin(an0)*1.6;cam.z=29+cos(an0)*1.6;cam.y=1.62;cam.yaw=an0+PI*.6;cam.pitch=-.05;cam.ro=0;return;}
    if(yo.muerto&&yo.mm&&performance.now()-yo.mt<1700){const m=yo.mm,k=m.t==='kp'?3.3:m.t==='luison'?1.6:m.t==='dama'?.8:1.35,D=max(.45,M.choca(m.x,m.z,m.yaw,k+.2)-.2),r=()=>(RN()-.5)*.045;m.at=.3+.25*sin(performance.now()*.012);Object.assign(cam,{x:m.x+sin(m.yaw)*D+r(),z:m.z+cos(m.yaw)*D+r(),y:m.y+(m.t==='kp'?1.25:m.t==='luison'?.95:m.t==='dama'?1.68:m.t==='quemado'?1.5:.95)+r(),yaw:AN(m.yaw+PI),pitch:m.t==='kp'?.25:.02,ro:r()*3});return;}
    if(miro()){let b=mir&&B.get(mir);if(!b||b.muerto||b.esc||b.fuera){otro(0);b=mir&&B.get(mir);}if(b){const y=b.y+1.75,d=max(.3,M.choca(b.x,b.z,b.yaw+PI,1.9)-.25);Object.assign(cam,{x:b.x-sin(b.yaw)*d,z:b.z-cos(b.yaw)*d,y,yaw:b.yaw,pitch:b.pitch*.6-.1,ro:0});return;}}
    if(yo.muerto){const k=CL((performance.now()-yo.mt-(yo.mm?1700:0))/700,0,1);Object.assign(cam,{x:yo.x,z:yo.z,y:yo.y+LP(1.6,.42,k),yaw:yo.yaw,pitch:yo.pitch,ro:k*.3});return;}
    const ag=cam.ag=LP(cam.ag||0,yo.agacha?1:0,min(1,dt*10)),b=min(1,yo.v/3);cam.x=yo.x;cam.z=yo.z;cam.y=yo.y+(yo.oculto?1.5:1.62-ag*.68)+sin(yo.fa*(yo.co?5.4:7.6))*.028*b;cam.yaw=yo.yaw;cam.pitch=yo.pitch;cam.ro=sin(yo.fa*3.8)*.006*b+(pel>.05?sin(performance.now()*.05)*.05*pel:0);
    if(yo.oculto){const a=AR[yo.oculto-1];cam.x=a.x+sin(a.a)*.28;cam.z=a.z+cos(a.a)*.28;}
  };
  const frente=()=>{let d=M.choca(cam.x,cam.z,cam.yaw,9);const s=sin(cam.yaw),c=cos(cam.yaw);for(const o of[...B.values(),...O.L]){if(o.fuera||o.oculto||o.esc||o.st===3)continue;const x=o.x-cam.x,z=o.z-cam.z,n=hypot(x,z);if(n<d&&(x*s+z*c)/max(n,.01)>.9)d=n;}return d;};
  const cuadro=n=>{
    if(fin)return;id=requestAnimationFrame(cuadro);const ms=ul?n-ul:16,dt=min(.1,ms/1000);ul=n;const pm=PA.lee(),ju=ES?.f==='juego'&&yo&&modo==='juego',li=ju&&!yo.muerto&&!yo.esc,ab=me.classList.contains('on');
    if(ju&&pm&&!ab&&(pm.rx||pm.ry)){const f=.3+.7*hypot(pm.rx,pm.ry);girar(pm.rx*f,pm.ry*f*.8,dt*2.9);}
    for(const b of B.values())ajeno(b,dt);
    if(n-t1>250&&modo!=='menu'){t1=n;const a=jf;jf=jefe();if(a!==jf){if(jf==='yo'&&ES?.f==='juego')O.hereda(ES.sal);if(caj==='espera'||ES?.f==='espera'&&!caj)espera();else if(caj==='fin')acaba();}if(jf==='yo'&&ES&&ju)reglas();if(jf==='yo'&&ES&&n-te>2500){te=n;todos({k:'e',e:ES});}voces();if(ju)lee();}
    if(ju){patea(dt);casos(dt);
      yo.fus=ES.fu.e===1&&LC(ES.fu.p)==='yo';yo.at=max(0,yo.at-dt*1.6);const k=(...c)=>c.some(x=>TE.has(x))?1:0,c={x:0,y:0,co:0,ag:0};
      if(li&&!yo.oculto&&!ab&&!H.in&&!yo.pr){c.x=CL(k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+TA.x+(pm?.x||0),-1,1);c.y=CL(k('KeyW','ArrowUp')-k('KeyS','ArrowDown')+TA.y-(pm?.y||0),-1,1);c.co=k('ShiftLeft','ShiftRight')||TA.co||pm?.b?.[6]>.3||pm?.b?.[10];if(TA.ag&&(yo.fus||c.co&&!yo.cp))agacha();yo.cp=c.co;c.ag=TA.ag;}
      const ar=caido()&&performance.now()-yo.mt>2400;if(ar&&!ab&&!H.in){c.x=CL(k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+TA.x+(pm?.x||0),-1,1);c.y=CL(k('KeyW','ArrowUp')-k('KeyS','ArrowDown')+TA.y-(pm?.y||0),-1,1);}
      ac=min(.1,ac+dt);while(ac>=1/60){ac-=1/60;if((li||ar)&&!yo.oculto)mov(c);}
      if(li)vida(dt);us=li&&!ab?opcU():null;if(nt&&us&&!us.m)us={t:'Cerrar',f:cierraN};const ma=RT.b||k('KeyE','Space')||pm?.b?.[0]>.3;gira=-1;if(us?.m&&us.f&&ma){const h=min(.5,ms/1e3);usT+=h;gira=us.g??-1;if(usT>=us.m){usT=-.6;us.f();}else if(floor(usT/.45)!==floor((usT-h)/.45))us.t==='Cargar gasolina'?SO.carga():SO.valvula();}else usT=0;
    }
    monstruos(dt);camara(dt);ra=max(0,ra-dt*2.6);rt-=dt;if(rt<0){const lj=RN();rt=16+RN()*26;ra=1;setTimeout(()=>ra=.8,170);setTimeout(()=>!fin&&SO.trueno(lj),500+lj*2500);}pel=max(0,pel-dt*2);const zo=zona(cam.x,cam.z);SO.ambiente(cam,ES?.luz&&ju,zo,li?pcab:0,dt,ju&&ES.ga>1);if(ju&&li&&zo!==zn){zn=zo;TX(H.zo,zo);H.zo.classList.remove('on');void H.zo.offsetWidth;H.zo.classList.add('on');}H.vi.style.opacity=ju?min(1,(li?(1-yo.hp/100)*.8:caido()?.6:0)+pel*.6+(li?pcab*.25:0)):0;H.bl.style.opacity=ju&&yo.tl?max(0,1-(n-yo.tl)/900):0;H.vi.classList.toggle('ar',!!(li&&yo.oculto));
    const pa=li&&yo.luz?(yo.pr?.22:yo.bat<12&&RN()<.25?.25:pcab>.75&&RN()<.12?.35:1):0,sus=caido()&&yo.mm&&performance.now()-yo.mt<1700,es=ES||{luz:0,va:[0,0],bov:0,fu:{e:2},ga:2,rd:[0,0,0,0],pu:PU.map(()=>1),sal:0};
    V.dibuja({cam,t:n/1e3,T:T(),es,ve:sus?.8:li&&yo.pr?.7:yo&&!li&&ju?.12:!ju?.25:0,luz:sus?1:ju?pa:1,ra,mi:li?pcab:0,la:LT,ru:ju?RU:[],som:ju?som:null,h:li&&!yo.oculto&&!yo.fus?yo:null,al:frente()/max(.3,cos(cam.pitch)),gente:ju?[...gente().filter(b=>!b.mira&&b.id!==(miro()&&mir))]:[],mon:O.L,gira,yo:yoI()},dt);
    if(n-vis>120){vis=n;hud();}nombres();if(n-ta>66){ta=n;manda();}calidad(ms);
  };
  const espC=async()=>{for(let i=0;i<60&&V.cargando&&!fin;i++)await new Promise(r=>setTimeout(r,120));};
  id=requestAnimationFrame(cuadro);await espC();if(fin)return FIN;cg.remove();await quien();const an=ini;menu();if(an){ini=an;menu();}
  FIN.z={CO:D.c.co,get CS(){return CS;},get LT(){return LT;},get RU(){return RU;},get som(){return som;},set som(v){som=v;},get nt(){return nt;},HI,NO,leeN,diario,prende,forcejea,get yo(){return yo;},get ES(){return ES;},get jf(){return jf;},get R(){return R;},get us(){return us;},V,O,M,B,GE,AR,PO,PU,cam,accion,muere,revive,jala,lanza,dano,dato,llega,inicia,SO,VZ,get modo(){return modo;}};return FIN;
}
