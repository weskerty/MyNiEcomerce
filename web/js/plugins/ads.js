!function(){
const A=window.__CFG&&window.__CFG.ads,S=document.getElementById('ad-slot');
if(!A||!S||window.__AP1||window.__AD)return;window.__AD=1;
let L,T;
function AD_L(){
  return L??=new Promise((ok,no)=>{
    const s=document.createElement('script');
    s.async=!0;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+A.c;
    s.onload=ok;s.onerror=()=>{L=null;no()};document.head.append(s);
  });
}
function AD_P(){
  let r=window.__RUTA||'';try{r=decodeURIComponent(r)}catch(e){}
  return !r.endsWith('Grilla.vr.html')&&A.p.some(p=>r.startsWith(p));
}
function AD_S(){
  const r=window.__RUTA;
  AD_L().then(()=>{
    if(r!==window.__RUTA||S.firstChild)return;
    const i=document.createElement('ins'),t=document.createElement('p');
    t.className='RD_K1';t.textContent='Anuncios';
    i.className='adsbygoogle';i.style.display='block';
    Object.assign(i.dataset,{adClient:A.c,adFormat:'auto',fullWidthResponsive:'true'});
    i.dataset.adSlot=A.s; // 803221090
    S.append(t,i);(window.adsbygoogle=window.adsbygoogle||[]).push({});
  }).catch(()=>{});
}
function AD_R(){clearTimeout(T);S.replaceChildren();if(AD_P())T=setTimeout(AD_S,500)}
AD_R();
document.addEventListener('contentLoaded',AD_R);
}();
