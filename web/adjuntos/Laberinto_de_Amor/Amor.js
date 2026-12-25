import{LV1,MU1,BF,FU,EN,AZ,NT,VE}from'./Mapa.js';
import{RD1,RD_C,RD_T}from'../../js/lib/Red.js';
import{VZ1}from'../../js/lib/Voz.js';
import{SL_N1}from'../../js/lib/Salas.js';
import{AM_T as LI,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'../../js/lib/Amigos.js';
import{MN1}from'../../js/lib/Mando.js';
import{CZ1}from'../../js/lib/Atras.js';
const{sin,cos,PI,abs,min,max,hypot,exp,floor,random:RN}=Math,CL=(v,a,b)=>max(a,min(b,v)),RC=/^[A-Z0-9]{4,8}$/;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const PJ=[['🐭','🧀'],['🐝','🌻'],['🐰','🥕'],['🐶','🦴'],['🐱','🐟'],['🐵','🍌'],['🐼','🎋'],['🐻','🍯'],['🌙','⭐'],['🍔','🍟'],['🤖','🔋'],['👽','🛸'],['🧛','🦇'],['🐸','👑'],['🍕','🍍'],['🐧','🧊'],['🦄','🌈'],['☕','🍩'],['🐷','🌽'],['🦖','🍗'],['🐙','🐚'],['🎃','👻'],['🥑','🍞'],['🐿️','🌰'],['🦊','🍇'],['🐔','🥚'],['🎸','🥁'],['🌵','🎈'],['🐢','🥬'],['💩','🧻']];
const CO=['#ff7eb6','#6ecbff'],CK=['#ffd23f','#ff6b5e','#58c7ff','#6fe07a'],CP=['#c58bff','#ff9d42','#41e0c8'],RX=['😘','👋','😂','😭','⬆️','⬇️','⬅️','➡️','✋','❓'];
const TE=[{n:'El jardin',s:['#7cc35a','#74b953'],t:'#2f7d3b',l:'#3f9a4b',f:'#1c5428',o:'8,26,14',d:['🌷','🌼','🌹','🍄'],m:'meadow-sunrise'},{n:'La playa',s:['#f0d9a0','#e8ce90'],t:'#2a9fb5',l:'#4cc3d6',f:'#16687c',o:'4,24,34',d:['🐚','🦀','🌴','⛵'],m:'beach-and-sailboats'},{n:'Los dulces',s:['#ffe0ec','#ffd2e3'],t:'#d9558f',l:'#f07fb0',f:'#96305e',o:'36,8,24',d:['🍭','🍬','🧁','🍩'],m:'assembly-line'},{n:'La nieve',s:['#e8f3fb','#d9e9f5'],t:'#5f8fb8',l:'#8db8dc',f:'#38607f',o:'8,18,32',d:['⛄','🎄','❄️','🌲'],m:'foggy-streets-at-night'},{n:'El castillo',s:['#a79a8c','#9b8e80'],t:'#5a4a66',l:'#77648a',f:'#372c42',o:'14,8,20',d:['🕯️','🦇','🕸️','🏰'],m:'driving'},{n:'El espacio',s:['#37346b','#302d61'],t:'#7a3fb0',l:'#a062da',f:'#4a2273',o:'4,3,18',d:['🪐','⭐','☄️','🚀'],m:'menulix'}];
const ti=s=>floor(s/60)+':'+String(floor(s%60)).padStart(2,'0'),CX=a=>.062*16*sin(a)**3,CY=a=>-.062*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a));
const SN=()=>{
  let A=null,G,mu=LS('LA_S')==='0';
  const nota=(v,t,f,f2=f,d=0,y='sine')=>{if(!A)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=y;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(G);o.start(n);o.stop(n+t);};
  return{inicia(){if(A)return void A.resume();try{A=new AudioContext();}catch(e){return;}G=A.createGain();G.gain.value=mu?0:.8;G.connect(A.destination);},get salida(){return A&&{c:A,g:A.destination};},get mudo(){return mu;},set mudo(v){mu=v;LS('LA_S',v?'0':'1');if(G)G.gain.value=v?0:.8;},
    lat(v){nota(v,.13,72,46);nota(v*.7,.15,62,40,.17);},llave(){[880,1175,1568].forEach((f,i)=>nota(.13,.2,f,f,i*.07,'triangle'));},puerta(v){nota(.14,.16,v?260:200,v?390:130,0,'triangle');},golpe(){nota(.25,.35,300,70,0,'sawtooth');},portal(){nota(.16,.4,240,960);},flor(){nota(.1,.18,660,880);},mimo(){nota(.12,.12,740,900);nota(.12,.16,980,1200,.1);},toca(){nota(.06,.06,500,560);},
    gana(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>nota(.16,.5,f,f,.1+i*.16,'triangle'));[262,330,392].forEach(f=>nota(.08,1.6,f,f,1));},cierra(){A?.close();A=null;}};
};

export async function LA1(J){
  let fin=false,L=null,S=null,R=null,N=null,pf=null,modo='menu',loc=false,solo=true,sala='',id=0,ul=0,t0=0,nv=1,qn=0,yo=0,par=PJ[0],ga=0,atras=null,ocup=false,ini='',lis=null,lj=0,tb=0,te=0,th=0,la=0,di=99,dk='',CA=null,C1=null,C2=null,ES=48,fl=[],gf=6,pr={},vz1=0,mk='',pue='',auto=null,cu=0;
  const GE=new Map(),TK=new Set(),TA=[{x:0,y:0},{x:0,y:0}],PT=new Map(),SO=SN(),VZ=VZ1({ctx:()=>SO.salida,on:()=>micro()}),cam={x:5,y:4,z:60},SP=new Map(),LI0=[],PA=[],BU=[null,null],nb=document.createElement('canvas'),nx=nb.getContext('2d',{willReadFrequently:true});let ni=null,LZ=null,LT=null,VI=null,lk0='',lq=1;
  try{const x=JSON.parse(LS('LA_P'));if(x&&typeof x==='object')for(const[k,v]of Object.entries(x))if(+k>0&&+k<1e4&&v>0)pr[+k|0]=+v;}catch(e){}
  const LO=(o,e,f,q)=>{o.addEventListener(e,f,q);LI0.push(()=>o.removeEventListener(e,f,q));};
  const cg=J.querySelector('.LA_K'),cv=el('canvas','LA_C'),hu=el('div','LA_H'),me=el('div','LA_M'),c=cv.getContext('2d',{alpha:false});J.prepend(cv);J.append(hu,me);
  const vd=document.getElementById('bg-video');vd?.pause();
  const Bt=(c,t,n,f)=>{const b=el('button','LA_B '+c,t);b.type='button';b.setAttribute('aria-label',n);b.onclick=()=>{b.blur();f();};return b;};
  const H={ni:el('div','LA_NI'),co:el('div','LA_CO'),no:el('div','LA_NO'),av:el('div','LA_AV'),ay:el('div','LA_AY'),rx:el('div','LA_RX')},bv=Bt('LA_BV','🎤','Microfono',()=>voz()),bf=Bt('LA_BF','','Dejar una flor',()=>flor(yo));H.no.setAttribute('aria-live','polite');
  RX.forEach((r,i)=>H.rx.append(Bt('',r,'Reaccion '+(i+1),()=>mimo(i))));hu.append(H.ni,H.co,H.no,H.av,H.ay,H.rx,bf,Bt('LA_BM','⚙️','Menu',()=>opciones()),Bt('LA_BC','💬','Chat',()=>charla()),bv,Bt('LA_BJ','🧑','Jugadores',()=>jugadores()));
  const FI=()=>{if(fin)return;fin=true;vd?.play().catch(()=>{});cancelAnimationFrame(id);LI0.forEach(f=>f());au.pause();au.removeAttribute('src');VZ.fin();R?.fin();SO.cierra();document.body.classList.remove('LA_ON');};
  LO(document,'contentUnload',FI,{once:true});
  const au=new Audio();au.loop=true;au.volume=.35;
  const musica=()=>{if(LS('LA_M')==='0'||document.hidden&&(solo||loc)||!SO.salida)return au.pause();const m=TE[L.te].m;if(mk!==m){mk=m;au.src='/web/recursos/audio/'+m+'.mp3';}au.play().catch(()=>{});};
  let W=1,HH=1,DR=1;const med=()=>{DR=min(2,devicePixelRatio||1);W=J.clientWidth||innerWidth;HH=J.clientHeight||innerHeight;cv.width=W*DR;cv.height=HH*DR;};LO(window,'resize',med);med();
  const FE="'Fluent Emoji Color',sans-serif",SPR=e=>{let s=SP.get(e);if(!s){s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d');x.font='92px '+FE;x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);SP.set(e,s);}return s;};
  const EM=(e,x,y,t,a=0,al=1)=>{const s=SPR(e),q=t*128/100;c.globalAlpha=al;if(a){c.save();c.translate(x,y);c.rotate(a);c.drawImage(s,-q/2,-q/2,q,q);c.restore();}else c.drawImage(s,x-q/2,y-q/2,q,q);c.globalAlpha=1;};
  let avt=0;const aviso=(t,s=3500)=>{H.av.textContent=t;H.av.classList.add('on');clearTimeout(avt);avt=setTimeout(()=>H.av.classList.remove('on'),s);};
  const nota=(t,c)=>{const d=el('div',c,t);H.no.append(d);while(H.no.children.length>5)H.no.firstChild.remove();setTimeout(()=>d.remove(),c?9000:5000);};
  const micro=()=>{bv.classList.toggle('no',!VZ.on);bv.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');},habla=async()=>{if(await VZ.abre()===false&&modo==='juego')aviso('Sin permiso de microfono, igual escuchas',4000);};micro();
  const voz=()=>VZ.on?VZ.calla():habla(),nom=p=>GE.get(p)?.n||'Invitado',mn=()=>pf?pf.n:'Yo',otro=()=>GE.size>0||loc,jefe=()=>!GE.size||[...GE.keys()].every(p=>R.yo<p),todos=d=>{if(!solo)R?.todos(d);},vib=m=>{try{navigator.vibrate?.(m);}catch(e){}};
  const guar=()=>LS('LA_P',JSON.stringify(pr)),toca1=()=>{let n=1;while(pr[n])n++;return n;};

  const pinta=()=>{
    const T=TE[L.te],r=AZ(L.n*31+7),G=(x,y)=>x<0||y<0||x>=L.W||y>=L.H?1:L.g[x+y*L.W];ES=min(56,floor(2100/max(L.W,L.H)));const mk=()=>{const k=document.createElement('canvas');k.width=L.W*ES;k.height=(L.H+1)*ES;return[k,k.getContext('2d')];};
    let a,b;[C1,a]=mk();[C2,b]=mk();const h=ES*.34;
    for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++){
      const X=x*ES,Y=(y+1)*ES;
      if(!G(x,y)){a.fillStyle=T.s[(x+y)&1];a.fillRect(X,Y,ES,ES);if(G(x,y-1)){a.fillStyle='rgba(0,0,0,.2)';a.fillRect(X,Y,ES,ES*.16);}if(G(x-1,y)){a.fillStyle='rgba(0,0,0,.12)';a.fillRect(X,Y,ES*.1,ES);}if(r()<.05){a.globalAlpha=.55;a.drawImage(SPR(T.d[floor(r()*2)]),X+ES*.3,Y+ES*.35,ES*.4,ES*.4);a.globalAlpha=1;}}
      else{
        if(!G(x,y+1)){b.fillStyle=T.f;b.fillRect(X,Y+ES-h,ES,h);b.fillStyle='rgba(255,255,255,.07)';b.fillRect(X,Y+ES-h,ES,h*.3);}
        b.fillStyle=T.t;b.fillRect(X,Y-h,ES,ES);b.fillStyle=T.l;const q=ES*.1;if(!G(x,y-1))b.fillRect(X,Y-h,ES,q);if(!G(x-1,y))b.fillRect(X,Y-h,q*.7,ES);b.fillStyle='rgba(0,0,0,.22)';if(!G(x+1,y))b.fillRect(X+ES-q*.7,Y-h,q*.7,ES);
        for(let i=0;i<3;i++){b.fillStyle=r()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.08)';b.beginPath();b.arc(X+ES*(.2+r()*.6),Y-h+ES*(.2+r()*.6),ES*(.06+r()*.09),0,7);b.fill();}
        if(r()<.14)b.drawImage(SPR(T.d[floor(r()*4)]),X+ES*.08,Y-h+ES*.02,ES*.84,ES*.84);
      }
    }
  };
  const nivel=(n,t)=>{
    nv=n;L=LV1(n);t0=t||RD_T();S=MU1(L,(k,i,p)=>{
      if(modo!=='juego')return;
      if(k==='llave'){todos({k:'l',t:t0,i});abre(i,p);}else if(k==='golpe'){SO.golpe();vib(120);PA.push(...chis(p.x,p.y,'💔',5));if(p.i===yo||loc)aviso('💔 Volves al ultimo lugar seguro',1500);}else SO.portal();
    });
    const u=AZ(t0%1e9)();par=PJ[floor(u*PJ.length)];if(u*1000%1<.5)par=[...par].reverse();yo=solo||loc||!GE.size||jefe()?0:1;S.P[1].no=modo==='juego'&&!otro();if(S.P[1].no){S.P[1].x=S.P[1].y=-9;}
    for(const p of S.P){p.tx=p.x;p.ty=p.y;p.a=0;}ga=0;PA.length=0;fl=[];gf=6;pue='';BU[0]=BU[1]=null;LZ=new Float32Array(L.W*L.H);LT=new Float32Array(L.W*L.H);lk0='';VI=new Uint8Array(L.W*L.H);nb.width=L.W;nb.height=L.H;ni=nx.createImageData(L.W,L.H);TE[L.te].o.split(',').forEach((v,j)=>{for(let i=j;i<ni.data.length;i+=4)ni.data[i]=v;});dk='';di=99;pinta();cam.x=S.P[yo].x;cam.y=S.P[yo].y;botf();musica();
    if(modo==='juego'){const g=n===1?'\nEncontrate con tu pareja':n===3?'\n🌑 Se apaga la luz: segui los latidos':n===4?'\n🔑 Las llaves abren puertas para los dos':n===7?'\n🔘 Alguien pisa el boton, el otro pasa':n===10?'\n🔥 El fuego se prende y se apaga':n===12?'\n🌀 Los portales te llevan lejos':n===15?'\n💔 Esquiva los corazones rotos: transparentes no lastiman':n%5===1?'\n'+TE[L.te].n:'';aviso('Nivel '+n+' · '+par[yo]+' busca a '+par[1-yo]+g,g?5500:3000);}
  };
  const chis=(x,y,e,n)=>[...Array(n)].map(()=>{const a=RN()*7,v=1+RN()*2.5;return{x,y,e,vx:cos(a)*v,vy:sin(a)*v-1,t:.9,m:.9,s:.4};});
  const abre=(i,p)=>{const k=L.ke[i];SO.llave();vib(30);PA.push(...chis(k[0],k[1],'✨',6));nota('🔓 '+(p&&p.i===yo||loc?'Abriste':'Tu pareja abrio')+' una puerta');};
  const estado=()=>({k:'e',n:nv,t:t0,v:[...S.ll]});
  const gana=()=>{
    if(ga)return;const s=max(1,(RD_T()-t0)/1e3),h=s<=L.ti?3:s<=L.ti*2?2:1,b=pr[nv];ga=performance.now();S.fx=(S.P[0].x+S.P[1].x)/2;S.fy=(S.P[0].y+S.P[1].y)/2;SO.gana();vib([60,60,60,60,200]);H.rx.classList.remove('on');
    if(modo==='juego'){if(!b||s<b)pr[nv]=Math.round(s*10)/10;guar();aviso((nv===NT?'💒 Llegaron al final. Vivan los novios!':'💞 Se encontraron!')+'\n'+'❤️'.repeat(h)+'🤍'.repeat(3-h)+'  '+ti(s)+(b&&s<b?'\nRecord!':''),nv===NT?7000:3800);}
  };
  const pide=n=>{n=CL(n|0,1,9999);if(loc||solo||jefe()){nivel(n);todos(estado());}else todos({k:'p',n});};
  const flor=i=>{if(modo!=='juego'||ga||gf<=0)return;const p=S.P[i],x=Math.round(p.x),y=Math.round(p.y);if(fl.some(f=>f.x===x&&f.y===y))return;gf--;pf1(x,y,i);todos({k:'f',t:t0,x,y});botf();},pf1=(x,y,i)=>{fl.push({x,y,i});SO.flor();};
  const botf=()=>{bf.textContent='';bf.append(yo||loc?'🌼':'🌹',el('small','',gf));bf.classList.toggle('ce',!gf);};
  const burb=(i,e)=>{BU[i]={e,t:performance.now()};SO.mimo();if(i!==yo&&!loc)nota((par[i]||'')+' '+e,'ch');},mimo=i=>{const n=performance.now();H.rx.classList.remove('on');if(modo!=='juego'||n-cu<500)return;cu=n;burb(yo,RX[i]);todos({k:'r',i});};

  const MD=MN1({menu:()=>me.classList.contains('on')?me:null,pulsa:i=>{if(modo!=='juego')return;if(i===9)opciones();else if(i===8)jugadores();else if(i===0||i===2)flor(loc?1:yo);else if(i===3)mimo(0);else if(i===1)mimo(1);},conecta:v=>v&&nota('🎮 Mando conectado')});
  LO(window,'keydown',e=>{if(modo!=='juego'||e.target.matches?.('input,select,textarea'))return;const k=e.code;if(me.classList.contains('on')){if(k==='Escape')me.querySelector('[data-atras]')?.click();return;}if(/^(Arrow|Space)/.test(k))e.preventDefault();TK.add(k);if(e.repeat)return;
    const n=/^(?:Digit|Numpad)(\d)$/.exec(k);if(n)mimo((+n[1]+9)%10);else if(k==='Space'||k==='KeyE')flor(loc?0:yo);else if(k==='ShiftRight'&&loc)flor(1);else if(k==='Escape'||k==='KeyP')opciones();else if(k==='KeyT'||k==='Enter'){e.preventDefault();charla();}else if(k==='KeyM')voz();else if(k==='Tab'){e.preventDefault();jugadores();}});
  LO(window,'keyup',e=>TK.delete(e.code));const SU=()=>{TK.clear();PT.clear();for(const t of TA)t.x=t.y=0;};LO(window,'blur',SU);LO(cv,'contextmenu',e=>e.preventDefault());
  LO(cv,'pointerdown',e=>{if(modo!=='juego')return;document.activeElement?.blur?.();H.rx.classList.remove('on');try{cv.setPointerCapture(e.pointerId);}catch(x){}const i=loc?e.clientX>W/2?1:0:0;if([...PT.values()].some(p=>p.i===i))return;PT.set(e.pointerId,{i,x:e.clientX,y:e.clientY,a:e.clientX,b:e.clientY,r:e.pointerType==='mouse'});});
  LO(cv,'pointermove',e=>{const p=PT.get(e.pointerId);if(!p)return;p.a=e.clientX;p.b=e.clientY;if(p.r)return;let x=(p.a-p.x)/46,y=(p.b-p.y)/46;const n=hypot(x,y);if(n>1.5){p.x+=x/n*(n-1.5)*46;p.y+=y/n*(n-1.5)*46;}if(n>1){x/=n;y/=n;}TA[p.i].x=n<.22?0:x;TA[p.i].y=n<.22?0:y;});
  for(const f of['pointerup','pointercancel'])LO(cv,f,e=>{const p=PT.get(e.pointerId);if(p){TA[p.i].x=TA[p.i].y=0;PT.delete(e.pointerId);}});
  const mob=matchMedia('(pointer:coarse)').matches,toca=()=>J.classList.add('LA_TO');if(mob)toca();LO(window,'pointerdown',e=>{SO.inicia();if(e.pointerType==='touch')toca();});LO(window,'pointerup',()=>{if(!mk)musica();},{once:true});
  const lee=m=>{
    const k=(...c)=>c.some(x=>TK.has(x))?1:0,p=S.P,A=[k('KeyD')-k('KeyA'),k('KeyS')-k('KeyW')],B=[k('ArrowRight')-k('ArrowLeft'),k('ArrowDown')-k('ArrowUp')],b=m?.b||[],M=[(m?.x||0)+(b[15]>.5?1:0)-(b[14]>.5?1:0),(m?.y||0)+(b[13]>.5?1:0)-(b[12]>.5?1:0)];
    if(loc){p[0].ix=A[0]+TA[0].x;p[0].iy=A[1]+TA[0].y;p[1].ix=B[0]+TA[1].x+M[0];p[1].iy=B[1]+TA[1].y+M[1];}else{const q=p[yo];q.ix=A[0]+B[0]+TA[0].x+M[0];q.iy=A[1]+B[1]+TA[0].y+M[1];for(const t of PT.values())if(t.r){const x=(t.a-W/2)/cam.z+cam.x-q.x,y=(t.b-HH/2)/cam.z+cam.y-q.y,n=hypot(x,y);if(n>.35){q.ix+=x/n;q.iy+=y/n;}}}
    for(const q of p){q.ix=CL(q.ix,-1,1);q.iy=CL(q.iy,-1,1);}
  };
  const charla=()=>{if(solo)return aviso('Sin otra persona en linea',1800);if(H.in)return H.in.focus();const i=H.in=el('input','LA_IN');i.maxLength=120;i.placeholder='Mensaje para tu pareja';i.enterKeyHint='send';SU();const q=()=>{if(H.in!==i)return;H.in=null;i.remove();};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const t=LI(i.value,120);if(t){todos({k:'t1',t});nota(mn()+': '+t,'ch');}q();}else if(e.key==='Escape')q();};i.onblur=q;hu.append(i);i.focus();};

  const NU=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
  const dato=(p,d)=>{
    const g=GE.get(p);if(!g||!d||typeof d!=='object'||modo!=='juego')return;const n=performance.now(),i=1-yo;
    if(d.k==='y'){const v=AM_V(N,d.e,'amor',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;}if(g.y)return;g.y=1;if(jefe())pareja(NU(d.q,1,9999)?d.q:0,NU(d.x,1,9999)?d.x:1);}
    else if(d.k==='e'){if(jefe()||!NU(d.n,1,9999)||!Number.isFinite(d.t)||abs(d.t-RD_T())>864e5||!Array.isArray(d.v))return;if(d.t!==t0||d.n!==nv){if(n-(g.te||0)<300)return;g.te=n;nivel(d.n,d.t);}for(const k of d.v.slice(0,8))if(NU(k,0,L.ke.length-1))S.ll.add(k);}
    else if(d.k==='p'){if(jefe()&&NU(d.n,1,9999)&&n-(g.tp||0)>800){g.tp=n;nota(par[i]+' eligio el nivel '+d.n);pide(d.n);}}
    else if(d.k==='t1'){if(n-(g.tc||0)<700||VZ.MU.has(p))return;g.tc=n;const t=LI(d.t,120);if(t)nota(nom(p)+': '+t,'ch');}
    else if(d.k==='r'){if(n-(g.tr||0)<400||VZ.MU.has(p)||!NU(d.i,0,RX.length-1))return;g.tr=n;burb(i,RX[d.i]);}
    else if(d.t!==t0)return;
    else if(d.k==='l'){if(NU(d.i,0,L.ke.length-1)&&!S.ll.has(d.i)){S.ll.add(d.i);abre(d.i);}}
    else if(d.k==='f'){if(NU(d.x,1,L.W-2)&&NU(d.y,1,L.H-2)&&!L.g[d.x+d.y*L.W]&&fl.filter(f=>f.i===i).length<6)pf1(d.x,d.y,i);}
    else if(d.k==='g'){const a=S.P[i],b=S.P[yo];if(hypot(a.tx-b.x,a.ty-b.y)<3)gana();}
  };
  const pareja=(q,x)=>{nivel(qn||q||min(toca1(),x));qn=0;todos(estado());};
  const rapido=(p,u)=>{if(u.length!==12||!GE.has(p)||modo!=='juego')return;const d=new DataView(u.buffer,u.byteOffset,12),x=d.getFloat32(0),y=d.getFloat32(4);if(d.getUint32(8)!==t0%4294967296||!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>L.W||y>L.H||ga)return;const o=S.P[1-yo];if(o.no)return;if(hypot(x-o.tx,y-o.ty)>3){o.x=x;o.y=y;}o.tx=x;o.ty=y;};
  const manda=()=>{const v=new DataView(new ArrayBuffer(12)),p=S.P[yo];v.setFloat32(0,p.x);v.setFloat32(4,p.y);v.setUint32(8,t0%4294967296);R.rapido(new Uint8Array(v.buffer));};
  const quien=async()=>{pf=await AM_Y().catch(()=>null);};
  const red=async()=>{
    await window.__PL;N=N||await SL_N1();return R=R||RD1({j:'amor1',max:2,conecta:(p,c)=>VZ.une(p,c),sala:c=>{sala=c;},
      entra:p=>{GE.set(p,{n:''});if(modo!=='juego')return;R.a(p,{k:'y',e:AM_F(pf,'amor',R.yo),x:toca1(),q:qn});S.P[1].no=0;SO.mimo();nota('💘 Llego tu pareja');cierra();},
      sale:p=>{if(!GE.delete(p))return;VZ.MU.delete(p);if(modo==='juego'){nota('💔 Se fue tu pareja');const n=nv;setTimeout(()=>{if(modo==='juego'&&!GE.size&&!solo)nivel(n);},ga?2500:300);}if(lj)jugadores();},
      lleno:()=>{solo=true;vuelve();menu('Esa sala ya tiene dos personas');},rapido,dato});
  };
  const vuelve=()=>{SU();vz1++;if(atras){const f=atras;atras=null;f();}VZ.calla();modo='menu';solo=true;loc=false;sala='';R?.salir();GE.clear();qn=0;J.classList.remove('LA_JU');document.body.classList.remove('LA_ON');H.rx.classList.remove('on');demo();};
  const demo=()=>nivel(1+floor(RN()*3));
  const juega=async(f,n,l)=>{
    if(ocup)return;SO.inicia();const q=++vz1;cierra();modo='juego';loc=!!l;solo=true;GE.clear();qn=n||0;J.classList.add('LA_JU');document.body.classList.add('LA_ON');J.classList.toggle('LA_LO',loc);H.ay.textContent='';H.ay.append(...(loc?['WASD y flechas: mover','Espacio y Shift derecho: flor']:['WASD, flechas o clic: mover','Espacio: dejar una flor','1 a 0: gestos · T: chat · M: microfono']).map(t=>el('div','',t)));atras=CZ1(()=>{atras=null;vuelve();menu();});
    if(loc)return nivel(n||toca1());nivel(n||toca1());ocup=true;habla();
    try{const r=await red();if(q!==vz1)return;solo=false;await f(r);if(q!==vz1){return;}}catch(e){if(q===vz1&&!fin){vuelve();menu('Sin conexion con otras personas. Proba de a dos en este equipo');}}finally{ocup=false;}
  };
  const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=()=>{SO.inicia();SO.toca();f();};if(/LA_GR/.test(c))b.dataset.mando=1;if(/^(Volver|Seguir)$/.test(t))b.dataset.atras=1;return b;};
  const caja=(...a)=>{lj=0;SU();const d=el('div','LA_CA');d.append(...a);me.replaceChildren(d);me.classList.add('on');return d;},cierra=()=>{lj=0;lis=null;me.replaceChildren();me.classList.remove('on');};
  const menu=t=>{
    if(fin)return;const q=el('p','LA_QN');q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ',BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'LA_L'));const i=el('input');i.placeholder='Codigo de sala';i.maxLength=8;i.autocapitalize='characters';i.autocomplete='off';i.value=ini;ini='';i.setAttribute('aria-label','Codigo de sala');const un=()=>{const c=i.value.trim().toUpperCase();if(!RC.test(c))return i.focus();juega(r=>r.entrar(c,false));};i.onkeydown=e=>{if(e.key==='Enter')un();};const f=el('div','LA_F'),l=el('div','LA_LI');f.append(i,BT('Unirse',un));
    caja(el('h2','','💞 Laberinto de Amor'),el('p',t?'LA_ER':'',t||'Dos perdidos en un laberinto. Encuentrense.'),BT('💘 Buscar pareja',()=>juega(r=>r.jugar()),'RD_B1 LA_GR'),BT('🔒 Jugar con alguien que conozco',()=>juega(r=>r.entrar(RD_C(),false,true).then(()=>modo==='juego'&&!GE.size&&invita()))),BT('🎮 De a dos en este equipo',()=>juega(0,0,1)),l,f,BT('🗺️ Elegir nivel',()=>niveles()),q,BT('⚙️ Opciones y creditos',opciones,'LA_L'));lis=l;
    red().then(r=>!fin&&lis===l&&r.ver(x=>{if(lis!==l||modo!=='menu')return;const y=x.filter(x=>x.n<x.m).slice(0,4);l.replaceChildren(...(y.length?[el('p','',y.length===1?'Hay alguien esperando':'Hay '+y.length+' personas esperando')]:[]));})).catch(()=>{});
  };
  const invita=()=>caja(el('h2','','💌 Sala '+sala),el('p','','Mandale el enlace. Empieza cuando entre.'),AM_P(sala,'Laberinto de Amor'),BT('Seguir',cierra,'RD_B1 LA_GR'));
  const niveles=p=>{const ju=modo==='juego',t=toca1();p=p??floor((min(ju?nv:t,NT)-1)/25);const pe=el('div','LA_TB'),l=el('div','LA_LV');for(let i=0;i<4;i++){const b=BT((i*25+1)+' a '+(i*25+25),()=>niveles(i));b.setAttribute('aria-pressed',i===p);pe.append(b);}
    for(let n=p*25+1;n<=p*25+25;n++){const b=BT(n+(pr[n]?' ❤️':''),()=>{if(ju){cierra();pide(n);}else caja(el('h2','','Nivel '+n),BT('💘 Buscar pareja',()=>juega(r=>r.jugar(),n),'RD_B1 LA_GR'),BT('🔒 Sala privada',()=>juega(r=>r.entrar(RD_C(),false,true).then(()=>modo==='juego'&&!GE.size&&invita()),n)),BT('🎮 De a dos en este equipo',()=>juega(0,n,1)),BT('Volver',()=>niveles(p)));});if(pr[n])b.title='Mejor tiempo '+ti(pr[n]);l.append(b);}
    caja(el('h2','','Elegir nivel'),pe,l,el('p','LA_CR',Object.keys(pr).length+' pasados · seguis en el '+t),BT('Volver',()=>ju?cierra():menu(),'RD_B1 LA_GR'));};
  const apodo=()=>{const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=LS('cw_n')||'';const ok=async()=>{const x=LI(i.value,24);if(!x)return i.focus();AM_G(x);await quien();menu();};i.onkeydown=e=>{if(e.key==='Enter')ok();};caja(el('h2','','Tu apodo'),el('p','','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',ok),BT('Volver',()=>menu(),'LA_L'));i.focus();};
  const jugadores=()=>{if(loc)return;caja(el('h2','','🧑 Tu pareja'),...(GE.size?[]:[el('p','','Todavia no llego nadie')]),...[...GE].map(([p,g])=>{const d=el('div','LA_JG'),m=BT(VZ.MU.has(p)?'🔇':'🔊',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);jugadores();});m.setAttribute('aria-label',VZ.MU.has(p)?'Escuchar':'Silenciar');d.append(el('span','',par[1-yo]+' '+nom(p)),m);if(g.p)d.append(BT(AM_S(g.p)?'Siguiendo':'👤 Seguir',()=>{AM_C(g.p,g.n.slice(0,-6));jugadores();}));return d;}),...(GE.size||!sala?[]:[BT('💌 Invitar con QR o enlace',invita)]),BT('Volver',cierra,'RD_B1 LA_GR'));lj=1;};
  const lk=(t,h)=>{const a=el('a','',t);a.href=h;a.target='_blank';a.rel='noopener';return a;};
  const opciones=()=>{const ju=modo==='juego',so=()=>SO.mudo?'🔇 Sonidos apagados':'🔊 Sonidos prendidos',mu=()=>LS('LA_M')==='0'?'🎵 Musica apagada':'🎵 Musica prendida',a=BT(so(),()=>{SO.mudo=!SO.mudo;a.textContent=so();}),b=BT(mu(),()=>{LS('LA_M',LS('LA_M')==='0'?'1':'0');b.textContent=mu();musica();}),cr=el('p','LA_CR');cr.append('Musica: Mike Spanner, Minim y mobius, del juego ',lk('Lix','https://www.lixgame.com'),' (CC0) · Emojis: ',lk('Fluent Emoji','https://github.com/microsoft/fluentui-emoji'),' de Microsoft (MIT)');
    caja(el('h2','','⚙️ Opciones'),...(ju?[BT('🔄 Empezar de nuevo el nivel',()=>{cierra();pide(nv);}),BT('🗺️ Elegir nivel',()=>niveles())]:[]),...(ju&&!loc&&!GE.size&&sala?[BT('💌 Invitar',invita)]:[]),a,b,...(ju?[BT('Salir de la partida',()=>{vuelve();menu();})]:[]),cr,BT(ju?'Seguir':'Volver',()=>ju?cierra():menu(),'RD_B1 LA_GR'));};

  const hud=()=>{
    const s=(RD_T()-t0)/1e3;H.ni.textContent=(ocup&&!sala?'🔎 Buscando':loc?'De a dos':sala?'Sala '+sala:'Solo')+' · Nivel '+nv+' · ⏱️ '+ti(ga?pr[nv]||0:s);
    const p=[...GE.keys()][0];if(p){VZ.lugar(p,0,0,0);H.co.classList.toggle('ha',VZ.habla(p));}bv.classList.toggle('ha',VZ.on&&VZ.habla());
    H.co.style.display=otro()?'':'none';if(otro())H.co.textContent=par[yo]+' '+(di<5?'💗':di<14?'💕':di<30?'💓':'🤍')+' '+par[1-yo];
  };
  const luz=dt=>{
    const F=!L.luz||modo!=='juego'||ga,W0=L.W,Q=loc?S.P:[S.P[yo]],q=F?'F':Q.map(p=>Math.round(p.x)+','+Math.round(p.y))+S.ab.join();
    if(q!==lk0){
      lk0=q;lq=1;const D=F?null:Q.map(p=>BF(L,Math.round(p.x),Math.round(p.y),new Set(L.C.filter((c,i)=>!S.ab[i]).map(c=>c.x+c.y*W0))));LT.fill(F?1:0);
      if(D)for(let i=0;i<LT.length;i++){if(L.g[i])continue;let m=0;for(const q of D)if(q[i]>=0)m=max(m,1-(q[i]/L.luz)**2);if(m<=0)continue;if(m>LT[i])LT[i]=m;const x=i%W0,y=floor(i/W0);for(let b=y-1;b<=y+1;b++)for(let a=x-1;a<=x+1;a++){const j=a+b*W0;if(L.g[j]&&m>LT[j])LT[j]=m;}}
      for(let i=0;i<LT.length;i++){if(LT[i]>.15)VI[i]=1;if(VI[i]&&LT[i]<L.me)LT[i]=L.me;}
    }
    if(!lq)return;const k=min(1,dt*7),d=ni.data;let m=0;for(let i=0;i<LZ.length;i++){const v=LT[i]-LZ[i];m=max(m,abs(v));LZ[i]+=v*k;d[i*4+3]=255*min(1,1.02-LZ[i]);}
    lq=m>.004;nx.putImageData(ni,0,0);
  };
  const capa=C=>{const z=cam.z,x0=max(0,cam.x+.5-W/2/z),y0=max(0,cam.y+1.5-HH/2/z),x1=min(L.W,cam.x+.5+W/2/z),y1=min(L.H+1,cam.y+1.5+HH/2/z);if(x1>x0&&y1>y0)c.drawImage(C,x0*ES,y0*ES,(x1-x0)*ES,(y1-y0)*ES,(x0-.5)*z,(y0-1.5)*z,(x1-x0)*z,(y1-y0)*z);};
  const cora=(x,y,s,f,a=1,h=1)=>{c.beginPath();for(let i=0;i<=40;i++){const q=PI*i/40*h;c.lineTo(x+CX(q)*s,y+CY(q)*s);}if(h<1)for(let i=40;i>=0;i--){const q=-PI*i/40*h;c[i===40?'moveTo':'lineTo'](x+CX(q)*s,y+CY(q)*s);}else for(let i=40;i>=0;i--)c.lineTo(x-CX(PI*i/40)*s,y+CY(PI*i/40)*s);c.globalAlpha=a;if(f)c.fill();else c.stroke();c.globalAlpha=1;};
  const dibuja=(n,dt)=>{
    const t=RD_T()/1e3,P=S.P,Y=P[yo];let zx=Y.x,zy=Y.y,zz=min(W,HH)/(W<HH?8.6:10);
    if(modo!=='juego'){zz=max(min(W/(L.W+1),HH/(L.H+2)),40);zx=L.W/2-.5;zy=L.H/2-.5;}else if(loc){zx=(P[0].x+P[1].x)/2;zy=(P[0].y+P[1].y)/2;zz=min(zz,W/(abs(P[0].x-P[1].x)+5),HH/(abs(P[0].y-P[1].y)+5));}
    if(ga){zx=S.fx;zy=S.fy;zz=min(W,HH)/7;}
    const k=min(1,dt*6);cam.x+=(zx-cam.x)*k;cam.y+=(zy-cam.y)*k;cam.z+=(zz-cam.z)*min(1,dt*3);const z=cam.z;luz(dt);
    c.setTransform(DR,0,0,DR,0,0);c.fillStyle='rgb('+TE[L.te].o+')';c.fillRect(0,0,W,HH);c.translate(W/2-cam.x*z,HH/2-cam.y*z);const X=v=>v*z,o=-.5*z;
    capa(C1);
    L.pl.forEach(([x,y],i)=>{const a=S.pi[i];c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(X(x),X(y)+z*.06,z*.36,z*.3,0,0,7);c.fill();c.fillStyle=CP[i%3];c.beginPath();c.ellipse(X(x),X(y)-(a?0:z*.07),z*.32,z*.26,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,'+(a?.95:.45)+')';c.lineWidth=z*.05;c.stroke();});
    L.po.forEach(([x,y])=>EM('🌀',X(x),X(y),z*.85,n/500));
    for(const f of fl)EM(f.i?'🌼':'🌹',X(f.x)+z*.16,X(f.y)+z*.14,z*.46);
    L.ke.forEach(([x,y],i)=>{if(S.ll.has(i))return;const b=sin(n/300+i)*z*.05;c.fillStyle=CK[i%4];c.globalAlpha=.35;c.beginPath();c.arc(X(x),X(y)+b,z*.36,0,7);c.fill();c.globalAlpha=1;EM('🔑',X(x),X(y)+b,z*.55,.2);if(i>3){c.fillStyle='#fff';c.font='700 '+z*.2+'px sans-serif';c.fillText('2',X(x)+z*.2,X(y)+z*.3);}});
    L.fu.forEach(f=>{const u=FU(f,t);c.fillStyle='rgba(40,20,10,.55)';c.beginPath();c.ellipse(X(f.x),X(f.y)+z*.1,z*.34,z*.24,0,0,7);c.fill();if(u<.45)EM('🔥',X(f.x),X(f.y)-z*.08,z*(.8+sin(n/70)*.06));else if(u>.84)EM('🔥',X(f.x),X(f.y)+z*.06,z*.32,0,.8);});
    L.C.forEach((q,i)=>{const a=S.ab[i],x=X(q.x),y=X(q.y),ve=L.g[q.x-1+q.y*L.W],co=q.t?CP[q.c%3]:CK[q.c%4],w=ve?z:z*.34,h=ve?z*.62:z;if(a){c.fillStyle=co;c.globalAlpha=.35;c.fillRect(x-w/2,y+(ve?-z*.06:-z/2),w,ve?z*.12:h);c.globalAlpha=1;return;}c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x-w/2,y-h/2+z*.12,w,h);c.fillStyle=co;c.fillRect(x-w/2,y-h/2-z*.06,w,h);c.fillStyle='rgba(0,0,0,.25)';for(let j=1;j<4;j++)ve?c.fillRect(x-w/2+w*j/4-z*.02,y-h/2-z*.06,z*.04,h):c.fillRect(x-w/2,y-h/2-z*.06+h*j/4,w,z*.04);EM(q.t?'✋':'🔒',x,y-z*.05,z*.5);});
    for(const e of L.en){const q=EN(e,t);EM('💔',X(q.x),X(q.y)-z*.08+sin(n/200)*z*.05,z*.82,sin(n/260)*.15,q.s?1:.28);}
    if(!ga)for(const p of[...P].sort((a,b)=>a.y-b.y)){
      if(p.no)continue;const m=min(1,p.a),b=abs(sin(n/90))*m*z*.1;c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(X(p.x),X(p.y)+z*.26,z*.28,z*.12,0,0,7);c.fill();c.strokeStyle=CO[p.i];c.lineWidth=z*.05;c.globalAlpha=.9;c.stroke();c.globalAlpha=1;EM(par[p.i],X(p.x),X(p.y)-z*.2-b,z*.82,sin(n/90)*.12*m,p.in>0&&floor(n/90)%2?.35:1);
    }
    capa(C2);
    for(let i=PA.length;i--;){const p=PA[i];p.t-=dt;if(p.t<0){PA.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;EM(p.e,X(p.x),X(p.y),z*p.s,0,min(1,p.t/p.m*1.6));}
    c.imageSmoothingEnabled=true;c.drawImage(nb,o,o-z*.17,L.W*z,L.H*z);
    if(ga)abrazo(n,X,z);
    for(const i of[0,1]){const b=BU[i];if(!b||ga)continue;const q=(n-b.t)/1e3;if(q>2.6){BU[i]=null;continue;}const p=P[i],x=X(p.x),y=X(p.y)-z*.95;if(!loc&&i!==yo&&LZ[Math.round(p.x)+Math.round(p.y)*L.W]<.5)continue;c.fillStyle='rgba(255,255,255,.94)';c.beginPath();c.arc(x,y,z*.38,0,7);c.fill();EM(b.e,x,y,z*.5);}
    if(modo==='juego'&&!loc)for(const p of PT.values())if(!p.r)palo(p);if(loc)for(const p of PT.values())if(!p.r)palo(p);
  };
  const palo=p=>{c.setTransform(DR,0,0,DR,0,0);c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.arc(p.x,p.y,46,0,7);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(p.x+TA[p.i].x*40,p.y+TA[p.i].y*40,20,0,7);c.fill();};
  const abrazo=(n,X,z)=>{
    const q=(n-ga)/1e3,u=CL((q-.45)/1.5,0,1),e=u*u*(3-2*u),x=X(S.fx),y=X(S.fy),s=z*1.9,late=u>=1?1+max(0,sin((q-1.95)*9))*exp(-(q-1.95)*1.2)*.12:1;
    c.fillStyle='rgba(30,4,20,'+min(.5,q)+')';c.fillRect(x-W,y-HH,W*2,HH*2);
    if(u>=1)cora(x,y,s*late,(c.fillStyle='#ff4f8b',1),min(1,(q-1.95)*2.4));c.lineCap=c.lineJoin='round';if(e>0){c.strokeStyle='#ff8fbc';c.lineWidth=z*.3;cora(x,y,s*late,0,.35,e);c.strokeStyle='#fff';c.lineWidth=z*.09;cora(x,y,s*late,0,1,e);}
    const i0=CL(q/.45,0,1),a=PI*e;for(const p of S.P){const l=S.P[0].x<=S.P[1].x?p.i?1:-1:p.i?-1:1,hx=x+l*CX(a)*s,hy=y+CY(a)*s,k=u>=1?min(1,(q-1.95)*2.5):0,gx=x+l*z*.42,gy=y-z*.1;let px=X(p.x)+(hx-X(p.x))*i0,py=X(p.y)+(hy-X(p.y))*i0;px+=(gx-px)*k;py+=(gy-py)*k;EM(par[p.i],px,py,z*(.85+k*.15),k?-l*.12+sin(n/200)*.06:0);}
    if(q>1.9&&RN()<.35&&PA.length<60)PA.push({x:S.fx+(RN()-.5)*4,y:S.fy+1.5,e:['💕','💖','✨','🌹'][floor(RN()*4)],vx:(RN()-.5)*2,vy:-1.5-RN()*2.5,t:1.6,m:1.6,s:.35+RN()*.3});for(const p of PA)EM(p.e,X(p.x),X(p.y),z*p.s,0,min(1,p.t/p.m*1.6));
  };
  const cuadro=n=>{
    if(fin)return;id=requestAnimationFrame(cuadro);const dt=min(.1,(n-ul)/1e3||0),t=RD_T()/1e3,m=MD.lee(),P=S.P;ul=n;z1.n++;
    if(!ga){
      const ju=modo==='juego',ab=S.ab.join();for(const p of P)p.ox=p.x,p.oy=p.y;
      if(!ju){for(const p of P){const o=P[1-p.i],D=BF(L,Math.round(o.x),Math.round(o.y)),x=Math.round(p.x),y=Math.round(p.y),e=D[x+y*L.W];p.ix=p.iy=0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])if(D[x+u+(y+v)*L.W]===e-1&&e>0){p.ix=CL((x+u-p.x)*6,-.5,.5);p.iy=CL((y+v-p.y)*6,-.5,.5);break;}}}
      else if(me.classList.contains('on')&&!auto)for(const p of P)p.ix=p.iy=0;else lee(m);
      auto?.(S,t);
      const lc=!ju||loc?[1,1]:[yo===0,yo===1],k=max(1,Math.ceil(dt*60));let g=false;
      if(ju&&!loc&&!P[1-yo].no){const o=P[1-yo],q=min(1,dt*14);o.x+=(o.tx-o.x)*q;o.y+=(o.ty-o.y)*q;}
      for(let i=0;i<k&&!g;i++)g=S.paso(dt/k,t,lc);
      for(const p of P){const v=hypot(p.x-p.ox,p.y-p.oy)/max(dt,.004)/VE;p.a+=(min(1,v)-p.a)*min(1,dt*10);}
      if(ju&&S.ab.join()!==ab){SO.puerta(S.ab.filter(Boolean).length>ab.split(',').filter(x=>x==='true'||x==='1').length);}
      if(g){todos({k:'g',t:t0});gana();}
      const ck=Math.round(P[0].x)+','+Math.round(P[0].y)+','+Math.round(P[1].x)+','+Math.round(P[1].y);if(ju&&otro()&&ck!==dk){dk=ck;const D=BF(L,Math.round(P[0].x),Math.round(P[0].y)),v=D[Math.round(P[1].x)+Math.round(P[1].y)*L.W];if(v>=0)di=v;}
      if(ju&&otro()&&n>la){la=n+CL(260+di*26,300,1500);SO.lat(CL(.5-di*.008,.1,.5));if(di<8)vib(18);H.co.animate?.([{transform:'translateX(-50%) scale(1.13)'},{transform:'translateX(-50%) scale(1)'}],{duration:260});}
    }else if(n-ga>(modo==='juego'?nv===NT?8000:4600:3600)){if(modo!=='juego')demo();else if(solo||loc||jefe()){nivel(nv+1);todos(estado());}else if(n-ga>12000)ga=n-5000;}
    if(modo==='juego'&&!solo&&GE.size){if(n-tb>66){tb=n;manda();}if(jefe()&&n-te>3000&&!ga&&[...GE.values()].every(g=>g.y)){te=n;todos(estado());}}
    if(n-th>150){th=n;if(modo==='juego')hud();}dibuja(n,dt);
  };
  LO(document,'visibilitychange',()=>{SU();musica();});
  const z1={n:0,get S(){return S;},get L(){return L;},get nv(){return nv;},get yo(){return yo;},get ga(){return ga;},get modo(){return modo;},get R(){return R;},get sala(){return sala;},get fl(){return fl;},get di(){return di;},get par(){return par;},get t0(){return t0;},get au(){return au;},pr,GE,cam,VZ,juega,nivel,pide,mimo,flor,vuelve,menu,set auto(f){auto=f;}};
  await Promise.race([document.fonts?.load("40px 'Fluent Emoji Color'",'💞🐭').catch(()=>{}),new Promise(r=>setTimeout(r,4000))]);
  await quien();if(fin)return;demo();cg.remove();const an=String(window.__AN1||'').toUpperCase();if(RC.test(an))ini=an;menu(ini?'Toca Unirse para entrar a la sala '+ini:'');id=requestAnimationFrame(cuadro);return{fin:FI,z:z1};
}
