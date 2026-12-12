(()=>{
  if(window.FF2)return;
  const Z=3<<20,M=new Map(),H=new WeakSet();
  let I=0;
  const B6=async b=>!b.size?'':new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(r.error);r.readAsDataURL(b);});
  const RX=e=>{
    const m=/^F:(\d+)\t(\w)\t([^]*)$/.exec(e.data),q=m&&M.get(m[1]);
    if(!q)return;
    if(m[2]==='l')return q.l?.(m[3]);
    M.delete(m[1]);
    if(m[2]==='r')q.ok(m[3]);else q.no(new Error(m[3]));
  };
  const TX=async(d,o,n='',v='',l)=>{
    while(!window.__CS)await new Promise(r=>setTimeout(r,100));
    const p=window.__CS,i=String(++I);
    if(!H.has(p)){H.add(p);p.addEventListener('message',RX);p.start();}
    return new Promise((ok,no)=>{
      if(o==='k')ok();else M.set(i,{d,ok,no,l});
      p.postMessage('F:'+[i,d,o,n,v].join('\t'));
    });
  };
  window.FF2=()=>{
    const d=Date.now()+String(++I),A={log:new Set(),progress:new Set()},N=new Map();
    const up=async(n,b)=>{for(let o=0;!o||o<b.size;o+=Z)await TX(d,o?'a':'w',n,await B6(b.slice(o,o+Z)));};
    const nm=n=>N.get(n)||n.replace(/^\//,'');
    return {
      on(t,f){A[t].add(f);},
      off(t,f){A[t].delete(f);},
      async createDir(){},
      async mount(t,{files:[f]},r){
        const n='m'+(++I)+(/\.[a-z0-9]{1,8}$/i.exec(f.name)?.[0]||'.bin');
        N.set(r+'/'+f.name,n);await up(n,f);
      },
      async unmount(r){for(const [k,n] of N)if(k.startsWith(r+'/')){N.delete(k);await TX(d,'d',n);}},
      async writeFile(n,b){N.set(n,nm(n));await up(nm(n),new Blob([b]));},
      async readFile(n){const s=atob(await TX(d,'r',nm(n))),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},
      async deleteFile(n){await TX(d,'d',nm(n));N.delete(n);},
      async listDir(){return (await TX(d,'l')).split('\n').map(name=>({name}));},
      async exec(a){
        return +await TX(d,'x','',a.map(x=>N.get(x)||x).join('\n'),message=>{
          A.log.forEach(f=>f({type:'stderr',message}));
          const t=/ time=(\d+):(\d+):([\d.]+)/.exec(message);
          if(t)A.progress.forEach(f=>f({progress:0,time:(t[1]*3600+t[2]*60+ +t[3])*1e6}));
        });
      },
      terminate(){for(const [i,q] of M)if(q.d===d){M.delete(i);q.no(new Error('terminado'));}TX(d,'k');}
    };
  };
})();
