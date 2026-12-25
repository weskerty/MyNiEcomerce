import{VI1,CO}from'./Vista.js';
import{CL,nuevo,sigue,paso,rota,aire,guia,SU1}from'./Vuelo.js';
import{SN1}from'./Sonido.js';
import{ojo,viento}from'./Clima.js';
import{RD1,RD_C,RD_T}from'/web/js/lib/Red.js';
import{VZ1}from'/web/js/lib/Voz.js';
import{SL_N1}from'/web/js/lib/Salas.js';
import{AM_T as LI,AM_Y,AM_G,AM_F,AM_V,AM_S,AM_C,AM_P}from'/web/js/lib/Amigos.js';
import{MN1}from'/web/js/lib/Mando.js';
import{CZ1}from'/web/js/lib/Atras.js';
import{Quaternion,Vector3}from'/web/js/lib/Three/three.module.min.js';
const{sin,cos,PI,abs,min,max,hypot,atan2,exp,random:RN}=Math;
const RC=/^[A-Z0-9]{4,8}$/,DT=1/60,RM=5400,AF=2800;
const HA=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;},ds=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),mk=d=>d<1000?Math.round(d/10)*10+' m':(d/1000).toFixed(1).replace('.',',')+' km';

export async function JT1(J){
  let fin=false,V=null,C=null,R=null,N=null,modo='menu',sala='',solo=false,yo=null,id=0,ul=0,ac=0,tr=0,th=0,ta=0,rec={v:0,n:''},pf=null,mz={n:0,s:0,t:0,f:0},cir=0,az=null,ad=0,ap='',eN=0,ts=0,ayu=0;
  const B=new Map(),GE=new Map(),Q=[],MS=[],AM=new Map(),SO=SN1(),VZ=VZ1({ctx:()=>SO.salida,on:()=>micro(),cerca:400,lejos:3500}),cam={p:[0,300,0],u:[0,1,0],a:[0,0,1],fov:62},pt={};
  const N1=(k,d,a,b)=>CL(+(LS(k)??d)||d,a,b),TI={despejado:[0,0,0,0,0],atardecer:[0,0,1,0,0],nublado:[.7,0,0,0,0],lluvia:[.8,.7,0,0,0],tormenta:[1,1,0,0,0],noche:[.12,0,0,1,0],temporal:[1,1.25,0,.8,0],huracan:[1,1.3,0,.2,1]},TN=['despejado','despejado','atardecer','nublado','lluvia','tormenta','noche','temporal','huracan'];let lb=0,fv=76,se=1,iv=1,atr=false,sb=false,inc=null,ay=0,lp=null,th2=0,vt2=0,zo=1,cl=TI.despejado,cf='',yk=0,alm='',cd1=900;
  const LO=(e,f,g,o)=>{e.addEventListener(f,g,o);LI0.push(()=>e.removeEventListener(f,g,o));},LI0=[];
  const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v);}catch(e){return null;}};

  lb=LS('JT_R')==='1'?1:0;fv=N1('JT_F',76,45,105);se=N1('JT_S',1,.3,3);iv=LS('JT_I')==='1'?-1:1;zo=N1('JT_D',1,.6,4);
  J.replaceChildren();
  const cv=el('canvas','JT_C'),hu=el('div','JT_H'),me=el('div','JT_M'),cg=el('div','JT_K');
  cg.append(el('b','','✈️ Guerra de Jets'),el('span','JT_G','Cargando'));
  const cre=()=>{const p=el('p','JT_CR'),a=(t,u)=>{const x=el('a','',t);x.href=u;x.target='_blank';x.rel='noopener';return x;};p.append('F-16 de ',a('Carlos.Maciel','https://sketchfab.com/3d-models/f16-c-falcon-4bc2ff75dc584af2afd0aa6bd8b79015'),', ',a('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),', con cambios. Mapa © ',a('OpenStreetMap','https://www.openstreetmap.org/copyright'),' y edificios de Microsoft, ODbL. Cielo de ',a('Sierra Water','https://patch.gg/rehan/sierra-water'),' por Rehan. ',a('Textos completos','/web/adjuntos/Guerra_Jets/LICENCIAS.txt'),'. 3D con ',a('Three.js','https://threejs.org/'),'.');return p;};
  cg.append(cre());J.append(cv,hu,me,cg);
  const vd=document.getElementById('bg-video');vd?.pause();
  const FIN=()=>{
    if(fin)return;fin=true;vd?.play().catch(()=>{});cancelAnimationFrame(id);LI0.forEach(f=>f());
    VZ.fin();if(R)R.fin();SO.fin();if(V)V.fin();document.body.classList.remove('JT_ON');if(AT())document.exitPointerLock();
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  };
  const AT=()=>document.pointerLockElement===cv;
  LO(document,'contentUnload',FIN,{once:true});
  const mob=matchMedia('(pointer:coarse)').matches,tope=mob?1:2;
  const man=LS('JT_Q'),n0=man!=null?+man:LS('perf')==='low'||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=2?0:LS('JT_A')!=null?min(tope,+LS('JT_A')):mob?0:1;
  const g2=cv.getContext('webgl2',{alpha:false,antialias:n0>1,powerPreference:'high-performance'});
  if(!g2){cg.replaceChildren(el('b','','Activa WebGL en tu navegador para jugar'));return FIN;}
  V=await VI1(cv,g2,n0);if(fin){V.fin();return FIN;}C=V.C;
  const med=()=>{V.medida(J.clientWidth||innerWidth,J.clientHeight||innerHeight);};LO(window,'resize',med);med();

  const avi=(k,o)=>{
    const b={id:k,o:nuevo(0,800,0,0),m:{x:0,y:0,z:0,t:0,f:0},hp:100,fu:100,ag:false,rf:0,mi:4,mr:0,lo:{o:null,k:0,s:0,t:0},ba:0,inv:0,muerto:0,fuera:false,bot:/^b\d$/.test(k),mio:false,bf:[],of:null,vi:performance.now(),ul:null,go:0,...o};
    b.lr=HA(k)&1;b.col=b.bot?'#8b949c':CO[HA(k==='yo'?R?.yo||'yo':k)%CO.length];V.avion(b);B.set(k,b);
    b.et2=el('div','JT_N');b.en=el('span');b.eb=el('i');b.ec=el('u');b.et2.append(b.ec,b.en,b.eb);if(k!=='yo')hu.append(b.et2);return b;
  };
  const roto=b=>!b.o.al[0]||!b.o.al[1],fue=b=>b.muerto||roto(b);
  const saca=k=>{const b=B.get(k);if(!b)return;V.quitar(b);b.et2.remove();B.delete(k);AM.delete(k);};
  const nom=k=>k==='yo'?mn():/^b\d$/.test(k)?'🤖 Bot '+k[1]:GE.get(k)?.n||'Piloto '+(100+HA(k)%900);
  const mn=()=>pf?pf.n:'Piloto '+(100+HA(R?.yo||ap)%900);
  ap='p'+RN();
  const nace=b=>{
    let m=null,n=-1;for(let i=0;i<8;i++){const a=RN()*PI*2,x=200+sin(a)*3300,z=cos(a)*3000;let d=1e9;B.forEach(o=>{if(o!==b&&!o.muerto&&!o.fuera)d=min(d,hypot(o.o.p[0]-x,o.o.p[2]-z));});if(d>n){n=d;m=[x,z];}}
    const o=nuevo(m[0],560+RN()*320,m[1],atan2(200-m[0],-m[1]),240);Object.assign(b,{o,hp:100,fu:100,mi:4,mr:0,inv:3,muerto:0,ul:null,go:0,cae:0,pt:0,md:0,ta:0,tb:4,ma:0,mb:5});b.lo={o:null,k:0,s:0,t:0};if(b===yo){D.set(...o.q);cq.copy(D);VC.y=VC.p=0;rota(o.q,0,0,1).forEach((a,i)=>HD[i]=a);ts=0;}
  };
  const vivos=()=>[...GE.entries()].filter(([,g])=>performance.now()-g.vi<3500);
  const jefe=()=>{
    if(modo==='menu'||!R||solo)return'yo';
    const l=vivos().map(([p,g])=>[p,g.q>0]);if(!document.hidden)l.push([R.yo,V.nivel>0]);
    if(!l.length)return'yo';l.sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1));return l[0][0]===R.yo?'yo':l[0][0];
  };
  let jf='yo';
  const bots=()=>{
    jf=jefe();const n=modo==='menu'||!vivos().length?3:0;
    for(let i=1;i<=3;i++){
      const k='b'+i;let b=B.get(k);
      if(i>n){if(b&&(jf==='yo'||b.mio||performance.now()-b.vi>2500))saca(k);continue;}
      if(jf==='yo'){if(!b){b=avi(k);nace(b);}if(!b.mio){b.mio=true;b.fuera=false;b.bf.length=0;}}
      else if(b&&b.mio){b.mio=false;b.vi=performance.now();b.of=null;}
    }
  };

  const sale=(p,k)=>k&&R&&!solo?R.a(p,k):0;
  const todos=d=>{if(R&&!solo&&modo==='juego')R.todos(d);};
  const duel=b=>b.bot?jf:b.id;
  let vt=0;const vb=(m,f)=>{const n=performance.now();if(!f&&n<vt)return;vt=n+[].concat(m).reduce((a,b)=>a+b,0);navigator.vibrate?.(m);};
  const LC=k=>R&&k===R.yo?'yo':k,GL=k=>k==='yo'&&R?R.yo:k;
  const dis=b=>ds(b.o.p,cam.p);
  const dano=(b,d,a)=>{
    if(fue(b)||b.inv>0)return;
    if(!b.mio){const o=duel(b);if(o!=='yo')sale(o,{k:'g',b:b.bot?b.id:0,d,a:a==='yo'?R.yo:a});return;}
    b.hp-=d;if(a)b.ul={a,t:performance.now()};b.go=performance.now();
    if(b===yo){V.sacude(.2+d*.012);if(d>4)SO.golpe();navigator.vibrate?.(min(80,d*4));PA.vibra(d/25,min(300,60+d*8));}
    if(b.hp<=0)derriba(b,a||culpa(b));
  };
  const culpa=b=>b.ul&&performance.now()-b.ul.t<12000?b.ul.a:null;
  const muere=(b,a,x)=>{if(b.muerto)return;b.hp=0;b.muerto=performance.now();b.ba=0;todos({k:'m',v:GL(b.id),a:a?GL(a):0,x:x?1:0});cayo(b,a,x);};
  const derriba=(b,a,i=b.lr)=>{if(fue(b))return;b.hp=0;b.lr=i;parte(b,i);const n=a?GL(a):0;todos({k:'d',v:GL(b.id),a:n});punto(b,a);};
  const punto=(b,a)=>{
    if(b.pt)return;b.pt=1;const q=a&&B.get(a);if(q&&q.mio&&q!==b){q.ba++;if(q===yo){SO.punto();q.fu=min(100,q.fu+35);if(!fue(q))q.hp=min(100,q.hp+20);}}
    if(modo==='juego')nota(a&&a!==b.id?nom(a)+' derribo a '+nom(b.id)+(q===yo&&q!==b?', +20 ❤️':''):nom(b.id)+(b.muerto?' se estrello':' va cayendo'));
  };
  const cayo=(b,a,x)=>{
    V.explota(b.o.p,b.o.v,1);for(let i=0;i<(x?1:3);i++)if(i>1||b.o.al[i])V.trozo(b,i);SO.boom(dis(b),1.1);if(dis(b)<250)V.sacude(1);
    punto(b,a);
  };
  const parte=(b,i)=>{if(!b.o.al[i])return;V.trozo(b,i);b.o.al[i]=0;b.cae=performance.now();V.explota(rota(b.o.q,i?-5:5,0,-1).map((a,k)=>a+b.o.p[k]),b.o.v,.35);SO.boom(dis(b),.5);if(b===yo){V.sacude(.8);}};

  const mira=b=>b===yo?dir():rota(b.o.q,0,0,1);
  const metra=b=>{
    const f=rota(b.o.q,0,0,1);let d=b.pu||f;if(b===yo){d=dir().map((a,i)=>a*cd1+cam.p[i]-b.o.p[i]);let L=hypot(...d);d=d.map(a=>a/L);if(lp&&(PM||J.classList.contains('JT_TO'))){const q=lp.map((a,i)=>a-b.o.p[i]);L=hypot(...q);if((q[0]*d[0]+q[1]*d[1]+q[2]*d[2])/L>.9976)d=d.map((a,i)=>a+(q[i]/L-a)*.65);}}
    const c=f[0]*d[0]+f[1]*d[1]+f[2]*d[2],e=c>(b===yo?cos(lb?1.9:.95):b.mio?.985:-2)?d:f,s=b.bot?.011:.0022,p=e.map((a,i)=>a*9+b.o.p[i]);if(b===yo)b.pu=e;const v=e.map((a,i)=>(a+(RN()-.5)*2*s)*950+b.o.v[i]);
    Q.push({p,v,t:1.5,a:b.id,d:b.bot?2.2:5,mia:b.mio});V.humo(p,b.o.v,.05,3.4,[6,4,1.4],.9);SO.tiro(dis(b));
  };
  const lanza=(b,o,q)=>{
    if(!q){const s=rota(b.o.q,b.mi%2?4:-4,-1.2,0);q=[...s.map((a,i)=>a+b.o.p[i]),...rota(b.o.q,b.mi%2?1.5:-1.5,-9,0).map((a,i)=>a+b.o.v[i])].map(a=>+a.toFixed(1));todos({k:'c',b:GL(b.id),o:GL(o.id),q});b.mi--;if(!b.mr)b.mr=9;}
    MS.push({p:q.slice(0,3),v:q.slice(3),t:0,a:b.id,b:o.id,h:0,o:o.o});if(b===yo)SO.suelta();if(o===yo)PA.vibra(.6,400);
  };
  const misiles=()=>{
    for(let i=MS.length-1;i>=0;i--){
      const m=MS[i],b=B.get(m.b);if(m.o&&(!b||fue(b)||b.fuera))m.o=null;if(m.o)m.o=b.o;guia(m,m.o,DT);let f=m.t>11;const pr=m.t>=SU1;if(pr&&!m.e){m.e=1;SO.sale(ds(m.p,cam.p));if(m.a==='yo')V.sacude(.3);V.humo(m.p,m.v.map(a=>a*.7),.3,6,[6,3.4,1.2],1,14);}
      if(pr&&(m.h+=DT)>.03){m.h=0;if(m.t<7)V.humo(m.p,m.v.map(a=>a*.05),2.4,2.6,[.8,.8,.82],.55,3.2);}if(pr&&m.t<7)V.humo(m.p,m.v,.05,5,[5,3,1.4],.9);
      if(b&&!b.muerto&&!b.fuera&&ds(m.p,b.o.p)<10){f=true;if(b.mio){dano(b,62,m.a);if(!B.get(m.a)?.mio)sale(LC(m.a)===m.a&&!/^b/.test(m.a)?m.a:0,{k:'i'});}if(m.a==='yo')az=performance.now();}
      if(!f&&C.choca(...m.p))f=true;if(f){V.explota(m.p,[0,0,0],.55);SO.boom(ds(m.p,cam.p),.7);MS.splice(i,1);}
    }
  };
  const balas=()=>{
    for(let i=Q.length-1;i>=0;i--){
      const q=Q[i],a=[...q.p];q.t-=DT;q.v[1]-=9.8*DT;for(let k=0;k<3;k++)q.p[k]+=q.v[k]*DT;let f=q.t<=0;
      if(!f)for(const b of B.values()){
        if(b.id===q.a||b.muerto||b.fuera)continue;const d=b.o.p,w=[0,1,2].map(k=>q.p[k]-a[k]),r=[0,1,2].map(k=>d[k]-a[k]),t=CL((w[0]*r[0]+w[1]*r[1]+w[2]*r[2])/(w[0]**2+w[1]**2+w[2]**2),0,1);
        if(hypot(r[0]-w[0]*t,r[1]-w[1]*t,r[2]-w[2]*t)<8){f=true;V.humo(d.map(x=>x+RN()*6-3),b.o.v,.14,7,[6,4,1.5],1);if(q.mia)dano(b,q.d,q.a);if(q.a==='yo'&&!b.inv)az=performance.now();break;}
      }
      if(!f&&q.p[1]<150&&C.choca(...q.p)){f=true;V.humo(q.p,[0,6,0],.7,5,[.6,.54,.42],.7,8);}
      if(f)Q.splice(i,1);
    }
  };
  const fijar=(b,h)=>{
    const d=mira(b),n=rota(b.o.q,0,0,1),l=b.lo;let m=null,k=.21;
    if(!b.inv&&!roto(b))B.forEach(o=>{if(o===b||fue(o)||o.fuera||o.inv>0)return;const r=o.o.p.map((a,i)=>a-b.o.p[i]),L=hypot(...r);if(L>AF||L<60||(r[0]*n[0]+r[1]*n[1]+r[2]*n[2])/L<.8)return;const a=Math.acos(CL((r[0]*d[0]+r[1]*d[1]+r[2]*d[2])/L,-1,1))-(o===l.o?.06:0);if(a<k){k=a;m=o;}});
    if(m)for(let i=1;i<6;i++){const p=m.o.p.map((a,k)=>b.o.p[k]+(a-b.o.p[k])*i/6);if(p[1]<C.alto(p[0],p[2])){m=null;break;}}
    if(m){if(m!==l.o){l.o=m;l.k=0;}l.k=min(1,l.k+h/(b.bot?3.6:1.8));}else{l.k-=h*1.4;if(l.k<=0){l.k=0;l.o=null;}}
    const s=!m||!l.o?0:l.k>=1&&b.mi>0?2:1,t=performance.now();
    if(s!==l.s||s&&(t-l.t>900||l.e!==l.o.id)){l.s=s;l.t=t;l.e=l.o?.id;todos({k:'l',b:GL(b.id),o:l.e?GL(l.e):0,s});AM.set(b.id,{o:l.e,s,t});}
  };
  const toque=(b,q)=>{
    const v=b.o.v.map((a,i)=>a-q.o.v[i]),r=b.o.p.map((a,i)=>a-q.o.p[i]),V=v[0]**2+v[1]**2+v[2]**2,t=V?CL(-(r[0]*v[0]+r[1]*v[1]+r[2]*v[2])/V,0,DT):0,w=r.map((a,i)=>a+v[i]*t),P=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nb=rota(b.o.q,0,0,1),nq=rota(q.o.q,0,0,1);if(hypot(...w)<4.5)return 1;
    const ce=(a,A,la,c,C)=>{const e=a.map((x,i)=>x-c[i]),k=P(A,C),n=1-k*k,d=P(A,e),f=P(C,e);let s=n<1e-4?0:CL((k*f-d)/n,-la,la),u=CL(P(C,a.map((x,i)=>x+A[i]*s-c[i])),-C.l,C.l);s=CL(P(A,c.map((x,i)=>x+C[i]*u-a[i])),-la,la);return[hypot(...a.map((x,i)=>x+A[i]*s-c[i]-C[i]*u)),s,u];};
    const L=(a,l)=>Object.assign(a,{l}),O=[0,0,0],lb=L(rota(b.o.q,1,0,0),7.4),lq=L(rota(q.o.q,1,0,0),7.4);if(ce(w,L(nb,6.5),6.5,O,L(nq,6.5))[0]<1.8)return 1;
    const x=ce(w,lb,7.4,O,lq),y=ce(w,lb,7.4,O,nq),z=ce(w,nb,6.5,O,lq);const m=Math.min(x[0],y[0],z[0]);if(m>1.3)return 0;return m===x[0]?[x[1],x[2]]:m===y[0]?[y[1],0]:[0,z[2]];
  };
  const roza=(b,a,s)=>{
    const n=performance.now();if(!s||n-(b.rz||0)<900||fue(b))return;b.rz=n;b.ul={a,t:n};b.go=n;const i=s>0?0:1;if(b===yo)PA.vibra(1,400);
    if(abs(s)<4.2||b.hp<=30)derriba(b,a,i);else{b.o.al=[1,1];b.lr=i;b.hp=30;b.o.w[2]+=i?1.6:-1.6;}if(b===yo)V.sacude(.8);
  };
  const CA1=45;
  const vuela=(b,c)=>{
    const d=DT;b.inv=max(0,b.inv-d);const o=b.o,tu=c.u&&!b.ag&&b.fu>0;b.fu=tu?b.fu-11*d:min(100,b.fu+6*d);if(b.fu<=0){b.fu=0;b.ag=true;}if(b.fu>12)b.ag=false;b.tu=!!tu;b.ace=!!c.t;
    if(b.mi<4){b.mr-=d;if(b.mr<=0){b.mi++;b.mr=b.mi<4?9:0;}}if(b.hp<100&&b.hp>30&&performance.now()-b.go>9000)b.hp=min(100,b.hp+4*d);
    const r=hypot(o.p[0],o.p[2]);const ro=roto(b),mm={...c,t:tu?2:+c.t||0};if(ro){mm.a=1;mm.x*=.2;mm.y=mm.y*.2-.1;mm.z*=.2;c.g=c.l=0;o.v[1]-=CA1*d;}else averia(b,mm,d);paso(o,mm,d/2);paso(o,mm,d/2);
    if(cl[0]>.75){const t=RD_T()/1e3%1e5,w=viento(o.p,t,cl[4],(cl[0]-.75)*4*(.35+cl[1])),k=w.k*d;for(let i=0;i<3;i++)o.p[i]+=w.v[i]*d;const z=HA(b.id)%9;o.w[0]+=(sin(t*9.1+z)+sin(t*5.3))*k*.9;o.w[2]+=(sin(t*7.7+z)+sin(t*4.1+2))*k*1.9;o.w[1]+=sin(t*6.3+z)*k*.5;if(b===yo&&w.k>.25)V.sacude(min(.55,w.k*.3));if(w.r<75&&o.p[1]<1500){b.go=performance.now();if(!ro){b.hp-=34*d;if(b.hp<=0)derriba(b,culpa(b));}}}
    if(C.choca(...o.p,1.2))return muere(b,culpa(b),1);
    for(let i=0;i<2;i++)if(o.al[i]&&o.p[1]<180&&C.choca(...rota(o.q,i?-7:7,0,-2).map((a,k)=>a+o.p[k]))){if(ro)return muere(b,culpa(b),1);derriba(b,culpa(b),i);break;}
    if(!b.inv)for(const q of B.values()){if(q===b||q.muerto||q.fuera||q.inv||ds(q.o.p,o.p)>30)continue;const t=toque(b,q);if(!t)continue;if(t===1){const v=q.id;if(q.mio)muere(q,b.id);muere(b,v);return;}roza(b,q.id,t[0]);if(q.mio)roza(q,b.id,t[1]);}
    if(r>9500)return muere(b,null);
    b.fi=false;if(c.g&&!b.inv){b.fi=true;b.rf-=d;while(b.rf<=0){b.rf+=.055;metra(b);}}else b.rf=0;
    fijar(b,d);if(c.l&&b.lo.s===2&&b.mi>0){lanza(b,b.lo.o);b.lo.k=.25;}
  };
  const averia=(b,m,d)=>{
    const o=b.o,h=b.hp,n=h<=30?2:h<=50?1:0;if(h>80)return;
    b.tb-=d;if(b.tb<=0){b.tb=[7,6,2.6][n]*(.7+RN()*.6);b.ta=[.9,1.2,1.5][n];b.td=RN()*9;if(b===yo){SO.cruje(n);PA.vibra(.25+n*.3,250);}}
    if(b.ta>0){b.ta-=d;const k=[1.7,2.1,2.9][n]*min(1,b.ta*3)*d*9,t=performance.now()/1e3+b.td;o.w[2]+=(sin(t*13)+sin(t*7.3))*k*.55;o.w[0]+=(sin(t*11)+sin(t*5.1+1))*k*.2;o.w[1]+=sin(t*8.7)*k*.16;if(b===yo)V.sacude(.18+n*.14);}
    if(n){b.mb-=d;if(b.mb<=0&&b.ma<=0){b.ma=n>1?2.6:2;b.mb=b.ma+(9+RN()*5);b.ta=max(b.ta,1);if(b===yo)SO.apaga();}}
    if(b.ma>0){b.ma-=d;m.a=1;if(b.ma<=0){V.humo(rota(o.q,0,0,-10).map((a,i)=>a+o.p[i]),o.v.map(a=>a*.6),.35,9,[5,2.6,.7],.9,12);if(b===yo)SO.prende();}}
    if(o.al[b.lr])o.al[b.lr]=n>1?.84:1;
  };
  const listo=(b,dt)=>{
    if(b.muerto||b.fuera)return;const o=b.o,md=b.hp<=30&&!roto(b);if(md!==!!b.md){b.md=md;if(md){V.trozo(b,3+b.lr);V.explota(rota(o.q,b.lr?-4:4,0,-1).map((a,i)=>a+o.p[i]),o.v,.3);SO.boom(dis(b),.4);}else if(b.mio&&o.al[b.lr])o.al[b.lr]=1;}
    if(roto(b)){const e=rota(o.q,o.al[0]?-2:2,0,-1).map((a,i)=>a+o.p[i]);if(RN()<dt*55)V.humo(e,o.v.map(a=>a*.25),2.4,5,[.09,.08,.08],.75,8);if(RN()<dt*40)V.humo(e,o.v.map(a=>a*.9),.22,6,[5,2,.5],.9,4);}
    if((o.n>8||o.pe>.6)&&dis(b)<1800)for(const s of[-7.4,7.4])V.humo(rota(o.q,s,0,-3).map((a,i)=>a+o.p[i]),o.v.map(a=>a*.04),.7,1.3,[.95,.96,1],.32,2);
    if(b.hp<50&&RN()<dt*40)V.humo(rota(o.q,0,0,-9).map((a,i)=>a+o.p[i]),o.v.map(a=>a*.2),1.7,3,b.hp<25?[.09,.08,.08]:[.4,.4,.42],.6,6);
  };

  const piensa=b=>{
    const c=b.c||(b.c={h:RN()*9,e:0}),m=b.m,o=b.o,n=performance.now()/1e3;m.t=m.u=m.f=m.g=m.l=0;let q=null,k=6000;
    B.forEach(x=>{if(x===b||fue(x)||x.fuera||x.inv>0)return;const d=ds(x.o.p,o.p)*(x.bot?1.5:1)*(x===c.o?.75:1);if(d<k){k=d;q=x;}});c.o=q;
    let D;const f=rota(o.q,0,0,1),mi=MS.find(x=>x.b===b.id&&x.o&&ds(x.p,o.p)<620);
    if(mi&&c.e<n){c.e=n+2.6;c.ev=RN()<.72?(RN()<.5?1:-1):0;}
    if(c.e>n&&c.ev){const l=rota(o.q,c.ev,.25,.1);D=l;m.t=m.u=1;}
    else if(q){const d=ds(q.o.p,o.p),t=min(2.2,d/(950)),a=q.o.p.map((v,i)=>v+(q.o.v[i]-o.v[i])*t-o.p[i]),L=hypot(...a);D=a.map(v=>v/L);b.pu=D;const e=D[0]*f[0]+D[1]*f[1]+D[2]*f[2];m.t=d>700?1:0;m.u=d>2200&&b.fu>60?1:0;if(d<170&&e>.6)m.f=1;if(e>.997&&d<950)m.g=(n+c.h)%2.6<1?1:0;if(b.lo.s===2&&d>450&&n-(c.u||0)>13){c.u=n;m.l=1;}if(d<130){const l=rota(o.q,1,.4,.6);D=l;}}
    else{if(!c.p||hypot(c.p[0]-o.p[0],c.p[2]-o.p[2])<500)c.p=[RN()*5000-2300,500+RN()*700,RN()*4600-2300];const a=c.p.map((v,i)=>v-o.p[i]),L=hypot(...a);D=a.map(v=>v/L);}
    const r=hypot(o.p[0],o.p[2]);if(r>RM-500){D=[-o.p[0]/r,.05,-o.p[2]/r];}
    if(cl[4]>.2){const e=ojo(RD_T()/1e3%1e5),x=o.p[0]-e[0],z=o.p[2]-e[1],r=hypot(x,z)||1;if(r<1100)D=[x/r*.8-z/r*.5,.1,z/r*.8+x/r*.5];}
    const y=o.p[1],s=C.alto(o.p[0]+o.v[0]*2.5,o.p[2]+o.v[2]*2.5);if(y+o.v[1]*2.8<s+170){D=[D[0],max(.75,abs(D[1])),D[2]];m.f=0;}else if(y>2600)D=[D[0],-.35,D[2]];
    const L=hypot(...D)||1;sigue(o,D.map(v=>v/L),m);m.y=CL(m.y,-.5,.8);return m;
  };

  const D=new Quaternion(),q1=new Quaternion(),q2=new Quaternion(),v1=new Vector3(),v2=new Vector3(),v3=new Vector3(),W=new Vector3(0,1,0),dir=()=>v3.set(0,0,1).applyQuaternion(D).toArray();
  const TE=new Set(),RT={f:0,l:0},TA={x:0,y:0,f:0,l:0,t:0,s:0},CT={x:0,y:0,z:0};let PM=null;
  const VC={y:0,p:0,t:0},cq=new Quaternion(),HD=[0,0,1];
  const cm=new Quaternion(),gira=(x,y,s)=>{s*=se;y*=iv;if(lb){VC.y-=x*s;if(abs(VC.y)>PI)VC.y-=2*PI*Math.sign(VC.y);VC.p=CL(VC.p+y*s,-1.3,1.3);VC.t=performance.now();return;}D.multiply(q1.setFromAxisAngle(v1.set(0,1,0),-x*s)).multiply(q1.setFromAxisAngle(v1.set(1,0,0),y*s)).normalize();if(!yo)return;q1.set(...yo.o.q);const a=D.angleTo(q1);v1.set(0,0,1).applyQuaternion(D);v2.set(0,0,1).applyQuaternion(q1);const e=v1.angleTo(v2);if(e>.8){q2.setFromUnitVectors(v1,v2);D.premultiply(q1.identity().slerp(q2,(e-.8)/e));}};
  const nivela=(dt,k)=>{v1.set(0,0,1).applyQuaternion(D);v2.set(0,1,0).applyQuaternion(D);const c=1-v1.y*v1.y;if(c<.08)return;const x=new Vector3().crossVectors(W,v1).normalize(),u=new Vector3().crossVectors(v1,x),a=atan2(new Vector3().crossVectors(v2,u).dot(v1),v2.dot(u));D.multiply(q1.setFromAxisAngle(v2.set(0,0,1),a*min(1,dt*k*c))).normalize();};
  const PA=MN1({menu:()=>modo==='juego'&&!me.classList.contains('on')?null:me.firstElementChild,
    pulsa:i=>{if(i===9)opciones();else if(i===8)jugadores();else if(i===3)voz();},
    conecta:o=>{if(modo==='juego')aviso(o?'🎮 Mando conectado: palanca izquierda dirige, derecha apunta, R2 acelera, O turbo, L2 freno, X metralla, R1 misil, R3 mirar atras':'🎮 Mando desconectado',5000);else nota(o?'🎮 Mando conectado':'🎮 Mando desconectado');}});
  const ctl=()=>{
    const k=(...a)=>a.some(x=>TE.has(x))?1:0,P=i=>(PM?.b[i]||0)>.4?1:0,o=yo.o,c=CT;
    c.f=k(lb?'KeyQ':'KeyS')||TA.s||P(6);c.t=k(lb?'Space':'KeyW')||PM?.b[7]||(J.classList.contains('JT_TO')&&!c.f?.45:0);c.u=k('ShiftLeft','ShiftRight')||TA.t||P(1);c.g=RT.f||(lb?0:k('Space'))||TA.f||P(0);const l=RT.l||k('KeyE')||TA.l||P(5);c.l=l&&!c.pl?1:0;c.pl=l;
    if(lb)return libre(c,k);
    if(PM&&(PM.rx||PM.ry))gira(PM.rx,PM.ry,DT*1.3);
    const ro=PM?.b[4]>.5;let x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+(ro?PM.x:0),y=k('ArrowUp')-k('ArrowDown')-(ro?PM.y*iv:0),ex=TA.x+(PM&&!ro?PM.x:0),ey=-(TA.y+(PM&&!ro?PM.y:0))*iv;if(hypot(ex,ey)<.03)ex=ey=0;
    if(ex||ey||th2>0){
      if(ex||ey)th2=.45;else th2-=DT;const f=rota(o.q,0,0,1),h=hypot(f[0],f[2]);v1.set(0,0,1).applyQuaternion(D);v2.set(0,1,0).applyQuaternion(D);const de=h>.25&&v2.y>0?new Vector3(-f[2]/h,0,f[0]/h):new Vector3(-1,0,0).applyQuaternion(D),cu=a=>CL(a,-1,1)*(.45+.55*min(1,abs(a)));
      const t=new Vector3(...f).addScaledVector(de,cu(ex)*.95).addScaledVector(v2,cu(ey)*.8);if(ex&&!ey)t.y-=f[1]*.4*abs(ex);t.normalize();q1.setFromUnitVectors(v1,t);q2.identity().slerp(q1,min(1,DT*11));D.premultiply(q2).normalize();if(abs(ey)>.35&&v2.y<.25)vt2=.4;
    }
    const r=hypot(o.p[0],o.p[2]);v1.set(0,0,1).applyQuaternion(D);let fu=0;if(r>RM){v2.set(-o.p[0],0,-o.p[2]).normalize();q1.setFromUnitVectors(v1,v2);q2.identity().slerp(q1,min(1,DT*1.6));D.premultiply(q2);fu=1;}
    sigue(o,dir(),c);if(o.st)ts=.35;if(!fu&&(x||y)){c.x=CL(x,-1,1);if(y)c.y=CL(y,-1,1);c.z=0;ts=.35;}else ts=max(0,ts-DT);
    if(ts)D.slerp(q1.set(...o.q),min(1,DT*(o.st?2.5:8)));else if(vt2>0)vt2-=DT;else nivela(DT,2.4);return c;
  };
  const libre=(c,k)=>{
    const o=yo.o,n=performance.now(),f=rota(o.q,0,0,1),r=hypot(o.p[0],o.p[2]);if(PM&&(PM.rx||PM.ry))gira(PM.rx,PM.ry,DT*2.2);
    const rl=k('ArrowRight')-k('ArrowLeft')+(PM?.b[4]>.5?PM.x:0);let x=CL(k('KeyD')-k('KeyA')+TA.x+(PM&&!(PM.b[4]>.5)?PM.x:0),-1,1),y=CL(k('KeyW','ArrowUp')-k('KeyS','ArrowDown')-TA.y-(PM?.y||0),-1,1);if(abs(x)<.03)x=0;if(abs(y)<.03)y=0;
    if(r>RM)sigue(o,[-o.p[0]/r,0,-o.p[2]/r],c);
    else if(rl){c.x=CL(rl,-1,1);c.y=y;c.z=0;}
    else if(x){const h=hypot(f[0],f[2]),s=h>.25?[-f[2]/h,0,f[0]/h]:rota(o.q,-1,0,0),t=[0,1,2].map(i=>f[i]+s[i]*x*.75+(i===1?y*.7-f[1]*(y?0:.5):0)),L=hypot(...t);sigue(o,t.map(a=>a/L),c);}
    else if(y){sigue(o,f,c);c.x*=.4;c.y=y;}
    else sigue(o,HD,c);
    if(rl||x||y||o.st||r>RM)for(let i=0;i<3;i++)HD[i]=f[i];
    cq.slerp(q1.set(...o.q),min(1,DT*(o.st?2.5:9)));if(c.g)VC.t=n;if(n-VC.t>4500){const e=exp(-3*DT);VC.y*=e;VC.p*=e;}
    D.copy(cq).multiply(q1.setFromAxisAngle(v1.set(0,1,0),VC.y)).multiply(q1.setFromAxisAngle(v1.set(1,0,0),VC.p));return c;
  };
  const agarra=()=>{if(mob||!cv.requestPointerLock)return;try{cv.requestPointerLock()?.catch?.(()=>{});}catch(e){}},SU=()=>{if(AT())document.exitPointerLock();RT.f=RT.l=0;};
  LO(J,'contextmenu',e=>e.preventDefault());
  LO(cv,'pointerdown',e=>{if(modo!=='juego')return;
    if(e.pointerType==='mouse'){e.preventDefault();H.in?.blur();if(!AT()){agarra();if(!RT.n)return;}if(e.button===0)RT.f=1;else if(e.button===2)RT.l=1;return;}
    if(RT.id!=null)return;RT.id=e.pointerId;RT.x=e.clientX;RT.y=e.clientY;cv.setPointerCapture(e.pointerId);});
  LO(document,'mousedown',e=>{if(!AT()||modo!=='juego')return;if(e.button===0)RT.f=1;else if(e.button===2)RT.l=1;});
  LO(document,'mouseup',e=>{if(e.button===0)RT.f=0;else if(e.button===2)RT.l=0;});
  LO(document,'mousemove',e=>{if(!(e.buttons&1))RT.f=0;if(!(e.buttons&2))RT.l=0;if(modo==='juego'&&(AT()||RT.n)&&hypot(e.movementX,e.movementY)<400)gira(e.movementX,e.movementY,.0016);});
  LO(document,'pointerlockerror',()=>{RT.n=1;});
  LO(document,'pointerlockchange',()=>{if(AT())RT.n=0;else{RT.f=RT.l=0;if(modo==='juego'&&!me.classList.contains('on'))aviso('Clic para volar con el raton',2500);}});
  LO(cv,'pointermove',e=>{if(e.pointerId===RT.id&&e.pointerType!=='mouse'){gira(e.clientX-RT.x,e.clientY-RT.y,.0045);RT.x=e.clientX;RT.y=e.clientY;}});
  for(const f of['pointerup','pointercancel'])LO(cv,f,e=>{if(e.pointerId===RT.id)RT.id=null;});
  LO(cv,'wheel',e=>{if(modo!=='juego')return;e.preventDefault();zo=CL(zo*exp(e.deltaY*.001),.6,4);LS('JT_D',zo.toFixed(2));},{passive:false});
  const TK=['KeyQ','KeyW','KeyA','KeyS','KeyD','KeyE','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','KeyC'];
  LO(window,'keydown',e=>{
    if(modo!=='juego'||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey)return;
    if(e.code==='Enter'){e.preventDefault();return charla();}if(e.code==='KeyM'&&!e.repeat)return voz();
    if(TK.includes(e.code)){e.preventDefault();TE.add(e.code);}
  });
  const suelta=()=>{TE.clear();RT.f=RT.l=0;Object.assign(TA,{x:0,y:0,f:0,l:0,t:0,s:0,v:0});};
  LO(window,'keyup',e=>TE.delete(e.code));LO(window,'blur',suelta);
  LO(document,'visibilitychange',()=>{suelta();ul=0;mz.f=mz.s=0;SO.pausa(document.hidden);});

  const H={rec:el('div','JT_RE'),ra:el('div','JT_RA'),no:el('div','JT_NO'),av:el('div','JT_AV'),mi:el('canvas','JT_MI'),ba:el('div','JT_BA'),mu:el('div','JT_MU'),pu:el('div','JT_PU'),na:el('div','JT_NA'),pi:el('div','JT_PP'),mr:el('div','JT_MR'),ve:el('div','JT_VE'),fe:el('div','JT_FL','➤'),fm:el('div','JT_FL JT_FM','➤'),re:el('div','JT_RT'),rd:el('span')};H.re.append(H.rd);
  H.mi.width=H.mi.height=128;
  const BR=(t,n,c)=>{const d=el('div','JT_BR '+c),p=el('div','JT_PI'),i=el('i'),s=el('span','',t);d.title=n;p.append(el('u'),i);d.append(s,p);H.ba.append(d);return d;},BV=(d,v)=>d.style.setProperty('--v',v.toFixed(3));
  H.vi=BR('❤️','Vida','v');H.fu=BR('⚡','Turbo','f');H.ms=el('span','JT_FC');H.ms.title='Misiles';H.ba.append(H.ms);
  const bm=el('button','JT_B JT_BM','☰'),bc=el('button','JT_B JT_BC','💬'),bv=el('button','JT_B JT_BV no','🎤'),bj=el('button','JT_B JT_BJ','🧑');bj.setAttribute('aria-label','Jugadores');bm.setAttribute('aria-label','Menu');bc.setAttribute('aria-label','Chat');
  hu.append(H.rec,H.ra,H.no,H.av,H.mi,H.ba,H.ve,H.na,H.pi,H.pu,H.mu,H.fe,H.fm,H.re,H.mr,bm,bc,bv,bj);
  const micro=()=>{bv.classList.toggle('no',!VZ.on);bv.setAttribute('aria-label',VZ.on?'Silenciar microfono':'Abrir microfono');},habla=async()=>{if(await VZ.abre()===false&&modo==='juego')aviso('Sin permiso de microfono, igual escuchas a los demas',4000);};micro();
  const voz=()=>VZ.on?VZ.calla():habla();
  const voces=()=>{const f=v1.set(0,0,1).applyQuaternion(D),w=atan2(f.x,f.z);for(const p of GE.keys()){const b=B.get(p);if(b&&!b.fuera&&yo)VZ.lugar(p,b.o.p[0]-yo.o.p[0],b.o.p[2]-yo.o.p[2],w);else VZ.lejos(p);if(b)b.vo=VZ.habla(p);}bv.classList.toggle('ha',VZ.on&&VZ.habla());};
  bv.onclick=voz;bj.onclick=()=>jugadores();bm.onclick=()=>opciones();bc.onclick=()=>charla();
  const pal=el('div','JT_PA'),nub=el('i');pal.append(nub);const bts=el('div','JT_BT');hu.append(pal,bts);const BO={};
  for(const[k,t,n]of[['l','🚀','Misil'],['f','🔥','Metralla'],['t','⚡','Turbo'],['s','🛑','Freno'],['v','👀','Mirar atras']]){
    const b=el('button','JT_B JT_T'+k,t);b.setAttribute('aria-label',n);BO[k]=b;bts.append(b);let u,v;
    b.addEventListener('pointerdown',e=>{e.preventDefault();TA[k]=1;u=e.clientX;v=e.clientY;b.classList.add('on');try{b.setPointerCapture(e.pointerId);}catch(x){}});
    if(k==='f')b.addEventListener('pointermove',e=>{if(TA.f){gira(e.clientX-u,e.clientY-v,.0045);u=e.clientX;v=e.clientY;}});for(const f of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(f,()=>{TA[k]=0;b.classList.remove('on');});
  }
  const mv=e=>{const r=pal.getBoundingClientRect(),q=r.width/2;let x=(e.clientX-r.left-q)/q,y=(e.clientY-r.top-q)/q;const n=hypot(x,y);if(n>1){x/=n;y/=n;}const z=v=>abs(v)<.1?0:CL((abs(v)-.1)/.8,0,1)*Math.sign(v);TA.x=z(x);TA.y=z(y);nub.style.transform=`translate(${x*q*.6}px,${y*q*.6}px)`;};
  pal.addEventListener('pointerdown',e=>{e.preventDefault();pal.setPointerCapture(e.pointerId);mv(e);});pal.addEventListener('pointermove',e=>{if(pal.hasPointerCapture(e.pointerId))mv(e);});
  for(const f of['pointerup','pointercancel'])pal.addEventListener(f,()=>{TA.x=TA.y=0;nub.style.transform='';});
  const toca=()=>J.classList.add('JT_TO');if(mob)toca();LO(window,'pointerdown',e=>{if(e.pointerType==='touch')toca();});

  const nota=(t,c)=>{const d=el('div',c||'',t);H.no.append(d);while(H.no.childElementCount>5)H.no.firstChild.remove();setTimeout(()=>d.remove(),c?9000:5000);};
  let avt=0;const aviso=(t,s=3500)=>{H.av.textContent=t;H.av.classList.add('on');clearTimeout(avt);avt=setTimeout(()=>H.av.classList.remove('on'),s);};
  const charla=()=>{
    if(H.in)return H.in.focus();const i=H.in=el('input','JT_IN');i.maxLength=120;i.placeholder='Mensaje para la sala';i.enterKeyHint='send';TE.clear();
    const c=()=>{if(H.in!==i)return;H.in=null;i.remove();};
    i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const t=LI(i.value,120);if(t){todos({k:'t',t});nota(mn()+': '+t,'ch');}c();}else if(e.key==='Escape')c();};i.onblur=c;hu.append(i);i.focus();
  };

  const mapa=el('canvas');mapa.width=mapa.height=256;{const S=V.mapa.width/23000,R2=6500;mapa.getContext('2d').drawImage(V.mapa,(11500-R2)*S,(11500-R2)*S,2*R2*S,2*R2*S,0,0,256,256);}
  const alarmas=(dt)=>{
    if(modo!=='juego'||!yo||yo.muerto){alm='';inc=null;SO.suelo(0);H.fm.style.display=H.fe.style.display='none';return;}
    const n=performance.now(),o=yo.o,al=o.p[1]-C.alto(o.p[0],o.p[2]);let t='',ap=0,mm=null,md=1e9,ab=null,ro=roto(yo);
    for(const m of MS)if(m.o&&m.b==='yo'){const d=ds(m.p,o.p);if(d<md){md=d;mm=m;}}
    AM.forEach((a,k)=>{if(a.o==='yo'&&a.s&&n-a.t<1700&&B.has(k)&&!B.get(k).muerto){if(a.s>ap||a.s===ap&&ab&&ds(B.get(k).o.p,o.p)<ds(ab.o.p,o.p))ab=B.get(k);ap=max(ap,a.s);}});if(!ap)ay=n;
    if(mm)inc={m:mm,b:B.get(mm.a),p:[...mm.p],v:[...mm.v],n:nom(mm.a),d:md,t:n};else if(ab&&n-ay>400&&!ro)inc={b:ab,p:[...ab.o.p],n:nom(ab.id),d:ds(ab.o.p,o.p),t:n};else if(inc&&n-inc.t>1100)inc=null;
    ad-=dt;sb=al<(sb?125:100);const ob=[.5,1,1.5,2].some(t=>C.choca(o.p[0]+o.v[0]*t,o.p[1]+o.v[1]*t,o.p[2]+o.v[2]*t)),su=sb||ob||o.v[1]<-8&&al/-o.v[1]<3.2;
    SO.suelo((ro||su&&!mm)&&!document.hidden,ro||ob||al<60||o.v[1]<0&&al/-o.v[1]<1.7);
    if(mm){const k=CL(1-md/1800,0,1);t='🚀 MISIL '+mk(md)+(md<650?' · GIRA YA':'');if(ad<=0){ad=.62-.55*k;SO.misil(k);PA.vibra(.25+.6*k,60);}}
    else if(su||ro){t='suelo';}
    else if(ap){t=ap>1?'🎯 Te fijaron':'👁️ Te estan apuntando';if(ad<=0){ad=ap>1?.22:.55;SO.mira();}}
    else if(o.pe>.55&&!yo.cae){t='lento';if(ad<=0){ad=.35;SO.lento();}}
    alm=t;flecha(H.fm,mm&&mm.p,1);
  };
  const flecha=(e,p,s)=>{if(!p||(V.pantalla(p,pt).v&&!s)){e.style.display='none';return;}e.style.display='';const w=J.clientWidth,h=J.clientHeight;if(pt.v){e.style.transform=`translate(${pt.x|0}px,${pt.y|0}px) rotate(90deg) translate(-34px)`;return;}const r=min(w,h)*.36;e.style.transform=`translate(${w/2+pt.dx*r|0}px,${h/2+pt.dy*r|0}px) rotate(${atan2(pt.dy,pt.dx)}rad)`;};
  let pk=0,ps=0;
  const marcas=()=>{
    const ju=modo==='juego'&&yo,l=yo?.lo;let ce=null,cd=1e9;
    for(const b of B.values()){
      if(b===yo)continue;const e=b.et2,d=dis(b);let ok=ju&&!b.muerto&&!b.fuera&&!yo.muerto&&d<7000;if(ok&&d<cd&&!roto(b)){cd=d;ce=b;}ok=ok&&V.pantalla(b.o.p,pt).v;e.style.display=ok?'':'none';if(!ok)continue;
      e.style.transform=`translate(${pt.x|0}px,${pt.y|0}px)`;const n=nom(b.id).replace(/ #\w{4}$/,'')+(b.vo?' 🔊':'')+' · '+mk(d);if(b.nn!==n)b.en.textContent=b.nn=n;b.eb.style.setProperty('--v',b.hp/100);b.ec.style.borderColor=b.col;const f=l&&l.o===b?l.s===2?2:1:0;if(b.fj!==f){b.fj=f;b.ec.className=f===2?'fi':f?'ap':'';}if(f)b.ec.style.setProperty('--k',l.k);
    }
    flecha(H.fe,ce&&ce.o.p);const o=yo?.o;lp=null;if(!ju||yo.muerto||atr){H.na.style.display=H.pi.style.display=H.pu.style.display='none';return;}
    {const p=V.pantalla(dir().map((x,i)=>x*2500+cam.p[i]),pt);H.pu.style.display=p.v?'':'none';H.pu.style.transform=H.mu.style.transform=`translate(${p.x-J.clientWidth/2|0}px,${p.y-J.clientHeight/2|0}px)`;}
    const f=rota(o.q,0,0,1),d=dir(),a=Math.acos(CL(f[0]*d[0]+f[1]*d[1]+f[2]*d[2],-1,1)),v=a>.07&&V.pantalla(f.map((x,i)=>x*2500+cam.p[i]),pt).v;H.na.style.display=v?'':'none';if(v)H.na.style.transform=`translate(${pt.x|0}px,${pt.y|0}px)`;
    const c=l.o||ce;let q=c&&ds(c.o.p,o.p)<1300;if(q){const t=ds(c.o.p,o.p)/950;const w=c.o.p.map((x,i)=>x+(c.o.v[i]-o.v[i])*t);q=V.pantalla(w,pt).v;if(q)lp=w;}cd1=q?ds(c.o.p,cam.p):900;H.pi.style.display=q?'':'none';if(q)H.pi.style.transform=`translate(${pt.x|0}px,${pt.y|0}px)`;
    const n=performance.now();if(l.s===1&&n-pk>240-120*l.k){pk=n;SO.listo();}if(l.s===2&&ps!==2)SO.fijado();ps=l.s;
  };
  const hud=()=>{
    if(modo!=='juego'||!yo)return;const o=yo.o;
    BV(H.vi,max(0,yo.hp)/100);BV(H.fu,yo.fu/100);H.vi.style.setProperty('--h',max(0,yo.hp)*1.25|0);H.vi.classList.toggle('al',yo.hp<30);H.fu.classList.toggle('al',yo.ag);
    const ms='🚀'.repeat(yo.mi)+'▫️'.repeat(4-yo.mi);if(H.ms.textContent!==ms){H.ms.textContent=ms;BO.l.dataset.n=yo.mi;}H.ve.textContent=Math.round(o.V*3.6)+' km/h · '+Math.round(max(0,o.p[1]-C.alto(o.p[0],o.p[2])))+' m · '+(o.n>1?1+(o.n-1)/2:o.n).toFixed(1).replace('.',',')+' G';voces();
    const l=[...B.values()].filter(b=>!b.fuera).sort((a,b)=>b.ba-a.ba||(a.id<b.id?-1:1));for(const b of l)if(!b.bot&&b.ba>rec.v)rec={v:b.ba,n:nom(b.id)};
    H.rec.textContent=rec.v?'👑 Record de la sala: '+rec.n+' · '+rec.v:'👑 Record de la sala: nadie todavia';
    H.ra.replaceChildren(...l.map((b,i)=>{const d=el('div',b===yo?'yo':''),p=el('i');p.style.background=b.col;d.append(p,el('span','',(i+1)+'. '+nom(b.id)),...(b.vo?[el('span','v','🔊')]:[]),el('b','',b.ba));return d;}));
    hu.style.setProperty('--n',l.length);H.mr.classList.toggle('on',!!yo.muerto);if(yo.muerto)H.mr.textContent='Volves al aire en '+max(1,Math.ceil(3-(performance.now()-yo.muerto)/1e3));
    H.mu.classList.toggle('on',performance.now()-az<160);
    const x=H.mi.getContext('2d'),P=v=>(v/13000+.5)*128;x.clearRect(0,0,128,128);x.drawImage(mapa,0,0,128,128);x.strokeStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(64,64,RM/13000*128,0,7);x.stroke();x.fillStyle='#ff4a2a';for(const m of MS)x.fillRect(P(m.p[0])-1,P(m.p[2])-1,2.5,2.5);
    for(const b of l){if(b.muerto)continue;const f=rota(b.o.q,0,0,1);x.save();x.translate(P(b.o.p[0]),P(b.o.p[2]));x.rotate(PI-atan2(f[0],f[2]));x.fillStyle=b.col;x.strokeStyle=b===yo?'#fff':'#000';x.lineWidth=1.2;x.beginPath();x.moveTo(0,-6);x.lineTo(4,4);x.lineTo(-4,4);x.closePath();x.fill();x.stroke();x.restore();}
  };

  const RS=42,DV=new DataView(new ArrayBuffer(9+RS*4));
  const manda=()=>{
    const L=[...B.values()].filter(b=>b.mio);if(!L.length||!R||solo||modo!=='juego')return;DV.setUint8(0,1);DV.setFloat64(1,performance.now()/1e3);let o=9;
    for(const b of L.slice(0,4)){const z=b.o;DV.setUint8(o,(b.bot?+b.id[1]:0)|b.lr<<4);for(let i=0;i<3;i++){DV.setFloat32(o+1+i*4,z.p[i]);DV.setFloat32(o+13+i*4,z.v[i]);}for(let i=0;i<4;i++)DV.setInt16(o+25+i*2,z.q[i]*32767);DV.setUint8(o+33,max(0,Math.ceil(b.hp)));DV.setUint8(o+34,(b.fi?1:0)|(b.tu?2:0)|(b.inv>0?4:0)|(b.muerto?8:0)|(z.al[0]?16:0)|(z.al[1]?32:0)|(b.ace?64:0)|(V.nivel>0?128:0));DV.setUint8(o+35,min(255,b.ba));DV.setInt8(o+36,CL(z.n*6,-127,127));DV.setInt8(o+37,z.s[0]*100);DV.setInt8(o+38,z.s[1]*100);(b.pu||rota(z.q,0,0,1)).forEach((a,i)=>DV.setInt8(o+39+i,CL(a,-1,1)*120));o+=RS;}
    R.rapido(new Uint8Array(DV.buffer.slice(0,o)));
  };
  const llega=(p,u)=>{
    if(modo!=='juego'||u[0]!==1||(u.length-9)%RS||u.length>9+RS*4)return;const g=GE.get(p);if(!g)return;const n=performance.now(),d=new DataView(u.buffer,u.byteOffset,u.length),t=d.getFloat64(1);g.vi=n;if(!Number.isFinite(t))return;
    for(let o=9;o<u.length;o+=RS){
      const lr=d.getUint8(o)>>4,i=d.getUint8(o)&15;if(lr>1||i>3||i&&jf==='yo')continue;const k=i?'b'+i:p,P=[1,5,9].map(x=>d.getFloat32(o+x)),v=[13,17,21].map(x=>d.getFloat32(o+x)),q=[25,27,29,31].map(x=>d.getInt16(o+x)/32767),Z=hypot(...q);
      if(![...P,...v].every(Number.isFinite)||hypot(...P)>14000||hypot(...v)>700||Z<.5)continue;
      const f=d.getUint8(o+34);g.q=f>>7;let b=B.get(k);if(!b){b=avi(k,{muerto:f&8?n:0});b.o.p=[...P];b.o.v=v;b.o.q=q;}
      if(b.mio)continue;if(i&&b.ow!==p){b.ow=p;b.bf.length=0;b.of=null;}
      const e=n/1e3-t;b.of=b.of==null||abs(e-b.of)>2?e:min(b.of+.0006,e);b.vi=n;b.fuera=false;if(b.bf.length&&t<=b.bf.at(-1).t)continue;b.bf.push({t,p:P,v,q:q.map(a=>a/Z)});if(b.bf.length>12)b.bf.shift();
      b.lr=lr;b.hp=min(100,d.getUint8(o+33));b.fi=!!(f&1);b.tu=!!(f&2);b.ace=!!(f&64);{const a=[39,40,41].map(x=>d.getInt8(o+x)),L=hypot(...a);b.pu=L>20?a.map(x=>x/L):null;}b.inv=f&4?.5:0;b.ba=d.getUint8(o+35);b.o.n=d.getInt8(o+36)/6;b.o.s=[d.getInt8(o+37)/100,d.getInt8(o+38)/100,0];
      if(f&8){if(!b.muerto)b.muerto=n;}else if(b.muerto&&n-b.muerto>900){b.muerto=0;b.pt=0;b.bf.splice(0,b.bf.length-1);b.o.p=[...P];b.o.al=[1,1];}
      if(!b.muerto)for(let j=0;j<2;j++)if(b.o.al[j]&&!(f&(16<<j)))parte(b,j);
    }
  };
  const ajeno=(b,dt)=>{
    const n=performance.now(),o=b.o;if(n-b.vi>3500){b.fuera=true;b.fi=false;return;}const L=b.bf;if(!L.length)return;const t=n/1e3-b.of-.12;while(L.length>2&&L[1].t<=t)L.shift();
    const a=L[0],c=L[1];let P,q=a.q;
    if(c&&t<=c.t){const h=c.t-a.t||1,f=CL((t-a.t)/h,0,1),f2=f*f,f3=f2*f;P=a.p.map((x,i)=>x*(2*f3-3*f2+1)+a.v[i]*h*(f3-2*f2+f)+c.p[i]*(3*f2-2*f3)+c.v[i]*h*(f3-f2));q1.set(...a.q).slerp(q2.set(...c.q),f);q=q1.toArray();o.v=a.v.map((x,i)=>x+(c.v[i]-x)*f);}
    else{const e=c||a,f=CL(t-e.t,0,.4);P=e.p.map((x,i)=>x+e.v[i]*f);q=e.q;o.v=[...e.v];}
    const k=ds(P,o.p)>120?1:1-exp(-20*dt);o.p=o.p.map((x,i)=>x+o.v[i]*dt*(k<1?1:0));o.p=o.p.map((x,i)=>x+(P[i]-x)*k);q1.set(...o.q).slerp(q2.set(...q),1-exp(-20*dt));o.q=q1.toArray();o.V=hypot(...o.v);o.pos+=((b.tu?2:b.ace?1:0)-o.pos)*min(1,dt*3);
    if(b.fi&&!b.muerto){b.rf-=dt;if(b.rf<=0){b.rf=.055;metra(b);}}else b.rf=0;
  };
  const dueno=(p,b)=>b&&!b.mio&&(b.id===p||b.bot&&p===jf);
  const dato=(p,d)=>{
    if(!d||typeof d!=='object')return;const g=GE.get(p);if(!g)return;const n=performance.now();
    if(d.k==='y'){g.q=d.q|0;const v=AM_V(N,d.e,'jets',p);if(v){g.n=v.n+' #'+v.p.slice(-4);g.p=v.p;}if(d.r&&d.r.v>rec.v&&d.r.v<1000)rec={v:d.r.v|0,n:LI(d.r.n,34)};}
    else if(d.k==='g'){const b=d.b?B.get(d.b):yo;if(!b||!b.mio||!(d.d>0))return;const a=LC(d.a);if(a!==p&&(p!==jf||!/^b\d$/.test(a)))return;dano(b,min(20,+d.d),a);}
    else if(d.k==='m'){const b=B.get(LC(d.v));if(!dueno(p,b))return;const a=d.a?LC(String(d.a)):null;if(b.muerto&&n-b.muerto>300)return;b.muerto=n;cayo(b,a,d.x);}
    else if(d.k==='d'){const b=B.get(LC(d.v));if(dueno(p,b)&&!b.muerto)punto(b,d.a?LC(String(d.a)):null);}
    else if(d.k==='c'){const b=B.get(LC(d.b)),o=B.get(LC(d.o));if(!dueno(p,b)||!o||o===b||n-(b.ut||0)<150||MS.length>40)return;if(!Array.isArray(d.q)||d.q.length!==6||!d.q.every(Number.isFinite)||hypot(...d.q.slice(3))>900||ds(d.q,b.o.p)>600)return;b.ut=n;lanza(b,o,d.q);}
    else if(d.k==='l'){const b=B.get(LC(d.b));if(dueno(p,b))AM.set(b.id,{o:LC(String(d.o)),s:min(2,d.s|0),t:n});}
    else if(d.k==='i')az=n;
    else if(d.k==='t'){if(n-(g.ch||0)<700)return;g.ch=n;const t=LI(d.t,120);if(t)nota(nom(p)+': '+t,'ch');}
  };
  const ficha=()=>({k:'y',q:V.nivel,e:AM_F(pf,'jets',R.yo),r:rec.v?rec:0});
  const quien=async()=>{pf=await AM_Y().catch(()=>null);};
  const red=async()=>{
    if(R)return R;await window.__PL;N=N||await SL_N1();
    R=RD1({j:'jets6',max:8,conecta:(p,c)=>VZ.une(p,c),
      sala:c=>{sala=c;if(modo==='juego'&&M&&M.sem!==c)arranca(c);},
      entra:p=>{GE.set(p,{vi:performance.now(),q:0,n:''});if(lj)setTimeout(()=>lj&&jugadores(),900);R.a(p,ficha());if(modo==='juego')setTimeout(()=>GE.has(p)&&nota('👋 Entro '+nom(p)),900);},
      sale:p=>{if(modo==='juego'&&GE.has(p))nota('🚪 Salio '+nom(p));GE.delete(p);VZ.MU.delete(p);saca(p);if(lj)jugadores();},
      lleno:()=>{vuelve();menu('Sala llena');},rapido:llega,dato});
    return R;
  };

  const arranca=s=>{
    [...B.keys()].forEach(saca);Q.length=MS.length=0;AM.clear();if(sem!==s)rec={v:0,n:''};sem=s;
    lj=0;modo='juego';yo=avi('yo',{mio:true});nace(yo);J.classList.add('JT_JU');document.body.classList.add('JT_ON');me.replaceChildren();me.classList.remove('on');agarra();bots();
    if(!ayu){ayu=1;aviso(J.classList.contains('JT_TO')?'Palanca dirige · 🔥 metralla · 🚀 misil · ⚡ turbo · 🛑 freno · 👀 atras':lb?'WASD vuela · Raton apunta la metralla · Clic metralla · Clic derecho misil · Espacio acelera · Shift turbo · Q freno · C atras':'Raton dirige · Clic metralla · Clic derecho misil · W acelera · Shift turbo · S freno · C mira atras',7500);}
  };
  const vuelve=()=>{
    SU();if(atras){const f=atras;atras=null;f();}
    VZ.calla();if(R)R.salir();solo=false;sala='';modo='menu';[...B.keys()].forEach(saca);GE.clear();Q.length=MS.length=0;AM.clear();yo=null;TE.clear();rec={v:0,n:''};J.classList.remove('JT_JU');document.body.classList.remove('JT_ON');bots();
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  };
  let sem='';const M={get sem(){return sem;}};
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

  const BT=(t,f,c)=>{const b=el('button',c||'RD_B1',t);b.type='button';b.onclick=f;if(/JT_GR/.test(c))b.dataset.mando=1;if(/^(Volver|Seguir)$/.test(t))b.dataset.atras=1;return b;};
  let lj=0;const caja=(...a)=>{lj=0;const d=el('div','JT_CA');d.append(...a);me.replaceChildren(d);me.classList.add('on');return d;};
  let lis=null;
  const menu=(t,esp)=>{
    if(fin)return;lis=null;if(esp)return caja(el('h2','','✈️ Guerra de Jets'),el('p','',t),el('div','JT_ES'));
    const an=ini;ini='';const q=el('p','JT_Q');q.append('Jugas como ',el('b','',pf?pf.n:'invitado'),' ',BT(pf?'Cambiar':'✏️ Poner apodo',apodo,'JT_L'));
    lis=el('div','JT_LI');const co=el('input');co.placeholder='Codigo de sala';co.maxLength=8;co.autocapitalize='characters';co.autocomplete='off';co.value=an;co.setAttribute('aria-label','Codigo de sala');
    const un=()=>{const c=co.value.trim().toUpperCase();if(!RC.test(c))return co.focus();juega(r=>r.entrar(c,false),'Entrando a la sala '+c);};co.onkeydown=e=>{if(e.key==='Enter')un();};
    const f=el('div','JT_F');f.append(co,BT('Unirse',un));
    caja(el('h2','','✈️ Guerra de Jets'),...(t?[el('p','JT_ER',t)]:[]),q,BT('▶ Jugar',()=>juega(r=>r.jugar(),'Buscando partida'),'RD_B1 JT_GR'),BT('🔒 Crear sala',()=>juega(r=>r.entrar(RD_C(),false,true),'Creando sala')),f,lis,BT('⚙️ Opciones y creditos',opciones,'JT_L'));
    red().then(r=>!fin&&modo==='menu'&&lis&&r.ver(l=>pinta(l))).catch(()=>{});
  };
  const pinta=l=>{if(!lis)return;l=l.filter(x=>x.n<x.m).slice(0,5);lis.replaceChildren(...(l.length?[el('p','','Partidas abiertas')]:[]),...l.map(x=>BT(x.c+' · '+x.n+' de '+x.m,()=>juega(r=>r.entrar(x.c,true),'Entrando a la sala '+x.c))));};
  const apodo=()=>{
    const i=el('input');i.maxLength=24;i.placeholder='Tu apodo';i.value=LS('cw_n')||'';
    const ok=async()=>{const x=LI(i.value,24);if(!x)return i.focus();AM_G(x);await quien();menu();};
    i.onkeydown=e=>{if(e.key==='Enter')ok();};caja(el('h2','','Tu apodo'),el('p','','Es el mismo de Secret Chat y Notas Anonimas'),i,BT('Guardar',ok),BT('Volver',()=>menu(),'JT_L'));i.focus();
  };
  const cierra=()=>{lj=0;me.replaceChildren();me.classList.remove('on');agarra();};
  const jugadores=()=>{
    SU();
    caja(el('h2','','🧑 Jugadores'),...(GE.size?[]:[el('p','','Todavia no hay otras personas')]),...[...GE].map(([p,g])=>{
      const d=el('div','JT_JG'),m=BT('',()=>{VZ.MU.has(p)?VZ.MU.delete(p):VZ.MU.add(p);jugadores();});m.textContent=VZ.MU.has(p)?'🔇':'🔊';m.setAttribute('aria-label',VZ.MU.has(p)?'Escuchar':'Silenciar');d.append(el('span','',nom(p)),m);
      if(g.p)d.append(BT(AM_S(g.p)?'Siguiendo':'👤 Seguir',()=>{AM_C(g.p,g.n.slice(0,-6));jugadores();}));return d;
    }),el('p','JT_CR','Seguir: ves sus notas en Notas Anonimas y lo podes invitar a jugar. Solo se puede con quien tiene apodo.'),...(solo?[]:[BT('📨 Invitar con QR o enlace',invita)]),BT('Volver',cierra,'RD_B1 JT_GR'));lj=1;
  };
  const invita=()=>{SU();caja(el('h2','','📨 Sala '+sala),AM_P(sala,'Guerra de Jets'),BT('Volver',cierra,'RD_B1 JT_GR'));};
  const opciones=()=>{
    SU();const ju=modo==='juego',s=el('select');[['a','Automatica'],['0','Baja'],['1','Media'],['2','Alta']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;s.append(o);});s.value=LS('JT_Q')??'a';s.setAttribute('aria-label','Calidad');
    s.onchange=()=>{const a=s.value==='a';LS('JT_Q',a?null:s.value);mz={n:0,s:0,t:0,f:0};if(!a){V.escalar(1);V.nivelar(+s.value);}};
    const l=el('label','JT_F');l.append(el('span','','Calidad'),s);
    const F=(t,e)=>{const l=el('label','JT_F');e.setAttribute('aria-label',t);l.append(el('span','',t),e);return l;},ra=(a,b,v,f)=>{const i=el('input');i.type='range';i.min=a;i.max=b;i.step='any';i.value=v;i.oninput=()=>f(+i.value);return i;};
    const sr=el('select');[['0','Dirige el avion'],['1','Mira y apunta la metralla']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;sr.append(o);});sr.value=String(lb);sr.onchange=()=>{lb=+sr.value;LS('JT_R',lb?'1':null);if(yo){D.set(...yo.o.q);cq.copy(D);VC.y=VC.p=0;rota(yo.o.q,0,0,1).forEach((a,i)=>HD[i]=a);}tx.textContent=ay();};
    const ay=()=>lb?'WASD: volar · flechas izquierda y derecha: rolar · Raton: mirar y apuntar la metralla · Clic: metralla · Clic derecho o E: misil · Espacio: acelerar · Shift: turbo · Q: freno · C: mirar atras · Rueda: alejar la vista · Enter: chat · M: microfono · Esc: soltar el raton':'Raton: dirigir, el avion va hacia el circulo · Clic o Espacio: metralla · Clic derecho o E: misil · W: acelerar · Shift: turbo · S: freno · A, D y flechas: control directo para piruetas · C: mirar atras · Rueda: alejar la vista · Enter: chat · M: microfono · Esc: soltar el raton',tx=el('p','JT_CR',ay());
    const ii=el('input');ii.type='checkbox';ii.checked=iv<0;ii.onchange=()=>{iv=ii.checked?-1:1;LS('JT_I',iv<0?'1':null);};const aj=[F(J.classList.contains('JT_TO')?'Deslizar el dedo':'Raton',sr),F('Campo de vision',ra(45,105,fv,v=>{fv=v;LS('JT_F',v.toFixed(0));})),F('Sensibilidad',ra(.3,3,se,v=>{se=v;LS('JT_S',v.toFixed(2));})),F('Invertir arriba y abajo',ii),F('Distancia',ra(.6,4,zo,v=>{zo=v;LS('JT_D',v.toFixed(2));}))];const c=()=>ju?cierra():menu();
    const m=BT(SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido',()=>{SO.mudo=!SO.mudo;m.textContent=SO.mudo?'🔇 Sonido apagado':'🔊 Sonido prendido';});
    caja(el('h2','',ju?'Sala '+(solo?'sin conexion':sala):'Opciones'),BT(ju?'Seguir':'Volver',c,'RD_B1 JT_GR'),...(ju&&!solo?[BT('📨 Invitar',invita)]:[]),l,...aj,m,...(ju?[BT('Salir de la partida',()=>{vuelve();menu();})]:[]),
tx,el('p','JT_CR','Para fijar un misil centra al enemigo hasta que el cuadro quede rojo. Para escapar de uno gira fuerte cuando este cerca. El puntito amarillo marca donde tirar.'),
      el('p','JT_CR','🎮 Mando: palanca izquierda dirige · con L1 rola · derecha apunta · R3: mirar atras · X (A en Xbox): metralla · R1: misil · R2: acelerar · O (B en Xbox): turbo · L2: freno · Triangulo: microfono · Start: menu · Select: jugadores'),cre());
  };

  const camara=dt=>{
    if(modo==='menu'||!yo){cir+=dt*.15;const b=B.get('b1')||[...B.values()][0];if(!b)return;const p=b.o.p;cam.p=[p[0]+sin(cir)*34,p[1]+9+sin(cir*.7)*5,p[2]+cos(cir)*34];cam.a=p;cam.u=[0,1,0];cam.fov=58;return;}
    const re=innerHeight>innerWidth;atr=!yo.muerto&&(TE.has('KeyC')||!!TA.v||PM?.b[11]>.5);
    if(atr){const f=rota(yo.o.q,0,0,1),k=zo*(re?1.35:1);cam.p=yo.o.p.map((a,i)=>a+f[i]*24*k+(i===1?6.5*k:0));const s=C.alto(cam.p[0],cam.p[2])+2;if(cam.p[1]<s)cam.p[1]=s;cam.a=cam.p.map((a,i)=>a-f[i]*100);const u=rota(yo.o.q,0,1,0);cam.u=[u[0]*.4,.6+u[1]*.4,u[2]*.4];cam.fov=fv+6;return;}
    if(lb||yo.muerto||cm.angleTo(D)>1.6)cm.copy(D);else cm.slerp(D,1-exp(-dt*6.5));
    const f=v1.set(0,0,1).applyQuaternion(cm),u=v2.set(0,1,0).applyQuaternion(cm);
    if(yo.muerto)cam.p=cam.p.map((a,i)=>a+(-[f.x,f.y,f.z][i]*22+(i===1?14:0))*dt);else{const d=(re?29:21)+yo.o.V*.02+yo.o.pos;cam.p=yo.o.p.map((a,i)=>a-[f.x,f.y,f.z][i]*d*zo+[u.x,u.y,u.z][i]*7.2*zo);}
    const s=C.alto(cam.p[0],cam.p[2])+2;if(cam.p[1]<s)cam.p[1]=s;cam.a=cam.p.map((a,i)=>a+[f.x,f.y,f.z][i]*100);cam.u=[u.x,u.y,u.z];cam.fov+=(fv+(re?10:0)+yo.o.pos*4-cam.fov)*min(1,dt*3);if(yo.o.pos>.5&&!yo.muerto)cam.p[1]+=sin(performance.now()*.06)*.03;
  };
  const retro=()=>{
    const v=inc&&yo&&!yo.muerto&&modo==='juego'&&!me.classList.contains('on');H.re.classList.toggle('on',!!v);J.classList.toggle('JT_CM',!!v);if(!v)return null;
    const S=yo.o.p,r=inc.p.map((a,i)=>a-S[i]),M=hypot(...r)||1,b=H.re.getBoundingClientRect(),j=J.getBoundingClientRect(),t=(inc.m?'🚀 ':'👁️ ')+inc.n+' · '+mk(inc.d),px=CL(430/Math.sqrt(M),9,50),p=S.map((a,i)=>a-r[i]/M*24+(i===1?7:0)),q=inc.p.map((a,i)=>a-p[i]),D=hypot(...q)||1,e=min(D,42),k=.85/b.height,E=inc.b&&!inc.b.muerto&&!inc.b.fuera&&inc.b.vs,LE=E?ds(inc.b.o.p,S):1;
    if(H.rd.textContent!==t)H.rd.textContent=t;H.re.classList.toggle('ap',!inc.m);H.re.classList.toggle('ya',!!inc.m&&inc.d<700);H.re.style.setProperty('--s',((inc.m?px*1.6+6:CL(900/Math.sqrt(M),20,60)*1.5)|0)+'px');
    return{p,a:inc.p,u:abs(r[1]/M)>.95?[0,0,1]:[0,1,0],f:46,m:inc.m&&MS.includes(inc.m)&&{p:p.map((a,i)=>a+q[i]/D*e),v:inc.v,e:inc.m.e},s:px*e*k/1.8,E:E&&E.A,k:E?max(1,CL(900/Math.sqrt(LE),20,60)*LE*k/10):1,x:b.x-j.x,y:b.y-j.y,w:b.width,h:b.height};
  };
  const calidad=ms=>{
    if(LS('JT_Q')!=null||document.hidden||ms>400)return;mz.t+=ms;if(mz.t<1500)return;mz.s+=ms;mz.f++;
    const m=mz.s/mz.f,ju=modo==='juego';if(mz.s<2200)return;
    const lim=ju?33:26;mz.s=mz.f=0;
    if(m>lim){mz.no=1;if(V.nivel>0&&(!ju||V.escala<.7)){V.nivelar(V.nivel-1);V.escalar(1);mz.t=0;}else if(V.escala>.52)V.escalar(V.escala*.82);if(V.nivel===0||mz.no)LS('JT_A',String(V.nivel));}
    else if(!ju&&!mz.no&&m<18.5&&V.nivel<tope){V.nivelar(V.nivel+1);mz.t=0;LS('JT_A',String(V.nivel));}
  };
  const cuadro=n=>{
    if(fin)return;id=requestAnimationFrame(cuadro);const ms=ul?n-ul:16,dt=min(.1,ms/1000);ul=n;PM=PA.lee();if(n-tr>500){tr=n;bots();}
    ac=min(.1,ac+dt);
    while(ac>=DT){ac-=DT;for(const b of[...B.values()]){if(!b.mio)continue;if(b.muerto){if(performance.now()-b.muerto>3000)nace(b);continue;}vuela(b,b===yo?ctl():piensa(b));}balas();misiles();}
    for(const b of B.values()){if(!b.mio)ajeno(b,dt);listo(b,dt);V.pintar(b,!b.muerto&&!b.fuera&&!(b.inv>0&&n%240<90));}
    {const t=RD_T()/1e3,k=Math.floor(t/110),f=CL((t-k*110)/25,0,1),g=f*f*(3-2*f),w=k=>TI[cf||TN[HA(sem+'c'+k)%TN.length]],a=w(k-1),z=w(k),y=Math.floor(t/3),e=t-y*3;cl=a.map((v,i)=>v+(z[i]-v)*g);let r=0;if(cl[0]>.9&&cl[1]&&HA(sem+'y'+y)%100<35){r=exp(-e*5)*(.6+.4*sin(e*60));if(yk!==y){yk=y;if(modo==='juego'){const d=V.rayo(HA(sem+'r'+y));setTimeout(()=>SO.trueno(),min(4500,d/.34));}}}V.clima(cl,r,t%1e5);cam.v=yo&&!yo.muerto?yo.o.v:[0,0,0];}
    camara(dt);V.dibuja(Q,MS,dt,cam,retro());marcas();alarmas(dt);if(n-th>100){th=n;hud();SO.ambiente(yo,modo==='juego',yo?.fi,modo==='juego'?cl[1]+cl[4]*1.5:0);}if(n-ta>66){ta=n;manda();}calidad(ms);eN++;
  };

  let ini='';const a0=String(window.__AN1||'').toUpperCase();if(RC.test(a0))ini=a0;
  bots();LO(cv,'webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(id);});LO(cv,'webglcontextrestored',()=>{ul=0;id=requestAnimationFrame(cuadro);});
  id=requestAnimationFrame(cuadro);await Promise.all([quien(),new Promise(r=>setTimeout(r,1500))]);if(fin)return FIN;
  cg.remove();menu(ini?'Te invitaron a la sala '+ini:'');
  FIN.z={ojo,toque,get inc(){return inc;},get atr(){return atr;},cm,PA,B,GE,Q,MS,AM,cam,V,C,D,TA,TE,RT,H,SO,VZ,dato,llega,nace,dano,muere,parte,lanza,gira,get R(){return R;},get yo(){return yo;},get rec(){return rec;},get modo(){return modo;},get sala(){return sala;},get jf(){return jf;},get n(){return eN;},get alm(){return alm;},get zo(){return zo;},get cl(){return cl;},set cf(v){cf=v;},VC,HD,set lb(v){lb=v;}};
  return FIN;
}
