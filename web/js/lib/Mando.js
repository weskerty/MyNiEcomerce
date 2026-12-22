const{hypot,min,max,abs}=Math;
export function MN1({menu,pulsa,conecta,zona=.15,gatillo=.08}={}){
  let ix=-1,fo=null,re=0,an=[],ult='';
  const LI=()=>[...navigator.getGamepads?.()||[]].filter(p=>p&&p.connected),EJ=new Map();
  const pal=(x,y)=>{const n=hypot(x,y);if(n<zona)return[0,0];const k=min(1,(n-zona)/(.95-zona))/n;return[x*k,y*k];};
  const V=p=>p.buttons.map(b=>max(b.value,b.pressed?1:0));
  const foco=(r,d)=>{
    const L=[...r.querySelectorAll('button,select,input,a[href]')].filter(e=>!e.disabled&&e.offsetParent),i=L.indexOf(document.activeElement);
    const e=i<0?r.querySelector('[data-mando]')||L[0]:L[(i+d+L.length)%L.length];if(!e)return;e.focus({focusVisible:true,preventScroll:true});e.scrollIntoView({block:'nearest'});return e;
  };
  const cambia=(s,d)=>{s.selectedIndex=max(0,min(s.options.length-1,s.selectedIndex+d));s.dispatchEvent(new Event('change'));};
  const usa=r=>{
    const e=document.activeElement;if(!r.contains(e)||e===r)return foco(r,1);
    if(e.tagName==='SELECT'){const n=e.options.length;e.selectedIndex=(e.selectedIndex+1)%n;e.dispatchEvent(new Event('change'));}else e.click();
  };
  const M={
    get on(){return ix>=0;},
    lee(){
      const L=LI();let p=L.find(p=>p.index===ix);const o=L.find(q=>q!==p&&q.buttons.some(b=>b.pressed));
      if(o){p=o;ix=p.index;an=V(p).map(()=>1);conecta?.(true);}
      if(!p){if(ix>=0){ix=-1;an=[];fo=null;conecta?.(false);}return null;}
      if(!EJ.has(p.id))EJ.set(p.id,p.mapping==='standard'?[]:p.axes.map(v=>abs(v)>.7));
      const q=EJ.get(p.id),A=i=>q[i]?0:p.axes[i]||0,b=V(p),r=menu?.(),n=performance.now(),[x,y]=pal(A(0),A(1)),[rx,ry]=pal(A(2),A(3)),g=b.map(v=>v<gatillo?0:(v-gatillo)/(1-gatillo));
      const nu=g.map((v,i)=>v>.5&&!(an[i]>.5));an=g;
      if(r){
        if(fo!==r){fo=r;foco(r,1);}
        const d=y>.6||g[13]?1:y<-.6||g[12]?-1:0,h=x>.6||g[15]?1:x<-.6||g[14]?-1:0,k=d+','+h;
        if(k!=='0,0'&&(k!==ult||n>re)){re=n+(k!==ult?420:140);const e=document.activeElement;if(h&&!d&&e?.tagName==='SELECT')cambia(e,h);else foco(r,d||h);}ult=k;
        if(nu[0])usa(r);else if(nu[1]||nu[9])r.querySelector('[data-atras]')?.click();
        return{x:0,y:0,rx:0,ry:0,b:[]};
      }
      fo=null;ult='';nu.forEach((v,i)=>v&&pulsa?.(i));
      return{x,y,rx,ry,b:g};
    },
    vibra(f,ms=200){const p=LI().find(p=>p.index===ix);p?.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:min(1,f),weakMagnitude:min(1,f*.6)})?.catch?.(()=>{});}
  };
  return M;
}
