const{min,max,exp,random:RN,hypot,sin,cos}=Math;
export function SN1(){
  let A=null,G,ru,zu,vi,md=false,O={x:0,z:0,yaw:0},tp=0,tl=0,tg=8;
  try{md=localStorage.getItem('NS_S')==='0';}catch(e){}
  const lug=(o,al)=>{if(!o)return[1,0];const x=o.x-O.x,z=o.z-O.z,d=hypot(x,z);return[exp(-max(0,d-1.5)/al),d<.3?0:max(-.8,min(.8,(-x*cos(O.yaw)+z*sin(O.yaw))/d))];};
  const sal=p=>{if(!p)return G;const s=A.createStereoPanner();s.pan.value=p;s.connect(G);return s;};
  const soplo=(v,t,f,f2,ty='lowpass',p=0,d=0)=>{if(!A||v<.004)return;const n=A.currentTime+d,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;b.type=ty;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(sal(p));s.start(n,RN());s.stop(n+t);};
  const nota=(v,t,f,f2,ty='sine',p=0,d=0)=>{if(!A||v<.004)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+t*.12);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(sal(p));o.start(n);o.stop(n+t);};
  const lazo=(t,f,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;s.loop=true;b.type=t;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(G);s.start();return g.gain;};
  const VO={
    risa(v,p){for(let i=0;i<7;i++)nota(v*.3,.13,620-i*38,430-i*30,'triangle',p,i*.13);},
    dama(v,p){nota(v*.35,1.5,980,520,'sawtooth',p);nota(v*.3,1.5,1040,470,'triangle',p,.03);soplo(v*.3,1.4,2600,900,'bandpass',p);},
    luison(v,p){soplo(v,1,460,120,'bandpass',p);nota(v*.55,1.1,125,52,'sawtooth',p);nota(v*.3,.9,190,70,'square',p,.06);},
    kp(v,p){soplo(v*1.2,1.7,420,90,'bandpass',p);nota(v*.7,1.7,95,34,'sawtooth',p);nota(v*.4,1.4,142,50,'square',p,.05);},
    guardia(v,p){nota(v*.25,.16,880,880,'square',p);nota(v*.25,.3,660,660,'square',p,.2);},
    jefe(v,p){nota(v*.4,.4,220,210,'square',p);nota(v*.4,.6,165,150,'square',p,.45);}
  };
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
      const c=A.createDynamicsCompressor();G=A.createGain();G.gain.value=md?0:.8;G.connect(c).connect(A.destination);
      ru=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=RN()*2-1;
      vi=lazo('lowpass',130,.8);zu=lazo('bandpass',120,18);
    },
    ambiente(o,luz,cal,mi,dt){
      O=o;if(!A)return;const t=A.currentTime;vi.setTargetAtTime(cal?.16:.09,t,1);zu.setTargetAtTime(luz&&!cal?.22:0,t,.4);
      tl-=dt;if(mi>.05&&tl<=0){tl=1.15-.65*mi;nota(.5*mi+.08,.14,62,40);nota(.4*mi+.05,.14,56,36,'sine',0,.19);}
      tg-=dt;if(tg<=0){tg=9+RN()*16;const p=RN()*1.6-.8,k=RN()*4|0;if(k===0){soplo(.1,1.8,300,90,'bandpass',p);nota(.05,1.6,210,150,'sawtooth',p);}else if(k===1)for(let i=0;i<3;i++)nota(.05,.09,170,90,'square',p,i*.4+RN()*.1);else if(k===2)nota(.06,2.6,72,66,'sawtooth',p);else nota(.05,.12,1500,900,'sine',p);}
    },
    paso(o,f,k){const n=performance.now();if(o){if(n-tp<25)return;tp=n;}const[v,p]=lug(o,k?14:6);soplo(f*v,k?.2:.09,k?240:620,k?50:160,'lowpass',p);if(k)nota(f*v*.8,.2,70,34,'sine',p);},
    voz(t,o){const[v,p]=lug(o,15);VO[t]?.(v*.8,p);},
    susurro(o){const[v,p]=lug(o,16);for(let i=0;i<5;i++)soplo(v*.35,.22,3200,1700,'bandpass',p,i*.2+RN()*.08);},
    golpea(o){const[v,p]=lug(o,16);soplo(v*.9,.22,420,60,'lowpass',p);nota(v*.6,.2,92,40,'triangle',p);nota(v*.15,.25,310,180,'sawtooth',p,.03);},
    tiro(o){const[v,p]=lug(o,26);soplo(v*.5,.1,2600,420,'bandpass',p);nota(v*.3,.08,170,55,'square',p);},
    roto(o){const[v,p]=lug(o,24);soplo(v,1.2,1500,50,'lowpass',p);nota(v*.4,1.6,520,40,'sawtooth',p);},
    golpe(){soplo(.6,.22,800,110);nota(.4,.2,130,45,'triangle');},
    muere(o){const[v,p]=lug(o,24);nota(v*.4,1.1,760,240,'sawtooth',p);soplo(v*.4,1,1900,500,'bandpass',p);},
    puerta(o,g){const[v,p]=lug(o,g?26:9);if(g){soplo(v*.6,1.5,260,70,'lowpass',p);nota(v*.3,1.6,58,46,'sawtooth',p);}else{nota(v*.12,.35,260,410,'sawtooth',p);soplo(v*.35,.12,520,120,'lowpass',p,.28);}},
    traba(o){const[v,p]=lug(o,12);nota(v*.3,.07,900,500,'square',p);nota(v*.3,.09,500,300,'square',p,.12);},
    valvula(o){const[v,p]=lug(o,10);nota(v*.14,.4,320+RN()*160,250,'sawtooth',p);},
    piedra(o){const[v,p]=lug(o,18);for(let i=0;i<3;i++){soplo(v*.6/(i+1),.07,2300,700,'bandpass',p,i*.17);nota(v*.3/(i+1),.05,900,500,'triangle',p,i*.17);}},
    luz(a){if(a){nota(.25,1.1,55,118,'sawtooth');soplo(.25,.3,2600,1200,'highpass');}else{nota(.3,1.4,120,30,'sawtooth');soplo(.4,.25,900,90);}},
    chispa(){soplo(.35,.12,5200,2500,'highpass');},
    bien(){[523,659,784].forEach((f,i)=>nota(.14,.25,f,f,'triangle',0,i*.09));},
    mal(){nota(.25,.7,196,98,'sawtooth');},
    alarma(){for(let i=0;i<6;i++)nota(.16,.4,i%2?430:640,i%2?640:430,'square',0,i*.42);},
    clic(){nota(.1,.03,1900,1200,'square');},
    pausa(h){if(A)h?A.suspend():A.resume();},
    get salida(){return A&&{c:A,g:G};},
    get mudo(){return md;},set mudo(v){md=v;try{localStorage.setItem('NS_S',v?'0':'1');}catch(e){}if(G)G.gain.value=v?0:.8;if(!v)S.inicia();},
    fin(){try{speechSynthesis.onvoiceschanged=null;speechSynthesis.cancel();}catch(e){}if(A)A.close();A=null;}
  };
  return S;
}
