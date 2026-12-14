!function(){
  if(localStorage.getItem('perf'))return;
  const R=requestAnimationFrame;
  let A=0,on=0,l=0,n=0,T=0,K=0;

  function S(){
    A=performance.now();
    if(!on){on=1;R(t=>{l=t;R(F)})}
  }

  function F(t){
    if(t-A>150)return on=0;
    if(A>l){n++;T+=Math.min(t-l,100)}
    l=t;
    if(T<3000)return R(F);
    const v=n*1000/T;
    n=T=0;
    if(v>=45)return removeEventListener('scroll',S);
    ++K<4?R(F):Q();
  }

  function Q(){
    const a=A;
    let b,c=0;
    setTimeout(()=>R(function g(t){
      if(A!==a)return Q();
      if(!c++)b=t;
      if(c<=20)return R(g);
      removeEventListener('scroll',S);
      if(Math.abs(20000/(t-b)-30)<3||localStorage.getItem('perf'))return;
      localStorage.setItem('perf','low');
      window.__PF1();
    }),600);
  }

  addEventListener('scroll',S,{passive:true});
}();
