import*as T from'/web/js/lib/Three/three.module.min.js';
import{atmosphere}from'/web/js/lib/Cielo.js';
import{CI1}from'./Ciudad.js';
import{CL,nuevo,sigue,paso,rota,aire}from'./Vuelo.js';
import{CZ1}from'/web/js/lib/Atras.js';
import{MN1}from'/web/js/lib/Mando.js';
const B='/web/adjuntos/Guerra_Jets/';
export async function JT1(J){
  const cv=document.createElement('canvas'),hu=document.createElement('div'),TX={},mk=(k,c)=>{const d=document.createElement('div');d.className=c||'JT_'+k;hu.append(d);return TX[k]=d;};
  hu.className='JT_H';['VE','AL','AV','MI','NA','CR'].forEach(k=>mk(k));J.replaceChildren(cv,hu);TX.AV.textContent='Cargando';
  for(const[k,t]of[['f','🛑'],['t','🔥']]){const d=mk('B'+k);d.textContent=t;d.className='JT_B JT_B'+k;}
  const gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});if(!gl){TX.AV.textContent='Sin WebGL';return;}
  const R=new T.WebGLRenderer({canvas:cv,context:gl}),ES=new T.Scene(),CA=new T.PerspectiveCamera(62,1,1,30000),sol=new T.Vector3(.55,.62,.42).normalize();
  ES.background=null;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
  const u={uS:{value:sol},uC:{value:new T.Color(2.15,1.98,1.7)},uH:{value:new T.Color(.62,.78,1)},uG:{value:new T.Color(.34,.33,.28)},uT:{value:0}},ci=atmosphere(sol,true);ES.add(ci);
  const[C,fb,tx]=await Promise.all([CI1(u,Math.min(4,R.capabilities.getMaxAnisotropy())),fetch(B+'f16.bin').then(r=>r.arrayBuffer()),new T.TextureLoader().loadAsync(B+'f16.webp')]);ES.add(C.g);
  tx.colorSpace=T.SRGBColorSpace;tx.flipY=false;
  const ds=new T.DirectionalLight(0xfff2dc,4.2);ds.position.copy(sol).multiplyScalar(10);ES.add(ds,new T.HemisphereLight(0xbcd4ff,0x8d8672,3.4));
  const hl=new DataView(fb).getUint32(0,true),K=JSON.parse(new TextDecoder().decode(new Uint8Array(fb,4,hl)));let o=4+hl;
  const P=new Int16Array(fb.slice(o,o+=K.n*6)),Nn=new Int8Array(fb.slice(o,o+=K.n*3));o+=(K.n*9)%2;const U=new Uint16Array(fb.slice(o,o+=K.n*4)),I=new Uint16Array(fb.slice(o,o+K.i*2));
  const pa=new T.BufferAttribute(P,3,true),na=new T.BufferAttribute(Nn,3,true),ua=new T.BufferAttribute(U,2,true),mt=new T.MeshStandardMaterial({map:tx,roughness:.62,metalness:0,side:T.DoubleSide}),vi=new T.MeshStandardMaterial({color:0x0a0d12,roughness:.1,metalness:.6}),pi=(mt.color.setScalar(1.25),new T.MeshStandardMaterial({color:0x39402f})),AV=new T.Group(),Q={};
  const EJ={ad:[-1.8,.15,-3.3],ai:[1.8,.15,-3.3],fd:[-2.2,.15,1.5],fi:[2.2,.15,1.5],pd:[-1.8,0,-8],pi:[1.8,0,-8],timon:[0,2,-8]};
  for(const k in K.g){const q=new T.BufferGeometry();q.setAttribute('position',pa);q.setAttribute('normal',na);q.setAttribute('uv',ua);q.index=new T.BufferAttribute(I.slice(K.g[k][0],K.g[k][0]+K.g[k][1]),1);const m=new T.Mesh(q,k==='vidrio'?vi:k==='piloto'?pi:mt),h=new T.Group(),e=EJ[k]||[0,0,0];m.frustumCulled=false;m.scale.setScalar(K.r);m.position.set(-e[0],-e[1],-e[2]);h.position.set(...e);h.add(m);AV.add(h);Q[k]=h;}
  const fu=new T.Mesh(new T.ConeGeometry(.62,7,14,1,true).rotateX(-Math.PI/2).translate(0,.1,-13.3),new T.ShaderMaterial({uniforms:{f:{value:0},t:u.uT},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying float z;void main(){z=(-position.z-9.8)/7.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float f,t;varying float z;void main(){float d=.75+.25*sin(z*34.-t*60.);gl_FragColor=vec4(mix(vec3(.5,.6,1.),vec3(1.,.45,.12),z)*d*pow(1.-clamp(z,0.,1.),1.6)*f*1.6,1.);}'}));fu.renderOrder=99;AV.add(fu);ES.add(AV);
  AV.traverse(m=>{if(m.isMesh&&m!==fu)m.renderOrder=-2;});
  const hn=140,hg=new T.BufferGeometry(),hm=new T.Points(hg,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying float a;void main(){a=position.z>9e8?0.:1.;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=min(70.,2100./gl_Position.w);}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.85),.16*a*smoothstep(1.,.2,d));}'}));hg.attributes.position=new T.BufferAttribute(new Float32Array(hn*3).fill(1e9),3);hm.frustumCulled=false;hm.renderOrder=98;ES.add(hm);let hi=0,ht=0;
  const ex=[],HU=new T.Color(.1,.09,.08),HC=document.createElement('canvas'),HT=new T.CanvasTexture(HC);{HC.width=HC.height=64;const x=HC.getContext('2d');for(let i=0;i<26;i++){const a=i*2.4,r=i/26*15,X=32+Math.cos(a)*r,Y=32+Math.sin(a)*r,g=x.createRadialGradient(X,Y,0,X,Y,15);g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);}}const revienta=(p,n)=>{const g=new T.Group();for(let i=0;i<n;i++){const m=new T.Sprite(new T.SpriteMaterial({map:HT,color:i%3?0xff9a3a:0xfff2c0,transparent:true,depthWrite:false,rotation:i}));m.position.set(...p);m.renderOrder=99;const a=Math.random()*6.3,b=Math.random()*2-.6,v=8+Math.random()*26;m.userData=[Math.cos(a)*v,b*v+8,Math.sin(a)*v,9+Math.random()*15];g.add(m);}g.userData=0;ES.add(g);ex.push(g);};
  let pg=null,j,D=new T.Quaternion(),mu=0,ts=0,roto=[],id=0,ul=0,ac=0,ob=0,esc=1,med=[],kk=1,fps=0,fin=0,tt=0;const m={x:0,y:0,z:0,t:0,f:0},TE=new Set(),toq={},q1=new T.Quaternion(),v1=new T.Vector3(),v2=new T.Vector3(),W=new T.Vector3(0,1,0),cp=new T.Vector3();
  const nace=()=>{const a=Math.random()*6.283,x=200+Math.sin(a)*3600,z=Math.cos(a)*3600;j=nuevo(x,620,z,Math.atan2(200-x,-z));mu=0;roto.forEach(r=>ES.remove(r.m));roto=[];Q.ala1.visible=Q.ala_1.visible=Q.ad.visible=Q.ai.visible=Q.fd.visible=Q.fi.visible=AV.visible=true;D.set(...j.q);cp.set(...j.p).addScaledVector(v1.set(0,0,1).applyQuaternion(D),-24);};
  const muere=()=>{if(mu)return;mu=1.6;revienta(j.p,22);AV.visible=false;};
  const ala=i=>{if(!j.al[i])return;j.al[i]=0;const s=i?-1:1,n=i?['ala_1','ad','fd']:['ala1','ai','fi'];revienta(rota(j.q,s*4,0,0).map((a,k)=>a+j.p[k]),5);const c=Q[n[0]].clone();n.forEach(k=>Q[k].visible=false);c.position.copy(AV.position);c.quaternion.copy(AV.quaternion);ES.add(c);roto.push({m:c,v:[...j.v],s});};
  let ju=0,atr=null;const me=document.createElement('div'),mb=document.createElement('button'),mt_=document.createElement('p'),mc=document.createElement('p');me.className='JT_M';mb.className='RD_B1';mb.textContent='▶ Volar';mb.dataset.mando='1';
  mt_.textContent=matchMedia('(pointer:coarse)').matches?'Desliza a la izquierda para dirigir. 🔥 turbo, 🛑 freno.':'Raton dirige · W turbo · S freno · A y D rolan · flechas control directo · Esc suelta el raton';
  mc.className='JT_CR';mc.textContent='En construccion: por ahora solo vuelo, pronto armas y partidas online. F-16: Carlos.Maciel (CC BY 4.0). Cielo: Sierra Water, Rehan. Mapa: © OpenStreetMap.';
  const tl=document.createElement('b');tl.textContent='✈️ Guerra de Jets';const ca=document.createElement('div');ca.className='JT_CA';ca.append(tl,mb,mt_,mc);me.append(ca);
  const para=()=>{ju=0;atr=null;TE.clear();me.hidden=false;hu.hidden=true;document.body.classList.remove('JT_ON');if(AT())document.exitPointerLock();},vuela=()=>{if(ju)return;ju=1;me.hidden=true;hu.hidden=false;document.body.classList.add('JT_ON');sue();nace();atr=CZ1(para);if(matchMedia('(pointer:fine)').matches)cv.requestPointerLock?.()?.catch?.(()=>{});};mb.onclick=vuela;
  const PA=MN1({menu:()=>ju?null:me,pulsa:i=>{if(i===9){const f=atr;para();f?.();}}});
  const gira=(dx,dy)=>{D.multiply(q1.setFromAxisAngle(v1.set(0,1,0),-dx)).multiply(q1.setFromAxisAngle(v1.set(1,0,0),dy)).normalize();};
  const fija=(dt,k)=>{v1.set(0,0,1).applyQuaternion(D);v2.set(0,1,0).applyQuaternion(D);const r=q1.setFromUnitVectors(v2,v2.clone()),c=1-v1.y*v1.y,x=new T.Vector3().crossVectors(W,v1).normalize(),up=new T.Vector3().crossVectors(v1,x),an=Math.atan2(new T.Vector3().crossVectors(v2,up).dot(v1),v2.dot(up));if(c>.08)D.multiply(r.setFromAxisAngle(v2.set(0,0,1),an*Math.min(1,dt*k*c)));D.normalize();};
  const AT=()=>document.pointerLockElement===cv,es=[],on=(n,e,f,p)=>{n.addEventListener(e,f,p);es.push(()=>n.removeEventListener(e,f,p));};
  on(window,'keydown',e=>{if(!ju)return;TE.add(e.code);if(/Space|Arrow/.test(e.code))e.preventDefault();sue();});on(window,'keyup',e=>TE.delete(e.code));on(window,'blur',()=>TE.clear());
  on(cv,'pointerdown',e=>{if(!ju)return;sue();if(e.pointerType==='mouse'){if(!AT())cv.requestPointerLock?.()?.catch?.(()=>{});return;}cv.setPointerCapture(e.pointerId);const w=cv.clientWidth;toq[e.pointerId]=e.clientX<w*.6?{x:e.clientX,y:e.clientY,a:0,b:0}:{k:e.clientY<cv.clientHeight*.55?'f':'t'};});
  on(cv,'pointermove',e=>{if(e.pointerType==='mouse'){if(AT())gira(e.movementX*.0021,-e.movementY*.0021);return;}const t=toq[e.pointerId];if(t&&!t.k){t.a=CL((e.clientX-t.x)/70,-1,1);t.b=CL((e.clientY-t.y)/70,-1,1);}});
  for(const e of['pointerup','pointercancel'])on(cv,e,e=>delete toq[e.pointerId]);on(cv,'contextmenu',e=>e.preventDefault());
  let au=null;const sue=()=>{if(au)return;try{const c=new AudioContext(),g=c.createGain();g.gain.value=.5;g.connect(c.destination);const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const ru=(t,f)=>{const s=c.createBufferSource(),q=c.createBiquadFilter(),v=c.createGain();s.buffer=b;s.loop=true;q.type=t;q.frequency.value=f;v.gain.value=0;s.connect(q).connect(v).connect(g);s.start();return{q,v};};au={c,g,mo:ru('lowpass',260),vi:ru('bandpass',900),n:0};}catch{au=null;}};
  const pita=(f,d,v=.12)=>{if(!au)return;const o=au.c.createOscillator(),g=au.c.createGain(),t=au.c.currentTime;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.setTargetAtTime(0,t+d,.01);o.connect(g).connect(au.g);o.start(t);o.stop(t+d+.08);};
  const mide=()=>{const w=J.clientWidth,h=J.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,1.5)*esc);R.setSize(w,h,false);CA.aspect=w/h;CA.updateProjectionMatrix();};const ro=new ResizeObserver(mide);ro.observe(J);mide();
  const sim=dt=>{
    if(!ju){m.x=m.y=m.z=m.t=m.f=0;if(mu){mu-=dt;if(mu<=0)nace();return;}const a=Math.atan2(j.p[0]-200,j.p[2])+Math.PI/2+CL((Math.hypot(j.p[0]-200,j.p[2])-1500)/1500,-1,1)*.8;sigue(j,[Math.sin(a),CL((620-j.p[1])/900,-.2,.2),Math.cos(a)],m);paso(j,m,dt);D.slerp(q1.set(...j.q),Math.min(1,dt*2));fija(dt,1.3);return;}
    if(mu){mu-=dt;if(mu<=0)nace();return;}
    const g=pg,k=c=>TE.has(c)?1:0,t=Object.values(toq),st=t.find(x=>!x.k),L=J.dataset;let dx=k('KeyD')-k('KeyA'),dy=k('ArrowDown')-k('ArrowUp');dx+=k('ArrowRight')-k('ArrowLeft');
    if(g){dx+=g.x;dy+=g.y;}
    m.t=k('KeyW')||k('ShiftLeft')||t.some(x=>x.k==='t')||g?.b[7]>.3?1:0;m.f=k('KeyS')||t.some(x=>x.k==='f')||g?.b[6]>.3?1:0;
    if(st)gira(st.a*Math.abs(st.a)*1.7*dt,-st.b*Math.abs(st.b)*1.7*dt);
    const r=Math.hypot(j.p[0],j.p[2]),dir=v1.set(0,0,1).applyQuaternion(D);let fu_=0;
    if(r>9000){const a=v2.set(-j.p[0],0,-j.p[2]).normalize();q1.setFromUnitVectors(dir,a);const z=new T.Quaternion().slerp(q1,Math.min(1,dt*1.4));D.premultiply(z);fu_=1;}
    sigue(j,[dir.x,dir.y,dir.z],m);
    if(!fu_&&(dx||dy)){m.x=CL(dx,-1,1);m.y=CL(dy,-1,1);m.z=0;ts=.5;}else ts=Math.max(0,ts-dt);
    paso(j,m,dt);
    if(ts){const f=q1.set(...j.q);D.slerp(f,Math.min(1,dt*7));}else fija(dt,1.3);
    const c=C.choca(...j.p,1.2);if(c){muere();return;}
    for(let i=0;i<2;i++)if(j.al[i]&&C.choca(...rota(j.q,i?-7:7,0,-2).map((a,k)=>a+j.p[k])))ala(i);
    if(j.pe>.6&&(ht+=dt)>.05||m.t&&j.n>7&&(ht+=dt)>.02){ht=0;for(const s of[-7.5,7.5]){const p=rota(j.q,s,0,-3),i=hi++%hn;hm.geometry.attributes.position.setXYZ(i,p[0]+j.p[0],p[1]+j.p[1],p[2]+j.p[2]);}hm.geometry.attributes.position.needsUpdate=true;}
  };
  const pinta=(dt,al)=>{
    u.uT.value+=dt;AV.position.set(...j.p);AV.quaternion.set(...j.q);
    Q.ad.rotation.x=j.s[0]*.35;Q.ai.rotation.x=-j.s[0]*.35;Q.pd.rotation.x=j.s[1]*.3+j.s[0]*.12;Q.pi.rotation.x=j.s[1]*.3-j.s[0]*.12;Q.timon.rotation.y=j.s[2]*.3;Q.fd.rotation.x=Q.fi.rotation.x=CL(j.a,0,.4)*.5;fu.material.uniforms.f.value=.12+j.pos*1.1;fu.scale.z=1;
    for(const r of roto){r.v[1]-=9.8*dt;r.v=r.v.map(a=>a*(1-dt*.4));r.m.position.x+=r.v[0]*dt;r.m.position.y+=r.v[1]*dt;r.m.position.z+=r.v[2]*dt;r.m.rotateZ(r.s*5*dt);r.m.rotateX(3*dt);}
    for(const g of[...ex]){g.userData+=dt;const k=g.userData/1.7;g.children.forEach(m=>{const d=m.userData;m.position.x+=d[0]*dt;m.position.y+=d[1]*dt;m.position.z+=d[2]*dt;m.scale.setScalar(d[3]*Math.pow(Math.min(1,k*2.2),.5));m.material.opacity=Math.max(0,1-k*k);m.material.color.lerp(HU,dt*1.6);});if(k>1){g.children.forEach(m=>{m.material.dispose();});ES.remove(g);ex.splice(ex.indexOf(g),1);}}
    const f=v1.set(0,0,1).applyQuaternion(D).clone(),up=v2.set(0,1,0).applyQuaternion(D).clone(),di=21+j.V*.02-j.pos*2;
    const de=new T.Vector3(...j.p).addScaledVector(f,-di).addScaledVector(up,4.6);if(mu)de.copy(cp).addScaledVector(f,-dt*26).addScaledVector(W,dt*14);cp.copy(de);const s=C.alto(cp.x,cp.z)+2;if(cp.y<s)cp.y=s;
    CA.position.copy(cp);if(j.pos>.5&&!mu)CA.position.addScaledVector(up,Math.sin(u.uT.value*61)*.035*j.pos);CA.up.copy(up);CA.lookAt(v1.copy(cp).addScaledVector(f,100));CA.fov+=(62+j.pos*9-CA.fov)*Math.min(1,dt*3);CA.updateProjectionMatrix();ci.position.copy(CA.position);
    ob=C.ver(CA.position,kk);R.render(ES,CA);
    const w=J.clientWidth,h=J.clientHeight,pn=(e,p)=>{v1.copy(p).project(CA);e.style.display=v1.z<1&&!mu?'':'none';e.style.transform=`translate(${(v1.x*.5+.5)*w}px,${(.5-v1.y*.5)*h}px)`;};
    pn(TX.MI,v2.copy(cp).addScaledVector(f,2000));const n=rota(j.q,0,0,900);pn(TX.NA,v2.set(j.p[0]+n[0],j.p[1]+n[1],j.p[2]+n[2]));
    const su=j.p[1]-C.alto(j.p[0],j.p[2]),ca=!mu&&j.v[1]<-8&&su/-j.v[1]<3.2;
    TX.VE.textContent=Math.round(j.V*3.6)+' km/h';TX.AL.textContent=Math.round(su)+' m · '+(j.n>1?1+(j.n-1)/2:j.n).toFixed(1)+' G';
    const av=mu?'':ca?'⚠️ SUBI':!j.al[0]||!j.al[1]?'💥 Ala rota':j.pe>.55?(aire(j.p[1])<.5?'Aire fino: sin potencia':'Sin velocidad: baja la nariz'):Math.hypot(j.p[0],j.p[2])>9000?'Volviendo a la ciudad':'';if(TX.AV.textContent!==av)TX.AV.textContent=av;
    if(au){const t=au.c.currentTime,k=mu||!ju?0:1;au.mo.v.gain.setTargetAtTime(k*(.25+j.mo*.35+j.pos*.45),t,.1);au.mo.q.frequency.setTargetAtTime(160+j.mo*260+j.pos*420,t,.1);au.vi.v.gain.setTargetAtTime(k*CL(j.V/900+Math.abs(j.n)*.012,0,.4),t,.1);au.vi.q.frequency.setTargetAtTime(500+j.V*4,t,.1);if((au.n-=dt)<0){if(ca){pita(980,.09);setTimeout(()=>pita(720,.12),110);au.n=.42;}else if(j.pe>.55&&!mu){pita(310,.12,.08);au.n=.28;}}}
  };
  const cuadro=n=>{
    if(fin)return;if(!J.isConnected)return X.fin();id=requestAnimationFrame(cuadro);const dt=Math.min(.1,(n-ul)/1e3||0);ul=n;ac+=dt;tt+=dt;pg=PA.lee();while(ac>=1/120){sim(1/120);ac-=1/120;}
    pinta(dt);med.push(dt);if(tt>1.5){tt=0;fps=med.length/med.reduce((a,b)=>a+b,0);med=[];if(!X.fijo&&!document.hidden){if(fps<34&&(esc>.55||kk>.55)){if(kk>.55)kk-=.15;else esc-=.12;mide();}}}
  };
  const vb=document.getElementById('bg-video');vb?.pause?.();
  const X={vuela,fin(){if(fin)return;fin=1;cancelAnimationFrame(id);document.body.classList.remove('JT_ON');atr?.();es.forEach(f=>f());ro.disconnect();au?.c.close();R.dispose();vb?.play?.()?.catch?.(()=>{});if(AT())document.exitPointerLock();},z:{ES,ci,me,vuela,para,get j(){return j;},m,D,C,CA,R,TE,TX,nace,muere,ala,sim,pinta,get e(){return{fps,ob,kk,esc,inf:{...R.info.render}};},pone(o){Object.assign(j,o);D.set(...j.q);},pausa(){cancelAnimationFrame(id);},sigue(){ul=performance.now();id=requestAnimationFrame(cuadro);},pon(k,e){kk=k;esc=e;X.fijo=1;mide();}}};
  document.addEventListener('contentUnload',X.fin,{once:true});TX.AV.textContent='';J.append(me);hu.hidden=true;nace();ul=performance.now();id=requestAnimationFrame(cuadro);return X;
}
