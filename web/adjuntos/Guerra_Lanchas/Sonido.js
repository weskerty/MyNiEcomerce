const{min,max,exp}=Math;
export function SN1(){
  let A=null,G,ru,mo,mf,mg,ll,vi,rg,md=false,ut=0;
  try{md=localStorage.getItem('LN_S')==='0';}catch(e){}
  const at=d=>exp(-max(0,d-12)/55);
  const lazo=(t,f,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;s.loop=true;b.type=t;b.frequency.value=f;b.Q.value=q||.7;g.gain.value=0;s.connect(b).connect(g).connect(G);s.start();return{b,g};};
  const soplo=(v,t,f,f2,ty='lowpass')=>{if(!A||v<.004)return;const n=A.currentTime,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;b.type=ty;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(G);s.start(n,Math.random());s.stop(n+t);};
  const nota=(v,t,f,f2,ty='sine',d=0)=>{if(!A||v<.004)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(G);o.start(n);o.stop(n+t);};
  const S={
    inicia(){
      if(A){A.resume();return;}
      try{A=new AudioContext();}catch(e){return;}
      const c=A.createDynamicsCompressor();G=A.createGain();G.gain.value=md?0:.7;G.connect(c).connect(A.destination);
      ru=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      mo=A.createOscillator();mo.type='sawtooth';mf=A.createBiquadFilter();mf.type='lowpass';mf.frequency.value=260;mg=A.createGain();mg.gain.value=0;mo.connect(mf).connect(mg).connect(G);mo.start();
      ll=lazo('highpass',2600);vi=lazo('bandpass',420,.5);rg=lazo('lowpass',170);
    },
    ambiente(E,b,r,j){
      if(!A)return;const t=A.currentTime,v=b&&!b.muerto?Math.abs(b.v):0;
      mo.frequency.setTargetAtTime(38+v*4.2+(b?.tu?22:0),t,.12);mf.frequency.setTargetAtTime(210+v*26,t,.15);mg.gain.setTargetAtTime(j&&b&&b.tu&&!b.muerto?.05+min(.09,v*.006):0,t,.15);
      ll.g.gain.setTargetAtTime(E.c.l*.11,t,.6);vi.g.gain.setTargetAtTime(.025+E.c.v*.07+v*.002,t,.5);rg.g.gain.setTargetAtTime(r*.9+E.g.f*.25,t,.4);
    },
    tiro(d){const n=performance.now();if(n-ut<35)return;ut=n;soplo(.3*at(d),.09,2400,500,'bandpass');nota(.12*at(d),.06,190,70,'square');},
    canon(d){soplo(.8*at(d),.5,1100,60);nota(.6*at(d),.4,110,32);},
    boom(d,k){soplo(k*at(d),1.1*k+.3,1500,45);nota(.7*k*at(d),.8,85,24);},
    golpe(){soplo(.35,.18,700,120);nota(.25,.15,140,55,'triangle');},
    junta(){nota(.16,.12,520,780,'triangle');nota(.16,.2,780,1040,'triangle',.1);},
    punto(){[523,659,784].forEach((f,i)=>nota(.16,.22,f,f,'triangle',i*.09));},
    alarma(){[0,.35,.7].forEach(d=>nota(.13,.28,620,430,'square',d));},
    rugido(d){const v=1.5*at(d*.45);soplo(v*.7,1.5,520,130,'bandpass');nota(v*.4,1.5,115,42,'sawtooth');nota(v*.3,1.3,171,58,'square',.05);},
    bocina(d){if(!A)return;const n=A.currentTime,v=.3*at(d*.4),g=A.createGain(),f=A.createBiquadFilter();if(v<.004)return;f.type='lowpass';f.frequency.value=1100;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.05);g.gain.setValueAtTime(v,n+.75);g.gain.linearRampToValueAtTime(0,n+1);f.connect(g).connect(G);for(const h of[185,233,277]){const o=A.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(h*.94,n);o.frequency.linearRampToValueAtTime(h,n+.08);o.connect(f);o.start(n);o.stop(n+1);}},
    trueno(){soplo(.75,2.6,420,40);},
    pausa(h){if(A)h?A.suspend():A.resume();},
    get salida(){return A&&{c:A,g:G};},
    get mudo(){return md;},set mudo(v){md=v;try{localStorage.setItem('LN_S',v?'0':'1');}catch(e){}if(G)G.gain.value=v?0:.7;if(!v)S.inicia();},
    fin(){if(A)A.close();A=null;}
  };
  return S;
}
