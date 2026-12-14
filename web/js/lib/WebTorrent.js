const P=Uint8Array.prototype,CN=navigator.connection||{};
P.toHex||(P.toHex=function(){let s='';for(const x of this)s+=x.toString(16).padStart(2,'0');return s;});
P.toBase64||(P.toBase64=function(){let s='';for(const x of this)s+=String.fromCharCode(x);return btoa(s);});
Uint8Array.fromHex||(Uint8Array.fromHex=h=>Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16)));
let BT=null;
if(navigator.getBattery)navigator.getBattery().then(b=>{BT=b;}).catch(()=>{});
export const WT_C=()=>{
  if(document.body.classList.contains('low-perf'))return false;
  try{const q=JSON.parse(__APP.cfg()).qc;if(q!=null)return !!q;}catch(e){}
  return !(CN.saveData||CN.type==='cellular'||BT&&!BT.charging&&BT.level<=.5);
};
export const WT_L=()=>Promise.all([import('https://cdn.jsdelivr.net/npm/webtorrent@3.0.21/dist/webtorrent.min.js'),import('https://cdn.jsdelivr.net/npm/@thaunknown/simple-peer@10.1.2/lite.js/+esm')]).then(([w,p])=>({W:w.default,P:p.default}));
export const WT_F=(b,L)=>{
  const Z=2097152,M=new Map();
  const R=k=>{
    let p=M.get(k);
    if(p)M.delete(k);else{p=b.slice(k*Z,(k+1)*Z).arrayBuffer();p.catch(()=>M.delete(k));}
    M.set(k,p);
    if(M.size>8)M.delete(M.keys().next().value);
    return p;
  };
  const G=async(s,n)=>{
    const o=new Uint8Array(n);
    for(let x=0;x<n;){
      const k=Math.floor((s+x)/Z),y=s+x-k*Z,c=new Uint8Array(await R(k)).subarray(y,y+n-x);
      if(!c.length)throw new Error('corto');
      o.set(c,x);x+=c.length;
    }
    return o;
  };
  return{
    get(i,q,f){
      if(typeof q==='function'){f=q;q=null;}
      const l=L(),s=i*l+(q&&q.offset||0);
      G(s,q&&q.length||Math.min(b.size,(i+1)*l)-s).then(x=>f(null,x),f);
    },
    put(i,x,f){if(f)f();},close(f){if(f)f();},destroy(f){if(f)f();}
  };
};
const WK=()=>{
  let h,b,B,L,t=0,d=0,E='',q=Promise.resolve();
  const F=()=>{clearTimeout(t);t=0;if(!d)return;d=0;h.flush();b.write(B,{at:0});b.flush();};
  const H=async([i,o,a,x,l,z])=>{
    let r=null;
    try{
      if(E&&o!=='c')throw{name:E};
      if(o==='o'){
        const n=a.pop();let g=await navigator.storage.getDirectory();
        for(const y of a)g=await g.getDirectoryHandle(y,{create:true});
        L=l;B=new Uint8Array(x);
        h=await(await g.getFileHandle(n,{create:true})).createSyncAccessHandle();
        b=await(await g.getFileHandle(n+'.b',{create:true})).createSyncAccessHandle();
        if(b.getSize()===x&&h.getSize()===z)b.read(B,{at:0});else{b.truncate(0);b.flush();h.truncate(0);h.truncate(z);b.write(B,{at:0});b.flush();}
      }else if(o==='p'){
        if(h.write(x,{at:a*L})!==x.length)throw{name:'QuotaExceededError'};
        B[a>>3]|=128>>(a&7);d=1;t=t||setTimeout(F,2000);
      }else if(o==='g'){r=new Uint8Array(x);h.read(r,{at:a});}
      else{try{F();}finally{if(h)h.close();if(b)b.close();}}
    }catch(e){E=E||e.name||'Error';r=null;}
    postMessage([i,r,E],r?[r.buffer]:[]);
  };
  onmessage=e=>{q=q.then(()=>H(e.data));};
};
export const WT_S=p=>function(L,o){
  const u=URL.createObjectURL(new Blob(['('+WK+')()'])),w=new Worker(u),Q=new Map();
  let n=0;
  const S=(f,...a)=>{Q.set(++n,f);w.postMessage([n,...a]);};
  w.onmessage=e=>{const[i,r,z]=e.data,f=Q.get(i);Q.delete(i);if(f)f(z?new Error(z):null,r);};
  S(()=>URL.revokeObjectURL(u),'o',p,Math.ceil(o.length/L/8),L,o.length);
  this.chunkLength=L;
  this.put=(i,b,f)=>S(f,'p',i,b);
  this.get=(i,q,f)=>{
    if(typeof q==='function'){f=q;q=null;}
    const s=q&&q.offset||0;
    S(f,'g',i*L+s,q&&q.length||Math.min(L,o.length-i*L)-s);
  };
  this.close=this.destroy=f=>S(()=>{w.terminate();if(f)f();},'c');
};
