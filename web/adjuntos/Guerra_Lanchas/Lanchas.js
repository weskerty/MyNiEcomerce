import{MU1,TM,CL,SM,LP,AN,AZ,HA}from'./Mundo.js';
import{VI1,CO,MD1,MD2}from'./Vista.js';
import{SN1}from'./Sonido.js';
import{RD1,RD_C,RD_T}from'../../js/lib/Red.js';
import{VZ1}from'../../js/lib/Voz.js';
import{SL_N1}from'../../js/lib/Salas.js';
import{AM_T as LI,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'../../js/lib/Amigos.js';
import{MN1}from'../../js/lib/Mando.js';
import{CZ1}from'../../js/lib/Atras.js';
const{sin,cos,PI,abs,min,max,hypot,atan2,exp,random:RN}=Math;
const RC=/^[A-Z0-9]{4,8}$/,LG='https://patch.gg/rehan/sierra-water',MB=4,DT=1/60,DH=1200;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const NT={despejado:'☀️ Despejado',viento:'💨 Viento',atardecer:'🌅 Atardecer',lluvia:'🌧️ Lluvia',tormenta:'⛈️ Tormenta',nublado:'☁️ Nublado',noche:'🌙 Noche',temporal:'🌩️ Temporal, agua revuelta'};

export async function LN1(J){
  let fin=false,V=null,M,E=null,R=null,N=null,modo='menu',sala='',solo=false,yo=null,cap=null,id=0,ul=0,ac=0,tr=0,th=0,ta=0,rec={v:0,n:''},pf=null,qz=null,mz={n:0,s:0,t:0,f:0},cl='',ar=0,ag=0,ad=0,ay=-1,cir=0,az=null,ap='',eN=0;
  const DI={k:0,on:false,x:0,z:0,y:-20,yaw:0,v:0,hp:0,ca:0,mb:0,cd:0,pt:[]},B=new Map(),GE=new Map(),Q=[],BA=[],TO=new Map(),SO=SN1(),VZ=VZ1({ctx:()=>SO.salida,on:()=>micro()}),co={x:0,z:0,g:0,m:false,q:99},pt={},cam={x:0,y:9,z:0,ax:0,ay:1,az:0,fov:60};
  const T=()=>RD_T()/1e3,LO=(e,f,g,o)=>{e.addEventListener(f,g,o);LI0.push(()=>e.removeEventListener(f,g,o));},LI0=[];
  const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v);}catch(e){return null;}};

  J.replaceChildren();
  const cv=el('canvas','LN_C'),hu=el('div','LN_H'),me=el('div','LN_M'),cg=el('div','LN_K');
  cg.append(el('b','','🚤 Guerra de Lanchas'),el('span','LN_G','Cargando'));
  const cre=()=>{const p=el('p','LN_CR'),a=(t,u)=>{const x=el('a','',t);x.href=u;x.target='_blank';x.rel='noopener';return x;};p.append('Lancha, arboles, cielo, espuma y remolino de ',a('Sierra Water',LG),' por Rehan, con cambios. Codigo ',a('MIT y textos completos','/web/adjuntos/Guerra_Lanchas/LICENCIAS.txt'),', arte ',a('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),'. Tiranosaurio de ',a('Marcel Schanz','https://sketchfab.com/3d-models/tyrant-king-tyrannosaurus-6465a297fa784598adc49f6e0042d449'),' y Uzi de ',a('creationwasteland','https://sketchfab.com/3d-models/uzi-fde60adc8aff4c61b6a8bea1f9e0743f'),', simplificados y con cambios, ',a('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),'. Texturas ',a('Poly Haven','https://polyhaven.com/license'),' CC0. 3D con ',a('Three.js','https://threejs.org/'),'.');return p;};
  cg.append(cre());J.append(cv,hu,me,cg);
  const vd=document.getElementById('bg-video');vd?.pause();
  const FIN=()=>{
    if(fin)return;fin=true;vd?.play().catch(()=>{});cancelAnimationFrame(id);LI0.forEach(f=>f());
    VZ.fin();if(R)R.fin();SO.fin();if(V)V.fin();document.body.classList.remove('LN_ON');
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  };
  LO(document,'contentUnload',FIN,{once:true});
  const mob=matchMedia('(pointer:coarse)').matches,tope=mob?1:2;
  const man=LS('LN_Q'),n0=man!=null?+man:LS('perf')==='low'||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=2?0:LS('LN_A')!=null?min(tope,+LS('LN_A')):mob?0:1;
  const g2=cv.getContext('webgl2',{alpha:false,antialias:n0>0,powerPreference:'high-performance'});
  if(!g2){cg.replaceChildren(el('b','','Activa WebGL en tu navegador para jugar'));return FIN;}
  const md=await MD1();if(fin)return FIN;
  V=VI1(cv,g2,n0,md);
  const med=()=>{V.medida(J.clientWidth||innerWidth,J.clientHeight||innerHeight);};
  LO(window,'resize',med);med();

  const mundo=s=>{if(M&&M.sem===s)return;M=MU1(s);E=M.estado(T());V.mapa(M);mini();BA.length=0;TO.clear();for(let i=0;i<16;i++)BA.push({i,x:0,z:0,v:false,k:-1});cl='';};
  const bote=(k,o)=>{
    const b={id:k,x:0,z:0,y:0,vy:0,yaw:0,v:0,vx:0,vz:0,w:0,pi:0,ro:0,hp:100,fu:100,ca:0,cb:false,ag:false,rf:0,ci:0,cd:0,ba:0,inv:0,muerto:0,fuera:false,bot:/^b\d$/.test(k),mio:false,bf:[],of:null,vi:performance.now(),ul:null,f:0,go:0,...o};
    b.col=b.bot?'#7d868c':CO[k==='yo'?HA(R?.yo||'yo')%CO.length:HA(k)%CO.length];
    V.bote(b);B.set(k,b);b.et2=el('div','LN_N');b.en=el('span');b.eb=el('i');b.et2.append(b.en,b.eb);if(k!=='yo')hu.append(b.et2);return b;
  };
  const saca=k=>{const b=B.get(k);if(!b)return;V.quitar(b);b.et2.remove();B.delete(k);};
  const DN=()=>DI.g?'🦖 KP Saurio':'🦕 pilinSaurio';
  const nom=k=>k==='yo'?mn():k==='d0'?DN():/^b\d$/.test(k)?'🤖 Bot '+k[1]:GE.get(k)?.n||'Pirata '+(100+HA(k)%900);
  const mn=()=>pf?pf.n:'Pirata '+(100+HA(R?.yo||ap)%900);
  ap='p'+RN();
  const nace=b=>{const p=M.lugar(RN,[...B.values()].filter(o=>o!==b&&!o.muerto&&!o.fuera),E);Object.assign(b,{x:p.x,z:p.z,yaw:atan2(-p.x,-p.z),v:0,vx:0,vz:0,w:0,vy:0,hp:100,fu:100,ca:0,cb:false,ci:0,cd:0,ba:0,inv:3,muerto:0,ul:null});b.y=M.agua(p.x,p.z,E);};
  const vivos=()=>[...GE.entries()].filter(([,g])=>performance.now()-g.vi<3500);
  const jefe=()=>{
    if(modo==='menu'||!R||solo)return'yo';
    const l=vivos().map(([p,g])=>[p,g.q>0]);if(!document.hidden)l.push([R.yo,V.nivel>0]);
    if(!l.length)return'yo';l.sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1));return l[0][0]===R.yo?'yo':l[0][0];
  };
  let jf='yo';
  const bots=()=>{
    jf=jefe();const n=modo==='menu'?3:CL(MB-1-vivos().length,0,3);
    for(let i=1;i<=3;i++){
      const k='b'+i;let b=B.get(k);
      if(i>n){if(b&&(jf==='yo'||b.mio||performance.now()-b.vi>2500))saca(k);continue;}
      if(jf==='yo'){if(!b){b=bote(k);nace(b);}if(!b.mio){b.mio=true;b.fuera=false;b.bf.length=0;}}
      else if(b&&b.mio){b.mio=false;b.vi=performance.now();b.of=null;}
    }
  };

  const mini=()=>{
    const n=128,c=el('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=M.alt((i/n-.5)*2*TM,(j/n-.5)*2*TM),k=4*(i+j*n),q=a>2.4?[92,128,70]:a>0?[222,204,150]:a>-3?[70,140,150]:[24,62,84];d.data.set([...q,a>-3?255:190],k);}
    x.putImageData(d,0,0);mini.c=c;
  };

  const sale=(p,k)=>k&&R&&!solo?R.a(p,k):0;
  const todos=d=>{if(R&&!solo&&modo==='juego')R.todos(d);};
  const duel=b=>b.bot?jf:b.id;
  let vt=0;const vb=(m,f)=>{const n=performance.now();if(!f&&n<vt)return;vt=n+[].concat(m).reduce((a,b)=>a+b,0);navigator.vibrate?.(m);};
  const dano=(b,d,a)=>{
    if(b.muerto||b.inv>0)return;
    if(!b.mio){const o=duel(b);if(o!=='yo')sale(o,{k:'g',b:b.bot?b.id:0,d,a:a==='yo'?R.yo:a});return;}
    b.hp-=d;if(a)b.ul={a,t:performance.now()};b.go=1;
    if(b===yo){V.sacude(.25+d*.012);if(d>10)SO.golpe();vb(d>10?min(350,120+d*5):50,d>10);PA.vibra(d/25,min(300,60+d*8));}
    if(b.hp<=0)muere(b,a||(b.ul&&performance.now()-b.ul.t<10000?b.ul.a:null));
  };
  const LC=k=>R&&k===R.yo?'yo':k,GL=k=>k==='yo'&&R?R.yo:k;
  const muere=(b,a,x)=>{
    if(b.muerto)return;b.hp=0;b.muerto=performance.now();b.ba=0;if(b===yo)vb([300,80,450],1);
    todos({k:'m',v:GL(b.id),a:a?GL(a):0,x:x?1:0});cayo(b,a,x);
  };
  const cayo=(b,a,x)=>{
    if(!x)V.explota(b.x,b.y,b.z,1.7);else V.salpica(b.x,b.y+2,b.z,3);
    SO.boom(dis(b),1);if(cam.b===b.id||dis(b)<30)V.sacude(.9);
    const q=a&&B.get(a);if(q&&q.mio&&q!==b){q.ba++;if(q===yo){SO.punto();q.fu=min(100,q.fu+35);q.hp=min(100,q.hp+20);}}
    if(modo==='juego')nota(a&&a!==b.id?nom(a)+' destruyo a '+nom(b.id)+(q===yo&&q!==b?', +20 ❤️':''):x?'🌀 El remolino se trago a '+nom(b.id):nom(b.id)+' se hundio');
  };
  const dis=b=>hypot(b.x-cam.x,b.z-cam.z);

  const blanco=(b,yw,co0,al)=>{
    let m=null,k=co0;const f=o=>{if(o===b||o.muerto||o.fuera||o.inv>0)return;const d=hypot(o.x-b.x,o.z-b.z);if(d>al)return;const a=abs(AN(atan2(o.x-b.x,o.z-b.z)-yw));if(a<k+3/max(d,4)){k=a;m=o;}};B.forEach(f);if(DI.on)f(DI);return m;
  };
  const metra=(b)=>{
    let a=b.yaw+(b.ay||0),p=(b.ap||0)+.006;
    const x=b.x+sin(b.yaw)*2.75+sin(a)*2,z=b.z+cos(b.yaw)*2.75+cos(a)*2,y=b.y+1.4+p*2,o=b.bot?blanco(b,a,.07,130-60*E.c.k):null,di=.01+.02*E.c.s+(b.bot?.035:0),s=sin(a),c=cos(a);
    if(o){const d=hypot(o.x-x,o.z-z),t=d/95;a=atan2(o.x+(o.vx||0)*t-x,o.z+(o.vz||0)*t-z);p=atan2(o.y+.9-y,d);}
    a+=(RN()-.5)*2*di;p+=(RN()-.5)*di;
    Q.push({x,y,z,vx:sin(a)*cos(p)*95+b.vx,vy:sin(p)*95,vz:cos(a)*cos(p)*95+b.vz,t:1.25,a:b.id,d:b.bot?1.6:3,mia:b.mio});
    V.chispa(x+s,y,z+c,b.vx,0,b.vz,.06,.9,[3,2,.6]);SO.tiro(dis(b));
  };
  const canon=(b,l,r)=>{
    const yw=b.yaw+l*PI/2,s=sin(yw),c=cos(yw),fx=sin(b.yaw)*-3.05,fz=cos(b.yaw)*-3.05;
    let q=r;
    if(!q){
      const x=b.x+s*2+fx,z=b.z+c*2+fz,y=b.y+1.4,v=46,g=AN(MI.a-yw);let a=yw,e=.12;if(b===yo&&abs(g)<.75){a=yw+CL(g,-.3,.3);const d=hypot(MI.x-x,MI.z-z);e=.5*Math.asin(min(.98,9.8*d/(v*v)))+(MI.h-y)/max(d,6);}const o=b.bot?blanco(b,a,.12,95-35*E.c.k):null;if(o){const d=hypot(o.x-x,o.z-z),t=d/v;a=atan2(o.x+(o.vx||0)*t-x,o.z+(o.vz||0)*t-z);const h=min(.99,9.8*hypot(o.x+(o.vx||0)*t-x,o.z+(o.vz||0)*t-z)/(v*v));e=.5*Math.asin(h)+(o.y+1-y)/d;}
      a+=(RN()-.5)*(.03+.05*E.c.s+(b.bot?.09:0));
      q=[x,y,z,sin(a)*cos(e)*v,sin(e)*v,cos(a)*cos(e)*v].map(n=>+n.toFixed(2));
      todos({k:'c',b:GL(b.id),q});b[l>0?'ci':'cd']=4;b.ro+=l*.16;b.vx-=s*2.2;b.vz-=c*2.2;
    }
    Q.push({x:q[0],y:q[1],z:q[2],vx:q[3],vy:q[4],vz:q[5],t:4,a:b.id,d:b.bot?20:40,k:1,mia:b.mio});
    for(let i=0;i<9;i++)V.chispa(q[0],q[1],q[2],q[3]*.12+RN()*2-1,RN()*2,q[5]*.12+RN()*2-1,.7+RN()*.6,1.1+RN(),[.75,.75,.75],.6,-.5,1.8);
    V.chispa(q[0],q[1],q[2],0,0,0,.09,2.6,[3,1.9,.6]);SO.canon(dis(b));if(b===yo)V.sacude(.4);
  };
  const estalla=(f,a)=>{
    f.v=false;TO.set(f.i,f.k);const y=M.agua(f.x,f.z,E);V.explota(f.x,y,f.z,2.3);V.salpica(f.x,y+.5,f.z,4);SO.boom(hypot(f.x-cam.x,f.z-cam.z),1.15);if(hypot(f.x-cam.x,f.z-cam.z)<45)V.sacude(.8);
    if(!a)return;todos({k:'b',i:f.i,n:f.k,x:1});
    for(const b of[...B.values()]){const d=hypot(b.x-f.x,b.z-f.z);if(d<15&&!b.fuera)dano(b,60*(1-d/17),a);}
  };
  const balas=()=>{
    for(let i=Q.length-1;i>=0;i--){
      const q=Q[i];q.t-=DT;if(q.k)q.vy-=9.8*DT;q.x+=q.vx*DT;q.y+=q.vy*DT;q.z+=q.vz*DT;let f=q.t<=0;
      if(!f)for(const b of B.values()){
        if(b.id===q.a||b.muerto||b.fuera)continue;const dx=q.x-b.x,dz=q.z-b.z;if(dx*dx+dz*dz>34)continue;
        const s=sin(b.yaw),c=cos(b.yaw),dy=q.y-b.y;
        if(abs(dx*c-dz*s)<1.9&&abs(dx*s+dz*c)<5.1&&dy>-.6&&dy<3.5){f=true;if(q.k){V.explota(q.x,q.y,q.z,.7);SO.boom(dis(b),.5);}else V.chispa(q.x,q.y,q.z,RN()*4-2,2,RN()*4-2,.25,.5,[3,2,.8]);if(q.mia)dano(b,q.d,q.a);if(b.id===q.a)break;if(q.a==='yo'&&!b.inv)az=performance.now();break;}
      }
      if(!f&&q.a!=='d0'&&DI.on&&!DI.muerto)for(const o of DI.pt)if(hypot(o[0]-q.x,o[1]-q.y,o[2]-q.z)<o[3]){f=true;if(q.k){V.explota(q.x,q.y,q.z,.6);SO.boom(hypot(q.x-cam.x,q.z-cam.z),.5);}else for(let i=0;i<3;i++)V.chispa(q.x,q.y,q.z,RN()*5-2.5,1+RN()*3,RN()*5-2.5,.4,.45,[.3,.02,.02],.9);if(q.mia)hiere(q.d,q.a);if(q.a==='yo')az=performance.now();break;}
      if(!f)for(const o of BA)if(o.v&&hypot(o.x-q.x,o.z-q.z)<1.7&&q.y<M.agua(o.x,o.z,E)+1.9){f=true;if(q.mia){if(q.a==='yo')az=performance.now();estalla(o,q.a);}break;}
      if(!f){
        const a=M.alt(q.x,q.z);
        if(a>q.y){f=true;q.k?V.explota(q.x,q.y,q.z,.5):V.chispa(q.x,q.y,q.z,0,2,0,.4,.7,[.6,.5,.35],.7);}
        else if(q.y<8&&M.agua(q.x,q.z,E)>q.y){f=true;V.salpica(q.x,q.y+.2,q.z,q.k?2.2:.35);if(q.k&&q.mia)B.forEach(b=>{if(b.id!==q.a&&hypot(b.x-q.x,b.z-q.z)<5.5)dano(b,q.d*.35,q.a);});}
      }
      if(f)Q.splice(i,1);
    }
  };

  const paso=(b,c)=>{
    const d=DT;b.inv=max(0,b.inv-d);b.ci=max(0,b.ci-d);b.cd=max(0,b.cd-d);b.go=max(0,b.go-d*4);
    const tu=c.t&&!b.ag&&b.fu>0&&c.g>=0;
    b.fu=tu?b.fu-21*d:min(100,b.fu+3.2*d);if(b.fu<=0){b.fu=0;b.ag=true;}if(b.fu>12)b.ag=false;
    const g=tu?1:c.g,ob=g>0?(tu?23:13)*g:g<0?5.5*g:0;b.v+=(ob-b.v)*(1-exp(-(tu?1.5:g>0?.95:g<0?1.7:.45)*d));
    const w=c.s*(.3+1.05*SM(0,6,abs(b.v)))*(1-.3*SM(13,23,b.v))*(b.v<-.6?-1:1);b.w+=(w-b.w)*(1-exp(-4.5*d));
    M.corr(b.x,b.z,E,co);b.yaw=AN(b.yaw+(b.w+co.g)*d);
    const s=sin(b.yaw),k=cos(b.yaw),r=1-exp(-3*d);b.vx+=(s*b.v-b.vx)*r;b.vz+=(k*b.v-b.vz)*r;
    b.x+=(b.vx+co.x)*d;b.z+=(b.vz+co.z)*d;
    for(const[o,l]of[[4.4,0],[-4,0],[1,1.4],[1,-1.4]]){
      const x=b.x+s*o+k*l,z=b.z+k*o-s*l,a=M.alt(x,z);if(a<-.55)continue;
      let nx=M.alt(x-2,z)-M.alt(x+2,z),nz=M.alt(x,z-2)-M.alt(x,z+2);const n=hypot(nx,nz)||1;nx/=n;nz/=n;
      const im=-(b.vx*nx+b.vz*nz),p=min(.6,(a+.55)*.7+.02);b.x+=nx*p;b.z+=nz*p;
      if(im>0){b.vx+=nx*im*1.25;b.vz+=nz*im*1.25;b.v*=1-min(.5,im*.045);if(im>7&&!(b.ch>performance.now())){b.ch=performance.now()+700;dano(b,(im-5)*1.5,null);if(b===yo)SO.golpe();}}
    }
    B.forEach(o=>{if(o===b||o.muerto||o.fuera)return;const x=b.x-o.x,z=b.z-o.z,n=hypot(x,z);if(n<4.6&&n>.01){const p=(4.6-n)*(o.mio?.25:.5);b.x+=x/n*p;b.z+=z/n*p;b.v*=.985;}});
    if(DI.on&&!DI.muerto&&!DI.fuera)for(const o of DI.pt)if(o[4]){const x=b.x-o[0],z=b.z-o[2],n=hypot(x,z),r=o[3]+1.8;if(n<r&&n>.01){b.x+=x/n*(r-n)*.4;b.z+=z/n*(r-n)*.4;b.v*=.97;}}
    for(const f of BA)if(f.v&&hypot(f.x-b.x,f.z-b.z)<4.6){f.v=false;TO.set(f.i,f.k);b.fu=min(100,b.fu+55);b.hp=min(100,b.hp+12);todos({k:'b',i:f.i,n:f.k});V.salpica(f.x,b.y+.5,f.z,1);if(b===yo)SO.junta();}
    if(co.m)return muere(b,b.ul&&performance.now()-b.ul.t<10000?b.ul.a:null,1);
    b.tu=tu;b.fi=false;
    if(c.f&&!b.cb&&b.inv<=0){b.fi=true;b.rf-=d;if(b.rf<=0){b.rf+=.1;metra(b);b.ca+=2.9;if(b.ca>=100)b.cb=true;}}else{b.rf=0;b.ca=max(0,b.ca-27*d);if(b.ca<35)b.cb=false;}
    if(b.bot){const o=b.c?.m,a=o?AN(atan2(o.x-b.x,o.z-b.z)-b.yaw):0;b.ay=(b.ay||0)+(CL(a,-1.25,1.25)*(abs(a)<1.5)-(b.ay||0))*.08;b.ap=0;}
    if(b.inv<=0){if(c.i&&b.ci<=0)canon(b,1);if(c.d&&b.cd<=0)canon(b,-1);}
  };
  const flota=(b,d)=>{
    const s=sin(b.yaw),c=cos(b.yaw),p=M.agua(b.x+s*3.8,b.z+c*3.8,E),t=M.agua(b.x-s*3.8,b.z-c*3.8,E),i=M.agua(b.x+c*1.4,b.z-s*1.4,E),k=M.agua(b.x-c*1.4,b.z+s*1.4,E),h=(p+t+i+k)/4,l=max(h,M.alt(b.x,b.z)+.2);
    if(abs(b.y-l)>9){b.y=l;b.vy=0;}
    const ai=b.y>l+.5;b.vy+=(ai?-15:(l-b.y)*42-b.vy*8)*d;b.y+=b.vy*d;
    if(ai)b.ai=true;else if(b.ai){b.ai=false;if(b.vy<-3){V.salpica(b.x+s*3,l+.3,b.z+c*3,2);if(b===yo)V.sacude(.3);}}
    const f=1-exp(-(ai?1.2:7)*d);b.pi+=(CL(atan2(t-p,7.6),-.7,.7)-.055*CL(b.v/12,0,1.8)-b.pi)*f;b.ro+=(CL(atan2(i-k,2.8)*.75,-.6,.6)-b.w*.2-b.ro)*f;
  };
  const listo=(b,dt)=>{
    const v=abs(b.v);if(b.muerto||b.fuera)return;
    if(v>6&&!b.ai&&RN()<v*.05*(V.nivel?1:.5)){const s=sin(b.yaw),c=cos(b.yaw),l=RN()<.5?1:-1;V.chispa(b.x+s*3.3+c*l*.9,b.y+.3,b.z+c*3.3-s*l*.9,c*l*(2+RN()*2)+s*v*.4,2+RN()*2,-s*l*(2+RN()*2)+c*v*.4,.55,.55+RN()*.5,[.88,.95,1],.6);}
    if(b.tu&&RN()<.7){const s=sin(b.yaw),c=cos(b.yaw);V.chispa(b.x-s*4.8,b.y+.7,b.z-c*4.8,-s*4,1,-c*4,.3,.9,[3,1.4,.3],.9,0);}
    if(b.hp<45&&RN()<.25)V.chispa(b.x,b.y+2.2,b.z,RN()-.5,2.5,RN()-.5,1.3,.9,b.hp<20?[.06,.06,.07]:[.35,.35,.36],.6,-1,2);
  };

  const piensa=b=>{
    const c=b.c||(b.c={g:.8,s:0,t:false,f:false,i:false,d:false,n:0});c.f=c.i=c.d=false;
    let m=null,n=230;B.forEach(o=>{if(o===b||o.muerto||o.fuera||o.inv>0)return;const d=hypot(o.x-b.x,o.z-b.z)*(o.bot?1.6:1);if(d<n){n=d;m=o;}});if(DI.on&&!DI.muerto&&!DI.fuera&&hypot(DI.x-b.x,DI.z-b.z)<min(n,130))m=DI;
    if(!b.pu||hypot(b.pu.x-b.x,b.pu.z-b.z)<22||RN()<.0012)b.pu=M.lugar(RN,[],E);
    c.m=null;let ob=m||b.pu,a=AN(atan2(ob.x-b.x,ob.z-b.z)-b.yaw),d=hypot(ob.x-b.x,ob.z-b.z);c.g=1;c.t=false;
    if(m){
      c.m=m;if(d<95&&abs(AN(a-(b.ay||0)))<.09)c.f=(performance.now()/1000+b.id.charCodeAt(1)*3)%3.4<1.7;
      const l=AN(a-PI/2),r=AN(a+PI/2);if(d<60){if(abs(l)<.14)c.i=RN()<.05;if(abs(r)<.14)c.d=RN()<.05;}
      if(d<34)a=AN(a+(a>0?-1:1)*1.35);else if(d>130)c.t=b.fu>70;
    }
    const E1=E.r;if(E1.f>0||E1.av){const x=b.x-E1.x,z=b.z-E1.z,q=hypot(x,z);if(q<92){a=AN(atan2(x,z)-b.yaw);c.t=q<65;c.g=1;}}
    const S=(k,l)=>{const w=b.yaw+k;return M.alt(b.x+sin(w)*l,b.z+cos(w)*l)>-1.6;};
    const le=S(.5,17)||S(.28,30),ri=S(-.5,17)||S(-.28,30);
    if(S(0,13)||S(0,26)||le||ri){if(S(0,13)){c.g=.25;}if(!c.gi||performance.now()>c.gt){c.gi=le&&!ri?-1:ri&&!le?1:S(.9,20)?-1:1;c.gt=performance.now()+900;}a=c.gi*1.5;c.t=false;}
    if(abs(b.v)<1&&c.g>0){c.n+=DT;if(c.n>1.6)c.re=performance.now()+1500;}else c.n=0;
    if(c.re>performance.now()){c.g=-1;c.s=-(c.gi||1);return c;}
    c.s=CL(a*2,-1,1);return c;
  };

  const hiere=(d,a)=>{if(jf!=='yo')return sale(jf,{k:'h',d});if(!DI.on||DI.muerto)return;DI.hp-=d;if(DI.hp<=0){todos({k:'x',a:GL(a)});vence(a);}};
  const vence=a=>{
    if(DI.muerto)return;DI.hp=0;DI.muerto=performance.now();DI.mb=0;SO.rugido(dis(DI));V.salpica(DI.x,DI.y+2,DI.z,6);
    const q=B.get(a);if(q&&q.mio){q.ba+=3;q.hp=q.fu=100;if(q===yo)SO.punto();}if(modo==='juego')nota(nom(a)+' vencio al '+DN()+', +3');
  };
  let bo=0;const bocina=()=>{const n=performance.now();if(modo!=='juego'||!yo||yo.muerto||n-bo<1000)return;bo=n;todos({k:'z'});SO.bocina(0);};
  const muerde=()=>{DI.mb=.001;DI.mk=1;DI.ab=0;SO.rugido(dis(DI));};
  const rafaga=dt=>{
    if(!DI.ma||DI.muerto)return;
    const a=DI.yaw+DI.ca,o=DI.fi?blanco(DI,a,.4,75):null,k=1-exp(-9*dt);let w=a,p=DI.fi?-.08:-.35;
    if(o){const[x,y,z]=DI.ma[0].map((v,i)=>(v+DI.ma[1][i])/2),d=max(3,hypot(o.x-x,o.z-z)),t=d/85;w=atan2(o.x+(o.vx||0)*t-x,o.z+(o.vz||0)*t-z);p=atan2(o.y+1.2-y,d);}
    DI.ay+=(DI.ca+CL(AN(w-a),-.35,.35)-DI.ay)*k;DI.ap+=(p-DI.ap)*k;DI.al+=((DI.fi?1:0)-DI.al)*k;
    if(!DI.fi){DI.rf=.12;return;}DI.rf-=dt;w=DI.yaw+DI.ay;p=DI.ap;
    while(DI.rf<=0){DI.rf+=.075;const i=DI.mi=1-(DI.mi||0),[x,y,z]=DI.ma[i],b=w+(RN()-.5)*.09,e=p+(RN()-.5)*.05,s=sin(b),c=cos(b);Q.push({x,y,z,vx:s*cos(e)*85,vy:sin(e)*85,vz:c*cos(e)*85,t:1.1,a:'d0',d:1.4,mia:jf==='yo'});V.chispa(x+s*.4,y,z+c*.4,0,0,0,.06,1.3,[3,2,.6]);SO.tiro(hypot(x-cam.x,z-cam.z));}
  };
  const caza=d=>{
    let m=null,n=DI.g?150:240;B.forEach(o=>{if(o.muerto||o.fuera||o.inv>0)return;const e=hypot(o.x-DI.x,o.z-DI.z)-(o.id===DI.ob?12:0);if(e<n){n=e;m=o;}});
    DI.ob=m&&m.id;if(m)n=hypot(m.x-DI.x,m.z-DI.z);else if(!DI.pu||hypot(DI.pu.x-DI.x,DI.pu.z-DI.z)<25)DI.pu=M.lugar(RN,[],E);
    const o=m||DI.pu,a=atan2(o.x-DI.x,o.z-DI.z),l=(w,r)=>M.alt(DI.x+sin(w)*r,DI.z+cos(w)*r)<-3.4,ld=(x,y)=>abs(x)>2.2&&x*y<0?-x:x,cm=DI.g?.95:1.35;let w=a;
    for(const k of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.6,-2.6])if(l(a+k,8)&&l(a+k,16)&&l(a+k,25)){w=a+k;break;}
    const g=ld(AN(w-DI.yaw),DI.gv),r=ld(AN(a-DI.yaw),DI.ca);DI.gv+=(CL(g*1.8,-1.15,1.15)-DI.gv)*(1-exp(-4*d));DI.yaw=AN(DI.yaw+DI.gv*d);
    const sa=DI.mb>.4&&DI.mb<.68&&!DI.ab&&n>9;let v=(m?CL((n-10)*2.2,2,14):5)*max(.25,cos(g));if(sa)v=12;else if(DI.mb)v*=.6;if(DI.fs===1||DI.fs===2)v=m?(n<8.5?(n-8.5)*2.5:min(21,(n-8.5)*2.5+1)*max(.3,cos(g))):6;else if(DI.fs===3)v=2;if(!l(DI.yaw,13))v=min(v,2);DI.v+=(v-DI.v)*(1-exp(-(sa||DI.fs?4:1.6)*d));
    const x=DI.x+sin(DI.yaw)*DI.v*d,z=DI.z+cos(DI.yaw)*DI.v*d;if(M.alt(x,z)<-2.6||M.alt(x,z)<M.alt(DI.x,DI.z)){DI.x=x;DI.z=z;}
    DI.ca+=CL((CL(m?r:0,-cm,cm)-DI.ca)*4,-2,2)*(DI.mb>.5?.3:1)*d;DI.cd-=d;const ve=m&&abs(AN(a-DI.yaw-DI.ca))<.35;
    if(!DI.g){DI.ft+=d;DI.tb-=d;const f=x=>{DI.fs=x;DI.ft=0;};if(!DI.fs){if(m&&!DI.mb&&E.d.f>.9&&E.d.u<130&&(DI.tb<=0||n>45&&DI.tb<9))f(1);}else if(DI.fs===1){if(!m&&DI.ft>3||DI.ft>14){f(0);DI.tb=12;}else if(n>6&&n<11&&DI.hu>.9&&ve)f(2);}else if(DI.fs===2){if(!m||n>18)f(1);else if(DI.ft>.9){f(3);DI.cd=0;muerde();DI.mb=.3;}}else if(DI.ft>1.5){f(0);DI.tb=16+RN()*8;}}
    if(DI.g){DI.rt-=d;if(DI.fi){if(DI.rt<=0||n>70||DI.mb||!ve){DI.fi=false;DI.rt=DI.rt>.9?.5:2;}}else if(DI.rt<=0&&DI.ma&&!DI.mb&&n<60&&ve&&E.d.f>.9){let u=1;for(let i=1;i<8&&u;i++)if(M.alt(LP(DI.x,m.x,i/8),LP(DI.z,m.z,i/8))>2.5)u=0;if(u){DI.fi=true;DI.rt=1.5;}else DI.rt=.4;}}
    if(ve&&!DI.fs&&!DI.mb&&DI.cd<=0&&n<18&&E.d.f>.9)muerde();
    if(DI.mb&&DI.mb<.5&&(!m||n>23||abs(r)>cm+.6))DI.ab=1;
    if(DI.mb&&!DI.ab&&DI.mb<.66&&DI.mb+d>=.66){const w=DI.yaw+DI.ca,k=CL(n,7,15),x=DI.x+sin(w)*k,z=DI.z+cos(w)*k;V.salpica(x,M.agua(x,z,E)+.5,z,3);for(const b of[...B.values()])if(!b.fuera&&hypot(b.x-x,b.z-z)<6.5)dano(b,36,'d0');}
  };
  const dino=dt=>{
    const e=E.d,n=performance.now();if(DI.k!==e.k){DI.k=e.k;if(e.k)Object.assign(DI,{g:e.g,fi:false,rt:1,ay:0,ap:-.35,al:0,rf:.12,gv:0,gi:0,mk:1,ab:0,ob:null,fs:0,ft:0,tb:8,hu:0,sb:0,fuera:false,av:0,x:e.x,z:e.z,yaw:e.a,y:-20,v:0,vx:0,vz:0,hp:DH,ca:0,mb:0,cd:2,mu:0,muerto:0,re:null,pu:null});}
    DI.on=!!e.k&&e.f>0&&(!DI.muerto||n-DI.muerto<7000);if(!DI.on)return V.dino(DI,n/1000);
    const ox=DI.x,oz=DI.z,oy=DI.yaw;
    if(DI.muerto)DI.mu=min(1,(n-DI.muerto)/2500);
    else{
      if(jf==='yo')caza(dt);
      else if(DI.re){const r=DI.re,f=min(.4,(n-r.t)/1e3),k=1-exp(-8*dt),x=r.x+sin(r.a)*r.v*f,z=r.z+cos(r.a)*r.v*f;if(hypot(x-DI.x,z-DI.z)>30){DI.x=x;DI.z=z;}DI.x+=(x-DI.x)*k;DI.z+=(z-DI.z)*k;DI.yaw=AN(DI.yaw+AN(r.a-DI.yaw)*k);DI.v+=(r.v-DI.v)*k;DI.ca+=(r.c-DI.ca)*k;}
      if(DI.ab){DI.mk-=dt*3;if(DI.mk<=0){DI.mb=DI.ab=0;DI.cd=.6;}}else if(DI.mb){DI.mb+=dt;if(DI.mb>1.4){DI.mb=0;DI.cd=1.8;}}
    }
    const su=!DI.muerto&&(DI.fs===1||DI.fs===2);DI.hu+=(su?1:0)-DI.hu>0?min(dt/1.3,1-DI.hu):-min(dt*(DI.fs===3?3.2:.8),DI.hu);DI.fuera=DI.hu>.5;DI.sb+=((DI.fs===3&&DI.mb<.52&&!DI.muerto?.7:su&&DI.hu<.9?-.3:0)-DI.sb)*(1-exp(-(DI.fs===3?10:3)*dt));
    if(DI.fs===2&&yo&&!yo.muerto&&hypot(yo.x-DI.x,yo.z-DI.z)<13&&n-DI.av>4000){DI.av=n;aviso('🦕 Esta abajo tuyo, move',1500);SO.alarma();PA.vibra(.6,500);}
    if(DI.fs===2||DI.fs===3&&DI.hu>.1){const k=DI.fs===3?3:1,a=RN()*6.3,q=RN()*4;for(let i=0;i<k;i++)V.salpica(DI.x+sin(DI.yaw)*6+sin(a+i)*q,M.agua(DI.x,DI.z,E)+.2,DI.z+cos(DI.yaw)*6+cos(a+i)*q,k>1?2:.35);}
    rafaga(dt);
    const s=max(dt,.001);DI.gi+=(CL(AN(DI.yaw-oy)/s,-1.5,1.5)-DI.gi)*(1-exp(-4*dt));DI.vx=LP(DI.vx,(DI.x-ox)/s,.2);DI.vz=LP(DI.vz,(DI.z-oz)/s,.2);
    const y=M.agua(DI.x,DI.z,E)*.8-.65-15*(1-e.f)-DI.hu*9+DI.sb*2-(DI.muerto?((n-DI.muerto)/1e3)**2*.35:0);DI.y=e.f<1||DI.muerto||abs(y-DI.y)>8?y:LP(DI.y,y,1-exp(-(DI.fs?9:3)*dt));
    if(e.f>.15&&e.f<.95&&RN()<.6)V.salpica(DI.x+RN()*8-4,M.agua(DI.x,DI.z,E)+.4,DI.z+RN()*8-4,1.6);
    if(DI.v>4&&!DI.fuera&&RN()<.4){const k=RN()<.5?1:-1,a=sin(DI.yaw),c=cos(DI.yaw);V.chispa(DI.x+a*3+c*k*2,DI.y+.9,DI.z+c*3-a*k*2,c*k*3,2.5,-a*k*3,.6,1,[.88,.95,1],.6);}
    V.dino(DI,n/1000);
  };

  const TE=new Set(),TA={x:0,y:0,f:0,i:0,d:0,t:0},RT={f:0,t:0},CT={},PU={},MI={y:0,p:0,t:0,l:0,x:0,z:0,h:0,d:60};
  let PM=null;const PA=MN1({menu:()=>modo==='juego'&&!me.classList.contains('on')?null:me.firstElementChild,
    pulsa:i=>{if(i===11)bocina();else if(i===9)opciones();else if(i===8)jugadores();else if(i===3)voz();},
    conecta:o=>{if(modo==='juego')aviso(o?'🎮 Mando conectado: R2 acelera, L2 retrocede, X dispara, L1 y R1 canones, O turbo, R3 bocina':'🎮 Mando desconectado',5000);else nota(o?'🎮 Mando conectado':'🎮 Mando desconectado');}});
  const PB=i=>PM?.b[i]||0,ctl=()=>{const k=(...a)=>a.some(x=>TE.has(x))?1:0;
    CT.g=CL(k('KeyW','ArrowUp')-k('KeyS','ArrowDown')+TA.y+PB(7)-PB(6),-1,1);CT.s=CL(k('KeyA','ArrowLeft')-k('KeyD','ArrowRight')-TA.x-(PM?.x||0),-1,1);
    const f=k('Space')||TA.f||RT.f||PB(0)>.5,i=k('KeyQ')||TA.i||PB(4)>.5,d=k('KeyE')||TA.d||PB(5)>.5;
    CT.i=i&&!PU.i;CT.d=d&&!PU.d;CT.f=f&&!MI.l;CT.h=f||i||d;PU.i=i;PU.d=d;CT.t=k('ShiftLeft','ShiftRight')||TA.t||RT.t||PB(1)>.5;return CT;};
  const gira=(x,y,s)=>{MI.y=AN(MI.y-x*s);MI.p=CL(MI.p-y*s*.8,-.55,.42);MI.t=performance.now();},AT=()=>document.pointerLockElement===cv,SU=()=>{if(AT())document.exitPointerLock();RT.f=RT.t=0;};
  const agarra=()=>{if(mob||!cv.requestPointerLock)return;try{cv.requestPointerLock()?.catch?.(()=>{});}catch(e){}};
  LO(J,'contextmenu',e=>e.preventDefault());
  LO(cv,'pointerdown',e=>{
    if(modo!=='juego')return;
    if(e.pointerType==='mouse'){e.preventDefault();H.in?.blur();if(!AT()){agarra();if(!RT.n)return;}if(e.button===0)RT.f=1;else if(e.button===2)RT.t=1;return;}
    RT.id=e.pointerId;RT.x=e.clientX;RT.y=e.clientY;cv.setPointerCapture(e.pointerId);
  });
  LO(document,'mousedown',e=>{if(!AT()||modo!=='juego')return;if(e.button===0)RT.f=1;else if(e.button===2)RT.t=1;});
  LO(document,'mouseup',e=>{if(e.button===0)RT.f=0;else if(e.button===2)RT.t=0;});
  LO(document,'mousemove',e=>{if(!(e.buttons&1))RT.f=0;if(!(e.buttons&2))RT.t=0;if(modo==='juego'&&(AT()||RT.n)&&hypot(e.movementX,e.movementY)<400)gira(e.movementX,e.movementY,.0024);});
  LO(document,'pointerlockerror',()=>{RT.n=1;});
  LO(document,'pointerlockchange',()=>{if(AT())RT.n=0;else{RT.f=RT.t=0;if(modo==='juego'&&!me.classList.contains('on'))aviso('Clic para apuntar con el raton',2500);}});
  LO(cv,'pointermove',e=>{if(e.pointerId===RT.id&&e.pointerType!=='mouse'){gira(e.clientX-RT.x,e.clientY-RT.y,.0062);RT.x=e.clientX;RT.y=e.clientY;}});
  for(const f of['pointerup','pointercancel'])LO(cv,f,e=>{if(e.pointerId===RT.id)RT.id=null;});
  const TK=['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'];
  LO(window,'keydown',e=>{
    if(modo!=='juego'||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey)return;
    if(e.code==='Enter'){e.preventDefault();return charla();}
    if(e.code==='KeyM'&&!e.repeat)return voz();
    if(e.code==='KeyB'&&!e.repeat)return bocina();
    if(TK.includes(e.code)){e.preventDefault();TE.add(e.code);}
  });
  LO(window,'keyup',e=>TE.delete(e.code));LO(window,'blur',()=>{TE.clear();RT.f=RT.t=0;Object.assign(TA,{x:0,y:0,f:0,i:0,d:0,t:0});});
  LO(document,'visibilitychange',()=>{TE.clear();ul=0;mz.f=mz.s=0;SO.pausa(document.hidden);});

  const H={rec:el('div','LN_RE'),ra:el('div','LN_RA'),no:el('div','LN_NO'),av:el('div','LN_AV'),mi:el('canvas','LN_MI'),ba:el('div','LN_BA'),cl:el('div','LN_CL'),mu:el('div','LN_MU'),pu:el('div','LN_PU'),mr:el('div','LN_MR')};
  H.mi.width=H.mi.height=128;
  const BR=(t,n,c)=>{const d=el('div','LN_BR '+c),p=el('div','LN_PI'),i=el('i'),s=el('span','',t);d.title=n;p.append(el('u'),i);d.append(s,p);H.ba.append(d);return d;},BV=(d,v)=>d.style.setProperty('--v',v.toFixed(3));
  const FC=(t,n)=>{const d=el('span','LN_FC',t);d.title=n;H.ba.append(d);return d;},ca=(e,t,c)=>{t=c?'❌':t;if(e.textContent!==t)e.textContent=t;};
  H.ci=FC('◀️','Canon izquierdo (Q)');H.vi=BR('❤️','Vida','v');H.fu=BR('⚡','Turbo','f');H.ca=BR('🔥','Calor de la metralla','c');H.cd=FC('▶️','Canon derecho (E)');
  const bm=el('button','LN_B LN_BM','☰'),bc=el('button','LN_B LN_BC','💬'),bv=el('button','LN_B LN_BV no','🎤'),bj=el('button','LN_B LN_BJ','🧑');bj.setAttribute('aria-label','Jugadores');bm.setAttribute('aria-label','Menu');bc.setAttribute('aria-label','Chat');
  hu.append(H.rec,H.cl,H.ra,H.no,H.av,H.mi,H.ba,H.pu,H.mu,H.mr,bm,bc,bv,bj);
  const micro=()=>{bv.classList.toggle('no',!VZ.on);bv.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');},habla=async()=>{if(await VZ.abre()===false&&modo==='juego')aviso('Sin permiso de microfono, igual escuchas a los demas',4000);};micro();
  const voz=()=>VZ.on?VZ.calla():habla();
  const voces=()=>{for(const p of GE.keys()){const b=B.get(p);if(b&&!b.fuera)VZ.lugar(p,b.x-yo.x,b.z-yo.z,cam.w+MI.y);else VZ.lejos(p);if(b)b.vo=VZ.habla(p);}bv.classList.toggle('ha',VZ.on&&VZ.habla());};
  bv.onclick=voz;bj.onclick=()=>jugadores();bm.onclick=()=>opciones();bc.onclick=()=>charla();
  const pal=el('div','LN_PA'),nub=el('i');pal.append(nub);const bts=el('div','LN_BT');hu.append(pal,bts);
  const BO={};
  for(const[k,t,n]of[['i','💣◀','Canon izquierdo'],['f','🔥','Metralla'],['d','▶💣','Canon derecho'],['t','⚡','Turbo']]){
    const b=el('button','LN_B LN_T'+k,t);b.setAttribute('aria-label',n);BO[k]=b;bts.append(b);
    const y=e=>{e.preventDefault();TA[k]=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId);}catch(x){}},n0=()=>{TA[k]=0;b.classList.remove('on');};
    b.addEventListener('pointerdown',y);if(k==='f'){let u,v;b.addEventListener('pointerdown',e=>{u=e.clientX;v=e.clientY;});b.addEventListener('pointermove',e=>{if(TA.f){gira(e.clientX-u,e.clientY-v,.0062);u=e.clientX;v=e.clientY;}});}for(const f of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(f,n0);
  }
  const mv=e=>{const r=pal.getBoundingClientRect(),q=r.width/2;let x=(e.clientX-r.left-q)/q,y=(e.clientY-r.top-q)/q;const n=hypot(x,y);if(n>1){x/=n;y/=n;}const z=v=>abs(v)<.14?0:CL((abs(v)-.14)/.72,0,1)*Math.sign(v);TA.x=z(x);TA.y=z(-y);nub.style.transform=`translate(${x*q*.6}px,${y*q*.6}px)`;};
  pal.addEventListener('pointerdown',e=>{e.preventDefault();pal.setPointerCapture(e.pointerId);mv(e);});pal.addEventListener('pointermove',e=>{if(pal.hasPointerCapture(e.pointerId))mv(e);});
  for(const f of['pointerup','pointercancel'])pal.addEventListener(f,()=>{TA.x=TA.y=0;nub.style.transform='';});
  const toca=()=>J.classList.add('LN_TO');if(mob)toca();LO(window,'pointerdown',e=>{if(e.pointerType==='touch')toca();});

  const nota=(t,c)=>{const d=el('div',c||'',t);H.no.append(d);while(H.no.childElementCount>5)H.no.firstChild.remove();setTimeout(()=>d.remove(),c?9000:5000);};
  let avt=0;const aviso=(t,s=3500)=>{H.av.textContent=t;H.av.classList.add('on');clearTimeout(avt);avt=setTimeout(()=>H.av.classList.remove('on'),s);};
  const charla=()=>{
    if(H.in)return H.in.focus();const i=H.in=el('input','LN_IN');i.maxLength=120;i.placeholder='Mensaje para la sala';i.enterKeyHint='send';TE.clear();
    const c=()=>{if(H.in!==i)return;H.in=null;i.remove();};
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const t=LI(i.value,120);if(t){todos({k:'t',t});nota(mn()+': '+t,'ch');}c();}else if(e.key==='Escape')c();};i.onblur=c;hu.append(i);i.focus();
  };

  const hud=()=>{
    if(modo!=='juego'||!yo)return;
    BV(H.vi,max(0,yo.hp)/100);BV(H.fu,yo.fu/100);BV(H.ca,min(1,yo.ca/100));ca(H.ci,'◀️',yo.ci>0);ca(H.cd,'▶️',yo.cd>0);ca(BO.i,'💣◀',yo.ci>0);ca(BO.d,'▶💣',yo.cd>0);voces();H.vi.style.setProperty('--h',max(0,yo.hp)*1.25|0);H.vi.classList.toggle('al',yo.hp<30);H.ca.classList.toggle('al',yo.cb);H.fu.classList.toggle('al',yo.ag);
    const l=[...B.values()].filter(b=>!b.fuera).sort((a,b)=>b.ba-a.ba||(a.id<b.id?-1:1));
    for(const b of l)if(!b.bot&&b.ba>rec.v){rec={v:b.ba,n:nom(b.id)};}
    H.rec.textContent=rec.v?'👑 Record de la sala: '+rec.n+' · '+rec.v:'👑 Record de la sala: nadie todavia';
    H.no.style.setProperty('--n',l.length);H.ra.replaceChildren(...l.map((b,i)=>{const d=el('div',b===yo?'yo':'');const p=el('i');p.style.background=b.col;d.append(p,el('span','',(i+1)+'. '+nom(b.id)),...(b.vo?[el('span','v','🔊')]:[]),el('b','',b.ba));return d;}));
    H.mr.classList.toggle('on',!!yo.muerto);if(yo.muerto)H.mr.textContent='Reapareces en '+max(1,Math.ceil(3-(performance.now()-yo.muerto)/1e3));
    H.mu.classList.toggle('on',performance.now()-az<140);H.pu.classList.toggle('la',!!MI.l);
    const x=H.mi.getContext('2d'),P=v=>(v/TM/2+.5)*128;x.clearRect(0,0,128,128);x.drawImage(mini.c,0,0);
    if(E.r.f>0||E.r.av){x.strokeStyle='#fff';x.lineWidth=1.6;x.beginPath();for(let i=0;i<40;i++){const a=i*.42+T()%60*3,r=i*.32;x.lineTo(P(E.r.x)+cos(a)*r,P(E.r.z)+sin(a)*r);}x.stroke();}
    if(E.g.f>0||E.g.av){x.strokeStyle='rgba(190,230,255,.9)';x.lineWidth=3;x.beginPath();const a=E.g,s=CL(a.s,-420,420);x.moveTo(P(a.x*s-a.z*500),P(a.z*s+a.x*500));x.lineTo(P(a.x*s+a.z*500),P(a.z*s-a.x*500));x.stroke();}
    if(E.d.k&&!DI.muerto){x.font='17px "Fluent Emoji Color",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(DI.g?'🦖':'🦕',P(DI.x),P(DI.z));}
    x.fillStyle='#ff6a3d';for(const f of BA)if(f.v)x.fillRect(P(f.x)-1.5,P(f.z)-1.5,3,3);
    for(const b of l){if(b.muerto)continue;x.save();x.translate(P(b.x),P(b.z));x.rotate(PI-b.yaw);x.fillStyle=b.col;x.strokeStyle=b===yo?'#fff':'#000';x.lineWidth=1.2;x.beginPath();x.moveTo(0,-5);x.lineTo(3.4,4);x.lineTo(-3.4,4);x.closePath();x.fill();x.stroke();x.restore();}
  };
  const tiempo=()=>{
    if(E.c.t!==cl){cl=E.c.t;H.cl.textContent=NT[cl];if(modo==='juego')aviso(NT[cl],2200);}
    if(modo==='juego'){if((E.r.av||E.r.f>0)&&ar!==E.r.k&&yo&&hypot(yo.x-E.r.x,yo.z-E.r.z)<130){ar=E.r.k;aviso('🌀 Remolino cerca, alejate');SO.alarma();}if(E.d.k&&ad!==E.d.k&&!DI.muerto){ad=E.d.k;aviso(DI.g?'🦖 Aparece KP Saurio con sus uzis, miralo en el mapa':'🦕 Aparece pilinSaurio, miralo en el mapa',5000);SO.rugido(60);}if(E.g.av&&ag!==E.g.k){ag=E.g.k;aviso('🌊 Viene una ola gigante');SO.alarma();}}
    if(E.y>.4&&ay!==E.yk){ay=E.yk;SO.trueno();}
    const k=Math.floor(T()/45);for(const f of BA){if(f.k!==k){f.k=k;const q=AZ(HA(M.sem+'f'+f.i+'.'+k)),p=M.lugar(q,[]);f.x=p.x;f.z=p.z;f.v=true;}if(TO.get(f.i)===f.k)f.v=false;}
  };

  const D2=new DataView(new ArrayBuffer(28)),RS=22,DV=new DataView(new ArrayBuffer(9+RS*4));
  const manda=()=>{
    const L=[...B.values()].filter(b=>b.mio);if(!L.length||!R||solo||modo!=='juego')return;
    DV.setUint8(0,1);DV.setFloat64(1,performance.now()/1e3);let o=9;
    for(const b of L.slice(0,4)){DV.setUint8(o,b.bot?+b.id[1]:0);DV.setFloat32(o+1,b.x);DV.setFloat32(o+5,b.z);DV.setFloat32(o+9,b.yaw);DV.setFloat32(o+13,b.v);DV.setUint8(o+17,max(0,Math.ceil(b.hp)));DV.setUint8(o+18,(b.fi?1:0)|(b.tu?2:0)|(b.inv>0?4:0)|(b.muerto?8:0)|(V.nivel>0?128:0));DV.setUint8(o+19,min(255,b.ba));DV.setInt8(o+20,CL((b.ay||0)*60,-127,127));DV.setInt8(o+21,CL((b.ap||0)*200,-127,127));o+=RS;}
    R.rapido(new Uint8Array(DV.buffer.slice(0,o)));
    if(jf==='yo'&&DI.on){D2.setUint8(0,2);D2.setFloat64(1,DI.k);[DI.x,DI.z,DI.yaw,DI.v].forEach((v,i)=>D2.setFloat32(9+i*4,v));D2.setUint16(25,max(0,Math.ceil(DI.hp))*4+DI.fs*8192+(DI.fi?2:0)+(DI.mb&&!DI.ab&&DI.mb<1.1?1:0));D2.setInt8(27,DI.ca*60);R.rapido(new Uint8Array(D2.buffer.slice(0)));}
  };
  const llega=(p,u)=>{
    if(u[0]===2&&u.length===28&&p===jf&&modo==='juego'){
      const d=new DataView(u.buffer,u.byteOffset,28),[x,z,a,v]=[9,13,17,21].map(i=>d.getFloat32(i)),h=d.getUint16(25);if(d.getFloat64(1)!==DI.k||![x,z,a,v].every(Number.isFinite)||abs(x)>420||abs(z)>420||abs(v)>40)return;
      if(!DI.re){DI.x=x;DI.z=z;DI.yaw=a;}DI.re={x,z,a,v,c:d.getInt8(27)/60,t:performance.now()};DI.hp=min(DH,(h&8191)>>2);{const f=h>>13&3;if(f===3&&DI.fs!==3&&!DI.muerto){muerde();DI.mb=.3;}DI.fs=f;}DI.fi=!!(h&2);if(!DI.hp&&!DI.muerto)DI.muerto=1;if(!(h&1)){if(DI.mb>.15&&DI.mb<.6)DI.ab=1;}else if(!DI.mb&&!DI.muerto)muerde();return;
    }
    if(modo!=='juego'||!M||u[0]!==1||(u.length-9)%RS||u.length>9+RS*4)return;
    const g=GE.get(p);if(!g)return;const n=performance.now(),d=new DataView(u.buffer,u.byteOffset,u.length),t=d.getFloat64(1);g.vi=n;
    for(let o=9;o<u.length;o+=RS){
      const i=d.getUint8(o);if(i>3||i&&jf==='yo')continue;const k=i?'b'+i:p,x=d.getFloat32(o+1),z=d.getFloat32(o+5),a=d.getFloat32(o+9),v=d.getFloat32(o+13);
      if(![x,z,a,v,t].every(Number.isFinite)||abs(x)>420||abs(z)>420||abs(v)>60)continue;
      const f=d.getUint8(o+18);g.q=f>>7;let b=B.get(k);if(!b){b=bote(k,{x,z,yaw:a,muerto:f&8?n:0});b.y=M.agua(x,z,E);}
      if(b.mio)continue;if(i&&b.ow!==p){b.ow=p;b.bf.length=0;b.of=null;}
      const e=n/1e3-t;b.of=b.of==null||abs(e-b.of)>2?e:min(b.of+.0006,e);b.vi=n;b.fuera=false;
      if(b.bf.length&&t<=b.bf.at(-1).t)continue;b.bf.push({t,x,z,a,v});if(b.bf.length>12)b.bf.shift();
      b.hp=min(100,d.getUint8(o+17));b.fi=!!(f&1);b.tu=!!(f&2);b.inv=f&4?.5:0;b.ba=d.getUint8(o+19);b.ay=d.getInt8(o+20)/60;b.ap=d.getInt8(o+21)/200;
      if(f&8){if(!b.muerto)b.muerto=n;}else if(b.muerto&&(n-b.muerto>900)){b.muerto=0;b.bf.splice(0,b.bf.length-1);b.x=x;b.z=z;b.et=[];}
    }
  };
  const ajeno=(b,dt)=>{
    const n=performance.now();if(n-b.vi>3500){b.fuera=true;b.fi=false;return;}
    const L=b.bf;if(!L.length)return;const t=n/1e3-b.of-.13;while(L.length>2&&L[1].t<=t)L.shift();
    const a=L[0],c=L[1];let x,z,y;
    if(c){const f=CL((t-a.t)/(c.t-a.t||1),0,1.6);if(hypot(c.x-a.x,c.z-a.z)>30){x=c.x;z=c.z;y=c.a;}else{x=LP(a.x,c.x,f);z=LP(a.z,c.z,f);y=a.a+AN(c.a-a.a)*f;}b.v=c.v;}
    else{const f=CL(t-a.t,0,.3);x=a.x+sin(a.a)*a.v*f;z=a.z+cos(a.a)*a.v*f;y=a.a;b.v=a.v;}
    const s=max(dt,.001),k=1-exp(-18*dt),ox=b.x,oz=b.z,oy=b.yaw;if(hypot(x-b.x,z-b.z)>14){b.x=x;b.z=z;b.yaw=y;}else{b.x+=(x-b.x)*k;b.z+=(z-b.z)*k;b.yaw=AN(b.yaw+AN(y-b.yaw)*k);}
    b.vx=LP(b.vx,(b.x-ox)/s,.2);b.vz=LP(b.vz,(b.z-oz)/s,.2);b.w=LP(b.w,AN(b.yaw-oy)/s,.2);
    if(b.fi&&!b.muerto){b.rf-=dt;if(b.rf<=0){b.rf=.1;metra(b);}}else b.rf=0;
  };
  const dato=(p,d)=>{
    if(!d||typeof d!=='object')return;const g=GE.get(p);if(!g)return;
    if(d.k==='y'){
      g.q=d.q|0;const v=AM_V(N,d.e,'lanchas',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;}
      if(d.r&&d.r.v>rec.v&&d.r.v<1000)rec={v:d.r.v|0,n:LI(d.r.n,34)};
    }else if(d.k==='g'){
      const b=d.b?B.get(d.b):yo;if(!b||!b.mio||!(d.d>0))return;const a=LC(d.a);if(a!==p&&(p!==jf||!/^(b\d|d0)$/.test(a)))return;dano(b,min(60,+d.d),a);
    }else if(d.k==='m'){
      const b=B.get(LC(d.v));if(!b||b.mio)return;const a=d.a?LC(String(d.a)):null;if(b.muerto&&performance.now()-b.muerto>300)return;b.muerto=performance.now();cayo(b,a,d.x);
    }else if(d.k==='c'){const b=B.get(LC(d.b));if(b&&!b.mio&&(!b.bot||p===jf)&&Array.isArray(d.q)&&d.q.length===6&&d.q.every(Number.isFinite))canon(b,1,d.q);}
    else if(d.k==='b'){const f=Number.isInteger(d.i)&&BA[d.i];if(f){if(d.x&&f.v&&f.k===d.n)estalla(f);TO.set(f.i,d.n);}}
    else if(d.k==='h'){if(jf==='yo'&&d.d>0)hiere(min(60,+d.d),p);}
    else if(d.k==='x'){if(p===jf&&DI.on)vence(LC(String(d.a)));}
    else if(d.k==='z'){const n=performance.now(),b=B.get(p);if(!b||b.fuera||n-(g.bo||0)<900)return;g.bo=n;SO.bocina(dis(b));}
    else if(d.k==='t'){const n=performance.now();if(n-(g.ch||0)<700)return;g.ch=n;const t=LI(d.t,120);if(t){nota(nom(p)+': '+t,'ch');}}
  };
  const ficha=()=>({k:'y',q:V.nivel,e:AM_F(pf,'lanchas',R.yo),r:rec.v?rec:0});
  const quien=async()=>{pf=await AM_Y().catch(()=>null);};
  const red=async()=>{
    if(R)return R;await window.__PL;N=N||await SL_N1();
    R=RD1({j:'lanchas9',max:8,conecta:(p,c)=>VZ.une(p,c),
      sala:c=>{sala=c;if(modo==='juego'&&M&&M.sem!==c)arranca(c);},
      entra:p=>{GE.set(p,{vi:performance.now(),q:0,n:''});if(lj)setTimeout(()=>lj&&jugadores(),900);R.a(p,ficha());if(modo==='juego')setTimeout(()=>GE.has(p)&&nota('👋 Entro '+nom(p)),900);},
      sale:p=>{if(modo==='juego'&&GE.has(p))nota('🚪 Salio '+nom(p));GE.delete(p);VZ.MU.delete(p);saca(p);if(lj)jugadores();},
      lleno:()=>{vuelve();menu('Sala llena');},rapido:llega,dato});
    return R;
  };

  const arranca=s=>{
    [...B.keys()].forEach(saca);Q.length=0;if(M&&M.sem!==s)rec={v:0,n:''};mundo(s);
    lj=0;modo='juego';yo=bote('yo',{mio:true});nace(yo);J.classList.add('LN_JU');document.body.classList.add('LN_ON');me.replaceChildren();me.classList.remove('on');
    cam.w=yo.yaw;cam.h=yo.y;MI.y=MI.p=0;agarra();bots();
    if(!az){az=1;aviso(J.classList.contains('LN_TO')?'Palanca para moverte, desliza el dedo para apuntar, 🔥 metralla, 💣 canones, ⚡ turbo. Los barriles dan turbo, pero explotan si les disparan':'WASD mover · Raton apunta · Clic dispara · Clic derecho turbo · Q y E canones · Los barriles explotan',6500);}
  };
  const vuelve=()=>{
    SU();    if(atras){const f=atras;atras=null;f();}
    VZ.calla();if(R)R.salir();solo=false;sala='';modo='menu';[...B.keys()].forEach(saca);GE.clear();Q.length=0;yo=null;TE.clear();rec={v:0,n:''};J.classList.remove('LN_JU');document.body.classList.remove('LN_ON');bots();
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  };
  let atras=null,ocup=false;
  const juega=async(f,t)=>{
    if(ocup)return;ocup=true;SO.inicia();habla();
    if(mob&&!document.fullscreenElement)document.documentElement.requestFullscreen?.({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{});
    menu(t,1);
    try{
      if(!('RTCPeerConnection'in window))throw 0;
      await red();if(fin)return;await quien();
      await Promise.race([f(R),new Promise((o,n)=>setTimeout(n,15000))]);if(!sala)throw 0;
    }catch(e){if(fin)return;solo=true;sala='SOLO'+(Date.now()%1e4);VZ.calla();}
    ocup=false;if(fin)return;arranca(sala);atras=CZ1(()=>{atras=null;vuelve();menu();});
    if(solo)aviso('Sin conexion con otros jugadores, jugas contra bots',5000);
  };

  const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=f;if(/LN_GR/.test(c))b.dataset.mando=1;if(/^(Volver|Seguir)$/.test(t))b.dataset.atras=1;return b;};
  let lj=0;const caja=(...a)=>{lj=0;const d=el('div','LN_CA');d.append(...a);me.replaceChildren(d);me.classList.add('on');return d;};
  let lis=null;
  const menu=(t,esp)=>{
    if(fin)return;lis=null;if(esp)return caja(el('h2','','🚤 Guerra de Lanchas'),el('p','',t),el('div','LN_ES'));
    const an=ini;ini='';const q=el('p','LN_Q');q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ',BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'LN_L'));
    lis=el('div','LN_LI');const co=el('input');co.placeholder='Codigo de sala';co.maxLength=8;co.autocapitalize='characters';co.autocomplete='off';co.value=an;co.setAttribute('aria-label','Codigo de sala');
    const un=()=>{const c=co.value.trim().toUpperCase();if(!RC.test(c))return co.focus();juega(r=>r.entrar(c,false),'Entrando a la sala '+c);};co.onkeydown=e=>{if(e.key==='Enter')un();};
    const f=el('div','LN_F');f.append(co,BT('Unirse',un));
    caja(el('h2','','🚤 Guerra de Lanchas'),...(t?[el('p','LN_ER',t)]:[]),q,BT('▶ Jugar',()=>juega(r=>r.jugar(),'Buscando partida'),'RD_B1 LN_GR'),BT('🔒 Crear sala',()=>juega(r=>r.entrar(RD_C(),false,true),'Creando sala')),f,lis,BT('⚙️ Opciones y creditos',opciones,'LN_L'));
    red().then(r=>!fin&&modo==='menu'&&lis&&r.ver(l=>pinta(l))).catch(()=>{});
  };
  const pinta=l=>{if(!lis)return;l=l.filter(x=>x.n<x.m).slice(0,5);lis.replaceChildren(...(l.length?[el('p','','Partidas abiertas')]:[]),...l.map(x=>BT(x.c+' · '+x.n+' de '+x.m,()=>juega(r=>r.entrar(x.c,true),'Entrando a la sala '+x.c))));};
  const apodo=()=>{
    const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=LS('cw_n')||'';
    const ok=async()=>{const x=LI(i.value,24);if(!x)return i.focus();AM_G(x);await quien();menu();};
    i.onkeydown=e=>{if(e.key==='Enter')ok();};caja(el('h2','','Tu apodo'),el('p','','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',ok),BT('Volver',()=>menu(),'LN_L'));i.focus();
  };
  const cierra=()=>{lj=0;me.replaceChildren();me.classList.remove('on');agarra();};
  const jugadores=()=>{
    SU();
    caja(el('h2','','🧑 Jugadores'),...(GE.size?[]:[el('p','','Todavia no hay otras personas')]),...[...GE].map(([p,g])=>{
      const d=el('div','LN_JG'),m=BT('',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);jugadores();});m.textContent=VZ.MU.has(p)?'🔇':'🔊';m.setAttribute('aria-label',VZ.MU.has(p)?'Escuchar':'Silenciar');d.append(el('span','',nom(p)),m);
      if(g.p)d.append(BT(AM_S(g.p)?'Siguiendo':'👤 Seguir',()=>{AM_C(g.p,g.n.slice(0,-6));jugadores();}));return d;
    }),el('p','LN_CR','Seguir: ves sus notas en Notas Anonimas y lo podes invitar a jugar. Solo se puede con quien tiene apodo.'),...(solo?[]:[BT('📨 Invitar con QR o enlace',invita)]),BT('Volver',cierra,'RD_B1 LN_GR'));lj=1;
  };
  const invita=()=>{SU();caja(el('h2','','📨 Sala '+sala),AM_P(sala,'Guerra de Lanchas'),BT('Volver',cierra,'RD_B1 LN_GR'));};
  const opciones=()=>{
    SU();    const ju=modo==='juego',s=el('select');[['a','Automatica'],['0','Baja'],['1','Media'],['2','Alta']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;s.append(o);});s.value=LS('LN_Q')??'a';s.setAttribute('aria-label','Calidad');
    s.onchange=()=>{const a=s.value==='a';LS('LN_Q',a?null:s.value);mz={n:0,s:0,t:0,f:0};if(!a){V.escalar(1);V.nivelar(+s.value);}};
    const l=el('label','LN_F');l.append(el('span','','Calidad'),s);const c=()=>ju?cierra():menu();
    const a=[];if(ju&&!solo){a.push(BT('📨 Invitar',invita));}
    const m=BT(SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido',()=>{SO.mudo=!SO.mudo;m.textContent=SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido';});
    caja(el('h2','',ju?'Sala '+(solo?'sin conexion':sala):'Opciones'),BT(ju?'Seguir':'Volver',c,'RD_B1 LN_GR'),...a,l,m,...(ju?[BT('Salir de la partida',()=>{vuelve();menu();})]:[]),el('p','LN_CR','WASD o flechas: mover · Raton: apuntar · Clic o Espacio: metralla · Clic derecho o Shift: turbo · Q y E: canones de los costados, mira hacia ese lado para calcular la distancia · Enter: chat · M: microfono · B: bocina · Esc: soltar el raton. Los barriles recargan turbo, pero si alguien les dispara explotan y danan a los cercanos. En telefono desliza el dedo para apuntar'),el('p','LN_CR','🎮 Mando de PlayStation, Xbox o generico: R2 acelera · L2 retrocede · Palanca izquierda: girar · Palanca derecha: apuntar · X (A en Xbox): metralla · L1 y R1: canones · O (B en Xbox): turbo · R3: bocina · Triangulo (Y en Xbox): microfono · Start: menu · Select: jugadores'),cre());
  };

  const camara=dt=>{
    let b=yo;if(modo==='menu'||!b){cir+=dt*.12;b=B.get('b1')||[...B.values()][0];if(!b)return;const x=b.x+sin(cir)*24,z=b.z+cos(cir)*24,k=1-exp(-1.6*dt);cam.x+=(x-cam.x)*k;cam.z+=(z-cam.z)*k;cam.ax+=(b.x-cam.ax)*k*2;cam.az+=(b.z-cam.az)*k*2;cam.ay=3;cam.y+=(max(7,M.alt(cam.x,cam.z)+4,M.agua(cam.x,cam.z,E)+3)-cam.y)*k;cam.fov=58;cam.b=b.id;return;}
    const re=innerHeight>innerWidth,n=performance.now();if(n-MI.t>(mob?2600:4500)&&!CT.h&&abs(b.v)>3){const f=exp(-1.6*dt);MI.y*=f;MI.p*=f;}
    cam.w=AN((cam.w??b.yaw)+AN(b.yaw-(cam.w??b.yaw))*(1-exp(-4*dt)));cam.h=LP(cam.h??b.y,b.y,1-exp(-6*dt));cam.b='yo';
    const di=re?15.5:12.5,w=cam.w+MI.y,p=MI.p-.075,s=sin(w)*cos(p),c=cos(w)*cos(p),q=sin(p);
    cam.x=b.x-s*di;cam.z=b.z-c*di;cam.y=max(cam.h+(re?5:3.9)-q*di,M.agua(cam.x,cam.z,E)+1.6,M.alt(cam.x,cam.z)+1.8);
    cam.ax=cam.x+s*20;cam.az=cam.z+c*20;cam.ay=cam.y+q*20;cam.fov+=((re?70:60)+(b.tu?11:0)-cam.fov)*(1-exp(-4*dt));apunta(b,s,q,c,dt);
  };
  const apunta=(b,s,q,c,dt)=>{
    let t=16,h=null;for(;t<170;t+=t<90?.75:3){const x=cam.x+s*t,y=cam.y+q*t,z=cam.z+c*t;for(const o of B.values())if(o!==b&&!o.muerto&&!o.fuera&&hypot(o.x-x,o.z-z)<3.4&&abs(o.y+1-y)<2.6)h=o;if(!h)for(const o of BA)if(o.v&&hypot(o.x-x,o.z-z)<1.5&&y<2.2&&y>-1)h=o;if(!h&&DI.on&&!DI.muerto&&!DI.fuera)for(const o of DI.pt)if(hypot(o[0]-x,o[1]-y,o[2]-z)<o[3])h=DI;if(h||y<M.alt(x,z)||y<.2)break;}
    MI.x=cam.x+s*t;MI.z=cam.z+c*t;MI.h=h?cam.y+q*t:max(.1,cam.y+q*t);MI.a=atan2(MI.x-b.x,MI.z-b.z);
    const gx=b.x+sin(b.yaw)*2.75,gz=b.z+cos(b.yaw)*2.75,a=AN(atan2(MI.x-gx,MI.z-gz)-b.yaw),d=max(4,hypot(MI.x-gx,MI.z-gz)),f=min(1,14*dt);
    MI.l=abs(a)<1.9?0:Math.sign(a);b.ay=(b.ay||0)+(CL(a,-1.9,1.9)-(b.ay||0))*f;b.ap=(b.ap||0)+(CL(atan2(MI.h-b.y-1.4,d),-.35,.45)-(b.ap||0))*f;
  };
  const ed=el('div','LN_N'),ed1=el('span'),ed2=el('i');ed.append(ed1,ed2);hu.append(ed);
  const nombres=()=>{{const o=modo==='juego'&&DI.on&&!DI.muerto&&!DI.fuera&&dis(DI)<200-100*E.c.k&&V.pantalla(DI.x,DI.y+9.5,DI.z,pt).v;ed.style.display=o?'':'none';if(o){ed.style.transform=`translate(${pt.x|0}px,${pt.y|0}px) translate(-50%,-100%)`;ed2.style.setProperty('--v',DI.hp/DH);if(ed1.textContent!==DN())ed1.textContent=DN();}}for(const b of B.values()){V.nombre(b,nom(b.id).replace(/^🤖 | #\w{4}$/g,''));if(b===yo)continue;const e=b.et2,ok=modo==='juego'&&!b.muerto&&!b.fuera&&hypot(b.x-cam.x,b.z-cam.z)<170-100*E.c.k&&V.pantalla(b.x,b.y+4.6,b.z,pt).v;e.style.display=ok?'':'none';if(ok){e.style.transform=`translate(${pt.x|0}px,${pt.y|0}px) translate(-50%,-100%)`;const n=nom(b.id)+(b.vo?' 🔊':'');if(b.nn!==n)b.en.textContent=b.nn=n;b.eb.style.setProperty('--v',b.hp/100);}}};
  const calidad=ms=>{
    if(LS('LN_Q')!=null||document.hidden||ms>400)return;mz.t+=ms;if(mz.t<1500)return;mz.s+=ms;mz.f++;
    const m=mz.s/mz.f,ju=modo==='juego';if(mz.s<2200)return;
    const lim=ju?33:26;mz.s=mz.f=0;
    if(m>lim){mz.no=1;if(V.nivel>0&&(!ju||V.escala<.7)){V.nivelar(V.nivel-1);V.escalar(1);mz.t=0;}else if(V.escala>.52)V.escalar(V.escala*.82);if(V.nivel===0||mz.no)LS('LN_A',String(V.nivel));}
    else if(!ju&&!mz.no&&m<18.5&&V.nivel<tope){V.nivelar(V.nivel+1);mz.t=0;LS('LN_A',String(V.nivel));}
  };
  const cuadro=n=>{
    if(fin)return;id=requestAnimationFrame(cuadro);const ms=ul?n-ul:16,dt=min(.1,ms/1000);ul=n;
    E=M.estado(T(),E);PM=PA.lee();if(PM&&(PM.rx||PM.ry)){const f=.35+.65*hypot(PM.rx,PM.ry);gira(PM.rx*f,PM.ry*f,dt*2.4);}if(n-tr>500){tr=n;bots();tiempo();}
    ac=min(.1,ac+dt);const pa=[];
    while(ac>=DT){ac-=DT;for(const b of[...B.values()]){if(!b.mio)continue;if(b.muerto){if(performance.now()-b.muerto>3000)nace(b);continue;}paso(b,b===yo?ctl():piensa(b));}balas();}
    for(const b of B.values()){if(!b.mio)ajeno(b,dt);for(let k=dt;k>0;k-=DT)flota(b,min(k,DT));listo(b,dt);V.pintar(b,n/1000);}
    dino(dt);if(M)camara(dt);V.dibuja(E,BA,Q,dt,cam);nombres();
    if(n-th>100){th=n;hud();SO.ambiente(E,yo||B.get('b1'),modo==='juego'&&yo?CL(1-hypot(yo.x-(E.r.x||0),yo.z-(E.r.z||0))/130,0,1)*E.r.f:0,modo==='juego');}
    if(n-ta>66){ta=n;manda();}
    calidad(ms);eN++;
  };

  let ini='';const a0=String(window.__AN1||'').toUpperCase();if(RC.test(a0))ini=a0;
  await new Promise(r=>setTimeout(r,60));if(fin)return FIN;
  mundo('menu');bots();const b1=B.get('b1');cam.x=b1.x+20;cam.z=b1.z+20;cam.ax=b1.x;cam.az=b1.z;
  LO(cv,'webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(id);});LO(cv,'webglcontextrestored',()=>{ul=0;id=requestAnimationFrame(cuadro);});
  id=requestAnimationFrame(cuadro);await Promise.all([quien(),new Promise(r=>setTimeout(r,2600))]);if(fin)return FIN;
  cg.remove();MD2().then(d=>{if(!fin)V.tirano(d);}).catch(()=>{});menu(ini?'Te invitaron a la sala '+ini:'');
  FIN.z={PA,get PM(){return PM;},bocina,DI,hiere,B,GE,Q,BA,cam,V,TA,TE,get E(){return E;},get M(){return M;},get R(){return R;},get yo(){return yo;},get rec(){return rec;},MI,RT,get modo(){return modo;},get sala(){return sala;},get jf(){return jf;},get n(){return eN;},nace,dano,muere,mundo,VZ,dato};
  return FIN;
}
