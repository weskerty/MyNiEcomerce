!function(){
const PI_V=s=>{const b=document.getElementById('PI');if(b)b.style.display=s?'':'none';};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window._PWA=e;PI_V(1);});
window.addEventListener('appinstalled',()=>{window._PWA=null;PI_V(0);});
function bindPI(){
  const b=document.getElementById('PI');
  if(!b||b._bound)return;
  b._bound=true;
  PI_V(window._PWA&&!window.__ENV?.pwa);
  b.onclick=()=>{if(!window._PWA)return;window._PWA.prompt();window._PWA=null;PI_V(0);};
}
document.addEventListener('contentLoaded',bindPI);
requestAnimationFrame(()=>requestAnimationFrame(bindPI));
}();
