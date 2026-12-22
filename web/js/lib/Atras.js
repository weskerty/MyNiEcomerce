const T=Math.random(),S=[];
let W=0,Q=0;
const D=()=>{const h=history.state?.CP;return h&&h[0]===T?h[1]:0;};
const PS=()=>{Q=Q||setTimeout(()=>{
  Q=0;if(W)return;
  const d=D();
  if(d>S.length){W=1;history.go(S.length-d);}
  else for(let i=d+1;i<=S.length;i++)window.__HS3?.('CP',[T,i]);
});};
document.addEventListener('contentState',()=>{
  if(W)W=0;else while(S.length>D())S.pop()();
  PS();
});
document.addEventListener('contentUnload',()=>{S.length=W=0;});
document.addEventListener('contentLoaded',PS);
export function CZ1(f){
  S.push(f);PS();
  return()=>{const i=S.indexOf(f);if(i>-1){S.splice(i,1);PS();}};
}
