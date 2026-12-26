const{min,max,exp,random:RN,hypot,sin,cos}=Math;
export function SN1(){
  let A=null,G,X,HU,ru,zu,vi,ll,dr,Z={},MU={},LZ={},zz='',ug=0,us=0,md=false,O={x:0,z:0,yaw:0},tp=0,tl=0,tg=8;
  try{md=localStorage.getItem('NS_S')==='0';}catch(e){}
  const lug=(o,al)=>{if(!o)return[1,0];const x=o.x-O.x,z=o.z-O.z,d=hypot(x,z);return[exp(-max(0,d-1.5)/al),d<.3?0:max(-.8,min(.8,(-x*cos(O.yaw)+z*sin(O.yaw))/d))];};
  const sal=p=>{if(!p)return X;const s=A.createStereoPanner();s.pan.value=p;s.connect(X);return s;};
  const soplo=(v,t,f,f2,ty='lowpass',p=0,d=0)=>{if(!A||v<.004)return;const n=A.currentTime+d,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;b.type=ty;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(sal(p));s.start(n,RN());s.stop(n+t);};
  const nota=(v,t,f,f2,ty='sine',p=0,d=0)=>{if(!A||v<.004)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+t*.12);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(sal(p));o.start(n);o.stop(n+t);};
  const toca=(k,v,p=0,r=1,d=0)=>{if(!A||v<.004)return 1;const L=MU[k];if(!L?.length)return 0;const s=A.createBufferSource(),g=A.createGain();s.buffer=L[RN()*L.length|0];s.playbackRate.value=r*(.94+RN()*.12);g.gain.value=v;s.connect(g).connect(sal(p));s.start(A.currentTime+d);return 1;};
  const baja=async()=>{
    try{const b=await(await fetch(new URL('son.bin',import.meta.url))).arrayBuffer(),n=new DataView(b).getUint32(0,true),c=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));
      for(const k in c){if(!A)return;const[o,l]=c[k];const u=await A.decodeAudioData(b.slice(4+n+o,4+n+o+l)).catch(()=>null);if(!u||!A)continue;(MU[k.replace(/\d$/,'')]??=[]).push(u);if(/^am\d|^maq/.test(k)){const s=A.createBufferSource(),g=A.createGain();s.buffer=u;s.loop=true;s.loopStart=.05;s.loopEnd=u.duration-.05;g.gain.value=0;s.connect(g).connect(G);s.start();LZ[k]=g.gain;}}
    }catch(e){}
  };
  const eco=()=>{const n=A.sampleRate*1.9|0,b=A.createBuffer(2,n,A.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const k=i/n;l+=((RN()*2-1)-l)*(.75-.6*k);d[i]=l*(1-k)**3.2;}}return b;};
  const ECO={Hall:.5,Tunel:.6,Hospital:.5,Pasillo:.38,Backrooms:.3,Boveda:.45,Departamentos:.2,Casona:.24,Calle:.12,Iglesia:.7},AMB={Backrooms:'am0',Boveda:'am0',Tunel:'am0',Casona:'am1',Departamentos:'am1',Pasillo:'am1',Hospital:'am2',Hall:'am0'};
  const lazo=(t,f,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;s.loop=true;b.type=t;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(G);s.start();return g.gain;};
  const vo=(k,f,r=1)=>(v,p)=>{toca(k,v*1.1,p,r)||f(v,p);};
  const VO={
    risa(v,p){for(let i=0;i<7;i++)nota(v*.3,.13,620-i*38,430-i*30,'triangle',p,i*.13);},
    dama(v,p){nota(v*.35,1.5,980,520,'sawtooth',p);nota(v*.3,1.5,1040,470,'triangle',p,.03);soplo(v*.3,1.4,2600,900,'bandpass',p);},
    luison(v,p){soplo(v,1,460,120,'bandpass',p);nota(v*.55,1.1,125,52,'sawtooth',p);nota(v*.3,.9,190,70,'square',p,.06);},
    kp(v,p){soplo(v*1.2,1.7,420,90,'bandpass',p);nota(v*.7,1.7,95,34,'sawtooth',p);nota(v*.4,1.4,142,50,'square',p,.05);},
    guardia(v,p){nota(v*.25,.16,880,880,'square',p);nota(v*.25,.3,660,660,'square',p,.2);},
    jefe(v,p){nota(v*.4,.4,220,210,'square',p);nota(v*.4,.6,165,150,'square',p,.45);}
  };
  for(const[k,m,r]of[['luison','lu',.95],['kp','kp',.7],['risa','ri',.9]])VO[k]=vo(m,VO[k],r);VO.ciego=vo('zo',VO.luison,.85);VO.quemado=vo('zo',VO.luison,.62);VO.alien=(v,p)=>{for(const[f,g,d]of[[310,520,0],[466,690,.25],[233,150,.6]])nota(v*.22,1.6,f,g,'sine',p,d);soplo(v*.2,1.8,900,2600,'bandpass',p);};VO.mani=(v,p)=>{for(let i=0;i<5;i++)setTimeout(()=>soplo(v*.45,.05,2600-i*300,900,'bandpass',p),i*70+Math.random()*30);};
  const FO=[[.09,290,1100,.35],[.2,300,2300,1],[.05,420,1500,.25],[.24,780,1300,1],[.09,290,1100,.35],[.34,470,1950,.9]];
  let vz=null,vb=0;const busca=()=>{try{vz=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang)).sort((a,b)=>(b.localService-a.localService)||(/es-(MX|US|AR)/i.test(b.lang)-/es-(MX|US|AR)/i.test(a.lang)))[0]||null;}catch(e){}};
  const formas=(v,p,k)=>{
    if(!A||v<.004)return;const n=A.currentTime+.03,g=A.createGain(),s=A.createBufferSource(),o=A.createOscillator(),og=A.createGain(),sg=A.createGain(),F=[0,1].map(i=>{const b=A.createBiquadFilter();b.type='bandpass';b.Q.value=i?11:6;return b;}),tr=A.createOscillator(),tg=A.createGain(),L=FO.reduce((a,f)=>a+f[0],0)*k;
    s.buffer=ru;s.loop=true;o.type='sawtooth';o.frequency.setValueAtTime(205,n);o.frequency.linearRampToValueAtTime(228,n+L*.45);o.frequency.linearRampToValueAtTime(140,n+L);tr.frequency.value=6.5;tg.gain.value=7;tr.connect(tg).connect(o.frequency);og.gain.value=.55;sg.gain.value=.8;
    g.gain.setValueAtTime(0,n);let t=n;for(const[d,a,b,q]of FO){const e=t+d*k*.35;F[0].frequency.linearRampToValueAtTime(a,e);F[1].frequency.linearRampToValueAtTime(b,e);g.gain.linearRampToValueAtTime(v*q*2.6,e);t+=d*k;}g.gain.linearRampToValueAtTime(0,t+.12);
    F[0].frequency.setValueAtTime(290,n);F[1].frequency.setValueAtTime(1100,n);for(const f of F){o.connect(og).connect(f);s.connect(sg).connect(f);f.connect(g);}g.connect(sal(p));for(const x of[o,s,tr]){x.start(n);x.stop(t+.2);}
  };
  const S={
    mirame(o){const[v,p]=lug(o,9);if(!A||md||v<.05)return;if(!vz&&!vb){vb=1;busca();}const n=performance.now();if(vz&&n-vb>1500){vb=n;const u=new SpeechSynthesisUtterance('Mírame');u.voice=vz;u.lang=vz.lang;u.pitch=.35;u.rate=.62;u.volume=min(1,v);speechSynthesis.speak(u);formas(v*.18,p,1.7);}else formas(v*.75,p,1.45);},
    inicia(){
      busca();try{speechSynthesis.onvoiceschanged=busca;}catch(e){}
      if(A){A.resume();return;}
      try{A=new AudioContext();}catch(e){return;}
      const c=A.createDynamicsCompressor();G=A.createGain();G.gain.value=md?0:.8;G.connect(c).connect(A.destination);X=A.createGain();X.connect(G);{const v=A.createConvolver();v.buffer=eco();HU=A.createGain();HU.gain.value=.3;X.connect(HU).connect(v).connect(G);}
      ru=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=RN()*2-1;
      vi=lazo('lowpass',130,.8);zu=lazo('bandpass',120,18);ll=lazo('bandpass',1500,.35);
      {const g=dr=A.createGain(),f=A.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=340;f.Q.value=3;for(const h of[49,51.8,73.6,98.9,155.6]){const o=A.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start();}f.connect(g).connect(G);}
      baja();
    },
    ambiente(o,luz,zo,mi,dt,gen){
      O=o;if(!A)return;const t=A.currentTime,cal=zo==='Calle';if(zo!==zz){zz=zo;HU.gain.setTargetAtTime(ECO[zo]||.3,t,.4);ll.setTargetAtTime(cal?.13:zo==='Iglesia'?.05:zo==='Hall'?.025:.012,t,.6);for(const k of['am0','am1','am2'])LZ[k]?.setTargetAtTime(AMB[zo]===k?.34:0,t,1.6);}dr.gain.setTargetAtTime(mi>.25?(mi-.2)*.09:0,t,mi>.25?.5:1.6);if(LZ.maq&&performance.now()-ug>200){ug=performance.now();LZ.maq.setTargetAtTime(gen?.5*exp(-hypot(o.x+6.4,o.z-30.6)/7):0,t,.3);}vi.setTargetAtTime(cal?.16:.07,t,1);zu.setTargetAtTime(luz&&!cal?.22:0,t,.4);
      tl-=dt;if(mi>.05&&tl<=0){tl=1.15-.65*mi;nota(.5*mi+.08,.14,62,40);nota(.4*mi+.05,.14,56,36,'sine',0,.19);}
      tg-=dt;if(tg<=0){tg=9+RN()*16;const p=RN()*1.6-.8,k=RN()*8|0;if(k===7&&cal)toca('cue',.25,p);else if(k>3&&!cal)toca(['cru','met','go','gp'][k-4],k===6?.3:.16,p,k===7?.7:1);else if(k===0){soplo(.1,1.8,300,90,'bandpass',p);nota(.05,1.6,210,150,'sawtooth',p);}else if(k===1)for(let i=0;i<3;i++)nota(.05,.09,170,90,'square',p,i*.4+RN()*.1);else if(k===2)nota(.06,2.6,72,66,'sawtooth',p);else nota(.05,.12,1500,900,'sine',p);}
    },
    paso(o,f,k,sf){const n=performance.now();if(o){if(n-tp<25)return;tp=n;}const[v,p]=lug(o,k?14:6);if(sf&&toca(sf,f*v*.75,p,o?.95:1))return;soplo(f*v,k?.2:.09,k?240:620,k?50:160,'lowpass',p);if(k)nota(f*v*.8,.2,70,34,'sine',p);},
    voz(t,o){const[v,p]=lug(o,15);VO[t]?.(v*.8,p);},
    susurro(o){const[v,p]=lug(o,16);if(toca('ri',v*.35,p,1.5))return;for(let i=0;i<5;i++)soplo(v*.35,.22,3200,1700,'bandpass',p,i*.2+RN()*.08);},
    golpea(o){const[v,p]=lug(o,16);toca('gp',v*1.1,p,.85);soplo(v*.9,.22,420,60,'lowpass',p);nota(v*.6,.2,92,40,'triangle',p);nota(v*.15,.25,310,180,'sawtooth',p,.03);},
    tiro(o){const[v,p]=lug(o,26);soplo(v*.5,.1,2600,420,'bandpass',p);nota(v*.3,.08,170,55,'square',p);},
    roto(o){const[v,p]=lug(o,24);toca('met',v,p,.8);soplo(v,1.2,1500,50,'lowpass',p);nota(v*.4,1.6,520,40,'sawtooth',p);},
    golpe(){toca('cu',.7);soplo(.6,.22,800,110);nota(.4,.2,130,45,'triangle');},
    muere(o){const[v,p]=lug(o,24);if(toca('gr',v*.8,p)){toca('hu',v*.7,p,1,.25);return;}nota(v*.4,1.1,760,240,'sawtooth',p);soplo(v*.4,1,1900,500,'bandpass',p);},
    ladra(o){const[v,p]=lug(o,18);for(const d of[0,.24,.5]){nota(v*.4,.12,430,170,'square',p,d);nota(v*.3,.1,880,300,'sawtooth',p,d);soplo(v*.4,.1,1900,500,'bandpass',p,d);}},
    muerde(o){const[v,p]=lug(o,18);toca('met',v*.35,p,1.7);nota(v*.35,.14,360,120,'square',p);soplo(v*.5,.12,2600,600,'bandpass',p);},
    grune(o){const[v,p]=lug(o,14);VO[o.t]&&o.t==='luison'?toca('lu',v*.6,p,.7):o.t==='risa'?toca('ri',v*.45,p,.55):toca('zo',v*.6,p,o.T?.pe?1.7:.5);nota(v*.4,.5,58,150,'sawtooth',p);},
    salta(o){const[v,p]=lug(o,16);VO[o.t]?.(v*1.2,p);soplo(v*.8,.35,400,3200,'bandpass',p);},
    chilla(o){const[v,p]=lug(o,22);toca('gr',v*1.1,p,.7);for(const f of[1450,1530,2170])nota(v*.26,1.3,f,f*.55,'sawtooth',p);soplo(v*.8,1.3,3400,1300,'bandpass',p);},
    pisa(o){const[v,p]=lug(o,22);soplo(v*1.2,.7,240,40,'lowpass',p);nota(v*.9,.6,70,26,'sine',p);toca('met',v*.4,p,.5);},
    forceja(){soplo(.35,.1,1400,300,'bandpass',RN()-.5);nota(.12,.08,170,80,'triangle');},
    carga(){for(let i=0;i<4;i++)nota(.09,.12,180+RN()*90,330+RN()*120,'sine',0,i*.13);soplo(.12,.6,700,380,'bandpass');},
    arranca(o){const[v,p]=lug(o,24);for(let i=0;i<4;i++){nota(v*.5,.22,46,74,'sawtooth',p,i*.32);soplo(v*.4,.18,500,120,'lowpass',p,i*.32);}nota(v*.5,1.6,50,96,'sawtooth',p,1.3);},
    perilla(o){const[v,p]=lug(o,10);nota(v*.25,.04,1700,700,'square',p);nota(v*.2,.05,600,300,'square',p,.07);},
    cinta(o){const[v,p]=lug(o,9);if(v<.02)return;soplo(v*.12,.24,3600,2600,'bandpass',p);if(RN()<.72){const f=95+RN()*45;nota(v*.2,.2,f,f*(.8+RN()*.4),'sawtooth',p);soplo(v*.3,.17,420+RN()*900,350+RN()*900,'bandpass',p);}},
    timbre(o){const[v,p]=lug(o,18);for(let i=0;i<14;i++)nota(v*.2,.07,i%2?1180:980,i%2?1180:980,'triangle',p,i*.075);},
    rueda(o){const[v,p]=lug(o,12);for(let i=0;i<5;i++)nota(v*.13,.3,900+RN()*500,700+RN()*300,'sine',p,i*.38);soplo(v*.25,1.8,300,120,'lowpass',p);},
    atrae(o){const[v,p]=lug(o,18);for(const f of[70,105,211])nota(v*.4,2,f,f*2.4,'sawtooth',p);soplo(v*.4,2,300,3200,'bandpass',p);},
    lanza(){soplo(.8,.9,4200,90);nota(.45,.8,900,40,'sine');nota(.3,1.2,220,55,'triangle',0,.05);toca('cu',.4,0,.7,.35);},
    puerta(o,g){const[v,p]=lug(o,g?26:9);if(toca(g?'por':RN()<.5?'pu':'pc',v*(g?1:.6),p))return;if(g){soplo(v*.6,1.5,260,70,'lowpass',p);nota(v*.3,1.6,58,46,'sawtooth',p);}else{nota(v*.12,.35,260,410,'sawtooth',p);soplo(v*.35,.12,520,120,'lowpass',p,.28);}},
    traba(o){const[v,p]=lug(o,12);nota(v*.3,.07,900,500,'square',p);nota(v*.3,.09,500,300,'square',p,.12);},
    valvula(o){const[v,p]=lug(o,10);nota(v*.14,.4,320+RN()*160,250,'sawtooth',p);},
    vidrio(o){const[v,p]=lug(o,24);toca('vi',v*1.1,p)||soplo(v*.8,.3,6000,2500,'highpass',p);},
    lata(o,f){const[v,p]=lug(o,14);toca('la',v*f,p,1.25)||nota(v*f*.4,.12,1900,1300,'square',p);},
    papel(){toca('pap',.5)||soplo(.2,.2,3000,1500,'bandpass');},
    vaso(){toca('vi',.12,0,1.6);},
    tecla(){nota(.08,.07,1150,1150,'square');},
    jadea(){toca('re',.3)||soplo(.12,.5,900,500,'bandpass');},
    susto(){const n=performance.now();if(n-us<4e3)return;us=n;soplo(.3,.9,3200,300,'bandpass');nota(.22,1,740,690,'sawtooth');nota(.2,1.1,784,730,'sawtooth');nota(.3,.9,60,36,'sine');},
    grito(t){const v=VO[t];v?.(1.3,0);soplo(.7,.6,2600,200);nota(.5,.7,900,300,'sawtooth');},
    trueno(l){if(!A)return;const c=zz==='Calle'?1:.3,v=c*(1-.6*l)*.9;soplo(v,3.2,c>.5?420:140,45);soplo(v*.7,1.1,c>.5?900:180,60,'lowpass',0,.35);},
    gana(){toca('gan',.7)||S.bien();},
    pierde(){toca('per',.7)||S.mal();},
    piedra(o){const[v,p]=lug(o,18);for(let i=0;i<3;i++){soplo(v*.6/(i+1),.07,2300,700,'bandpass',p,i*.17);nota(v*.3/(i+1),.05,900,500,'triangle',p,i*.17);}},
    luz(a){toca('int',.6);if(a){nota(.25,1.1,55,118,'sawtooth');soplo(.25,.3,2600,1200,'highpass');}else{nota(.3,1.4,120,30,'sawtooth');soplo(.4,.25,900,90);}},
    chispa(){soplo(.35,.12,5200,2500,'highpass');},
    bien(){[523,659,784].forEach((f,i)=>nota(.14,.25,f,f,'triangle',0,i*.09));},
    mal(){nota(.25,.7,196,98,'sawtooth');},
    alarma(){for(let i=0;i<6;i++)nota(.16,.4,i%2?430:640,i%2?640:430,'square',0,i*.42);},
    clic(){if(toca('int',.35))return;nota(.1,.03,1900,1200,'square');},
    pausa(h){if(A)h?A.suspend():A.resume();},
    get salida(){return A&&{c:A,g:G};},
    get mudo(){return md;},set mudo(v){md=v;try{localStorage.setItem('NS_S',v?'0':'1');}catch(e){}if(G)G.gain.value=v?0:.8;if(!v)S.inicia();},
    fin(){try{speechSynthesis.onvoiceschanged=null;speechSynthesis.cancel();}catch(e){}if(A)A.close();A=null;}
  };
  return S;
}
