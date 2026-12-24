const{min,max,exp,random:RN}=Math;
export function SN1(){
  let A=null,G,MG,ru,go,mo,va,tm=0,ns=0,cp=0,md=false,mu=true;
  try{md=localStorage.getItem('CA_S')==='0';mu=localStorage.getItem('CA_M')!=='0';}catch(e){}
  const at=d=>exp(-max(0,(d||0)-5)/11);
  const lazo=(t,f,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;s.loop=true;b.type=t;b.frequency.value=f;b.Q.value=q||.7;g.gain.value=0;s.connect(b).connect(g).connect(G);s.start(0,RN());return{b,g};};
  const soplo=(v,t,f,f2,ty='lowpass',d=0,q=.7)=>{if(!A||v<.004)return;const n=A.currentTime+d,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;b.type=ty;b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(G);s.start(n,RN());s.stop(n+t);};
  const nota=(v,t,f,f2,ty='sine',d=0,o1=G)=>{if(!A||v<.004)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(v,n+.008);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(o1);o.start(n);o.stop(n+t);};
  const ch=(v,k=1)=>{soplo(v,.13,900*k,240*k,'bandpass',0,2);nota(v*.7,.11,210*k,95*k);nota(v*.4,.08,420*k,160*k,'sine',.05);};
  const BA=[55,55,65.4,49,55,55,73.4,61.7],ME=[0,3,5,7,10,12,7,5];
  const S={
    inicia(){
      if(A){A.resume();return;}try{A=new AudioContext();}catch(e){return;}
      const c=A.createDynamicsCompressor();G=A.createGain();G.gain.value=md?0:.75;G.connect(c).connect(A.destination);MG=A.createGain();MG.gain.value=mu?.5:0;MG.connect(G);
      ru=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=RN()*2-1;
      go=lazo('lowpass',240);mo=lazo('bandpass',900,3);va=lazo('highpass',2200);
    },
    ambiente(dt,q){
      if(!A)return;const t=A.currentTime;go.g.gain.setTargetAtTime(q.agua?.1:.035,t,.5);mo.g.gain.setTargetAtTime(q.roza*.09,t,.05);mo.b.frequency.setTargetAtTime(q.e==='r'?1700:520,t,.05);va.g.gain.setTargetAtTime(q.vapor*.2,t,.1);
      ns-=dt;if(ns<0){ns=1.2+RN()*3.4;const f=700+RN()*900;nota(.05,.07,f,f*1.9);nota(.022,.1,f*1.2,f*2,'sine',.16);}
      if(q.zum>0){cp-=dt;if(cp<0){cp=.09;nota(.035*q.zum,.1,205+RN()*25,190+RN()*20,'sawtooth');}}
      if(!mu||q.sm||A.state!=='running')return;if(tm<t)tm=t+.1;
      while(tm<t+.25){const k=S.k=(S.k||0)+1,b=(k>>3)%8,p=k%8,d=tm-t,o=q.jefe?1.12:1;if(p===0||p===3||p===6)nota(.2,.26,BA[b]*o,BA[b]*o*.98,'triangle',d,MG);if(p%4===2){soM(.05,.05,d);}if((k*7+(k>>4)*3)%5===0){const f=220*2**((ME[(k*5+(k>>3))%8])/12)*o;nota(.055,.24,f,f,'square',d,MG);}if(q.jefe&&p%2===0)nota(.1,.09,BA[b]*2,BA[b]*2,'sawtooth',d,MG);tm+=q.jefe?.13:.19;}
    },
    salto(k,e){ch(.3,e==='d'?.6:1);if(k===0&&RN()<.35){const f=95+RN()*60;nota(.2,.16+RN()*.12,f,f*.6,'sawtooth');}else if(k===1)nota(.12,.12,500,1300);else if(k===4)nota(.09,.3,1400,1380,'triangle');else if(k===2)soplo(.2,.3,300,90);},
    cae(v){if(v<4)return;const k=min(1,(v-4)/16);ch(.12+.35*k,.8);},
    modo(e){if(e==='p'){soplo(.16,.1,1500,500,'bandpass',0,4);nota(.1,.1,300,190);}else if(e==='r')nota(.1,.16,420,880);else if(e==='d'){nota(.2,.09,170,120,'square');soplo(.12,.05,3000,1500,'highpass');}},
    maiz(n){const f=620*2**(((n||0)%8)/12);nota(.12,.09,f,f*1.02,'triangle');nota(.09,.12,f*1.5,f*1.5,'triangle',.06);},
    pato(){for(let i=0;i<3;i++){nota(.2,.13,760,520,'sawtooth',i*.17);soplo(.05,.1,1800,1200,'bandpass',i*.17,5);}[523,659,784,1046].forEach((f,i)=>nota(.13,.25,f,f,'triangle',.55+i*.09));},
    dano(){soplo(.3,.16,700,140);nota(.25,.2,330,120,'square');},
    muere(){nota(.25,.7,420,60,'sawtooth');soplo(.4,.8,1200,80);[0,.12,.26].forEach(d=>nota(.13,.14,240,90,'sine',d+.35));},
    papel(){[523,784].forEach((f,i)=>nota(.14,.25,f,f,'triangle',i*.1));soplo(.12,.3,3000,900,'highpass');},
    mata(d,t){const v=at(d);if(t==='mosca'){soplo(.25*v,.08,2500,600,'bandpass');nota(.15*v,.2,400,90,'sawtooth');}else if(t==='rata'){nota(.3*v,.4,1500,500,'sawtooth');ch(.3*v,.6);}else{soplo(.4*v,.09,4200,700,'bandpass',0,2);ch(.3*v,1.4);}},
    rata(d){const v=at(d);[0,.11].forEach(x=>nota(.2*v,.1,1700,2300,'sawtooth',x));},
    golpe(d){const v=at(d);nota(.5*v,.3,95,38);soplo(.35*v,.25,900,90);},
    rebota(){nota(.16,.16,190,430);},
    rompe(){soplo(.5,.45,1800,120);nota(.35,.3,130,45);},
    trampa(d){const v=at(d);soplo(.5*v,.05,5000,2000,'highpass');nota(.3*v,.22,320,1150,'square');},
    boton(d){const v=at(d);nota(.25*v,.08,240,180,'square');nota(.18*v,.1,360,360,'square',.09);},
    puerta(d){const v=at(d);nota(.2*v,.9,70,105,'sawtooth');soplo(.25*v,.9,500,300);},
    quema(){soplo(.2,.3,4200,1800,'highpass');},
    nada(){soplo(.16,.22,500,1100,'bandpass',0,2);nota(.08,.15,240,520);},
    gota(d){const v=at(d);nota(.07*v,.08,1000,2000);},
    alza(){nota(.2,.45,140,420,'triangle');},
    sopapa(){ch(.8,.55);nota(.6,.35,80,34);soplo(.5,.3,800,90);},
    chupa(){soplo(.4,1.2,260,1500,'bandpass',0,3);},
    jefeg(){nota(.4,.35,520,130,'sawtooth');ch(.6,.8);},
    jefea(){[0,.2,.4].forEach(d=>nota(.22,.2,110,104,'sawtooth',d));},
    jefe(){[392,523,659,784,1046].forEach((f,i)=>nota(.2,.5,f,f,'triangle',i*.13));soplo(.5,1.2,1400,60);},
    fin(){soplo(.45,2.4,300,1700,'bandpass',0,1.4);soplo(.3,1.6,1600,120,'lowpass',1.4);for(let i=0;i<5;i++)nota(.12,.2,200+RN()*200,70,'sine',1.5+i*.16);},
    gana(){[523,659,784,1046].forEach((f,i)=>nota(.15,.3,f,f,'triangle',i*.1));},
    marca(){ch(.4,.9);},
    chap(v,d){const k=min(1,v/16)*at(d);soplo(.5*k,.5,1600,260);soplo(.25*k,.9,3200,700,'highpass',.06);nota(.3*k,.3,300,70);for(let i=0;i<4;i++)nota(.09*k,.12,400+RN()*400,1100,'sine',.18+i*.08);},
    ritmo(){nota(.12,.12,300,760,'triangle');},
    lomb(d){const v=at(d);soplo(.25*v,.2,300,1200,'bandpass',0,4);nota(.14*v,.18,150,330,'sawtooth');},
    choque(g){const k=min(1,g/14);ch(.25+.5*k,.7);nota(.3*k,.16,130,60);},
    combo(n){for(let i=0;i<min(n,6);i++)nota(.08,.1,520*2**(i/6),520*2**(i/6),'square',i*.05);},
    pausa(h){if(A)h?A.suspend():A.resume();},
    get salida(){return A&&{c:A,g:G};},
    get mudo(){return md;},set mudo(v){md=v;try{localStorage.setItem('CA_S',v?'0':'1');}catch(e){}if(G)G.gain.value=v?0:.75;if(!v)S.inicia();},
    get musica(){return mu;},set musica(v){mu=v;try{localStorage.setItem('CA_M',v?'1':'0');}catch(e){}if(MG)MG.gain.value=v?.5:0;},
    cierra(){if(A)A.close();A=null;}
  };
  const soM=(v,t,d)=>{const n=A.currentTime+d,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;b.type='highpass';b.frequency.value=6000;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(MG);s.start(n,RN());s.stop(n+t);};
  return S;
}
