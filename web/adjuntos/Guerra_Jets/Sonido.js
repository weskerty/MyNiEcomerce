const{min,max,exp}=Math;
export function SN1(){
  let A=null,G,ru,mo,vi,ca,md=false,ut=0,uv=0;
  try{md=localStorage.getItem('LN_S')==='0';}catch(e){}
  const at=d=>exp(-max(0,d-60)/650);
  const lazo=(t,f,q)=>{const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;s.loop=true;b.type=t;b.frequency.value=f;b.Q.value=q||.7;g.gain.value=0;s.connect(b).connect(g).connect(G);s.start();return{b,g};};
  const soplo=(v,t,f,f2,ty='lowpass')=>{if(!A||v<.004)return;const n=A.currentTime,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=ru;b.type=ty;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(b).connect(g).connect(G);s.start(n,Math.random());s.stop(n+t);};
  const nota=(v,t,f,f2,ty='sine',d=0)=>{if(!A||v<.004)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(G);o.start(n);o.stop(n+t);};
  const pita=(v,t,f,d=0,ty='square')=>{if(!A)return;const n=A.currentTime+d,o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.setTargetAtTime(0,n+t,.008);o.connect(g).connect(G);o.start(n);o.stop(n+t+.06);};
  const S={
    inicia(){
      if(A){A.resume();return;}
      try{A=new AudioContext();}catch(e){return;}
      const c=A.createDynamicsCompressor();G=A.createGain();G.gain.value=md?0:.7;G.connect(c).connect(A.destination);
      ru=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      mo=lazo('lowpass',260);vi=lazo('bandpass',900,.5);ca=lazo('bandpass',420,1.2);
    },
    ambiente(b,j,ti){
      if(!A)return;const t=A.currentTime,k=b&&j&&!b.muerto?1:0,o=b?.o;if(!o)return;
      mo.g.gain.setTargetAtTime(k*(.14+o.mo*.2+o.pos*.4),t,.1);mo.b.frequency.setTargetAtTime(160+o.mo*260+o.pos*420,t,.1);
      vi.g.gain.setTargetAtTime(k*min(.3,o.V/1300+Math.abs(o.n)*.009),t,.1);vi.b.frequency.setTargetAtTime(500+o.V*4,t,.1);ca.g.gain.setTargetAtTime(k*(ti?.5:0),t,.02);
    },
    tiro(d){const n=performance.now();if(n-ut<45)return;ut=n;soplo(.22*at(d),.08,1900,300,'bandpass');nota(.12*at(d),.06,150,60,'square');},
    sale(d){soplo(.8*at(d),1.4,2600,240,'bandpass');nota(.3*at(d),.5,140,50);},
    boom(d,k){soplo(k*at(d),1.1*k+.3,1500,45);nota(.7*k*at(d),.8,85,24);},
    golpe(){soplo(.35,.18,900,140);nota(.25,.15,140,55,'triangle');},
    punto(){[523,659,784].forEach((f,i)=>nota(.16,.22,f,f,'triangle',i*.09));},
    listo(){pita(.05,.07,1250,0,'triangle');},
    fijado(){pita(.07,.16,1650,0,'triangle');},
    mira(){pita(.05,.09,760);},
    misil(k){pita(.06+.07*k,.05,1100+700*k);},
    suelo(){pita(.09,.1,980);pita(.09,.13,700,.12);const n=performance.now();if(!md&&n-uv>2200&&window.speechSynthesis){uv=n;const u=new SpeechSynthesisUtterance('Pull up');u.lang='en-US';u.rate=1.25;u.volume=.8;speechSynthesis.speak(u);}},
    lento(){pita(.06,.12,310);},
    pausa(h){if(A)h?A.suspend():A.resume();},
    get salida(){return A&&{c:A,g:G};},
    get mudo(){return md;},set mudo(v){md=v;try{localStorage.setItem('LN_S',v?'0':'1');}catch(e){}if(G)G.gain.value=v?0:.7;if(!v)S.inicia();},
    fin(){if(A)A.close();A=null;}
  };
  return S;
}
