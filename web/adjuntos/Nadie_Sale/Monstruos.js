import{CL,AN,PU}from'./Mapa.js';
const{sin,cos,atan2,hypot,min,max,abs,PI,exp}=Math;
export const TI={
  risa:{n:'Risa',vp:1.3,vc:3.5,ve:10,oi:.8,da:26,al:1.3,ag:45,q:2,gi:4.6,zo:[8,24,20,39],ca:[13.5,24.9],sa:[2,4.6,.5,7.2,.5],gr:.35},
  dama:{n:'La Dama',vp:1.2,vc:4.3,ve:15,oi:0,da:40,al:1.3,ag:50,q:2,gi:5,zo:[-5,7,38,57],ca:[2.5,53],gr:1,bl:1},
  luison:{n:'Luison',vp:1.9,vc:4.5,ve:10,oi:1.7,da:32,al:1.5,ag:55,q:2,gi:5.2,zo:[-50,24,22,58],ca:[-40,33],sa:[3,8,.65,8.2,.9],gr:.4},
  ciego:{n:'El Paciente',mo:'risa',ci:1,vp:1.1,vc:4.1,ve:2,oi:2.1,da:30,al:1.3,ag:50,q:2,gi:5,zo:[-29,-10,39.5,55.5],ca:[-19,51],gr:.6,ch:1},
  kp:{n:'KP Saurio',vp:1.2,vc:2.7,ve:18,oi:1,da:45,al:2.4,ag:130,q:4,gi:2.4,zo:[-68,-36,18.5,37],ca:[-60,30],ti:[3.4,.13,1.5,2.2],pi:1},
  mani:{n:'El Maniqui',ma:1,vp:1.6,vc:4.9,ve:13,oi:1.2,da:28,al:1.2,ag:50,q:2,gi:9,zo:[10.5,39.5,42.5,56.5],ca:[21,47]},
  quemado:{n:'El Quemado',lu:1,vp:1.2,vc:3.9,ve:17,oi:.6,da:28,al:1.35,ag:50,q:2,gi:4.8,zo:[-34,-8,20,38.4],ca:[-24,30],sa:[1.9,4,.45,6,.5],gr:.6},
  alien:{n:'El Visitante',fl:1,vp:1,vc:1.7,ve:11,oi:.6,da:0,al:0,ag:45,q:2,gi:2.1,zo:[-66,38,22.4,56],ca:[-44,33]},
  perro:{n:'Perro robot',pe:1,vp:2.3,vc:5.2,ve:12,oi:0,da:0,al:1.1,vi:160,q:1,gi:9},
  guardia:{n:'Guardia',ro:1,vp:1.1,vc:1.9,ve:14,oi:1,da:0,al:0,vi:300,q:2,gi:2.6,ti:[7,.15,1.7,.45]},
  jefe:{n:'Custodio',ro:1,vp:.8,vc:1.3,ve:16,oi:1,da:0,al:0,vi:950,q:4,gi:1.6,ti:[6,.1,2.2,.6]}};
export const LM=[['luison'],['dama'],['risa'],['kp'],['guardia',[-17.5,37.4,PI/2]],['guardia',[23.2,34,PI]],['jefe',[-77,24.5,PI/2]],['ciego'],['mani',null,[14,47]],['mani',null,[36,54]],['guardia',[37.6,40.6,-PI/2]],['guardia',[33.4,47,PI/2]],['quemado'],['alien'],['perro',[5.2,29.8,-PI/2]],['perro',[-46,27,PI/2]],['perro',[35.8,43.6,0]]];
const FI=[[0,-46],[8,20.8],[-3,-26],[2,-60],[-5,-12],[4.9,-37],[0,-70],[-4,-34],[3,-20],[-3,-52],[4,-62],[-2,8],[2,-31],[-2,-46],[3,13],[-4,-22],[3,-50]];

export function MO1(M,{golpe,suena,abre,atrae}){
  const L=LM.map(([t,p,ca],i)=>({i,t,T:TI[t],cs:ca||TI[t].ca,x:0,z:0,yaw:0,v:0,st:0,te:0,da:0,hp:TI[t].vi||0,at:0,cd:0,fi:0,ob:null,vo:0,go:null,ru:null,rt:0,ab:0,es:t==='kp'?.26:1,p:p||null,ay:0,ap:0,ap1:0,at0:0}));
  const casa=m=>{const c=m.p||m.cs,q=M.cerca(c[0],c[1],m.T.q);m.x=q[0];m.z=q[1];m.yaw=m.p?m.p[2]:0;};
  let te=0,fin=0;
  const O={L,
    nace(g=0){fin=0;for(const m of L){m.p=LM[m.i][1]||null;casa(m);Object.assign(m,{v:0,st:m.T.pe?1:0,te:0,da:0,hp:m.T.vi||0,dis:0,du:null,pr:null,nx:m.T.ro?0:te+g,so:te+g,en:0,mv:0,se:null,pa:22,at:0,cd:2,fi:0,ob:null,vo:0,go:null,ru:null,ab:0,es:m.t==='kp'?.26:1,at0:0,ap1:0,ak:0,ac:0,tg0:0,tz:0});}},
    final(){fin=1;L.forEach((m,i)=>{const q=M.cerca(FI[i][0],FI[i][1],m.T.q);Object.assign(m,{x:q[0],z:q[1],yaw:0,st:m.T.pe?1:0,te:0,da:0,hp:m.T.vi||0,dis:0,du:null,pr:null,nx:0,ob:null,en:0,se:null,pa:6,go:null,ru:null,cd:2.5,es:m.t==='kp'?.42:1,p:m.T.ro?[q[0],q[1],0]:null});});},
    ruido(x,z,r,y){for(const m of L){if(m.T.pe||m.st>1||m.ob&&m.vo>0)continue;if(m.so>te||m.T.ro&&r<20)continue;const d=hypot(m.x-x,m.z-z);if(d<r*m.T.oi&&(!m.go||m.go[2]<2)){m.go=[x+(Math.random()-.5)*min(3,d*.2),z+(Math.random()-.5)*min(3,d*.2),2];m.ru=null;m.es2=9;}}},
    dana(m,d,de){if(m.st>1)return;if(m.T.ro||m.T.pe){m.hp-=d;if(m.hp<=0){m.hp=0;m.ap1=0;m.ob=null;m.st=4;m.te=0;m.fi=0;m.v=0;suena('roto',m);return;}}else{m.da+=d;if(m.da>=m.T.ag){m.da=0;m.st=2;m.te=38;m.ob=null;m.fi=0;m.go=null;suena('huye',m);const f=lejos(m,de);m.go=[f[0],f[1],3];m.ru=null;return;}}if(de&&m.t!=='dama'&&!(m.ob&&m.ob===de)&&m.T.ro){m.ob=de;m.vo=3;}},
    paso(dt,JU,luz){
      te+=dt;O.JU=JU;const kv=[.84,.84,.9,.95][JU.length]??1,kd=[.8,.8,.9,1][JU.length]??1;for(const j of JU){if(!j.muerto){j.ca=0;continue;}if(!j.ca)j.ca=te+1.8;else if(j.ca>0&&te>j.ca){j.ca=-1;for(const m of L)if(!m.T.ro&&!m.T.pe&&m.st<2&&hypot(m.x-j.x,m.z-j.z)<7){const f=lejos(m,j);Object.assign(m,{ob:null,vo:0,en:0,se:null,pa:20,so:te+12,ru:null,go:[f[0],f[1],2]});}}}const V=JU.filter(j=>!j.muerto&&!j.esc);
      for(const m of L){
        const T=m.T;m.at=max(0,m.at-dt);m.pz=max(0,(m.pz||0)-dt);m.cd-=dt;m.fi=0;m.gl=0;
        if(m.st)m.ak=0;if(m.st===4)continue;
        if(T.pe){perro(m,V,dt);continue;}
        if(m.t==='dama'&&luz){if(m.st!==3){if(m.se||m.en>0)suena('susurro',m);casa(m);Object.assign(m,{st:3,v:0,ob:null,vo:0,en:0,se:null,dis:0});}m.te=3;continue;}
        if(m.dis>0){m.dis-=dt;m.vo=1;if(m.dis<=0||m.ob?.st!==0){m.dis=0;m.ob=null;m.vo=0;m.cd=max(m.cd,1.2);}}
        if(m.st===3){m.te-=dt;if(m.te<=0){if(V.some(j=>hypot(j.x-m.x,j.z-m.z)<9)&&!fin){m.te=4;continue;}if(!fin)casa(m);m.st=0;m.da=0;}continue;}
        if(m.st===2){m.te-=dt;if(camina(m,T.vc*1.15,dt)||m.te<30&&!V.some(j=>M.ve(j.x,j.z,m.x,m.z))||m.te<22){m.st=3;m.v=0;m.te=fin?14:34;}continue;}
        if(m.ak&&ataca(m,V,dt,kd))continue;
        if(T.ma){const q=V.some(j=>{const x=m.x-j.x,z=m.z-j.z,d=hypot(x,z);return!j.oculto&&d<(j.luz?15:luz||fin?18:4.5)&&(x*sin(j.yaw)+z*cos(j.yaw))/max(d,.01)>.74&&abs(j.pitch)<1.1&&M.ve(j.x,j.z,m.x,m.z);});if(q){m.v=0;m.cd=max(m.cd,.45);m.vo=max(m.vo,1.5);m.at=0;continue;}}
        if(m.dis>0);else if(m.t==='dama'){if(!dama(m,V,luz,dt))continue;}else mira(m,V,luz,dt);
        const o=m.ob;
        m.tp=o&&o.j&&m.vo>0?(m.tp||0)+dt:0;if(m.tp>([16,16,20,25][V.length]||30)&&!T.ro&&!T.fl&&!fin){const q=lejos(m,o);Object.assign(m,{tp:0,ob:null,vo:0,nx:te+10,so:te+10,ru:null,go:[q[0],q[1],2]});continue;}
        if(o&&m.vo>0){
          const x=o.x-m.x,z=o.z-m.z,d=hypot(x,z),ve=!o.oculto&&M.ve(m.x,m.z,o.x,o.z),a=atan2(x,z);
          if(o.oculto){if(d<1.9){if(m.cd<=0){m.cd=1.6;m.at=.6;golpe(o,(T.da||12)*(o.j?kd:1),m,1);}}else camina(m,T.vc,dt,o.x,o.z);continue;}
          if(T.fl){visita(m,o,d,a,ve,dt);continue;}
          if(T.ti&&ve&&d<T.ve*1.25&&!(T.pi&&o.j&&d<3.6&&m.cd<=0&&!m.pz)&&(T.ro||d>T.al*m.es/.26*.8||m.cd>0)){
            const g=AN(a-m.yaw);m.yaw=AN(m.yaw+CL(g,-T.gi*dt,T.gi*dt));m.ay=0;m.ap=atan2(-.3,d);m.cr=max(0,(m.cr||0)-dt);m.ap1+=abs(g)<.3&&!m.cr?dt:-dt;m.ap1=CL(m.ap1,0,T.ti[2]+T.ti[3]);
            if(m.ap1>T.ti[3]){m.fi=1;m.at0-=dt;if(m.at0<=0){m.at0=T.ti[1];suena('tiro',m);const q=CL(1.12-d/(T.ve*1.7)-(o.j&&o.v>3?.28:0)-(o.agacha?.12:0),.12,.9);if(Math.random()<q)golpe(o,T.ti[0]*(m.es>.3?1.25:1)*(o.j&&!T.ro?kd:1),m);}}if(m.ap1>=T.ti[2]+T.ti[3]){m.ap1=.2;if(o.j&&V.length<3){m.ap1=0;m.cr=.8;}}
            if(d>(T.ro?7:5)&&!m.fi)camina(m,T.vp,dt,o.x,o.z);else m.v*=.8;if(T.ro&&m.p&&!fin&&hypot(m.x-m.p[0],m.z-m.p[1])>7){m.ob=null;m.vo=0;}continue;
          }
          m.ap1=max(0,m.ap1-dt);
          if(o.j&&ve&&m.cd<=0&&!m.pz&&acecha(m,o,d,dt))continue;
          if(!T.ro){const al=T.al*(m.es>.3?1.6:1);if(d<al&&ve){mirar(m,a,dt);if(d>al*.6){m.v+=(min(T.vc,1.6)-m.v)*min(1,dt*6);M.mueve(m,sin(a)*m.v*dt,cos(a)*m.v*dt,.1);}else m.v=0;if(m.cd<=0){m.cd=1.35;m.at=.6;const gr=o.j&&T.gr&&Math.random()<T.gr&&libre1(m,o);golpe(o,o.j?T.da*kd*(gr?.6:1):T.da,m,0,gr);if(gr){toma(m);continue;}if(o.j){m.pz=V.length<3?1.6:1.3;m.cd=m.pz+.4;}}}else if(m.at<=0&&!m.pz||m.ab>0){if(camina(m,T.vc*kv*(fin?.93:1),dt,o.x,o.z)&&!ve)m.vo=0;}else m.v*=.8;continue;}
          if(ve||!m.p||hypot(o.x-m.p[0],o.z-m.p[1])<8){camina(m,T.vc*kv,dt,o.x,o.z);continue;}m.ob=null;
        }
        m.ap1=max(0,m.ap1-dt);
        if(m.go){if(camina(m,m.go[2]>1?T.vc*.62:T.vp,dt)){m.go=null;m.es2=2+Math.random()*3;m.gi=(Math.random()-.5)*2.4;}continue;}
        m.v*=.85;m.es2=(m.es2??0)-dt;if(T.ro)mirar(m,(m.p?m.p[2]:0)+1.35*sin(te*.6+m.i*2),dt,.35);else m.yaw=AN(m.yaw+(m.gi||0)*dt*.7*cos(te*.8+m.i));
        if(m.es2<=0)rumbo(m,V);
      }
    }
  };
  const libre1=(m,o)=>te>(m.tz||0)&&!L.some(q=>q!==m&&q.ak===3&&q.ob===o),toma=m=>{m.ak=3;m.tz=te+11;m.ac=5.5;m.tk=1;m.v=0;m.ao=m.ob;},suel=(m,s)=>{m.ak=0;m.ao=null;m.v=0;m.pz=s;m.cd=s+.4;};
  const acecha=(m,o,d,dt)=>{
    const T=m.T,p=q=>Math.random()<dt*q,va=(k,t,s)=>{m.ak=k;m.ac=t;m.v=0;suena(s,m);return 1;};
    if(T.ch&&d<8&&te>(m.tg0||0)){m.tg0=te+20;return va(4,1.1,'chilla');}
    if(T.pi&&d<3.6&&p(4))return va(6,.65,'prepara');
    if(T.bl&&d>3&&te>(m.tg0||0)){m.tg0=te+2.2+Math.random();m.ak=5;m.ac=.2;return 1;}
    return T.sa&&d>T.sa[0]&&d<T.sa[1]&&p(2.4)&&M.recto(m.x,m.z,o.x,o.z,1)?va(1,T.sa[2],'prepara'):0;
  };
  const ataca=(m,V,dt,kd)=>{
    const T=m.T,k=m.ak,o=m.ob;m.ac-=dt;if(k===8){if(m.ac<=0)m.ak=0;return 0;}
    if(!o||!o.j||!V.includes(o)||m.ao&&m.ao!==o||o.oculto){suel(m,.6);return 0;}
    const x=o.x-m.x,z=o.z-m.z,d=hypot(x,z),a=atan2(x,z);m.vo=max(m.vo,1.5);
    if(k===1){m.v=0;mirar(m,a,dt,1.3);if(m.ac<=0){m.ak=2;m.ac=T.sa[4];m.ux=x/max(d,.01);m.uz=z/max(d,.01);suena('salta',m);}}
    else if(k===2){const s=T.sa[3],X=m.x,Z=m.z;m.v=s;m.yaw=atan2(m.ux,m.uz);M.mueve(m,m.ux*s*dt,m.uz*s*dt,.1);
      if(d<1.15&&M.ve(m.x,m.z,o.x,o.z)){const gr=T.gr&&Math.random()<T.gr+.15&&libre1(m,o);m.at=.6;golpe(o,T.da*kd*(gr?.7:1),m,0,gr);if(gr)toma(m);else suel(m,V.length<3?1.6:1.2);}
      else if(m.ac<=0||hypot(m.x-X,m.z-Z)<s*dt*.3)suel(m,1.2);}
    else if(k===3){m.v=0;mirar(m,a,dt);if(d>2.4||m.ac<=0)return suel(m,2.2),1;if(d>.8)M.mueve(m,x/d*2*dt,z/d*2*dt,.1);m.tk-=dt;if(m.tk<=0){m.tk=.95;m.at=.6;golpe(o,T.da*.26*kd,m,0,1);}}
    else if(k===4){m.v=0;mirar(m,a,dt);if(m.ac<=0){m.ak=0;m.cd=.2;}}
    else if(k===5){m.v=7;camina(m,7,dt,o.x,o.z);if(m.ac<=0||d<1.6){m.ak=0;m.v=1;}}
    else if(k===6){m.v=0;mirar(m,a,dt,.6);if(m.ac<=0){suena('pisa',m);for(const j of V)if(!j.oculto&&hypot(j.x-m.x,j.z-m.z)<3.8&&M.ve(m.x,m.z,j.x,j.z))golpe(j,24*kd,m);suel(m,1.5);}}
    return 1;
  };
  O.zafa=i=>{const m=L[i];if(m?.ak===3)suel(m,2.6);};
  const lejos=(m,de)=>{let b=null,n=-1;for(let i=0;i<14;i++){const p=M.azar(Math.random,...(fin?[-6,6,-66,18]:[-68,24,18.5,57]),m.T.q),d=hypot(p[0]-m.x,p[1]-m.z),e=de?hypot(p[0]-de.x,p[1]-de.z):d;if(d<34&&e>n){n=e;b=p;}}return b||M.cerca(m.x,m.z,m.T.q);};
  const rumbo=(m,V)=>{
    m.es2=3+Math.random()*4;
    if(m.T.ro){if(m.p&&hypot(m.x-m.p[0],m.z-m.p[1])>1){m.go=[m.p[0],m.p[1],1];m.ru=null;}return;}
    if(fin&&V.length&&m.t!=='dama'){const j=V.reduce((a,b)=>hypot(b.x-m.x,b.z-m.z)<hypot(a.x-m.x,a.z-m.z)?b:a);m.go=[j.x,j.z,2];m.ru=null;return;}
    const z=m.T.zo;
    let p=M.azar(Math.random,...z,m.T.q);const W=m.t==='luison'?V.filter(j=>!escon(j)):[];if(W.length&&Math.random()<.4){const j=W[Math.random()*W.length|0];p=M.azar(Math.random,max(-68,j.x-9),j.x+9,max(22.4,j.z-9),j.z+9,2);}m.go=[p[0],p[1],1];m.ru=null;
  };
  const escon=j=>j.agacha&&!j.luz,mirar=(m,a,dt,k=1)=>{const g=AN(a-m.yaw),x=m.T.gi*k*dt;m.yaw=AN(m.yaw+CL(g*min(1,dt*9),-x,x));return g;};
  const dama=(m,V,luz,dt)=>{
    if(m.en>0){
      m.en-=dt;const o=m.ob;if(!o||o.muerto||o.esc||!V.includes(o)){m.en=0;}else{if(M.ve(m.x,m.z,o.x,o.z)&&!o.oculto&&!(escon(o)&&hypot(o.x-m.x,o.z-m.z)>5))m.vo=3.5;else m.vo-=dt;if(m.vo<=0)m.en=0;}
      if(m.en>0)return true;m.ob=null;m.vo=0;m.se=null;m.pa=25+Math.random()*25;m.go=null;m.ru=null;
    }
    m.ob=null;m.mv=m.mv||0;let q=null;for(const j of V){if(j.oculto)continue;const x=m.x-j.x,z=m.z-j.z,d=hypot(x,z);if(d<(j.luz||luz||fin?13:6)&&(x*sin(j.yaw)+z*cos(j.yaw))/max(d,.01)>.86&&abs(j.pitch)<.9&&M.ve(j.x,j.z,m.x,m.z))q=j;}
    m.mv=q?m.mv+dt:max(0,m.mv-dt);if(m.mv>.4){m.mv=0;m.en=16;m.ob=q;m.vo=3.5;m.cd=.5;m.go=null;m.ru=null;suena('vio',m,q);return true;}
    if(m.se&&V.includes(m.se)&&!m.se.oculto){
      const j=m.se;m.ts-=dt;m.di-=dt;const d=hypot(j.x-m.x,j.z-m.z);
      if(m.di<=0){m.di=3.5+Math.random()*3.5;suena('mirame',m,j);}
      if(m.ts<=0){m.se=null;m.pa=30+Math.random()*30;const f=lejos(m,j);m.x=f[0];m.z=f[1];m.v=0;m.ru=null;suena('susurro',m);return false;}
      if(d>22){m.se=null;m.pa=3;return false;}
      if(escon(j)&&d>3.4){m.se=null;m.pa=15+Math.random()*15;const f=lejos(m,j);m.go=[f[0],f[1],1];m.ru=null;return true;}m.pg=d<2.5||m.pg&&d<3.2;
      if(m.pg&&M.ve(m.x,m.z,j.x,j.z)){m.v*=.7;mirar(m,atan2(j.x-m.x,j.z-m.z),dt);}else camina(m,CL((d-1.4)*1.5,1.1,4.4),dt,j.x,j.z);return false;
    }
    m.se=null;m.pa=(m.pa??22)-dt;
    if(m.pa<=0&&V.length){m.pa=2;const j=V[Math.random()*V.length|0];if(!j.oculto&&!escon(j))for(let i=0;i<24;i++){const p=M.azar(Math.random,j.x-11,j.x+11,j.z-11,j.z+11),d=hypot(p[0]-j.x,p[1]-j.z),c=((p[0]-j.x)*sin(j.yaw)+(p[1]-j.z)*cos(j.yaw))/max(d,.01);if(d>4&&d<11&&c<.3&&!V.some(k=>M.ve(k.x,k.z,p[0],p[1])&&((p[0]-k.x)*sin(k.yaw)+(p[1]-k.z)*cos(k.yaw))>0)&&M.ruta(p[0],p[1],j.x,j.z,2,6000,1).ok){m.x=p[0];m.z=p[1];m.v=0;m.ru=null;m.go=null;m.se=j;m.ts=26+Math.random()*16;m.di=1.2;break;}}}
    return true;
  };
  const visita=(m,o,d,a,ve,dt)=>{
    if(m.od!=null&&d-m.od>4.5&&m.ap1>.5&&o.j){Object.assign(m,{od:null,ap1:0,ob:null,vo:0,nx:te+14,v:0});rumbo(m,[]);return;}m.od=d;
    if(!ve||d>m.T.ve*1.25){m.ap1=max(0,m.ap1-dt*1.5);camina(m,m.T.vc,dt,o.x,o.z);return;}
    const g=mirar(m,a,dt);m.ap=0;m.ap1=CL(m.ap1+(abs(g)<.7?dt:-dt*2),0,1.4);if(d>4&&m.ap1<.3)camina(m,m.T.vp,dt,o.x,o.z);else m.v*=.8;
    if(m.ap1>.7&&m.cd<=0){m.cd=.2;o.j?atrae(o,m):golpe(o,6,m);}
  };
  const perro=(m,V,dt)=>{
    const ve=(o,r)=>hypot(o.x-m.x,o.z-m.z)<r&&M.ve(m.x,m.z,o.x,o.z),dt2=o=>hypot(o.x-m.x,o.z-m.z);
    if(m.st===1){const j=V.find(j=>!j.oculto&&ve(j,2.4));if(j){Object.assign(m,{st:0,du:j,cd:.9,tc:0});suena('ladra',m,j);}return;}
    let b=m.pr;if(b&&(b.st>1||dt2(b)>14))b=null;
    if(!b){let n=99;for(const q of L){if(q.T.ro||q.T.pe||q.st>1||q.t==='dama'&&!q.se&&!(q.en>0))continue;const d=dt2(q);if(d<n&&!(q.so>te&&q.nx>te)&&ve(q,q.ob&&q.vo>0||q.se?11:3.5)){n=d;b=q;}}if(b)suena('ladra',m);}
    m.pr=m.ob=b;
    if(b){const d=dt2(b);m.tc+=dt;if(d<8&&ve(b,8))Object.assign(b,{ob:m,vo:1.2,dis:1.2,go:null,en:0,se:null});
      const x=(b.x-m.x)/max(d,.01),z=(b.z-m.z)/max(d,.01);m.ac-=dt;
      if(m.ak===7){m.v=0;m.yaw=atan2(x,z);if(d>.6)M.mueve(m,x*5*dt,z*5*dt,.1);b.ak=8;b.ac=.25;b.ao=null;if(m.cd<=0){m.cd=.45;m.at=.6;suena('muerde',m);}if(m.ac<=0||d>2){m.ak=0;m.cd=.9;M.mueve(m,-x*1.3,-z*1.3,.1);}}
      else if(m.ak===2){m.v=7;M.mueve(m,m.ux*7*dt,m.uz*7*dt,.1);if(d<1)Object.assign(m,{ak:7,ac:1.8,cd:0});else if(m.ac<=0){m.ak=0;m.cd=.5;}}
      else if(m.ak===1){m.v=0;mirar(m,atan2(x,z),dt);if(m.ac<=0)Object.assign(m,{ak:2,ac:.55,ux:x,uz:z});}
      else if(d<3.2&&m.cd<=0&&ve(b,3.2)){m.ak=1;m.ac=.28;suena('prepara',m);}
      else if(d>1.6)camina(m,m.T.vc,dt,b.x,b.z);else{m.v*=.6;mirar(m,atan2(x,z),dt);}
      O.dana(m,dt*(b.T.ma||b.T.fl?9:4.5),b);return;}m.ak=0;
    if(!V.includes(m.du)||m.du.oculto)m.du=V.filter(j=>!j.oculto).sort((a,b)=>dt2(a)-dt2(b))[0]||null;
    const o=m.du,d=o?dt2(o):0;if(d>2.3)camina(m,d>5?m.T.vc:min(m.T.vc,max(1.2,(d-1.8)*2.2)),dt,o.x,o.z);else{m.v*=.8;if(o)mirar(m,atan2(o.x-m.x,o.z-m.z),dt,.3);}
  };
  const mira=(m,V,luz,dt)=>{
    m.vo-=dt;m.mi=(m.mi||0)-dt;if(m.mi>0)return;m.mi=.12+Math.random()*.06;if(m.nx>te)return;let b=null,n=1e9;const T=m.T,f=(o,R,at,to)=>{const x=o.x-m.x,z=o.z-m.z,d=hypot(x,z);if(d>R||!to&&(x*sin(m.yaw)+z*cos(m.yaw))/max(d,.01)<(T.ro?.8:T.fl?.64:d<1.8?-1.1:-.05)||!M.ve(m.x,m.z,o.x,o.z))return;const e=d*(at||1);if(e<n){n=e;b=o;}};
    for(const j of V)if(!j.oculto)f(j,T.ro?T.ve:T.ci?(j.agacha?1.1:j.v>.5||j.hab?3.4:1.8):escon(j)?(m.ob===j&&m.vo>0?4.5:luz||fin?3.6:2.6):T.lu?(luz||fin?8:j.luz?T.ve:3):T.ve*(j.luz?1.25:.85)*(j.v>3?1.2:1)*(luz||fin?1.45:1));
    if(T.ro)for(const o of L)if(!o.T.ro&&!o.T.pe&&o.st<2&&(!o.T.ma||o.ob&&o.v>.5))f(o,T.ve,.2,1);
    if(b){const nu=m.ob!==b||m.vo<=0;if(nu&&b.j&&!T.ro&&!T.fl&&!fin&&hypot(b.x-m.x,b.z-m.z)>2&&L.filter(q=>q!==m&&q.ob===b&&q.vo>0&&!q.T.ro&&!q.T.fl&&!q.T.pe&&q.st===0&&(!q.T.ma||q.v>.1)&&hypot(q.x-b.x,q.z-b.z)<12).length>=2)return;m.ob=b;m.vo=T.ro||T.ci?1.6:3.6;m.go=null;if(nu&&b.j)suena(T.ro?'alto':'vio',m,b);}
    else if(m.ob&&m.vo<=0){m.go=[m.ob.x,m.ob.z,2];m.ru=null;m.ob=null;}
    if(m.ob&&(m.ob.muerto||m.ob.esc||m.ob.st>1)){m.ob=null;m.vo=0;}
  };
  const camina=(m,v,dt,gx,gz)=>{
    const q=m.T.q;if(gx==null){gx=m.go[0];gz=m.go[1];}const D=hypot(gx-m.x,gz-m.z);if(D<.45){m.v=0;return true;}
    m.rt-=dt;let tx,tz;
    if(D<9&&M.recto(m.x,m.z,gx,gz,q)){tx=gx;tz=gz;m.ru=null;}
    else{if(!m.ru||m.rt<=0&&(!m.rg||hypot(m.rg[0]-gx,m.rg[1]-gz)>1.2)){m.ru=M.ruta(m.x,m.z,gx,gz,q,26000,1);m.rg=[gx,gz];m.rt=.7+m.i*.06;}
      while(m.ru.length>1&&hypot(m.ru[0][0]-m.x,m.ru[0][1]-m.z)<.5)m.ru.shift();for(let k=0;k<2&&m.ru.length>1&&M.recto(m.x,m.z,m.ru[1][0],m.ru[1][1],q);k++)m.ru.shift();if(!m.ru.length||m.ru.length===1&&hypot(m.ru[0][0]-m.x,m.ru[0][1]-m.z)<.45){m.v=0;m.ru=null;return true;}[tx,tz]=m.ru[0];}
    if(m.T.pe&&PU.some((_,i)=>O.ce(i)&&M.en(i,m.x+CL(tx-m.x,-.5,.5),m.z+CL(tz-m.z,-.5,.5)))){m.v=0;return false;}
    for(let i=0;i<PU.length;i++)if(O.ce(i)&&M.en(i,m.x+CL(tx-m.x,-.5,.5),m.z+CL(tz-m.z,-.5,.5))){
      const p=PU[i],x=p.ej==='x',L=x?m.z-p.z:m.x-p.x,ag=(O.JU||[]).find(j=>!j.muerto&&!j.esc&&!j.oculto&&hypot(j.x-CL(j.x,p.x-(x?p.w/2:0),p.x+(x?p.w/2:0)),j.z-CL(j.z,p.z-(x?0:p.w/2),p.z+(x?0:p.w/2)))<1.5&&(x?j.z-p.z:j.x-p.x)*L<0),du=O.ce(i)>1||p.t||ag;
      const f=m.ab;m.ab+=dt;m.v=0;mirar(m,x?(L>0?PI:0):(L>0?-PI/2:PI/2),dt);if(Math.floor(m.ab/.85)!==Math.floor(f/.85)){m.at=.6;suena('golpea',m,{j:1,id:i,p:i,ag});}
      if(du?m.ab>7:m.ab>1.8){m.ab=0;if(!du)abre(i,m);else{m.ob=null;m.vo=0;m.en=0;m.se=null;m.pa=20;m.so=te+12;m.ru=null;const q=lejos(m,p);m.go=[q[0],q[1],2];suena('huye',m);return false;}}return false;
    }
    m.ab=max(0,m.ab-dt);
    const a=atan2(tx-m.x,tz-m.z),g=AN(a-m.yaw);mirar(m,a,dt);const s=v*max(.15,cos(min(PI/2,abs(g))));m.v+=(s-m.v)*min(1,dt*6);const x=m.x,z=m.z;M.mueve(m,sin(a)*m.v*dt,cos(a)*m.v*dt,.1);
    m.tr=hypot(m.x-x,m.z-z)<m.v*dt*.25?(m.tr||0)+dt:0;if(m.tr>1.2){m.tr=0;m.ru=null;m.rt=0;const c=M.cerca(m.x,m.z,q);m.x=c[0];m.z=c[1];if(m.go&&m.go[2]<3)m.go=null;}return false;
  };
  O.hereda=f=>{fin=f;for(const m of L){m.ob=null;m.vo=0;m.en=0;m.se=null;m.dis=0;m.ak=0;m.ao=null;m.du=m.pr=null;m.tc=0;m.nx=0;m.od=null;m.pa=12;m.go=null;m.ru=null;m.ab=0;if(m.st>0&&m.st<4)m.te=max(m.te,12);if(m.st===2){const p=M.azar(Math.random,m.x-18,m.x+18,m.z-18,m.z+18,m.T.q);m.go=[p[0],p[1],3];}if(f&&m.T.ro)m.p=[m.x,m.z,m.yaw];}};
  O.ce=()=>0;return O;
}
