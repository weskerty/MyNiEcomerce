(()=>{
  const C=window.__APP?JSON.parse(window.__APP.cfg()):null,U=navigator.userAgent,P=navigator.platform||'',IO=+((U.match(/OS (\d+)_\d/)||[])[1])||0,IS=/iPhone|iPad|iPod/.test(U),AN=/Android/.test(U);
  const VN=v=>String(v||'0').split('.').reduce((a,x)=>a*1000+(+x||0),0),N=!C?'':C.os==='ios'?(C.vs?'vs':''):(C.ox||C.pc&&C.rt)?'py':'';
  let A='';
  if(!N){
    if(!C)A=(IS?IO>=17:AN?!/armv7|armv8l/.test(P):/Windows/.test(U)||/x86_64/.test(P)&&/Linux/.test(U)&&!/CrOS/.test(U))?'i':'';
    else if((C.os==='ios'?IO>=17:!C.pc&&/aarch64|arm64/.test(P))&&VN(window.__CFG?.apk?.v)>VN(C.v))A='a';
  }
  window.IA0={n:N,a:A,pc:!!C?.pc,w:!!C?.pc&&!C.lx,av(e,o){
    const B=o&&IS?'':A;
    e.hidden=!B;
    if(!B)return;
    const a=document.createElement('a');
    if(B==='i'){a.href='#web/paginas/ID=app-NB=Install.html';a.textContent='Instalala';e.replaceChildren('⚡ Con la app funciona muchisimo mas rapido. ',a);return;}
    e.replaceChildren('⚡ Actualiza la app: funciona muchisimo mas rapido');
    const u=window.__CFG?.apk?.u;
    if(C.os!=='ios'&&u){a.href=u;a.target='_blank';a.rel='noopener';a.textContent='Actualizar';e.append(' ',a);}
  }};
  window.IA1=async(p,b,q,cb)=>{
    await window.__AP1;
    const W=[];let M=null;
    const t=window.CA1(p,b,q,o=>{if(('s' in o||'o' in o||'e' in o||'l' in o)&&W.length)return W.shift()[0](o);cb?.(o);});
    const F=e=>{M=e instanceof Error?e:new Error(e||'motor cerrado');W.splice(0).forEach(w=>w[1](M));};
    t.fin.then(()=>F(),F);
    const R=()=>new Promise((ok,er)=>M?er(M):W.push([ok,er]));
    return {listo:R(),pedir:o=>{const r=R();t.parar(o);return r;},cerrar:()=>{t.parar();},cortar:t.cortar};
  };
  window.IA2=async b=>{await window.__AP1;return JSON.parse(await window.OP1('s',b));};
})();
