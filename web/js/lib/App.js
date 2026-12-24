(()=>{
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
  window.CA1=(p,b,q,l)=>{
    const d=Date.now()+String(++I);
    return {
      fin:TX(d,'y','',[p,b,JSON.stringify(q)].join('\n'),s=>l?.(JSON.parse(s))).finally(()=>TX(d,'k')),
      parar:o=>TX(d,'q','',o?JSON.stringify(o):''),
      cortar:()=>TX(d,'k')
    };
  };
  window.IN1=u=>TX('0','i','',u);
  window.NV1=u=>TX('0','v','',u||'');
  window.TM1=o=>TX('0','t','',o?JSON.stringify(o):'').then(JSON.parse);
  window.NT1=v=>TX('0','n','',v);
  window.EM1=a=>TX('0','e','',a);
  window.HC1=a=>TX('0','h','',a);
  window.OP1=(o,v)=>TX('0',o,'',v);
  const B64=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s);},U64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  window.MO1=async o=>{
    while(!window.__CS)await new Promise(r=>setTimeout(r,100));
    const p=window.__CS,U=new Map(),K=new Map(),T=(...a)=>p.postMessage('N:'+JSON.stringify(a)),F=f=>f&&{n:f.n,m:f.m,b:B64(f.b)};
    const Q=(i,f,...a)=>{K.set(i,[f,a]);T(...a);},E=(t,...a)=>new Promise(r=>{const i=''+(++I);Q(i,v=>{K.delete(i);r(v);},t,i,...a);});
    let O=new Set(),Z=null;
    const HI=()=>{T('h',{v:document.hidden?0:1,...o.s()});U.forEach((s,i)=>T('S',i,s.u,s.f()));},RQ=()=>{HI();K.forEach(([,a])=>a&&T(...a));};
    const L=e=>{
      if(!String(e.data).startsWith('N:['))return;
      const[t,a,b]=JSON.parse(e.data.slice(2));
      if(t==='i')RQ();
      else if(t==='e')U.get(a)?.c(b);
      else if(t==='k')K.get(a)?.[0](b);
      else if(t==='o'){const q=O;O=new Set(a);o.op(a.some(u=>!q.has(u)));}
      else if(t==='b'){Z=a;o.b(Z&&ML);}
      else if(t==='M'){if(b.f)b.f.b=U64(b.f.b);if(b.a)b.a=U64(b.a);o.m(a,b);}
    };
    const ML={
      get KX(){return Z.k;},pr:()=>Z.p,on:k=>Z.p.some(p=>p.k===k),ln:()=>Z.l,mx:()=>Z.x,n:()=>Z.n,
      async pub(x,f){const e=new Promise((r,j)=>{const i=I+1+'e';K.set(i,[n=>{K.delete(i);n<0?j():r(n);}]);});return{...await E('pub',x,F(f)),e};},
      prv(k,x,f){const i=crypto.randomUUID().toUpperCase();T('prv',k,x,F(f),i);return i;},
      rd(k,i){T('rd',k,i);}
    };
    p.addEventListener('message',L);p.start();HI();
    return{
      P:{
        s(i,u,f,c){U.set(i,{u,f,c});T('S',i,u,f());},
        x(i){if(U.delete(i))T('X',i);},
        p(v,u,f){if(!f)return T('P',v,u);const i=''+(++I);Q(i,s=>{if(s===1)K.delete(i);f(s);},'P',v,u,i);},
        v(){T('R');},
        o:u=>O.has(u),
        h:i=>U.has(i)
      },
      st(){T('s',o.s());},
      v(a){T('v',a?1:0);},
      z(c,n){T('z',c,n);},
      mb:()=>E('m').then(r=>{if(r)throw new Error(r);}),
      fin(){T('x');p.removeEventListener('message',L);}
    };
  };
  const SN=new Audio('web/recursos/notificaciones/cat.mp3');
  let AE=null;
  const AT1=({t,b,u})=>{
    if(AE)AE.remove();
    const e=AE=document.createElement('button');
    e.type='button';e.textContent='💬 '+t+': '+b;e.setAttribute('role','status');
    e.style.cssText='position:fixed;left:50%;bottom:104px;transform:translateX(-50%);z-index:9998;max-width:min(420px,calc(100vw - 32px));padding:12px 18px;background:#20201f;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block';
    e.onclick=()=>{e.remove();location.hash='#'+u;};
    document.body.append(e);setTimeout(()=>e.remove(),8000);
    SN.currentTime=0;SN.play().catch(()=>{});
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
      async save(n,t){await TX(d,'g',nm(n),t);},
      async open(n,t){await TX(d,'b',nm(n),t);},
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
  const SV=async(r,n)=>{
    const f=window.FF2();
    try{await f.writeFile('g.bin',await(await r).blob());await f.save('g.bin',n||'archivo');}catch(e){alert('Error Guardar '+e.message);}
    f.terminate();
  };
  const SC='web/paginas/shareSW.html',AG=JSON.parse(window.__APP.cfg()),HD=document.createElement('style');
  if(AG.sp){HD.textContent='#content{visibility:hidden}';document.head.append(HD);}
  if(AG.ia){
    const ES=['unavailable','downloadable','downloading','available'],IS=()=>TX('0','m').then(s=>ES[s]);
    window.LanguageModel={
      availability:async()=>localStorage.IA1==='1'?IS():'downloadable',
      async create(o){
        let e=await IS();
        if(/^down/.test(e)){
          const t=new EventTarget();
          o.monitor?.(t);
          e=ES[await TX('0','m','','d',v=>t.dispatchEvent(Object.assign(new Event('downloadprogress'),{loaded:+v,total:1})))];
        }
        if(e!=='available')throw new DOMException('IA','NotSupportedError');
        const S=o.initialPrompts?.[0]?.content,H=[];
        return {
          async prompt(q,x){
            const j=x?.responseConstraint;
            let r=await TX('0','m','',[S,j&&'Contesta SOLO con un JSON que cumpla este esquema: '+JSON.stringify(j),...H.slice(-6),'Persona: '+q,'Ayudante:'].filter(Boolean).join('\n\n'));
            if(j)r=r.slice(r.indexOf('{'),r.lastIndexOf('}')+1);
            H.push('Persona: '+q,'Ayudante: '+r);
            return r;
          },
          destroy(){}
        };
      }
    };
  }
  if(AG.nf&&self.ServiceWorkerRegistration){
    const UB=async u=>!u?'':/^data:/.test(u)?u.slice(u.indexOf(',')+1):B6(await(await fetch(u)).blob());
    ServiceWorkerRegistration.prototype.showNotification=async function(t,o={}){
      let u=String(o.data?.url||'');
      try{const x=new URL(u||'/',location.href);u=x.origin===location.origin?(x.pathname+x.search+x.hash).slice(1):x.protocol==='https:'?x.href:'';}catch(e){u='';}
      await TX('0','z','',JSON.stringify({t:String(t),b:String(o.body||''),g:String(o.tag||'w'),s:await UB(o.badge),i:await UB(o.icon),m:await UB(o.image),u,w:+o.timestamp||Date.now()}));
    };
  }
  const AC={DLA:'t',Secret_Chat:'tivao',Stickers_para_WhatsApp:'iv',Lector_de_Barras_y_QR:'ti',Detector_de_Archivo:'ivao',Transcribir_Notas_de_Voz:'av',Botones_Sonidos:'a',Borrar_Fondo_de_Imagenes:'i',Mensaje_Oculto_en_Imagen:'ivao',Comprimir_Fotos_a_JPG:'i',Television_Online:'t'};
  const AI=u=>/-ID=(\w+)-/.exec(u)?.[1],AF=['web/🧩 Apps/📺 Media/NM=u1e73ed63ed-ID=DLA-NB=Descarga Todo.webp','web/🧩 Apps/🫂 Social/NM=u1e73ed63ed-ID=Secret_Chat-NB=Secret Chat.avif'];
  const IC=async u=>{
    const b=await createImageBitmap(await(await fetch(u.split('/').map(encodeURIComponent).join('/'))).blob()),c=document.createElement('canvas'),x=c.getContext('2d');
    c.width=c.height=324;
    for(const s of [324,216]){const k=s/Math.min(b.width,b.height),w=b.width*k,h=b.height*k,o=(324-s)/2;x.save();x.beginPath();x.rect(o,o,s,s);x.clip();x.drawImage(b,162-w/2,162-h/2,w,h);x.restore();}
    return c.toDataURL('image/webp',.9).split(',')[1];
  };
  window.FV3=async()=>{
    if(!AG.sh)return;
    let l=[];
    try{l=Object.values(JSON.parse(localStorage.FAV).galleries)[0].filter(u=>AC[AI(u)]&&AI(u)!=='DLA');}catch(e){}
    l=[AF[0],...(l.length?l:[AF[1]])].slice(0,5);
    const k=AG.v+l.join();
    if(localStorage.SH1===k)return;
    const a=[];
    for(const u of l)a.push({u:u.replace(/\.\w+$/,'.html'),n:/-NB=(.+)\.\w+$/.exec(u)[1],t:AC[AI(u)],i:await IC(u)});
    await TX('0','j','',JSON.stringify(a));
    localStorage.SH1=k;
  };
  setTimeout(()=>window.FV3().catch(()=>{}),3000);
  const RS=async s=>{
    const w=document.getElementById('WA1').classList,sw=navigator.serviceWorker;
    w.add('on');
    try{
      const f=new FormData();
      f.append('title',s.title);f.append('text',s.text);
      for(const [i,x] of s.files.entries()){
        const p=[];
        if(s.k)for(let o=0;;o+=Z){const c=U64(await TX(s.k,'r',''+i,''+o));p.push(c);if(c.length<Z)break;}
        else{const r=await fetch('https://appassets.androidplatform.net/'+s.id+'/'+i);if(!r.ok)throw new Error(x.n);p.push(await r.blob());}
        f.append('files',new File(p,x.n,{type:x.t}));
      }
      if(!sw.controller)await new Promise(r=>sw.addEventListener('controllerchange',r,{once:true}));
      await fetch('/_share',{method:'POST',body:f});
      const t=s.p||SC;
      if(decodeURI(window.__RUTA||'')!==t){
        if(HD.isConnected)document.addEventListener('contentLoaded',()=>HD.remove(),{once:true});
        location.hash='#'+t;
      }else if(s.p&&document.dispatchEvent(new Event('compartido',{cancelable:true})))location.reload();
    }catch(e){HD.remove();alert('Error Compartir '+e.message);}
    w.remove('on');
  };
  const g=async u=>{const r=await caches.match(u)||await fetch(u);return r.ok?r.text():'';};
  const GU=async()=>{
    if(AG.bt!==1)return;
    const h=/data-r="([^"]+)"/.exec(await g('A/Secret_Chat'));
    if(!h)return;
    const t=await g(h[1]);
    for(const u of new Set(['web/js/lib/App.js','web/js/lib/Noble/noble.mjs',...t.match(/web\/js\/lib\/\w+\.js/g)||[]]))await g(u);
  };
  if(navigator.onLine&&navigator.serviceWorker){
    const f=()=>setTimeout(()=>GU().catch(()=>{}),4000);
    if(navigator.serviceWorker.controller)f();
    navigator.serviceWorker.addEventListener('controllerchange',f);
  }
  (async()=>{
    while(!window.__CS)await new Promise(r=>setTimeout(r,100));
    const p=window.__CS;
    p.addEventListener('message',e=>{const d=String(e.data);if(d.startsWith('C:'))RS(JSON.parse(d.slice(2)));if(d.startsWith('N:H:'))AT1(JSON.parse(d.slice(4)));if(d==='V:u'||d==='V:d')dispatchEvent(new CustomEvent('volumen',{detail:d[2]}));});
    p.start();p.postMessage('C:');
    if(JSON.parse(window.__APP.cfg()).am)window.EM1(/low|dark/.test(localStorage.perf)?'0':'1');
  })();
  let VB=0;
  window.VB1=o=>{if(!o===!VB)return;VB=o?1:0;window.__CS?.postMessage('V:'+VB);};
  document.addEventListener('contentUnload',()=>window.VB1(0));
  if(JSON.parse(window.__APP.cfg()).os==='ios')navigator.vibrate=p=>{window.__CS?.postMessage('Y:'+[].concat(p).slice(0,20).map(n=>Math.max(0,+n||0)).join(','));return true;};
  if(JSON.parse(window.__APP.cfg()).tv){
    const st=document.createElement('style'),Q='a[href],button,input,select,textarea,video[controls],[tabindex]:not([tabindex="-1"])';
    st.textContent=':focus{outline:3px solid #fff!important;outline-offset:2px}';
    document.head.appendChild(st);
    document.addEventListener('keydown',e=>{
      const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key],a=document.activeElement;
      if(e.key==='Enter'&&a&&a.matches('[tabindex]:not(button,a,input,select,textarea)')){e.preventDefault();a.click();return;}
      if(!d||e.defaultPrevented||a&&(/^(INPUT|TEXTAREA|VIDEO)$/.test(a.tagName)&&!d[1]||a.tagName==='SELECT'&&d[1]))return;
      const r=a&&a!==document.body?a.getBoundingClientRect():{left:innerWidth/2,top:-1,width:0,height:0},x=r.left+r.width/2,y=r.top+r.height/2;
      let b=null,s=1e9;
      for(const n of document.querySelectorAll(Q)){
        if(n===a||n.disabled||n.closest('[hidden],[inert]'))continue;
        const q=n.getBoundingClientRect();
        if(!q.width||!q.height)continue;
        const dx=q.left+q.width/2-x,dy=q.top+q.height/2-y,p=dx*d[0]+dy*d[1];
        if(p<=1)continue;
        const v=p+2*Math.abs(dx*d[1]+dy*d[0]);
        if(v<s){s=v;b=n;}
      }
      if(b){e.preventDefault();b.focus();b.scrollIntoView({block:'nearest',inline:'nearest'});}
    },true);
  }
  if(AG.pc)return;
  const DW=a=>a.hasAttribute('download')&&/^(blob|data):/.test(a.href);
  const C=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){if(DW(this)&&!this.isConnected)SV(fetch(this.href),this.download);else C.call(this);};
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[download]');if(a&&DW(a)){e.preventDefault();SV(fetch(a.href),a.download);}},true);
})();
