import{RA,NP,CL}from'./Fisica.js';
import{VA}from'./Niveles.js';
const{abs,min,max,hypot,floor,sign}=Math,ES=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x),NU=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
export const VM={sumo:['🤼','Sumo','Empuja a los demas abajo. Gana el primero en 4'],duelo:['🪨','Duelo','Choca duro para lastimar. Gana el primero en 4'],fut:['⚽','Futbol','Arco de abajo 7, arco de arriba 3. Dura 3 minutos'],codi:['🌧️','Lluvia de maiz','Junta mas maiz que los demas'],cole:['🌽','Coleccion','Gana quien junta la mitad del maiz'],carr:['🏁','Carrera','Llega primero a la meta. Gana el primero en 4']};
export const VQ=a=>Object.keys(VA).find(k=>VA[k].includes(a)),PU=4;
const LI=new Set(['fut','codi','cole','carr']);
export function VS1(X){
  let S=null,ti=0,te=0,di=0,B={ep:0,ow:'',t:0,x:0,y:0,vx:0,vy:0,va:0,n:0},pj=new Map(),ya=0,ob=[];
  const mo=()=>VQ(S.a),ids=()=>X.ids().sort(),yo=()=>X.yo(),host=()=>ids()[0]===yo(),F=()=>X.F();
  const manda=()=>{X.todos({k:'v',v:S});},toca=()=>{manda();X.cambia(S);};
  const aren=(L,i,n)=>{const m=mo(),q=[...L.in];if(m==='fut'){const t=S.eq[yo()]||0,l=q.map(p=>p).sort((a,b)=>a[0]-b[0]),b=t?l.at(-1):l[0],k=S.j.filter(p=>(S.eq[p]||0)===t).indexOf(yo());return[b[0]+(t?-1.9:1.9)*max(0,k),b[1]+.2];}const b=q[i%q.length],c=L.w/2,k=floor(i/q.length);return m==='carr'?[b[0]+k*1.7,b[1]+.2]:[b[0]+sign(c-b[0])*k*1.9,b[1]+.2+k*.3];};
  const lluv=f=>{const L=f.L,[a,b,h]=L.co;for(let i=0;i<72;i++){const x=a+(b-a)*(((S.n*7+i*13)*.61803)%1);let s=h;while(s>0&&!f.g(floor(x),floor(s-1)))s--;f.ob.push({k:'maiz',x,y:-9,no:1,t:i*.95,s:s+.5,h});}};
  const prep=f=>{
    const i=max(0,S.j.indexOf(yo()));f.L.ini=aren(f.L,i,S.j.length);f.nace(...f.L.ini);if(f.L.co)lluv(f);ya=0;pj.clear();B={ep:0,ow:'',t:0,x:0,y:0,vx:0,vy:0,va:0,n:S.n};
    ob=f.ob.filter(o=>o.k==='maiz');ob.forEach((o,i)=>{const T=()=>(X.hora()-S.t0)/1e3;o.tk=S.tk.includes(i);if(o.tk)o.no=1;o.paso=()=>{if(o.tk)return;if(o.h){const t=T()-o.t;o.no=t<0||t>16;o.y=max(o.s,o.h-t*3.4);}if(!o.no&&!f.mu&&!fuera()&&abs(o.x-f.j.x)<1.25&&abs(o.y-f.j.y)<1.25){o.tk=true;o.no=1;f.ev('maiz',o.x,o.y);if(S.pr)S.pt[yo()]=(S.pt[yo()]||0)+1;else{X.todos({k:'c',i,n:S.n});if(host())junta(yo(),i);}}};});
  };
  const ronda=(o={})=>{const l=ids(),m=VQ(o.a??S.a);S={a:S.a,pt:{},eq:{},c:S.c,pr:0,fin:null,pa:0,sg:0,tf:0,...o,n:(S.n+1)%65000,t0:X.hora()+(o.pr?0:3600),j:l,vi:l,tk:[]};
    if(m==='fut'){const v=S.eq;S.eq={};let a=0,b=0;for(const p of l)if(p in v){S.eq[p]=v[p];v[p]?b++:a++;}for(const p of l)if(!(p in S.eq)){S.eq[p]=a<=b?0:1;S.eq[p]?b++:a++;}if(abs(a-b)>1){const g=a>b?0:1,p=l.filter(p=>S.eq[p]===g).at(-1);S.eq[p]=1-g;}}
    if(!S.tf&&!S.pr)S.tf=S.t0+(m==='fut'?180e3:m==='codi'?78e3:m==='cole'?240e3:m==='carr'?180e3:90e3);X.nivel(S.a,prep);toca();};
  const punto=(g,fin)=>{if(g!=null)S.pt[g]=(S.pt[g]||0)+1;if(fin||g!=null&&S.pt[g]>=PU)acaba();else S.pa=X.hora()+2600;S.gr=g??'';toca();};
  const acaba=()=>{const l=mo()==='fut'?['0','1']:S.j,m=max(0,...l.map(p=>S.pt[p]||0));S.fin=l.filter(p=>(S.pt[p]||0)===m);if(S.fin.length===l.length&&m===0)S.fin=[];S.sg=X.hora()+13e3;};
  const junta=(p,i)=>{if(S.fin||S.tk.includes(i)||!ob[i]||!S.j.includes(p))return;S.tk.push(i);S.pt[p]=(S.pt[p]||0)+1;if(mo()==='cole'&&(S.pt[p]*2>=ob.length||S.tk.length>=ob.length)){acaba();toca();}else if(!te)te=setTimeout(()=>{te=0;if(S&&!S.fin)toca();},250);};
  const cae=p=>{if(S.pr||S.fin||S.pa||!S.vi.includes(p))return;S.vi=S.vi.filter(q=>q!==p);toca();};
  const fuera=()=>S&&!S.pr&&(!S.vi.includes(yo())||!!S.fin);
  const jefe=()=>{
    const l=ids(),w=X.hora(),m=mo();if(l.length<2){if(!S.pr)ronda({pr:1,a:S.a});return;}
    if(w-di<2200)return;if(S.pr)return ronda({});
    const j=S.j.filter(p=>l.includes(p)),v=S.vi.filter(p=>l.includes(p));let q=j.length!==S.j.length||v.length!==S.vi.length;S.j=j;S.vi=v;
    if(LI.has(m)&&!S.fin)for(const p of l)if(!j.includes(p)){j.push(p);v.push(p);if(m==='fut')S.eq[p]=j.filter(x=>S.eq[x]===0).length<=j.filter(x=>S.eq[x]===1).length?0:1;q=true;}
    if(q)toca();
    if(S.fin){if(w>S.sg){const g=VA[m];ronda({a:g[(g.indexOf(S.a)+1)%g.length]});}return;}
    if(S.pa){if(w>S.pa)ronda({pt:S.pt,eq:S.eq,tf:m==='fut'?S.tf+w+3600-S.t1:0});return;}
    if(w<S.t0)return;
    if(m==='sumo'||m==='duelo'){if(S.vi.length<2)punto(S.vi[0]??null);else if(w>S.tf)punto(null);}
    else if(m==='carr'){if(w>S.tf)punto(null);}
    else if(m==='fut'){const a=S.pt[0]||0,b=S.pt[1]||0;if(w>S.tf&&a!==b){acaba();toca();}}
    else if(w>S.tf){acaba();toca();}
  };
  const gol=()=>{const b=pelo(),L=F().L;if(!b)return;const z=L.zo.findIndex(r=>b.x>r[0]&&b.x<r[2]&&b.y>r[1]&&b.y<r[3]);if(z<0)return;const g=z<2?1:0,k=z%2?3:7;
    if(S.pr){X.gol(g,k,b);Object.assign(b,{x:b.ix,y:b.iy,vx:0,vy:0,va:0});return;}if(!host()||S.pa||S.fin)return;S.pt[g]=(S.pt[g]||0)+k;S.gr=String(g);S.gk=k;S.t1=X.hora();S.pa=S.t1+2600;if(S.t1>S.tf)acaba();toca();};
  const pelo=()=>F().B.find(b=>b.k==='pelota');
  const vale=v=>{
    if(!v||typeof v!=='object'||!Number.isInteger(v.a)||!VQ(v.a)||!NU(v.n,0,65000)||!NU(v.t0,X.hora()-9e5,X.hora()+2e4))return null;const l=a=>Array.isArray(a)?[...new Set(a.filter(ES))].slice(0,8):[],o=(a,m,f)=>{const r={};if(a&&typeof a==='object')for(const k of Object.keys(a).slice(0,20))if((ES(k)||f&&/^[01]$/.test(k))&&NU(a[k],0,m))r[k]=a[k]|0;return r;},t=x=>NU(x,0,4e12)?x:0;
    return{a:v.a,n:v.n|0,t0:v.t0,pr:v.pr?1:0,c:t(v.c),pt:o(v.pt,999,1),eq:o(v.eq,1),j:l(v.j),vi:l(v.vi),fin:Array.isArray(v.fin)?v.fin.filter(x=>ES(x)||x==='0'||x==='1').slice(0,8):null,pa:t(v.pa),sg:t(v.sg),tf:t(v.tf),t1:t(v.t1),gr:ES(v.gr)||v.gr==='0'||v.gr==='1'?v.gr:'',gk:v.gk===3?3:7,tk:Array.isArray(v.tk)?[...new Set(v.tk.filter(x=>Number.isInteger(x)&&x>=0&&x<300))].slice(0,300):[]};
  };
  const V={
    get S(){return S;},get pel(){return B;},get modo(){return S?mo():'';},fuera,host,prep,ronda,
    ini(a){S={a,n:0,c:X.hora(),t0:X.hora()};di=X.hora();ronda({pr:1});S.n=0;},
    fin(){S=null;clearTimeout(te);te=0;pj.clear();},
    hielo:()=>!!S&&!S.pr&&X.hora()<S.t0,
    entra(p){di=X.hora();if(S)X.a(p,{k:'v',v:S});},sale(p){const b=pj.get(p);if(b)quita(p);},
    pide(a){if(!VQ(a)||!S)return;if(host())ronda({a,pr:S.pr});else X.todos({k:'q',a});},
    msg(p,d){
      if(!S)return;
      if(d.k==='v'){const v=vale(d.v);if(!v)return;const h=ids()[0]===p;
        if(v.pr){if(S.pr&&v.c&&v.c<S.c&&v.a!==S.a){const c=v.c;S.c=c;S.a=v.a;ronda({pr:1});S.c=c;S.n=0;}return;}
        if(!(S.pr||h&&(v.n!==S.n||1)))return;const nu=S.pr||v.n!==S.n,a0=S;S=v;if(nu)X.nivel(S.a,prep);else for(const i of S.tk)if(ob[i]&&!ob[i].tk){ob[i].tk=true;ob[i].no=1;}X.cambia(S,a0,nu);return;}
      if(d.k==='q'){if(host()&&VQ(d.a)&&(S.fin||S.pr||X.hora()-(V.tq||0)>2e4)){V.tq=X.hora();ronda({a:d.a,pr:S.pr});}return;}
      if(d.n!==S.n||S.pr)return;
      if(d.k==='c'&&Number.isInteger(d.i)&&ob[d.i]){ob[d.i].tk=true;ob[d.i].no=1;if(host())junta(p,d.i);}
      else if(d.k==='x'&&host())cae(p);else if(d.k==='l'&&host()&&mo()==='carr'&&!S.pa&&!S.fin&&S.j.includes(p)&&X.hora()-S.t0>6e3)punto(p);
    },
    rivales(l,dt){
      const f=F(),v=S&&!V.hielo()&&!fuera()&&!f.mu;
      for(const[p,g]of l){const k=v&&g.ve&&!g.mu&&(S.pr||S.vi.includes(p)),b=pj.get(p);if(!k){if(b)quita(p);continue;}
        if(!b){if(hypot(g.x-f.j.x,g.y-f.j.y)<1.4)continue;const n=f.cuerpo({k:'pj',pj:1,r:RA,x:g.x,y:g.y,ma:1,go:0,en:0});pj.set(p,n);continue;}
        const q=max(dt,.004);b.vx=CL((g.x-b.x)/q,-24,24)*.5+b.vx*.5;b.vy=CL((g.y-b.y)/q,-24,24)*.5+b.vy*.5;b.x=g.x;b.y=g.y;b.e=g.e;b.ma=g.e==='d'?5:1;b.en-=dt;}
      for(const p of pj.keys())if(!l.has(p))quita(p);
    },
    choques(){
      const f=F(),j=f.j,m=mo();
      for(const[p,b]of pj){if(b.go>3&&b.en<=0&&!f.mu){b.en=.22;const dx=j.x-b.x,dy=j.y-b.y,d=hypot(dx,dy)||1,k=min(20,b.go)*(b.e==='d'?.85:.4)*(j.e==='d'?.3:j.e==='r'?.55:1);for(let i=0;i<NP;i++){j.VX[i]+=dx/d*k;j.VY[i]+=dy/d*k+k*.18;}
          X.choque(b.x+dx/2,b.y+dy/2,b.go);if(m==='duelo'&&!S.pr&&b.e==='d'&&b.go>4.5)f.dano(min(48,(b.go-4)*4.4)*(j.e==='d'?.16:j.e==='r'?.6:1),b.x,b.y);}b.go=0;}
    },
    paso(){
      if(!S)return;const f=F(),j=f.j,L=f.L,m=mo(),w=X.hora();
      if(m==='sumo'){const z=L.zo[0];if(!f.mu&&j.x>z[0]&&j.x<z[2]&&j.y<z[3]&&j.y>z[1]-3)f.dano(999,j.x,j.y,'c');}
      if((m==='sumo'||m==='duelo')&&f.mu&&!S.pr){f.mu=9;if(!ya&&!S.pa&&S.vi.includes(yo())){ya=1;X.todos({k:'x',n:S.n});if(host())cae(yo());}}
      if(m==='carr'&&!f.mu&&!ya&&!fuera()&&j.x>L.me[0]&&j.x<L.me[2]&&j.y>L.me[1]&&j.y<L.me[3]){ya=1;X.meta();if(S.pr)setTimeout(()=>{if(S&&S.pr&&F()===f){f.nace(...L.ini);ya=0;}},900);else{X.todos({k:'l',n:S.n});if(host()&&!S.pa&&!S.fin)punto(yo());}}
      if(m==='fut'){const b=pelo();if(b){if(hypot(b.x-j.x,b.y-j.y)<.95+RA+.3&&!f.mu&&!fuera()&&B.ow!==yo()&&w-B.t>170){B.ow=yo();B.ep=(B.ep+1)&65535;B.t=w;}
          if(B.ow&&B.ow!==yo()&&!X.ids().includes(B.ow)&&host()){B.ow=yo();B.ep=(B.ep+1)&65535;}
          if(B.nu){B.nu=0;const dx=B.x-b.x,dy=B.y-b.y,d=hypot(dx,dy),k=d>3?1:.4;b.x+=dx*k;b.y+=dy*k;b.vx=B.vx;b.vy=B.vy;b.va=B.va;}}gol();}
      if(w-ti>200){ti=w;if(host())jefe();}
    },
    pone(d,o){const b=pelo();if(!b)return;d.setUint16(o,B.ep);d.setFloat32(o+2,b.x);d.setFloat32(o+6,b.y);d.setInt16(o+10,CL(b.vx*100,-32e3,32e3));d.setInt16(o+12,CL(b.vy*100,-32e3,32e3));d.setInt16(o+14,CL(b.va*100,-32e3,32e3));d.setUint16(o+16,S.n);},
    lee(p,d,o){if(!S||mo()!=='fut'||d.getUint16(o+16)!==S.n)return;const ep=d.getUint16(o),q=(ep-B.ep+65536)&65535,x=d.getFloat32(o+2),y=d.getFloat32(o+6);if(!(NU(x,-5,99)&&NU(y,-9,99))||q>32768||!q&&B.ow&&p!==B.ow&&p>B.ow)return;if(B.ow!==p)B.t=X.hora();B.ow=p;B.ep=ep;Object.assign(B,{x,y,vx:d.getInt16(o+10)/100,vy:d.getInt16(o+12)/100,va:d.getInt16(o+14)/100,nu:1});},
    mia:()=>!!S&&mo()==='fut'&&B.ow===yo()
  };
  const quita=p=>{const b=pj.get(p),f=F();pj.delete(p);const i=f.B.indexOf(b);if(i>=0)f.B.splice(i,1);for(const c of f.j.CN)if(c.b===b){c.c=0;c.b=null;}};
  return V;
}
