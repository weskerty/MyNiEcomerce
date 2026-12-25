const V='v347';
const N_ICON='web/recursos/iconos/ICON.png';
const N_ICO='web/recursos/iconos/NOTIFY-MNCM-96x96.png';
const N_BANNER='web/recursos/iconos/notif-banner.jpg';
const FRASES_HTML='web/recursos/libros/cuentos.html';
const PRE=[
'/',
'web/js/core.js',
'web/es.html',
'web/estilo.css',
'web/search.html',
'web/blogs.html',
'web/paginas/centralPage.html',
'web/paginas/apps.html',
'web/paginas/shareSW.html',
'web/paginas/Grupos.html',
'web/js/plugins/Galerias.js',
'web/js/plugins/navbar.js',
FRASES_HTML
];


const PERM_C='17';
const PRE_PERM=[
'web/recursos/libros/cuentos.json',
'web/js/lib/MarkDownIT/markdown-it.min.js',
'web/js/lib/MarkDownIT/markdownItAnchor.umd.min.js',
'web/js/lib/MiniSearch/index.js',
'web/js/lib/Leaflet/leaflet.js',
'web/js/lib/Leaflet/leaflet.css',
'web/js/lib/Leaflet/leaflet.markercluster.js',
'web/js/lib/Leaflet/MarkerCluster.css',
'web/404.html',
'web/recursos/favicon.ico',
'web/recursos/fondos/wallpaper.webp',
'web/recursos/fondos/wallpaper-low.webp',
'web/recursos/fuentes/Comfortaa/font.woff2',
'web/recursos/fuentes/Ubuntu/UbuntuSans-Regular.woff2',
'web/recursos/fuentes/Emojis/FluentEmojiColor.woff2',
'web/recursos/404.avif',
'web/recursos/wait.avif',
'web/recursos/svg/chatbanner/first_quarter_moon_face_animated.avif',
'web/recursos/svg/chatbanner/sun_with_face_animated.avif',
'web/recursos/svg/chatbanner/TelegramLogo.svg',
'web/recursos/svg/chatbanner/WhatsAppLogo.svg',
'web/recursos/iconos/Blogs.png',
'web/recursos/iconos/Apps.png',
'web/recursos/iconos/CatSmile.png',
'web/recursos/iconos/Cesta.png',
N_ICON,
N_ICO,
N_BANNER
];

const TEMP_ROUTES=[{match:'/api/',ttl:1800000,off:86400000}];
const MIRRORS=['https://weskerty.github.io/MyNiEcomerce','https://kore-js-a0481c.gitlab.io','https://lawiskapy.codeberg.page/kore.js','https://cheagana.netlify.app','https://mc.cheagana.com'];
const MIRROR_TIMEOUT=2000;
let serverIsDown=false;
const DJ=/\/(data|time)\.json(\?|$)/;
const TEMP_C=V+'-tmp';
const SHARE_C='share-pending';
const SHARE_KEY='__share_data';
const APPS_URL='web/paginas/shareSW.html';
const OPFS_DIR='notify';
const SHARE_TTL=3600000;

async function fetchT(input,init){
  const ac=new AbortController();
  const tid=setTimeout(()=>ac.abort(),MIRROR_TIMEOUT);
  try{return await fetch(input,{...init,signal:ac.signal});}
  finally{clearTimeout(tid);}
}

async function tryMirrors(pathname,init){
  if(!/(\.\w+|\/)$/.test(pathname))pathname+='.html';
  for(const base of MIRRORS){
    try{
      const mirrorUrl=base.replace(/\/$/,'')+pathname;
      const r=await fetchT(mirrorUrl,{...init,mode:'cors'});
      if(r&&r.ok){serverIsDown=true;return r;}
    }catch{}
  }
  return null;
}

async function fetchWithMirrors(input,init){
  const pathname=new URL(input instanceof Request?input.url:input,self.location).pathname;
  if(!serverIsDown){
    try{
      const r=await fetchT(input,init);
      if(r.ok||r.type==='opaqueredirect')return r;
    }catch{}
  }
  const mirrored=await tryMirrors(pathname,init);
  if(mirrored)return mirrored;
  const r=await fetch(input,init);
  if(r.ok)serverIsDown=false;
  return r;
}

function GC1(e,n,k,r){
  const x=r.clone();
  e.waitUntil(caches.open(n).then(c=>c.put(k,x)).catch(()=>{}));
  return r;
}


// SW WebTorrent inicio
const WT_PATH='/webtorrent';
const WT_TO=15000;
function wtHdr(h){const o={};for(const[k,v]of h.entries())o[k]=v;return o;}
async function wtCli(id){
  if(id){const c=await self.clients.get(id).catch(()=>null);if(c)return c;}
  const all=await self.clients.matchAll({type:'window'});
  return all[0]||null;
}
async function wtHandle(e){
  const u=new URL(e.request.url);
  if(u.pathname.endsWith('/keepalive/')||u.pathname.endsWith('/keepalive'))return new Response(null,{status:204});
  if(u.pathname.endsWith('/cancel/')||u.pathname.endsWith('/cancel'))
    return new Response(new ReadableStream({start(c){c.enqueue(new Uint8Array([0]));}}));
  const cli=await wtCli(e.clientId||e.resultingClientId);
  if(!cli)return new Response('',{status:503});
  const ch=new MessageChannel();
  const q=[];
  let dead=false;
  ch.port1.onmessage=m=>{const r=q.shift();if(r)r(m.data);};
  const wait=()=>new Promise(r=>{
    q.push(r);
    setTimeout(()=>{const i=q.indexOf(r);if(i>=0){q.splice(i,1);r(undefined);}},WT_TO);
  });
  const ask=()=>{const p=wait();if(!dead)ch.port1.postMessage(true);return p;};
  const done=()=>{if(dead)return;dead=true;try{ch.port1.postMessage(false);}catch(x){}};
  const head=wait();
  try{
    cli.postMessage({
      type:'webtorrent',
      url:e.request.url,
      method:e.request.method,
      headers:wtHdr(e.request.headers),
      destination:e.request.destination,
      scope:self.registration.scope
    },[ch.port2]);
  }catch(x){return new Response('',{status:503});}
  const h=await head;
  if(!h)return new Response('',{status:504});
  if(h.body!=='STREAM')return new Response(h.body,{status:h.status,headers:h.headers});
  const body=new ReadableStream({
    async pull(ctrl){
      const chunk=await ask();
      if(chunk){ctrl.enqueue(chunk);return;}
      dead=true;
      ctrl.close();
    },
    cancel(){done();}
  });
  return new Response(body,{status:h.status,headers:h.headers});
}
// SW WebTorrent fin

async function tmpGet(req,off=0){
  const c=await caches.open(TEMP_C);
  const r=await c.match(req);
  if(!r)return null;
  const x=parseInt(r.headers.get('X-Expires')||0);
  if(Date.now()>x+off){await c.delete(req);return null;}
  r.v=Date.now()<=x;
  return r;
}
async function tmpPut(req,res,ttl){
  const c=await caches.open(TEMP_C);
  const buf=await res.arrayBuffer();
  const h=new Headers(res.headers);
  h.set('X-Expires',String(Date.now()+ttl));
  await c.put(req,new Response(buf,{status:res.status,statusText:res.statusText,headers:h}));
}

const NT_1=(p,t,o)=>p?p.postMessage([t,o]):self.registration.showNotification(t,o);
async function runOPFS(p){
  let shown=0;
  try{
    const root=await self.navigator.storage.getDirectory();
    let dir;
    try{dir=await root.getDirectoryHandle(OPFS_DIR);}catch{return shown;}
    const files=[];
    for await(const[name,handle]of dir.entries()){
      if(handle.kind==='file'&&name.endsWith('.js'))files.push([name,handle]);
    }
    const runOne=async([name,handle])=>{
      const txt=await(await handle.getFile()).text();
      const nFn=opts=>{
        if(!opts)return;
        shown++;
        return NT_1(p,opts.title||'Che Agana',{
          body:opts.body||'',
          icon:opts.icon||N_ICON,
          badge:N_ICO,
          image:opts.image||N_BANNER,
          tag:opts.tag||('opfs-'+name),
          data:{url:opts.url||self.location.origin}
        });
      };
      const r=new Function('notify',txt)(nFn);
      if(r instanceof Promise)await Promise.race([r,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),5000))]);
    };
    await Promise.allSettled(files.map(f=>runOne(f).catch(()=>{})));
  }catch{}
  return shown;
}

async function saveShareData(formData){
  const meta={title:formData.get('title')||'',text:formData.get('text')||'',url:formData.get('url')||'',files:[]};
  const raw=formData.getAll('files').filter(f=>f&&f.size>0);
  await clearShareData();
  const sc=await caches.open(SHARE_C);
  const exp=String(Date.now()+SHARE_TTL);
  meta.files=await Promise.all(raw.map(async(f,i)=>{
    const key='/__share_file_'+i;
    await sc.put(key,new Response(f,{headers:{'Content-Type':f.type||'application/octet-stream','X-Share-Name':f.name||('file'+i),'X-Share-Type':f.type||'','X-Expires':exp}}));
    return{key,name:f.name||('file'+i),type:f.type||'',size:f.size};
  }));
  await sc.put(SHARE_KEY,new Response(JSON.stringify(meta),{headers:{'Content-Type':'application/json','X-Expires':exp}}));
}

async function clearShareData(){
  await caches.delete(SHARE_C);
}

async function cleanShare(){
  try{
    const c=await caches.open(SHARE_C);
    const meta=await c.match(SHARE_KEY);
    if(!meta)return;
    const exp=parseInt(meta.headers.get('X-Expires')||0);
    if(Date.now()>exp)await clearShareData();
  }catch{}
}

self.addEventListener('install',e=>{
  e.waitUntil(Promise.all([
    caches.open(V).then(c=>Promise.all(PRE.map(u=>
      fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r);throw new Error('PRE '+r.status+' '+u);})
    ))),
    caches.open(PERM_C).then(c=>Promise.all(PRE_PERM.map(async u=>{
      if(await c.match(u))return;
      try{
        const r=await fetch(u);
        if(r.ok)await c.put(u,r);else console.warn('PERM 404',u,r.status);
      }catch(err){console.warn('PERM fail',u,err)}
    })))
  ]).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(ks=>Promise.all(
      ks.filter(k=>k!==V&&k!==TEMP_C&&k!==SHARE_C&&k!==PERM_C&&k!=='transformers-cache').map(k=>caches.delete(k))
    )).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);

  // SW WebTorrent inicio
  if(url.origin===self.location.origin&&url.pathname.startsWith(WT_PATH)){
    e.respondWith(wtHandle(e));
    return;
  }
  // SW WebTorrent fin

  if(url.pathname==='/_share'&&e.request.method==='POST'){
    e.respondWith((async()=>{
      try{await saveShareData(await e.request.formData());}catch{}
      return Response.redirect('/#'+APPS_URL,303);
    })());
    return;
  }

  if(e.request.method!=='GET')return;

  if(e.request.headers.get('range'))return;

  if(url.origin!==self.location.origin||url.pathname.startsWith('/cdn-cgi/'))return;

  const nav=e.request.mode==='navigate';
  if(nav||/\.(md|html)$/.test(url.pathname)||DJ.test(url.pathname)){
    e.respondWith((async()=>{
      const k=nav?url.pathname:e.request;
      const c=await caches.open(V);
      const cc=await c.match(k)||await caches.match(k);
      if(cc&&!(nav&&cc.redirected)){
        e.waitUntil((async()=>{
          try{
            const etag=cc.headers.get('etag');
            const r=await fetch(e.request,{cache:'no-store',...(etag&&{headers:{'If-None-Match':etag}})});
            if(r.ok)await c.put(k,r);
          }catch{}
        })());
        return cc;
      }
      try{
        const r=await fetchWithMirrors(e.request);
        return r.ok?GC1(e,V,k,r):r;
      }catch{return nav&&await c.match('/')||new Response('',{status:503});}
    })());
    return;
  }

  const tmpRoute=TEMP_ROUTES.find(r=>url.pathname.startsWith(r.match));
  if(tmpRoute){
    e.respondWith((async()=>{
      const cached=await tmpGet(e.request,tmpRoute.off);
      if(cached?.v)return cached;
      try{
        const r=await fetch(e.request);
        if(r.ok&&!/no-store/i.test(r.headers.get('cache-control')||''))e.waitUntil(tmpPut(e.request,r.clone(),tmpRoute.ttl).catch(()=>{}));
        return r;
      }catch(er){if(cached)return cached;throw er;}
    })());
    return;
  }

  e.respondWith((async()=>{
    const h=await caches.match(e.request);
    if(h)return h;
    try{
      const r=await fetchWithMirrors(e.request,/\.(m?js|css)$/.test(url.pathname)?{cache:'no-cache'}:{});
      return r.status===200?GC1(e,V,e.request,r):r;
    }catch{return Response.error();}
  })());
});

async function notifyCycle(p){
  const shown=await runOPFS(p);
  await cleanShare();
  if(shown>0)return;
  await NT_1(p,'Che Agana',{
    body:'Ven a ver la frase del dia',icon:N_ICON,badge:N_ICO,image:N_BANNER,
    tag:'fallback',data:{url:self.location.origin+'/#'+FRASES_HTML}
  });
}

self.addEventListener('push',e=>{
  e.waitUntil(notifyCycle());
});

self.addEventListener('pushsubscriptionchange',e=>{
  const P=(p,b)=>fetch('https://yoganopy-push.marcoygor0.workers.dev'+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
  e.waitUntil((async()=>{
    const o=e.oldSubscription;
    if(o)await P('/unsubscribe',{endpoint:o.endpoint}).catch(()=>{});
    const n=e.newSubscription||(o&&await self.registration.pushManager.subscribe(o.options));
    if(n)await P('/subscribe',n.toJSON());
  })().catch(()=>{}));
});

self.addEventListener('periodicsync',e=>{
  if(e.tag==='notify-check')e.waitUntil(notifyCycle());
});

self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const target=e.notification.data?.url||self.location.origin;
  e.waitUntil(
    clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
      const c=cs.find(x=>x.url.startsWith(self.location.origin)&&'focus' in x);
      if(c)return('navigate' in c?c.navigate(target):Promise.resolve(c)).then(wc=>(wc||c).focus());
      return clients.openWindow(target);
    })
  );
});

self.addEventListener('message',e=>{
  if(e.data==='RUN_OPFS')e.waitUntil(notifyCycle(e.ports[0]).finally(()=>e.ports[0]?.postMessage(0)));
});