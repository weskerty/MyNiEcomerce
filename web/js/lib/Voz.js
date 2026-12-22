const{max,min,sin,cos,hypot,abs}=Math,VZ_B=new Uint8Array(512);
export function VZ1(o){
  const C=new Map(),MU=new Set(),LJ=o.lejos||120,CE=o.cerca||25,ms=new MediaStream();
  let tk=null,g=0,mi=null,fin=false;
  const NI=a=>{if(!a)return 0;a.getByteTimeDomainData(VZ_B);let m=0;for(const v of VZ_B)m=max(m,abs(v-128));return m;};
  const PO=x=>{
    const t=x.d&&tk&&!document.hidden?tk:null;if(x.t===t||!x.c.open)return;
    if(x.s)x.s.replaceTrack(t).catch(()=>{});else x.s=x.c.pc.addTrack(t,ms);
    x.t=t;if(t)try{const p=x.s.getParameters();if(p.encodings?.[0]){p.encodings[0].maxBitrate=24000;x.s.setParameters(p).catch(()=>{});}}catch(e){}
  };
  const QU=x=>{if(!x?.r)return;x.r.n.forEach(n=>n.disconnect());x.r.e.srcObject=null;x.r=null;};
  const RE=(x,s)=>{
    const A=o.ctx();if(!A||fin||!s.getAudioTracks().length)return;QU(x);
    const e=new Audio(),f=A.c.createMediaStreamSource(s),a=A.c.createAnalyser(),p=A.c.createStereoPanner(),v=A.c.createGain();
    e.muted=true;e.srcObject=s;e.play().catch(()=>{});a.fftSize=512;v.gain.value=0;f.connect(a);f.connect(v).connect(p).connect(A.g);x.r={e,a,p,v,n:[f,a,v,p]};
  };
  const VI=()=>C.forEach(PO);document.addEventListener('visibilitychange',VI);
  const V={
    MU,_c:C,get on(){return!!tk;},
    async abre(){
      if(tk)return true;const n=++g;
      try{
        const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
        if(n!==g||fin){s.getTracks().forEach(t=>t.stop());return null;}
        tk=s.getAudioTracks()[0];tk.onended=()=>V.calla();const A=o.ctx();if(A){mi=A.c.createAnalyser();mi.fftSize=512;mi.f=A.c.createMediaStreamSource(s);mi.f.connect(mi);}
        VI();o.on?.();return true;
      }catch(e){return n===g?false:null;}
    },
    calla(){g++;const t=tk;tk=null;VI();if(t){t.onended=null;t.stop();}if(mi){mi.f.disconnect();mi=null;}o.on?.();},
    une(p,c){QU(C.get(p));const x={c,d:false,t:null};C.set(p,x);c.on('stream',s=>RE(x,s));c.on('close',()=>{QU(x);if(C.get(p)===x)C.delete(p);});},
    lugar(p,dx,dz,w){
      const x=C.get(p);if(!x)return;const d=hypot(dx,dz);x.d=d<LJ+(x.d?20:8);PO(x);
      if(!x.r)return;const k=min(1,max(0,(LJ-d)/(LJ-CE))),t=x.r.v.context.currentTime;x.r.k=MU.has(p)?0:k*k;
      x.r.v.gain.setTargetAtTime(x.r.k*1.6,t,.08);x.r.p.pan.setTargetAtTime(d<3?0:.8*(dz*sin(w)-dx*cos(w))/d,t,.08);
    },
    lejos(p){const x=C.get(p);if(!x)return;x.d=false;PO(x);if(x.r){x.r.k=0;x.r.v.gain.value=0;}},
    habla(p){if(!p)return NI(mi)>5;const r=C.get(p)?.r;return!!r&&r.k>.01&&NI(r.a)>5;},
    fin(){fin=true;V.calla();C.forEach(QU);C.clear();document.removeEventListener('visibilitychange',VI);}
  };
  return V;
}
