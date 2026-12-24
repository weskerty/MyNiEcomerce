import{FI1,NP,RA,DT,CL}from'./Fisica.js';
import{OB1}from'./Objetos.js';
import{NI,TN,HI,MU,SE,VS,VA,RI}from'./Niveles.js';
import{VS1,VM,VQ,PU}from'./Versus.js';
import{VI1,MD1,PJ}from'./Vista.js';
import{SN1}from'./Sonido.js';
import{RD1,RD_C,RD_T}from'../../js/lib/Red.js';
import{VZ1}from'../../js/lib/Voz.js';
import{SL_N1}from'../../js/lib/Salas.js';
import{AM_T as LI,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'../../js/lib/Amigos.js';
import{MN1}from'../../js/lib/Mando.js';
import{CZ1}from'../../js/lib/Atras.js';
const{cos,sin,PI,abs,min,max,hypot,exp,floor,sign,random:RN}=Math,RC=/^[A-Z0-9]{4,8}$/,NN=NI.length;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const HA=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h;};
const UL=17,DF=[['🙂 Facil',.5],['😐 Normal',1],['😈 Dificil',1.6],['💀 Locura',99]],RCV=/^[A-Z0-9]{6}$/;
const ti=s=>floor(s/60)+':'+(s%60).toFixed(1).padStart(4,'0');

export async function CA1(J){
  let fin=false,V=null,F=null,R=null,N=null,modo='menu',sala='',solo=true,id=0,ul=0,ac=0,th=0,ta=0,pf=null,mz={s:0,t:0,f:0},yo=null,nv=0,te=0,ini='',atras=null,ocup=false,PM=null,pau=false,ga=0,sh=0,lm=0,eN=0,vb=0,auto=null,vs=0,esc=0,pts=0,co=0,cot=0,fic=null,vaR=0;
  const GE=new Map(),TK=new Set(),TA={x:0,y:0,s:0,e:'r'},SO=SN1(),VZ=VZ1({ctx:()=>SO.salida,on:()=>micro(),cerca:9,lejos:38}),cam={x:4,y:20,z:17,sx:0,sy:0},pt={},RE1={},MK=[],LI0=[];
  const LO=(e,f,g,o)=>{e.addEventListener(f,g,o);LI0.push(()=>e.removeEventListener(f,g,o));};
  const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v);}catch(e){return null;}};
  let PG={n:0,k:0,t:[],p:[],s:[],sec:0},dif=CL(+(LS('CA_D')??1)|0,0,3);const RR={};try{const p=JSON.parse(LS('CA_P'));if(p&&p.n>=0)PG={n:CL(p.n|0,0,UL-1),sec:p.sec?1:0,s:Array.isArray(p.s)?p.s.map(x=>+x||0):[],k:CL(p.k|0,0,4),t:Array.isArray(p.t)?p.t.map(x=>+x||0):[],p:Array.isArray(p.p)?p.p.map(x=>x&7):[]};}catch(e){}
  const guar=()=>LS('CA_P',JSON.stringify(PG)),vib=(m,f=.6)=>{if(TO())navigator.vibrate?.(m);PA.vibra(f,Array.isArray(m)?200:m);};

  J.replaceChildren();
  const cv=el('canvas','CA_C'),hu=el('div','CA_H'),me=el('div','CA_M'),cg=el('div','CA_K');
  cg.append(el('b','','💩 Caca'),el('span','CA_G','Cargando'),cre());J.append(cv,hu,me,cg);
  const H={},vi=el('div','CA_VI'),pa=el('div','CA_PN'),hp=el('div','CA_HP'),hi=el('i');hp.append(hi);
  H.ma=el('span');H.pa=el('span');H.ti=el('span','CA_TI');const f1=el('div','CA_F1');f1.append(H.ma,H.pa,H.ti);pa.append(hp,f1);
  H.ni=el('div','CA_NI');H.ra=el('div','CA_RA');H.no=el('div','CA_NO');H.no.setAttribute('aria-live','polite');H.av=el('div','CA_AV');H.je=el('div','CA_JE');H.jb=el('i');H.jn=el('span');H.je.append(H.jn,H.jb);
  const Bt=(c,t,n)=>{const b=el('button','CA_B '+c,t);b.type='button';b.setAttribute('aria-label',n);return b;};
  const bm=Bt('CA_BM','⚙️','Menu'),bc=Bt('CA_BC','💬','Chat'),bv=Bt('CA_BV','🎤','Microfono'),bj=Bt('CA_BJ','🧑','Jugadores');
  hu.append(vi,pa,H.ni,H.ra,H.no,H.av,H.je,bm,bc,bv,bj);
  const vd=document.getElementById('bg-video');vd?.pause();
  const FIN=()=>{if(fin)return;fin=true;vd?.play().catch(()=>{});cancelAnimationFrame(id);LI0.forEach(f=>f());VZ.fin();VV.fin();for(const k in RR)RR[k].fin();SO.cierra();V?.fin();document.body.classList.remove('CA_ON');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});};
  LO(document,'contentUnload',FIN,{once:true});
  const mob=matchMedia('(pointer:coarse)').matches,tope=mob?1:2,TO=()=>J.classList.contains('CA_TO');
  const man=LS('CA_Q'),n0=man!=null?+man:LS('perf')==='low'||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=2?0:LS('CA_A')!=null?min(tope,+LS('CA_A')):1;
  const g2=cv.getContext('webgl2',{alpha:false,antialias:n0>0,powerPreference:'high-performance'});
  if(!g2){cg.replaceChildren(el('b','','Activa WebGL en tu navegador para jugar'));return FIN;}
  const md=await MD1();if(fin)return FIN;V=VI1(cv,g2,n0,md);
  const med=()=>V.medida(J.clientWidth||innerWidth,J.clientHeight||innerHeight);LO(window,'resize',med);med();

  const nom=p=>GE.get(p)?.n||'Invitado '+(100+HA(p)%900),mn=()=>pf?pf.n:'Invitado '+(100+HA(R?.yo||'yo')%900),dj=(x,y)=>F?hypot(x-F.j.x,y-F.j.y):99,todos=d=>{if(R&&!solo)R.todos(d);};
  const nota=(t,c)=>{const d=el('div',c||'',t);H.no.append(d);while(H.no.childElementCount>4)H.no.firstChild.remove();setTimeout(()=>d.remove(),c?9000:4500);};
  let avt=0;const aviso=(t,s=3500)=>{H.av.textContent=t;H.av.classList.add('on');clearTimeout(avt);avt=setTimeout(()=>H.av.classList.remove('on'),s);};
  const micro=()=>{bv.classList.toggle('no',!VZ.on);bv.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');},habla=async()=>{if(await VZ.abre()===false&&modo==='juego')aviso('Sin permiso de microfono, igual escuchas a los demas',4000);};micro();
  const voz=()=>VZ.on?VZ.calla():habla();
  const pin=(x,y,n,v,o)=>V.chor(x,y,n,v,PJ[PG.k].g,{l:PJ[PG.k].t===3?1:0,...o});
  const tem=(k,x,y)=>{const d=x==null?0:dj(x,y);sh=max(sh,k*max(0,1-d/14));};

  const EV={
    dano:(x,y,d)=>{SO.dano();yo.da=1;pin(x,y,14,6);vi.classList.remove('on');void vi.offsetWidth;vi.classList.add('on');vib(70+d*3,.7);sh=max(sh,.18);},
    muere:(x,y)=>{SO.muere();pin(x,y,46,11,{s:.24,v:1.2});vib([120,60,200],1);sh=.4;yo.o.visible=false;},
    revive:()=>{yo.o.visible=true;cam.q=1;},salto:(x,y,e)=>{SO.salto(PG.k,e);pin(x,y,5,3,{s:.1});},
    cae:(x,y,v)=>{SO.cae(v);if(v>9)pin(x,y-.5,min(16,v|0),v*.3,{s:.12});if(v>15){sh=max(sh,F.j.e==='d'?.22:.1);if(F.j.e==='d')vib(40,.4);}},
    modo:(x,y,e)=>SO.modo(e),nada:()=>SO.nada(),quema:(x,y)=>{SO.quema();V.chor(x,y,5,2.5,[.6,.9,.2],{g:-3,h:1,a:.4,s:.4});yo.da=.6;},
    rompe:(x,y)=>{V.chor(x+.5,y+.5,7,5,[.4,.33,.27],{s:.28});},mapa:(x,y)=>{SO.rompe();V.mapa(x??F.j.x,y??F.j.y);sh=max(sh,.25);vib(60,.5);},
    maiz:(x,y)=>{const n=performance.now();SO.maiz(EV.c=n-lm<900?(EV.c||0)+1:0);lm=n;suma(10,x,y,1);V.chor(x,y,4,2.5,[1,.75,.1],{l:1,s:.09,v:.4});},
    pato:(x,y)=>{SO.pato();suma(500,x,y+1);V.chor(x,y+.5,20,5,[1,.85,.15],{l:1,s:.14});aviso('🦆 Patito secreto '+F.pat.reduce((a,b)=>a+b,0)+' de 3',2500);},
    papel:(x,y)=>{SO.papel();V.chor(x,y+1,12,4,[.95,.95,.92],{s:.2,g:7});aviso('🧻 Punto guardado',1600);},
    mata:(x,y,t)=>{SO.mata(dj(x,y),t);suma(t==='pelusa'?200:100,x,y);V.chor(x,y,t==='rata'?22:12,5,t==='mosca'?[.1,.18,.1]:t==='rata'?[.3,.05,.03]:t==='pelusa'?[.14,.08,.04]:t==='lombriz'?[.7,.25,.28]:[.35,.4,.1],{s:.15});},
    rata:(x,y)=>SO.rata(dj(x,y)),golpe:(x,y)=>{SO.golpe(dj(x,y));tem(.14,x,y);if(dj(x,y)<14)V.chor(x,y+.1,8,3,[.4,.38,.34],{h:1,a:.3,s:.5,g:-1});},pega:(x,y)=>{SO.jefeg();V.chor(x,y+.6,10,5,[1,.8,.3],{l:1,s:.1});},rebota:()=>SO.rebota(),
    trampa:(x,y)=>{SO.trampa(dj(x,y));V.chor(x,y+.3,9,6,[1,.85,.5],{l:1,s:.08});},boton:(x,y)=>SO.boton(dj(x,y)),puerta:(x,y)=>SO.puerta(dj(x,y)),
    gota:(x,y)=>{if(dj(x,y)<14){SO.gota(dj(x,y));V.chor(x,y+.2,4,2.2,[.5,.8,.15],{s:.08,v:.35});}},
    alza:()=>SO.alza(),sopapa:(x,y)=>{SO.sopapa();tem(.5,x,y);V.chor(x,y+.2,26,8,[.4,.36,.3],{s:.2});vib(80,.6);},chupa:()=>SO.chupa(),jefea:()=>{SO.jefea();aviso('🪠 Cuando quede pegada al piso, cae encima endurecido',5000);},
    jefeg:(x,y)=>{SO.jefeg();sh=.45;V.chor(x,y,26,8,[1,.35,.2],{l:1,s:.16});vib(120,.9);},jefe:(x,y)=>{SO.jefe();V.chor(x,y,60,12,[1,.6,.25],{l:1,s:.22,v:1.3});sh=.6;aviso('La puerta esta abierta',3500);},
    chap:(x,y,v)=>{SO.chap(v,dj(x,y));V.chor(x,y,min(34,10+v*1.6|0),min(11,v*.6),esc?[.7,.85,.95]:[.35,.45,.4],{s:.16,v:.9});if(esc)sh=.25;},ritmo:(x,y)=>{SO.ritmo();pin(x,y-.6,8,5,{s:.1});},lomb:(x,y)=>SO.lomb(dj(x,y)),jefea2:()=>{SO.jefea();aviso('🧶 Saltale encima\ny aplastala endurecido',5000);},todos:()=>{SO.papel();aviso('🚪 Se abrio la puerta',2500);},
    fin:()=>gana()
  };
  const tec=()=>{
    const m=PA.on,t=TO();const k=t?{m:'la palanca',s:'⬆️',p:'🖐️',r:'🧱',d:'🪨',a:'palanca arriba'}:m?{m:'la palanca',s:'X',p:'R2',r:'L2',d:'R1',a:'palanca arriba'}:{m:'A y D',s:'Espacio',p:'Shift o J',r:'K',d:'L',a:'W'};
    return{mover:'➡️ Movete\ncon '+k.m,saltar:'Salta con '+k.s+'\nmantener = mas alto',pegar:'🖐️ Pegajoso: '+k.p+'\ny '+k.a+' para trepar',resbalar:'🧈 Entras en huecos chicos\nFirme para frenar: '+k.r,romper:'🪨 Duro: salta y '+k.d+'\nrompe lo agrietado',enemigos:'Aplastalos\ncayendo encima',pesado:'🔴 Boton pesado:\nponte duro o usa la caja',lavandina:'☠️ La lavandina\nquema',vapor:'El vapor empuja\nduro casi nada',trampa:'La ratonera lanza\nduro no duele',agua:'Duro te hundis',rata:'La rata embiste\ny queda mareada',tunel:'🧈 Hueco chico',jabon:'🧼 Al jabon\nno te pegas',resorte:'🪨 Duro sobre la\nratonera: vuela alto',caer:'⬇️ Hay que bajar',palanca:'🔴 Busca el boton\nen la pared',techo:'🔴 Hay un boton\nen el techo',caja:'📦 Empuja la caja\nal boton',caja2:'📦 La caja aplasta',pinchos:'Los pinchos lastiman\nusa las tablas',lanza:'🔴 El rojo te tira\npara arriba',pelusas:'🧶 Aplasta las 3 pelusas\ndesde arriba',cadenas:'⛓️ Salta con ritmo:\nal caer = mas alto',lombriz:'🪱 Espera que se\nmeta la lombriz',engranajes:'⚙️ Giran: pegate\no salta a tiempo',balanza:'⚖️ Se inclinan\nno te quedes quieto',carro:'🛒 Subite y empuja',bola:'🧶 Aca vive algo grande',secreto:'🌟 Nivel secreto',sube:'⬆️ Sube!\nviene la marea',jefe:'🧻 Respira hondo'};
  };
  const cuer=()=>{const v=yo?.o.visible;if(yo)V.tira(yo);yo=V.cuerpo(PG.k,1);if(v===false)yo.o.visible=false;};
  const arma=L=>{const f=OB1(FI1(L,(k,x,y,a)=>{if(F===f&&(modo==='juego'||k==='mapa'))EV[k]?.(x,y,a);}));f.di=vs?1:DF[dif][1];return f;};
  const suma=(p,x,y,c)=>{if(vs||modo!=='juego'||esc)return;const n=performance.now();if(!c||n-cot<2200)co=n-cot<2200?min(9,co+(c?.25:1)):0;cot=n;const q=1+floor(co);pts+=p*q;if(q>1&&!c){SO.combo(q);aviso('x'+q+' combo',900);}};
  const VV=VS1({F:()=>F,yo:()=>R?.yo||'yo',ids:()=>solo||!R?[R?.yo||'yo']:[R.yo,...GE.keys()],hora:RD_T,todos,a:(p,d)=>R?.a(p,d),nivel:(a,f)=>{if(vs)nivel(a,f);},cambia:(s,a,nu)=>cambia(s,a,nu),
    gol:(g,k,b)=>golazo(k,b.x,b.y),choque:(x,y,g)=>{SO.choque(g);V.chor(x,y,8,g*.5,PJ[PG.k].g,{s:.12});sh=max(sh,min(.35,g*.02));vib(min(90,g*6|0),min(1,g/14));},meta:()=>{SO.gana();aviso('🏁 Llegaste!',1800);}});
  const golazo=(k,x,y)=>{SO.jefe();V.chor(x,y,40,11,[1,.8,.2],{l:1,s:.2});sh=.4;vib(150,.9);aviso('⚽ GOL de '+k+'!',2200);};
  const EQ=['🔵','🔴'],eti=p=>VV.S&&VV.modo==='fut'?EQ[VV.S.eq[p]||0]+' ':'',quie=p=>p===(R?.yo||'yo')?'Vos':nom(p).replace(/ #\w{4}$/,''),gana1=g=>VV.modo==='fut'?EQ[+g]+' Equipo '+(+g?'rojo':'azul'):quie(g);
  const cambia=(s,a,nu)=>{
    if(!vs)return;if(s.fin&&!fic){fic=1;const l=(VV.modo==='fut'?['0','1']:s.j).slice().sort((x,y)=>(s.pt[y]||0)-(s.pt[x]||0)),n=s.n,m=s.fin.includes(VV.modo==='fut'?String(s.eq[R?.yo]||0):R?.yo);setTimeout(()=>{if(!vs||!VV.S||VV.S.n!==n)return;SO.gana();caja(el('h2','',s.fin.length===1?'🏆 '+gana1(s.fin[0])+(s.fin[0]===R?.yo?' ganaste!':' gano'):'🤝 Empate'),...l.map((p,i)=>{const d=el('div','CA_JG');d.append(el('span','',['🥇','🥈','🥉'][i]||'▫️'),el('span','',gana1(p)),el('b','',String(s.pt[p]||0)));return d;}),el('p','CA_CR','La proxima empieza sola en unos segundos'),BT('🔁 Revancha',()=>{cierra();VV.pide(VV.S.a);},'RD_B1 CA_GR'),BT('🗺️ Otra arena',()=>arenas()),BT('Salir',()=>{vuelve();versus();},'CA_L'));if(m)V.chor(F.j.x,F.j.y,50,12,[1,.8,.2],{l:1,s:.2});},900);return;}
    if(s.pa&&s.pa!==vaR){vaR=s.pa;if(VV.modo==='fut')golazo(s.gk,F.j.x,F.j.y+2);else if(s.gr){SO.papel();aviso('⭐ Punto para '+gana1(s.gr),2200);}else aviso('Nadie suma',2000);}
  };
  const nivel=(n,pre)=>{
    nv=CL(n|0,0,NN-1);ga=esc=0;ac=0;pts=co=cot=0;fic=null;const T1=tec();F=arma(NI[nv]());if(pre)pre(F);F.di=vs?1:DF[dif][1];
    if(vs)cierra();MK.length=0;V.nivel1(F,F.L.tx.map(([x,y,t])=>[x,y,T1[t]||t]));cuer();cam.x=F.j.x;cam.y=F.j.y;cam.q=0;te=0;if(vs)zonas();
    for(const g of GE.values()){if(g.b){V.tira(g.b);g.b=null;}g.bf=[];for(const m of g.mk||[])if(m[0]===nv)pone(m,g);}
    for(const m of mis)if(m[0]===nv)pone(m,mis);H.je.classList.remove('on');TA.e='r';bots();
    if(modo==='juego'&&!vs){const f=F;setTimeout(()=>modo==='juego'&&F===f&&aviso((nv<UL?nv+1+'. ':'')+TN[nv]+'\n'+HI[nv],4200),300);}
  };
  const zonas=()=>{const L=F.L,m=VQ(nv),z=(r,c,e)=>V.zona(...r,c,e);if(m==='fut')L.zo.forEach((r,i)=>{z(r,i<2?[.15,.4,1]:[1,.2,.15],.7);V.letra(i%2?'3':'7',(r[0]+r[2])/2,(r[1]+r[3])/2,5);});else if(m==='sumo')z(L.zo[0],[1,.25,.1],.5);else if(m==='carr'){z(L.me,[.3,1,.4],.8);V.letra('🏁',(L.me[0]+L.me[2])/2,(L.me[1]+L.me[3])/2+1.5,5);}};
  const rio=()=>{const n=nv;F=arma(RI('b'));V.nivel1(F,[]);cuer();yo.o.visible=true;esc=1;F.j.VX.fill(17);F.j.VY.fill(7.5);cam.x=19;cam.y=11;cam.z=25;SO.fin();V.chor(10.6,13,34,12,PJ[PG.k].g,{s:.24});for(const g of GE.values())if(g.b)g.b.o.visible=false;nv=n;};
  const mis=[],pone=(m,g)=>{const s=V.marca(m[1],m[2],'💩');MK.push({m,g,s});},marca=()=>{
    const n=performance.now();if(n-(marca.t||0)<2500||!F||F.mu||vs||esc)return;marca.t=n;const m=[nv,+F.j.x.toFixed(1),+F.j.y.toFixed(1)];mis.push(m);if(mis.filter(x=>x[0]===nv).length>4){const i=mis.findIndex(x=>x[0]===nv),q=MK.findIndex(x=>x.m===mis[i]);if(q>=0){V.quita(MK[q].s);MK.splice(q,1);}mis.splice(i,1);}pone(m,mis);SO.marca();todos({k:'m',m});
  };
  const gana=()=>{
    SO.chupa();H.av.classList.remove('on');ga=1;const f=F,va=F.va,t=F.t,b=PG.t[nv]||0,re=!b||t<b,pp=F.pat.reduce((a,v,i)=>a|v<<i,0);if(re)PG.t[nv]=+t.toFixed(2);PG.p[nv]=(PG.p[nv]||0)|pp;const bo=Math.round(max(0,(300-t)*4)*(dif+1)/2),pt1=Math.round(pts*(dif+1)/2)+bo,rs=pt1>(PG.s[nv]||0);if(rs)PG.s[nv]=pt1;if(nv<UL)PG.n=max(PG.n,min(UL-1,nv+1));if(va)PG.sec=1;guar();
    record(nv,t,mn());todos({k:'f',n:nv,t:+t.toFixed(2)});const n=nv,mz1=F.ob.filter(o=>o.k==='maiz').length,m=F.maiz,u=n===UL-1,mw=MU.find(w=>w[2]-1===n),sg=va?SE:n===SE?PG.n:u?17:n===19?0:n+1,go=F.golpes;
    setTimeout(()=>{if(F===f&&modo==='juego'&&ga)rio();},620);const mues=gana.m=()=>{gana.m=null;clearTimeout(gana.t);if(fin||modo!=='juego'||!ga||nv!==n)return;SO.gana();const q=[1,2,4].map(v=>PG.p[n]&v?'🦆':'▫️').join(' ');
      caja(el('h2','',u?'🎉 Libre al fin!':'🏞️ '+TN[n]+' superado'),...(u?[el('p','','Saliste al rio y viste el sol. Quedan las contrarreloj y un nivel secreto')]:mw&&n<UL?[el('p','','Mundo superado! El rio te lleva a otra cloaca')]:[]),...(va?[el('p','CA_GT','🌟 Encontraste el nivel secreto!')]:[]),el('p','CA_GT','⭐ '+pt1+' puntos'+(rs?' · record':'')),el('p','CA_GT','⏱️ '+ti(t)+(re&&b?' · tu mejor marca':b?' · mejor '+ti(PG.t[n]):'')),el('p','','🌽 '+m+' de '+mz1+' · '+q+(go?' · 💀 '+go:'')),...(RE1[n]&&GE.size?[el('p','','👑 Sala: '+RE1[n].n+' '+ti(RE1[n].t))]:[]),
        BT(va?'🌟 Nivel secreto':u?'⏱️ Contrarreloj':'▶ Siguiente',()=>{cierra();nivel(sg);},'RD_B1 CA_GR'),BT('Repetir nivel',()=>{cierra();nivel(n);}),BT('Elegir nivel',()=>niveles(()=>nivel(n))));ga=2;
    };gana.t=setTimeout(mues,3700);
  };
  const record=(n,t,q)=>{if(!RE1[n]||t<RE1[n].t){RE1[n]={t,n:q};return true;}};

  const PA=MN1({menu:()=>me.classList.contains('on')?me:null,pulsa:i=>{if(modo!=='juego')return;if(esc&&gana.m)return gana.m();if(i===9)opciones();else if(i===8)jugadores();else if(i===10)voz();else if(i===11)marca();else if(i===12)marca();},conecta:v=>v&&nota('🎮 Mando conectado')});
  LO(window,'keydown',e=>{
    if(modo!=='juego'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(me.classList.contains('on')){if(e.key==='Escape')me.querySelector('[data-atras]')?.click();return;}if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^(Arrow|Space|Tab)/.test(e.code))e.preventDefault();if(e.repeat)return;if(esc&&gana.m)return gana.m();TK.add(e.code);
    if(e.code==='KeyM')voz();else if(e.code==='KeyT')marca();else if(e.code==='KeyR')vuelta();else if(e.code==='Enter'){e.preventDefault();charla();}else if(e.code==='Escape')opciones();else if(e.code==='Tab')jugadores();
  });
  LO(window,'keyup',e=>TK.delete(e.code));LO(window,'blur',()=>TK.clear());
  LO(cv,'pointerdown',()=>{if(esc&&gana.m)gana.m();});
  const vuelta=()=>{if(F&&!F.mu&&!F.fin&&!esc){F.inv=0;F.dano(999,F.j.x,F.j.y,'c');}};
  const ctl=()=>{
    if(modo!=='juego'||me.classList.contains('on'))return{x:0,y:0,e:'n',s:0};const k=(...c)=>c.some(x=>TK.has(x))?1:0,m=PM,b=m?.b||[];
    let x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+TA.x+(m?.x||0)+(b[15]>.5?1:0)-(b[14]>.5?1:0),y=k('KeyW','ArrowUp')-k('KeyS','ArrowDown')+TA.y-(m?.y||0)-(b[13]>.5?1:0);
    const e=k('KeyL','KeyC')||b[3]>.5||b[5]>.5?'d':k('KeyK','KeyX')||b[1]>.5||b[6]>.3?'n':k('ShiftLeft','ShiftRight','KeyJ','KeyZ')||b[2]>.5||b[7]>.3?'p':TA.e;
    return{x:CL(x,-1,1),y:CL(y,-1,1),e,s:k('Space')||TA.s||b[0]>.5||b[4]>.5?1:0};
  };
  bv.onclick=voz;bj.onclick=()=>jugadores();bm.onclick=()=>opciones();bc.onclick=()=>charla();
  const pal=el('div','CA_PA'),nub=el('i');pal.append(nub);const bts=el('div','CA_BT'),BO={};hu.append(pal,bts);
  for(const[k,t,n]of[['s','⬆️','Saltar'],['p','🖐️','Pegajoso'],['n','🧱','Firme'],['d','🪨','Duro']]){
    const b=Bt('CA_T'+k,t,n);BO[k]=b;bts.append(b);
    b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(x){}if(k==='s'){TA.s=1;b.classList.add('on');}else{TA.e=TA.e===k?'r':k;navigator.vibrate?.(12);bots();}});
    if(k==='s')for(const f of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(f,()=>{TA.s=0;b.classList.remove('on');});
  }
  const bots=()=>{for(const k of['p','n','d'])BO[k]?.classList.toggle('on',TA.e===k);};
  const mv=e=>{const r=pal.getBoundingClientRect(),q=r.width/2;let x=(e.clientX-r.left-q)/q,y=(e.clientY-r.top-q)/q;const n=hypot(x,y);if(n>1){x/=n;y/=n;}const z=v=>abs(v)<.2?0:sign(v)*min(1,(abs(v)-.2)/.45);TA.x=z(x);TA.y=z(-y);nub.style.transform=`translate(${x*q*.6}px,${y*q*.6}px)`;};
  pal.addEventListener('pointerdown',e=>{e.preventDefault();pal.setPointerCapture(e.pointerId);mv(e);});pal.addEventListener('pointermove',e=>{if(pal.hasPointerCapture(e.pointerId))mv(e);});
  for(const f of['pointerup','pointercancel','lostpointercapture'])pal.addEventListener(f,()=>{TA.x=TA.y=0;nub.style.transform='';});
  const toca=()=>J.classList.add('CA_TO');if(mob)toca();LO(window,'pointerdown',e=>{if(e.pointerType==='touch')toca();});
  const charla=()=>{
    if(solo)return aviso('Sin otros jugadores',1800);if(H.in)return H.in.focus();const i=H.in=el('input','CA_IN');i.maxLength=120;i.placeholder='Mensaje para la sala';i.enterKeyHint='send';TK.clear();const c=()=>{if(H.in!==i)return;H.in=null;i.remove();};
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const t=LI(i.value,120);if(t){todos({k:'t',t});nota(mn()+': '+t,'ch');yo.tx=[t,performance.now()];}c();}else if(e.key==='Escape')c();};i.onblur=c;hu.append(i);i.focus();
  };

  const D1=new DataView(new ArrayBuffer(84)),I8=(v)=>CL(Math.round(v),-127,127);
  const manda=()=>{
    if(!R||solo||modo!=='juego'||!GE.size||esc)return;const j=F.j,d=D1;d.setUint8(0,nv);d.setUint8(1,'nprd'.indexOf(j.e)|(F.mu?4:0)|(j.sue>0?8:0)|(j.mira<0?16:0)|(F.fin?32:0));d.setUint8(2,PG.k);d.setFloat32(3,performance.now()/1e3%1e5);d.setFloat32(7,j.x);d.setFloat32(11,j.y);
    d.setInt8(15,I8(j.vx*4));d.setInt8(16,I8(j.vy*4));d.setInt8(17,I8(Math.atan2(sin(j.th),cos(j.th))*40));d.setInt8(18,I8(j.nx*100));d.setInt8(19,I8(j.ny*100));d.setUint8(20,F.hp);d.setUint8(21,vs&&VV.S?VV.S.n&255:0);const pe=vs&&VV.mia();if(pe)VV.pone(d,66);
    for(let i=0;i<NP;i++){d.setInt8(22+i*2,I8((j.X[i]-j.x)*50));d.setInt8(23+i*2,I8((j.Y[i]-j.y)*50));}R.rapido(new Uint8Array(D1.buffer,0,pe?84:66).slice());
  };
  const llega=(p,u)=>{
    const g=GE.get(p);if(!g||u.length!==66&&!(vs&&u.length===84))return;const d=new DataView(u.buffer,u.byteOffset,u.length),n=d.getUint8(0),f=d.getUint8(1),k=d.getUint8(2),t=d.getFloat32(3),x=d.getFloat32(7),y=d.getFloat32(11);if(n>=NN||k>4||![t,x,y].every(Number.isFinite)||abs(x)>400||abs(y)>400)return;
    if(vs&&VV.S&&u.length===84)VV.lee(p,d,66);const w=performance.now();g.vi=w;g.ro=d.getUint8(21);if(g.nv!==n||g.k!==k){g.nv=n;g.k=k;g.bf=[];if(g.b){V.tira(g.b);g.b=null;}}const o=w/1e3-t;g.of=g.of==null||abs(o-g.of)>2?o:min(g.of+.0008,o);if(g.bf.length&&t<=g.bf.at(-1).t)return;
    const X=new Float32Array(NP),Y=new Float32Array(NP);for(let i=0;i<NP;i++){X[i]=d.getInt8(22+i*2)/50;Y[i]=d.getInt8(23+i*2)/50;}
    g.bf.push({t,x,y,X,Y,e:'nprd'[f&3],mu:f&4,sue:f&8?1:0,mira:f&16?-1:1,fin:f&32,vx:d.getInt8(15)/4,vy:d.getInt8(16)/4,th:d.getInt8(17)/40,nx:d.getInt8(18)/100,ny:d.getInt8(19)/100});if(g.bf.length>12)g.bf.shift();
  };
  const TX=new Float64Array(NP),TY=new Float64Array(NP);
  const ajeno=(g,dt)=>{
    const w=performance.now();g.ve=0;if(g.nv!==nv||esc||w-g.vi>4000||!g.bf?.length||vs&&VV.S&&(g.ro!==(VV.S.n&255)||!VV.S.pr&&!VV.S.vi.includes(g.id))){if(g.b)g.b.o.visible=false;return;}
    const L=g.bf,t=w/1e3-g.of-(vs?.055:.13);while(L.length>2&&L[1].t<=t)L.shift();const a=L[0],c=L[1]||a,f=c===a?0:CL((t-a.t)/(c.t-a.t||1),0,vs?1.9:1.4),le=hypot(c.x-a.x,c.y-a.y)>6?1:f;
    g.x=a.x+(c.x-a.x)*le;g.y=a.y+(c.y-a.y)*le;for(let i=0;i<NP;i++){TX[i]=g.x+a.X[i]+(c.X[i]-a.X[i])*le;TY[i]=g.y+a.Y[i]+(c.Y[i]-a.Y[i])*le;}
    if(!g.b)g.b=V.cuerpo(g.k,0);if(c.mu&&!g.mu)V.chor(g.x,g.y,24,8,PJ[g.k].g,{s:.2});g.mu=c.mu;g.b.o.visible=!c.mu&&abs(g.x-cam.x)<34;g.ve=1;if(g.b.o.visible)V.forma(g.b,TX,TY,g.x,g.y,c,dt);
  };
  const dato=(p,d)=>{
    if(!d||typeof d!=='object')return;const g=GE.get(p),w=performance.now();if(!g)return;
    if(vs&&'vxlcq'.includes(d.k)&&d.k.length===1){VV.msg(p,d);return;}if(d.k==='y'){const v=AM_V(N,d.e,'caca',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;}if(d.r&&typeof d.r==='object')for(let i=0;i<VS;i++){const r=d.r[i];if(r&&r.t>3&&r.t<36000)record(i,+r.t,LI(r.n,34)||'Invitado');}if(Array.isArray(d.m))d.m.slice(0,24).forEach(m=>mark(g,m));}
    else if(d.k==='m'){if(w-(g.mt||0)<1500)return;g.mt=w;mark(g,d.m);}
    else if(d.k==='f'){if(w-(g.ft||0)<3000||vs||!Number.isInteger(d.n)||!(d.n>=0&&d.n<VS)||!(d.t>3&&d.t<36000))return;g.ft=w;const r=record(d.n,+d.t,nom(p));nota('🚽 '+nom(p)+' paso '+TN[d.n]+' en '+ti(+d.t)+(r?' 👑':''));}
    else if(d.k==='t'){if(w-(g.ch||0)<700)return;g.ch=w;const t=LI(d.t,120);if(t){nota(nom(p)+': '+t,'ch');g.tx=[t,w];}}
  };
  const mark=(g,m)=>{if(!Array.isArray(m)||m.length!==3||!m.every(Number.isFinite)||!Number.isInteger(m[0])||m[0]<0||m[0]>=NN||abs(m[1])>400||abs(m[2])>400)return;g.mk=g.mk||[];const v=g.mk.filter(x=>x[0]===m[0]);if(v.length>=4){const q=MK.findIndex(x=>x.m===v[0]);if(q>=0){V.quita(MK[q].s);MK.splice(q,1);}g.mk.splice(g.mk.indexOf(v[0]),1);}g.mk.push(m);if(m[0]===nv&&modo==='juego')pone(m,g);};
  const ficha=()=>({k:'y',e:AM_F(pf,'caca',R.yo),r:vs?{}:RE1,m:vs?[]:mis}),quien=async()=>{pf=await AM_Y().catch(()=>null);};
  const red=async v=>{
    v=v?1:0;if(!RR[v]){await window.__PL;N=N||await SL_N1();}
    R=RR[v]=RR[v]||RD1({j:v?'cacav1':'caca2',max:8,conecta:(p,c)=>VZ.une(p,c),sala:c=>{sala=c;},
      entra:p=>{GE.set(p,{id:p,vi:0,n:'',nv:-1,k:0,bf:[]});if(lj)setTimeout(()=>lj&&jugadores(),900);R.a(p,ficha());if(vs)VV.entra(p);if(modo==='juego')setTimeout(()=>GE.has(p)&&nota('👋 Entro '+nom(p)),1200);},
      sale:p=>{const g=GE.get(p);if(!g)return;if(modo==='juego')nota('🚪 Salio '+nom(p));if(g.b)V.tira(g.b);g.e?.remove();for(let i=MK.length;i--;)if(MK[i].g===g){V.quita(MK[i].s);MK.splice(i,1);}GE.delete(p);VV.sale(p);VZ.MU.delete(p);if(lj)jugadores();},
      lleno:()=>{solo=true;sala='';aviso('Sala llena, seguis solo');},rapido:llega,dato});
    return R;
  };
  let vz1=0;
  const vuelve=()=>{SU();vz1++;if(atras){const f=atras;atras=null;f();}VZ.calla();if(R)R.salir();solo=true;sala='';modo='menu';VV.fin();vs=0;gana.m=null;clearTimeout(gana.t);for(const g of GE.values()){if(g.b)V.tira(g.b);g.e?.remove();}GE.clear();TK.clear();for(const k in RE1)delete RE1[k];J.classList.remove('CA_JU');document.body.classList.remove('CA_ON');ga=0;nivel(0);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});};
  const SU=()=>{TK.clear();TA.x=TA.y=TA.s=0;};
  const juega=async(f,n,v)=>{
    if(ocup)return;v=v|0;if(v){R=RR[1]||null;}else R=RR[0]||R;SO.inicia();habla();if(mob&&!document.fullscreenElement)document.documentElement.requestFullscreen?.({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{});
    const q=++vz1;modo='juego';J.classList.add('CA_JU');document.body.classList.add('CA_ON');cierra();for(let i=0;i<VS;i++)if(PG.t[i])record(i,PG.t[i],mn());vs=v?1:0;if(v)VV.ini(v);else nivel(n??PG.n);const vol=v?versus:menu;atras=CZ1(()=>{atras=null;vuelve();vol();});H.ni.textContent='🔎 Buscando jugadores';
    ocup=true;try{if(!('RTCPeerConnection'in window))throw 0;await red(v);await quien();if(q!==vz1||fin)return;sala='';await Promise.race([f(R),new Promise((o,n)=>setTimeout(n,15000))]);if(q!==vz1){if(modo==='menu')R.salir();return;}if(!sala)throw 0;solo=false;}
    catch(e){if(q===vz1&&!fin){solo=true;sala='';VZ.calla();nota('Sin conexion con otros, jugas solo');}}finally{ocup=false;}
  };

  const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=f;if(/CA_GR/.test(c))b.dataset.mando=1;if(/^(Volver|Seguir)$/.test(t))b.dataset.atras=1;return b;};
  let lj=0,lis=null;const caja=(...a)=>{lj=0;SU();const d=el('div','CA_CA');d.append(...a);me.replaceChildren(d);me.classList.add('on');return d;},cierra=()=>{lj=0;lis=null;me.replaceChildren();me.classList.remove('on');};
  const perso=()=>{const d=el('div','CA_PJ');PJ.forEach((p,i)=>{const b=BT(p.e,()=>{PG.k=i;guar();cuer();[...d.children].forEach((x,j)=>{x.classList.toggle('on',i===j);x.setAttribute('aria-pressed',i===j);});SO.inicia();SO.salto(i,'n');},'CA_PB'+(i===PG.k?' on':''));b.setAttribute('aria-label',p.n);b.setAttribute('aria-pressed',i===PG.k);b.append(el('small','',p.n));d.append(b);});return d;};
  const menu=t=>{
    if(fin)return;const an=ini;ini='';const q=el('p','CA_QN');q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ',BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'CA_L'));
    const co=el('input');co.placeholder='Codigo de sala';co.maxLength=8;co.autocapitalize='characters';co.autocomplete='off';co.value=an;co.setAttribute('aria-label','Codigo de sala');const un=()=>{const c=co.value.trim().toUpperCase();if(!RC.test(c))return co.focus();juega(r=>r.entrar(c,false),null,RCV.test(c)?VA.sumo[0]:0);};co.onkeydown=e=>{if(e.key==='Enter')un();};
    const f=el('div','CA_F'),l=el('div','CA_LI');f.append(co,BT('Unirse',un));
    caja(el('h2','','💩 Caca'),...(t?[el('p','CA_ER',t)]:[]),perso(),BT('▶ Jugar'+(PG.n?' nivel '+(PG.n+1):''),()=>juega(r=>r.jugar()),'RD_B1 CA_GR'),BT('⚔️ Versus',()=>versus(),'RD_B1 CA_GR'),BT('🚽 Elegir nivel',()=>niveles(menu)),BT('🔒 Crear sala',()=>juega(r=>r.entrar(RD_C(),false,true))),f,q,l,BT('⚙️ Opciones y creditos',opciones,'CA_L'));lis=l;
    red(0).then(r=>!fin&&modo==='menu'&&lis===l&&r.ver(x=>lis===l&&pinta(x))).catch(()=>{});
  };
  const rap=a=>juega(async r=>{await r.ver(null);await new Promise(o=>setTimeout(o,1800));const x=a?null:r.lista().find(x=>x.n<x.m);return r.entrar(x?x.c:RD_C(6),true,!x);},null,a||Object.values(VA).flat()[RN()*13|0]);
  const versus=()=>{
    if(fin)return;const l=el('div','CA_LI');caja(el('h2','','⚔️ Versus'),el('p','CA_CR','Hasta 8 personas, chocando de verdad. Mientras esperas podes practicar.'),BT('▶ Jugar ya',()=>rap(0),'RD_B1 CA_GR'),l,...arenl(a=>rap(a)),BT('🔒 Crear sala privada',()=>arenas(a=>juega(r=>r.entrar(RD_C(6),false,true),null,a))),perso(),BT('Volver',()=>menu(),'RD_B1'));lis=l;
    red(1).then(r=>!fin&&modo==='menu'&&lis===l&&r.ver(x=>lis===l&&pinta(x,1))).catch(()=>{});
  };
  const arenl=f=>Object.entries(VA).flatMap(([k,q])=>{const g=el('div','CA_QN');q.forEach(a=>g.append(BT(TN[a],()=>f(a),'RD_B1')));return[el('b','',VM[k][0]+' '+VM[k][1]),el('p','CA_CR',VM[k][2]),g];});
  const arenas=f=>caja(el('h2','','🗺️ Elegir arena'),...arenl(f||(a=>{cierra();VV.pide(a);if(!VV.host())aviso('Pedido enviado a la sala',1600);})),BT('Volver',()=>modo==='menu'?versus():cierra(),'RD_B1 CA_GR'));
  const pinta=(l,v)=>{if(!lis||modo!=='menu')return;l=l.filter(x=>x.n<x.m).slice(0,4);lis.replaceChildren(...(l.length?[el('p','','Partidas abiertas')]:[]),...l.map(x=>BT(x.c+' · '+x.n+' de '+x.m,()=>juega(r=>r.entrar(x.c,true),null,v?VA.sumo[0]:0))));};
  const abre=i=>i===SE?!!PG.sec:i>=17?true:i<=PG.n||i===6||i===13||!!PG.t[i-1];
  const niveles=v=>caja(el('h2','','Elegir nivel'),...MU.flatMap(([w,a,z],j)=>[el('b','',w),...TN.slice(a,z).map((t,q)=>{const i=a+q,p=PG.p[i]||0,x=!abre(i),b=BT((i<UL?i+1+'. ':'')+(x&&i===SE?'???':t)+(x?' 🔒':(PG.t[i]?' · ⏱️ '+ti(PG.t[i]):'')+(PG.s[i]?' · ⭐ '+PG.s[i]:'')+' '+[1,2,4].map(k=>p&k?'🦆':'').join('')),()=>{if(modo==='juego'){cierra();nivel(i);}else juega(r=>r.jugar(),i);});b.disabled=x;return b;})]),BT('Volver',()=>{if(modo==='menu')menu();else{cierra();if(ga)v();}},'RD_B1 CA_GR'));
  const apodo=()=>{const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=LS('cw_n')||'';const ok=async()=>{const x=LI(i.value,24);if(!x)return i.focus();AM_G(x);await quien();menu();};i.onkeydown=e=>{if(e.key==='Enter')ok();};caja(el('h2','','Tu apodo'),el('p','','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',ok),BT('Volver',()=>menu(),'CA_L'));i.focus();};
  const jugadores=()=>{
    if(ga)return;caja(el('h2','','🧑 Jugadores'),...(GE.size?[]:[el('p','','Todavia no hay otras personas')]),...[...GE].map(([p,g])=>{const d=el('div','CA_JG'),m=BT(VZ.MU.has(p)?'🔇':'🔊',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);jugadores();});m.setAttribute('aria-label',VZ.MU.has(p)?'Escuchar':'Silenciar');d.append(el('span','',PJ[g.k].e+' '+nom(p)+(!vs&&g.nv>=0?' · '+TN[g.nv]:'')));if(!vs&&g.nv>=0&&g.nv!==nv&&abre(g.nv))d.append(BT('Ir',()=>{cierra();nivel(g.nv);}));d.append(m);if(g.p)d.append(BT(AM_S(g.p)?'Siguiendo':'👤 Seguir',()=>{AM_C(g.p,g.n.slice(0,-6));jugadores();}));return d;}),
      el('p','CA_CR',vs?'El chat y la voz llegan a todos.':'Se escucha la voz de los que estan cerca en el mismo nivel. El chat llega a todos.'),...(solo?[]:[BT('📨 Invitar con QR o enlace',invita)]),BT('Volver',cierra,'RD_B1 CA_GR'));lj=1;
  };
  const invita=()=>caja(el('h2','','📨 Sala '+sala),AM_P(sala,'Caca'),BT('Volver',cierra,'RD_B1 CA_GR'));
  const opciones=()=>{
    if(ga)return;const ju=modo==='juego',s=el('select');[['a','Automatica'],['0','Baja'],['1','Media'],['2','Alta']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;s.append(o);});s.value=LS('CA_Q')??'a';s.setAttribute('aria-label','Calidad');s.onchange=()=>{const a=s.value==='a';LS('CA_Q',a?null:s.value);mz={s:0,t:0,f:0};if(!a){V.escalar(1);V.nivelar(+s.value);}};
    const l=el('label','CA_F');l.append(el('span','','Calidad'),s);const sd=el('select');DF.forEach(([t],i)=>{const o=el('option','',t);o.value=i;sd.append(o);});sd.value=dif;sd.setAttribute('aria-label','Dificultad');sd.onchange=()=>{dif=CL(+sd.value|0,0,3);LS('CA_D',String(dif));if(F&&!vs)F.di=DF[dif][1];};const ld=el('label','CA_F');ld.append(el('span','','Dificultad'),sd);const c=()=>ju?cierra():menu(),so=()=>SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido',mu=()=>SO.musica?'🎵 Musica prendida':'🎵 Musica apagada',m=BT(so(),()=>{SO.mudo=!SO.mudo;m.textContent=so();}),k=BT(mu(),()=>{SO.musica=!SO.musica;k.textContent=mu();});
    caja(el('h2','',ju?(solo?'Pausa':'Sala '+sala):'Opciones'),BT(ju?'Seguir':'Volver',c,'RD_B1 CA_GR'),...(ju&&!solo?[BT('📨 Invitar',invita)]:[]),...(ju&&vs?[BT('🗺️ Elegir arena',()=>arenas()),perso()]:ju?[BT('🧻 Volver al punto guardado',()=>{cierra();vuelta();}),BT('🔁 Empezar el nivel de nuevo',()=>{cierra();nivel(nv);}),BT('🚽 Elegir nivel',()=>niveles(()=>0)),perso()]:[]),l,...(vs?[]:[ld]),m,k,...(ju?[BT('Salir de la partida',()=>{const v=vs;vuelve();v?versus():menu();})]:[]),
      el('p','CA_CR','A y D o flechas: mover · W y S: trepar · Espacio: saltar · Shift o J: pegajoso · K: firme, frena · L: duro · T: dejar marca 💩 · R: volver al punto · M: microfono · Enter: chat · Tab: jugadores'),el('p','CA_CR','🎮 Mando: X (A) salta · R2 o cuadrado: pegajoso · L2 o O: firme, frena · R1 o triangulo: duro · Cruceta arriba: marca · Start: menu · Select: jugadores'),cre());
  };
  function cre(){const p=el('p','CA_CR');p.append('Mapas del mundo 2, contrarreloj, secreto y arenas: ',lk('FreeGish','https://github.com/freegish/freegish'),' de Megagun, MrChuse, Sebastian Morr, alvinx, FrozenCow, Asmageddon y Lubos Novak, ',lk('CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),', adaptados · Texturas y modelos CC0: ',lk('Poly Haven','https://polyhaven.com/license'),' y ',lk('ambientCG','https://ambientcg.com/'),' · Three.js · ',lk('Licencias','/web/adjuntos/Caca/LICENCIAS.txt'));return p;}
  function lk(t,h){const a=el('a','',t);a.href=h;a.target='_blank';a.rel='noopener';return a;}

  const hud=()=>{
    if(modo!=='juego')return;const j=F.j;hp.style.setProperty('--v',F.hp/100);hp.classList.toggle('al',F.hp<30);pa.style.display=esc?'none':'';const S=vs&&VV.S;if(S){const w=RD_T(),f=VV.modo==='fut';H.ma.textContent=f?'🔵 '+(S.pt[0]||0)+' - '+(S.pt[1]||0)+' 🔴':'⭐ '+(S.pt[R?.yo||'yo']||0);H.pa.textContent=f?eti(R?.yo):'';H.ti.textContent=S.pr||!S.tf||S.fin?'':'⏱️ '+(f&&w>S.tf&&!S.pa?'gol de oro':ti(max(0,(S.tf-w)/1e3)).slice(0,-2));}
    else{H.ma.textContent=F.L.mo==='co'?'🌽 '+F.maiz+'/'+F.mz:'🌽 '+F.maiz;H.pa.textContent=F.L.mo==='co'?'':'🦆 '+F.pat.reduce((a,b)=>a+b,0)+'/3';H.ti.textContent='⏱️ '+ti(F.L.mo==='co'?max(0,F.L.ti-F.t):F.t);}
    H.ni.textContent=(ocup?'🔎 Buscando jugadores':solo?'Solo':'Sala '+sala)+' · '+(S?VM[VQ(nv)].slice(0,2).join(' ')+(S.pr?' · practica':VV.fuera()&&!S.fin?' · esperando la ronda':''):(nv<UL?nv+1+'. ':'')+TN[nv]+(pts?' · ⭐ '+pts:''));const l=[...GE];if(S)l.sort((a,b)=>(S.pt[b[0]]||0)-(S.pt[a[0]]||0));H.ra.style.display=l.length?'':'none';H.ra.replaceChildren(...l.map(([p,g])=>{const d=el('div',g.nv===nv?'aq':'');d.append(el('span','',(vs?eti(p):'')+PJ[g.k].e+' '+nom(p).replace(/ #\w{4}$/,'')),el('b','',S?VV.modo==='fut'||S.pr?'':String(S.pt[p]||0):g.nv>=0?'N'+(g.nv+1):''));if(VZ.habla(p))d.append(el('i','','🔊'));return d;}));
    const e=F.jefe;H.je.classList.toggle('on',!!e&&e.st!=='espera'&&!e.mu);if(e){H.jn.textContent=e.nom;H.jb.style.setProperty('--v',e.hp/e.hm);}
    for(const[p,g]of GE){if(vs)VZ.lugar(p,g.ve?CL((g.x-j.x)*.3,-5,5):0,0,PI);else if(g.ve)VZ.lugar(p,g.x-j.x,0,PI);else VZ.lejos(p);}bv.classList.toggle('ha',VZ.on&&VZ.habla());
  };
  const rot=(o,x,y,t,v)=>{if(!o.e){o.e=el('div','CA_N');hu.append(o.e);}const k=v&&modo==='juego'&&t&&V.pantalla(x,y,0,pt).v;o.e.style.display=k?'':'none';if(k){if(o.et!==t)o.e.textContent=o.et=t;o.e.style.transform=`translate(${pt.x|0}px,${pt.y|0}px) translate(-50%,-100%)`;}};
  const nombres=()=>{const w=performance.now();for(const[p,g]of GE)rot(g,g.x,g.y+1.35,(vs?eti(p):'')+nom(p).replace(/ #\w{4}$/,'')+(g.tx&&w-g.tx[1]<6000?'\n'+g.tx[0]:''),g.ve&&!g.mu);rot(YB,F.j.x,F.j.y+1.6,yo.tx&&w-yo.tx[1]<6000?yo.tx[0]:'',1);},YB={};
  const calidad=ms=>{
    if(LS('CA_Q')!=null||document.hidden||ms>400)return;mz.t+=ms;if(mz.t<1500)return;mz.s+=ms;mz.f++;if(mz.s<2200)return;const m=mz.s/mz.f,ju=modo==='juego';mz.s=mz.f=0;
    if(m>(ju?30:26)){mz.no=1;if(V.nivel>0&&(!ju||V.escala<.7)){V.nivelar(V.nivel-1);V.escalar(1);mz.t=0;}else if(V.escala>.5)V.escalar(V.escala*.82);LS('CA_A',String(V.nivel));}
    else if(!ju&&!mz.no&&m<18.5&&V.nivel<tope){V.nivelar(V.nivel+1);mz.t=0;LS('CA_A',String(V.nivel));}
  };
  const cama=dt=>{
    if(esc){const r=innerWidth/innerHeight,k=1-exp(-2.2*dt),z=r<.8?34:24;cam.x+=(CL(F.j.x+(r<.8?1:3),r<.8?9:15,24)-cam.x)*k;cam.y+=((r<.8?11:10.6)-cam.y)*k;cam.z+=(z-cam.z)*k;sh*=exp(-6*dt);cam.sx=(RN()-.5)*sh;cam.sy=(RN()-.5)*sh;return;}
    const j=F.j,r=innerWidth/innerHeight,ju=modo==='juego',L=F.L,z=ju?(r<.8?25:r<1.4?20:17.5):15,k=1-exp(-(cam.q?9:4.2)*dt),e=F.jefe,b=ju&&e&&e.st!=='espera'&&!e.mu;if(cam.q>0)cam.q-=dt;
    let x=j.x+(ju?CL(j.vx*.42,-3.6,3.6)+j.mira*.8:r>1?-4.9:0),y=j.y+(ju?CL(j.vy*.12,-2.4,1.2)+(j.sue>0&&j.ny<.4?.2:r<.8?3.6:1.9):r>1?1:-4),zz=z;if(b){x=j.x*.65+e.x*.35;y=max(y,8.2);zz=max(z,21);}
    if(vs){let a=1e9,b=-1e9,c=1e9,d=-1e9;const u=(X,Y)=>{a=min(a,X);b=max(b,X);c=min(c,Y);d=max(d,Y);};if(!F.mu&&!VV.fuera())u(j.x,j.y);for(const g of GE.values())if(g.ve&&!g.mu&&(a>1e8||abs(g.x-j.x)<26))u(g.x,g.y);const q=F.B.find(b=>b.k==='pelota');if(q)u(q.x,q.y);if(a<1e8){x=(a+b)/2;y=(c+d)/2+.6;zz=CL(max((d-c+9)/.68,(b-a+10)/.68/r),r<.8?25:17.5,r<.8?46:33);}}
    if(ju){const q=zz*.3443,w=q*r;x=L.w<2*w-4?L.w/2:CL(x,w-2,L.w-w+2);y=CL(y,min(L.h/2,q-1.2),max(L.h/2,L.h-q+1.2));}
    cam.x+=(x-cam.x)*k;cam.y+=(y-cam.y)*(1-exp(-(cam.q?9:3.6)*dt));cam.z+=(zz-cam.z)*(1-exp(-2*dt));sh*=exp(-6*dt);cam.sx=(RN()-.5)*sh;cam.sy=(RN()-.5)*sh;
  };
  const cuadro=n=>{
    if(fin)return;id=requestAnimationFrame(cuadro);const ms=ul?n-ul:16,dt=min(.1,ms/1e3);ul=n;PM=PA.lee();pau=solo&&!ocup&&modo==='juego'&&me.classList.contains('on')&&!ga;
    if(!pau){ac=min(.1,ac+dt);let I=esc?{x:0,y:0,e:F.j.x<10?'r':'n',s:0}:auto?auto(F):ctl();if(vs){if(VV.hielo()){ac=0;const s=Math.ceil((VV.S.t0-RD_T())/1e3);if(s!==H.cu){H.cu=s;if(s<4){aviso(VM[VV.modo][1]+'\n'+s,1000);SO.boton(0);}}}else if(H.cu){H.cu=0;aviso('Ya!',800);SO.papel();}if(VV.fuera())I={x:0,y:0,e:'n',s:0};}
      if(vs){VV.rivales(GE,dt);while(ac>=DT){ac-=DT;F.paso(I);VV.choques();}VV.paso();}else while(ac>=DT){ac-=DT;F.paso(I);if(esc){const j=F.j;if(j.agua>.05)for(let i=0;i<NP;i++){j.VX[i]+=(3.4-j.vx)*DT*1.6;j.VY[i]+=((7.35-j.y)*22-j.vy*3)*DT;}}}
      if(F.L.mo==='co'&&!F.fin&&!esc&&!vs&&modo==='juego'){F.mz=F.mz||F.ob.filter(o=>o.k==='maiz').length;if(F.maiz>=F.mz){F.fin=true;gana();}else if(F.t>F.L.ti){SO.muere();nivel(nv);aviso('⏱️ Se acabo el tiempo',2500);}}}
    for(const g of GE.values())ajeno(g,dt);const j=F.j;if(vs)yo.o.visible=!F.mu&&!(VV.fuera()&&!VV.S.fin);if(ga===1&&!esc&&F.fin&&F.L.o.some(o=>o.k==='salida')){yo.o.scale.multiplyScalar(exp(-4*dt));yo.o.position.set(j.x*(1-yo.o.scale.x),j.y*(1-yo.o.scale.x),-(1-yo.o.scale.x)*1.6);}if(yo.o.visible)V.forma(yo,j.X,j.Y,j.x,j.y,{e:j.e,vx:j.vx,vy:j.vy,sue:j.sue>0,nx:j.nx,ny:j.ny,th:j.th,mira:modo==='menu'?1:j.mira,mu:F.mu>0},dt);
    if(modo==='juego'&&j.sue>0&&!F.mu&&!pau){vb-=dt*(j.e==='p'?hypot(j.vx,j.vy):abs(j.vx));if(vb<0&&PJ[PG.k].t!==5){vb=j.e==='p'?.5:1.6;V.pt(j.x-j.nx*.6,j.y-j.ny*.6,.4+RN()*.5,-j.vx*.1+j.nx,j.ny*1.5,.3,.09+RN()*.08,.5,PJ[PG.k].g,{l:PG.k===2?1:0});}}
    cama(dt);const som=[[j.x,j.y,0,F.mu?0.01:.75]];for(const b of F.B)if(b.m&&som.length<3&&abs(b.x-cam.x)<14)som.push([b.x,b.y,0,.85]);for(const e of F.en)if(!e.mu&&som.length<4&&abs(e.x-cam.x)<14&&abs(e.y-cam.y)<9)som.push([e.x,e.y,0,e.t==='rata'?.8:.4]);
    const lu=[];if(PG.k===2)lu.push([j.x,j.y,1.6,2.6,[1,.36,.08]]);for(const g of GE.values())if(g.ve&&g.k===2&&lu.length<3)lu.push([g.x,g.y,1.6,1.4,[1,.36,.08]]);if(nv>3&&!esc&&lu.length<3)lu.push([j.x,j.y+1.5,3.4,5,[.75,.68,.55]]);
    V.dibuja(pau?0:dt,cam,som,lu);nombres();
    if(n-th>100){const q=(n-th)/1e3;th=n;hud();if(modo==='juego'){let z=0,v=0;for(const e of F.en)if(e.t==='mosca'&&!e.mu)z=max(z,1-dj(e.x,e.y)/10);for(const o of F.ob)if(o.k==='vapor'&&o.on)v=max(v,1-abs(o.x-j.x)/12);SO.ambiente(min(.2,q),{agua:j.agua>.3||nv===4,roza:j.sue>0&&!pau?min(1,hypot(j.vx,j.vy)/9)*(j.e==='d'?.4:1):0,e:j.e,zum:z,vapor:max(0,v),jefe:!!F.jefe&&F.jefe.st!=='espera'&&!F.jefe.mu});}}
    if(n-ta>(vs?40:66)){ta=n;manda();}calidad(ms);eN++;
  };
  const a0=String(window.__AN1||'').toUpperCase();if(RC.test(a0))ini=a0;
  LO(document,'visibilitychange',()=>{SO.pausa(document.hidden);TK.clear();});
  LO(cv,'webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(id);});LO(cv,'webglcontextrestored',()=>{ul=0;id=requestAnimationFrame(cuadro);});
  await new Promise(r=>setTimeout(r,60));if(fin)return FIN;
  F=OB1(FI1(NI[0]()));nivel(0);await Promise.all([V.listo(),quien()]);if(fin)return FIN;
  id=requestAnimationFrame(cuadro);cg.remove();menu(ini?'Te invitaron a la sala '+ini:'');
  FIN.z={V,VV,RR,juega,versus,menu,abre,rio,gana,suma,GE,TA,TK,PG,RE1,MK,mis,cam,VZ,SO,PA,nivel,dato,llega,manda,EV,ctl,get F(){return F;},get R(){return R;},get modo(){return modo;},get sala(){return sala;},get solo(){return solo;},get nv(){return nv;},get n(){return eN;},get yo(){return yo;},get vs(){return vs;},get esc(){return esc;},get pts(){return pts;},set auto(f){auto=f;}};
  return FIN;
}
