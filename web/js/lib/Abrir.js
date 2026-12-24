(()=>{
  const S=/^(image\/(?!svg)|video\/|audio\/|text\/plain|application\/pdf)/i,U=new WeakMap(),C=window.__APP&&JSON.parse(window.__APP.cfg());
  window.AA2=!C||!!C.ab;
  window.AA1=async(b,n)=>{
    n=n||'archivo';
    if(C){
      await window.__AP1;
      const f=window.FF2();
      try{await f.writeFile('o.bin',b);await f.open('o.bin',n);}finally{f.terminate();}
      return;
    }
    if(S.test(b.type)){
      if(!U.has(b))U.set(b,URL.createObjectURL(b));
      open(U.get(b),'_blank','noopener');
      return;
    }
    const a=document.createElement('a');
    a.href=URL.createObjectURL(b);a.download=n;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  };
})();
