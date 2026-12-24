import{CL,NP}from'./Fisica.js';
const{sin,cos,PI,abs,min,max,hypot,sign,floor,random:RN}=Math;
const SU=(a,b,k)=>a+(b-a)*k;
export function OB1(F){
  const J=F.j,ev=F.ev,L=F.L,en=F.en,ob=F.ob;
  const toca=(e,w,h)=>F.mu?0:F.dentro(e.x,e.y,w,h);
  const muere=(e,c)=>{e.mu=1;ev('mata',e.x,e.y,e.t,c);};
  const cae=(e,w,h)=>{for(const b of F.B)if(b.m&&hypot(b.vx,b.vy)>2.6&&abs(b.x-e.x)<(w+(b.w||b.r*2))/2&&abs(b.y-e.y)<(h+(b.h||b.r*2))/2)return b;};
  const sol=(x,y)=>{const c=F.g(floor(x),floor(y));return c===1||c===2||c===3;};
  const T={
    caja:o=>F.cuerpo({k:'caja',w:1.6,h:1.6,m:3,flo:1.5,...o}),
    barril:o=>F.cuerpo({k:'barril',w:1.5,h:2.1,m:2.5,flo:1.9,...o}),
    rueda:o=>F.cuerpo({k:'rueda',r:.9,m:2,flo:1.4,...o}),
    puerta:o=>{const b=F.cuerpo({k:'puerta',...o});b.y0=o.y;b.q=hypot(b.w,b.h)/2;b.ab=0;b.paso=h=>{const s=F.id[o.id]?1:0;if(s&&!b.ab)ev('puerta',b.x,b.y0);b.ab=CL(b.ab+(s?h:-h)*.8,0,1);b.y=b.y0+b.ab*(b.h+.05)*(o.dy||1);};ob.push(b);return b;},
    plat:o=>{const b=F.cuerpo({k:'plat',w:3,h:.9,...o});b.x0=o.x;b.y0=o.y;b.paso=()=>{const k=.5-.5*cos((F.t/o.t+(o.f||0))*2*PI);b.x=b.x0+(o.dx||0)*k;b.y=b.y0+(o.dy||0)*k;};ob.push(b);return b;},
    pison:o=>{const b=F.cuerpo({k:'pison',w:2,h:5,...o});b.y0=o.y;b.paso=()=>{const p=(F.t/o.t+(o.f||0))%1,k=p<.45?0:p<.5?-.06:p<.58?(p-.5)/.08:p<.7?1:1-(p-.7)/.3;if(p>=.58&&b.p1<.58&&abs(b.x-J.x)<16)ev('golpe',b.x,b.y-b.h/2);b.p1=p;b.y=b.y0-max(-.1,k)*o.dy;};ob.push(b);return b;},
    boton:o=>{const b={k:'boton',ap:0,...o};b.paso=h=>{const p=(F.dentro(o.x,o.y+.35,1.9,.7)&&!F.mu?J.e==='d'?4:1:0)+F.B.reduce((n,c)=>n+(c.m&&abs(c.x-o.x)<1.6&&c.y-(c.h||c.r*2)/2<o.y+.4&&c.y>o.y?3:0),0);const s=p>=(o.p||1);if(s&&!b.on){ev('boton',o.x,o.y);b.on=1;}else if(!s&&!o.fija)b.on=0;F.id[o.id]=b.on;b.ap=CL(b.ap+(b.on?h:-h)*6,0,1);};ob.push(b);return b;},
    trampa:o=>{const b={k:'trampa',ce:0,em:0,...o};b.paso=h=>{if(b.em>0){b.em-=h;if(J.vy>8)for(let i=0;i<NP;i++)J.VY[i]=max(J.VY[i],22);}if(b.ce>0){b.ce-=h;return;}const c=F.B.find(c=>c.m&&abs(c.x-o.x)<1.5&&abs(c.y-(c.h||c.r*2)/2-o.y)<.25);if(c){b.ce=1.4;c.vy=13;c.vx=-9;ev('trampa',o.x,o.y);return;}if(!F.mu&&F.dentro(o.x,o.y+.3,2.2,.6)&&J.sj<=0){b.ce=1.4;ev('trampa',o.x,o.y);if(J.e==='d'){F.lanza(null,24);b.em=.4;}else{F.dano(24,o.x,o.y);F.lanza(null,13);}}};ob.push(b);return b;},
    vapor:o=>{const b={k:'vapor',on:0,...o};b.paso=h=>{const c=(F.t+(o.f||0))%(o.a+o.b);b.on=c<o.a;if(b.on&&!F.mu&&F.dentro(o.x,o.y,o.w,o.h)>NP/3){for(let i=0;i<NP;i++){J.VX[i]+=(o.fx||0)*h;J.VY[i]+=(J.e==='d'?.4:1)*o.fy*h*(J.vy>9?.35:1);}}};ob.push(b);return b;},
    gotera:o=>{const b={k:'gotera',g:[],n:o.f||0,...o};b.paso=h=>{b.n-=h;if(b.n<0){b.n=o.t;b.g.push({x:o.x,y:o.y,v:0});}for(const g of b.g){g.v-=GG*h;g.y+=g.v*h;if(sol(g.x,g.y)||F.ag(floor(g.x),floor(g.y))||g.y<0)g.f=1;else if(!F.mu&&F.dentro(g.x,g.y,.5,.7)){g.f=1;F.dano(16,g.x,g.y+1);}if(g.f)ev('gota',g.x,g.y);}b.g=b.g.filter(g=>!g.f);};ob.push(b);return b;},
    papel:o=>{const b={k:'papel',...o};b.paso=()=>{if(!b.on&&!F.mu&&F.dentro(o.x,o.y+1,2.4,3)){b.on=1;F.cp=[o.x,o.y+1.2];F.cpt=F.leja;F.hp=min(100,F.hp+40);ev('papel',o.x,o.y);}};ob.push(b);return b;},
    maiz:o=>{const b={k:'maiz',...o};b.paso=()=>{if(b.no)return;if(abs(o.x-J.x)<1.3&&abs(o.y-J.y)<1.3&&!F.mu){b.no=1;F.maiz++;F.hp=min(100,F.hp+2);ev('maiz',o.x,o.y);}};ob.push(b);return b;},
    pato:o=>{const b={k:'pato',...o};b.paso=()=>{if(!b.no&&abs(o.x-J.x)<1.4&&abs(o.y+.5-J.y)<1.5&&!F.mu){b.no=1;F.pat[o.i]=1;ev('pato',o.x,o.y);}};ob.push(b);return b;},
    salida:o=>{const b={k:'salida',...o};b.paso=()=>{if(!F.fin&&!F.mu&&abs(o.x-J.x)<1&&abs(o.y+1-J.y)<1.6){F.fin=true;ev('fin',o.x,o.y);}};ob.push(b);return b;},
    cuca:o=>{const e={t:'cuca',d:o.d||1,an:0,...o};e.paso=h=>{
      const v=o.v||2.4;if(sol(e.x+e.d*.8,e.y)||!sol(e.x+e.d*.8,e.y-.6)||o.a!=null&&(e.x<o.a&&e.d<0||e.x>o.b&&e.d>0))e.d*=-1;else{e.x+=e.d*v*h;e.an+=v*h;}
      if(cae(e,1.2,.5))return muere(e);const n=toca(e,1.3,.7);if(n){if(J.vy<-3&&J.y>e.y+.5||J.e==='d'){muere(e);if(J.e!=='d')F.lanza(null,9);}else F.dano(16,e.x,e.y);}};en.push(e);return e;},
    mosca:o=>{const e={t:'mosca',x0:o.x,y0:o.y,vx:0,vy:0,an:RN()*9,...o};e.paso=h=>{
      e.an+=h;const d=hypot(J.x-e.x,J.y-e.y),c=d<9&&!F.mu&&!(e.hu>0);if(e.hu>0)e.hu-=h;const tx=c?J.x:e.x0+sin(e.an*.9)*2,ty=c?J.y+.3:e.y0+sin(e.an*1.7)*.8,q=hypot(tx-e.x,ty-e.y)||1,v=c?3.6:2.4;
      e.vx+=((tx-e.x)/q*v+sin(e.an*7)*1.6-e.vx)*3*h;e.vy+=((ty-e.y)/q*v+cos(e.an*9)*1.6-e.vy)*3*h;const nx=e.x+e.vx*h,ny=e.y+e.vy*h;if(!sol(nx,e.y))e.x=nx;else e.vx*=-1;if(!sol(e.x,ny))e.y=ny;else e.vy*=-1;
      if(cae(e,.6,.6))return muere(e);if(toca(e,1,.9)){if(J.e==='p'||J.vy<-5&&J.y>e.y+.3){muere(e,J.e);if(J.e==='p')F.hp=min(100,F.hp+6);}else if(!(e.hu>0)){F.dano(10,e.x,e.y);e.hu=1.6;}}};en.push(e);return e;},
    rata:o=>{const e={t:'rata',d:-1,hp:2,st:'anda',n:0,an:0,v:0,...o};e.paso=h=>{
      e.n-=h;if(e.gol>0)e.gol-=h;const dx=J.x-e.x,ve=abs(dx)<10&&abs(J.y-e.y)<2.6&&!F.mu,pa=x=>sol(e.x+x*1.5,e.y+.3)||!sol(e.x+x*1.3,e.y-1)||F.B.some(b=>abs(b.x-e.x-x*1.4)<(b.w||1.6)/2+.2&&abs(b.y-e.y)<(b.h||1.6)/2+.3);
      if(e.st==='anda'){e.v=1.6;if(pa(e.d))e.d*=-1;if(ve&&sign(dx)===e.d){e.st='avisa';e.n=.55;e.v=0;ev('rata',e.x,e.y);}}
      else if(e.st==='avisa'){e.v=0;if(e.n<=0){e.d=sign(dx)||1;e.st='corre';e.n=2.2;}}
      else if(e.st==='corre'){e.v=min(8.2,e.v+22*h);if(pa(e.d)){e.v=0;e.st='mareo';e.n=2;ev('golpe',e.x,e.y);}else if(e.n<=0){e.st='anda';}}
      else{e.v=0;if(e.n<=0){e.st='anda';e.d*=-1;}}
      if(!pa(e.d))e.x+=e.d*e.v*h;e.an+=e.v*h;
      const b=cae(e,2,1.1);if(b&&!(e.gol>0)){e.hp-=2;e.gol=.6;}
      const n=toca(e,2.4,1.2);if(n&&!(e.gol>0)){if(J.vy<-3.5&&J.y>e.y+.6&&(J.e==='d'||e.st==='mareo')){e.hp-=J.e==='d'?2:1;e.gol=.7;e.st='mareo';e.n=1.6;F.lanza(null,10);ev('pega',e.x,e.y);}else if(J.vy<-3.5&&J.y>e.y+.6){F.lanza(null,11);ev('rebota',e.x,e.y);e.gol=.3;}else F.dano(22,e.x,e.y);}
      if(e.hp<=0)muere(e);};en.push(e);return e;},
    jefe:o=>{
      const e={t:'jefe',x:o.x,y:o.y,hp:4,st:'espera',n:1,go:0,su:0,...o},pi=o.piso;F.jefe=e;const y1=o.y;
      e.reinicia=()=>{Object.assign(e,{x:o.x,y:y1,hp:4,st:'espera',n:1.5,go:0,ll:[]});F.id.jefe=0;};e.ll=[];
      e.paso=h=>{
        e.n-=h;if(e.go>0)e.go-=h;const f=e.hp<=2;F.vien=null;
        if(e.st==='muere'){e.y+=h*2;e.a=(e.a||0)+h;if(e.n<=0&&!e.mu){e.mu=1;F.id.jefe=1;ev('jefe',e.x,e.y);}return;}if(e.mu)return;
        if(e.st==='espera'){if(J.x>o.a&&!F.mu&&e.n<=0){e.st='sigue';e.n=2;ev('jefea',e.x,e.y);}return;}
        if(e.st==='sigue'){e.x+=CL(J.x-e.x,-1,1)*(f?8.5:6.5)*h*min(1,abs(J.x-e.x));e.x=CL(e.x,o.a+2,o.b-2);e.y=SU(e.y,y1,min(1,3*h));if(e.n<=0){e.st='alza';e.n=f?.42:.6;ev('alza',e.x,e.y);}}
        else if(e.st==='alza'){e.y+=2.2*h;if(e.n<=0){e.st='baja';e.v=0;}}
        else if(e.st==='baja'){e.v=min(34,e.v+110*h);e.y-=e.v*h;if(e.y<=pi){e.y=pi;e.st='pegada';e.n=f?1.9:2.5;ev('sopapa',e.x,pi);if(abs(J.x-e.x)<8&&J.sue>0&&J.e!=='p')F.lanza(sign(J.x-e.x)*5,7);}
          if(toca({x:e.x,y:e.y+1.1},3.6,2.4))F.dano(26,e.x,e.y+3);}
        else if(e.st==='pegada'){
          if(e.go<=0&&J.vy<-4&&J.e==='d'&&F.dentro(e.x,e.y+2.1,3.4,1.5)&&J.y>e.y+1.6){e.hp--;e.go=1;F.lanza(sign(J.x-e.x||1)*7,12);ev('jefeg',e.x,e.y+2,e.hp);if(e.hp<=0){e.st='muere';e.n=2.4;return;}e.n=min(e.n,.5);}
          else if(e.go<=0&&F.dentro(e.x,e.y+1.9,3,1.2)&&J.vy<-1&&J.y>e.y+1.6)F.lanza(sign(J.x-e.x||1)*3,11);
          else if(e.go<=0&&toca({x:e.x,y:e.y+.8},3.2,1.6)&&J.e!=='d'){for(let i=0;i<NP;i++)J.VX[i]+=sign(J.x-e.x||1)*90*h;}
          if(e.n<=0){e.st='chupa';e.n=1.3;ev('chupa',e.x,e.y);}}
        else if(e.st==='chupa'){e.y+=(e.n<.5?9:.5)*h;const dx=e.x-J.x,d=abs(dx);if(d<9&&J.e!=='p'&&J.e!=='d'){F.vien=[sign(dx)*34*(1-d/11),d<2.6?46:14];if(d<2&&J.y<e.y+2.2&&e.n<.5)F.dano(18,e.x,e.y+2);}if(e.n<=0){e.st='sigue';e.n=f?1.3:2;}}
        if(f&&(e.nl=(e.nl||0)-h)<0){e.nl=.75;e.ll.push({x:o.a+2+RN()*(o.b-o.a-4),y:o.te,v:0});}
        for(const g of e.ll){g.v-=16*h;g.y+=g.v*h;if(g.y<pi){g.f=1;ev('gota',g.x,g.y);}else if(!F.mu&&F.dentro(g.x,g.y,.5,.7)){g.f=1;F.dano(12,g.x,g.y+1);ev('gota',g.x,g.y);}}e.ll=e.ll.filter(g=>!g.f);
      };return e;}
  },GG=20;
  for(const o of L.o)T[o.k](o);
  if(L.sube){F.leja=L.sube.y;F.cpt=F.leja;ob.push({k:'leja',paso:h=>{if(F.t>L.sube.d&&!F.mu&&!F.fin&&J.y>L.sube.ar)F.leja+=L.sube.v*(J.y-F.leja>16?2.4:1)*h;let n=0;for(let i=0;i<NP;i++)if(J.Y[i]<F.leja)n++;if(n>2&&!F.mu)F.dano(60*h,J.x,J.y,'c');}});const r=F.revive;F.revive=()=>{F.leja=max(L.sube.y,min(F.leja,(F.cp?F.cp[1]:L.ini[1])-9));r();};}
  F.L=L;F.nace(...L.ini);return F;
}
