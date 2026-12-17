(()=>{
  const B=['blossom.ditto.pub','blossom.yakihonne.com','nostr.download','blossom.data.haus'],X=/^https:\/\/([\w.-]+)\/([0-9a-f]{64})(?:\.\w{1,5})?$/;
  const Q=(u,o,t)=>fetch(u,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(t),...o});
  const H=u=>Q(u,{method:'HEAD',cache:'no-store'},8000).then(r=>r.ok,()=>false);
  window.MUP2=/https:\/\/files\.evogb\.win\/[\w.-]+/;
  window.MUP1=async(b,n,h)=>{
    const f=new FormData();
    f.append('file',b,n);
    f.append('expireValue',String(h||3));
    f.append('expireUnit','hour');
    const r=await fetch('https://evogb.win/api/upload',{method:'POST',body:f});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.success||!/^https:\/\/[^\s?#]+$/.test(j.url||''))throw new Error('MediaUP');
    return j.url;
  };
  window.MUP3=async(b,x,a,e)=>{
    const L=[...B],S=async()=>{
      for(let s;s=L.shift();)try{
        const u='https://'+s+'/'+x+(e||'');
        if(await H(u)||(await Q('https://'+s+'/upload',{method:'PUT',headers:{authorization:a,'content-type':b.type||'application/octet-stream','x-sha-256':x},body:b},15000+b.size/20)).ok)return u;
      }catch(e){}
      throw new Error('MediaUP');
    },u=await S();
    S().catch(()=>{});
    return u;
  };
  window.MUP4=async u=>{
    const m=X.exec(u),G=async(s,t)=>{const c=new AbortController(),k=setTimeout(()=>c.abort(),t);try{const r=await Q(s,{signal:c.signal},t);if(!r.ok)throw new Error('copia');return r;}finally{clearTimeout(k);}};
    return G(u,15000).catch(e=>{if(!m||!B.includes(m[1]))throw e;return Promise.any(B.filter(s=>s!==m[1]).map(s=>G('https://'+s+'/'+m[2],15000)));});
  };
  window.MUP5=u=>{const m=X.exec(u);return m&&B.includes(m[1])?m[2]:'';};
  window.MUP6=u=>X.test(u)?H(u):Promise.resolve(true);
  window.MUP7=(x,a)=>B.forEach(s=>Q('https://'+s+'/'+x,{method:'DELETE',headers:{authorization:a}},15000).catch(()=>{}));
})();
