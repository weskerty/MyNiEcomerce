const RH={'content-type':'application/json'};
const TO=5000,PPG=20,ER={items:[],tp:0,e:1},DQ='naturaleza';

function fetchTO(url,opts){
  const ac=new AbortController();
  const t=setTimeout(()=>ac.abort(),TO);
  return fetch(url,{...opts,signal:ac.signal}).finally(()=>clearTimeout(t));
}

async function fromUnsplash(key,q,pg,ori){
  if(!key)return{items:[],tp:0};
  try{
    const r=await fetchTO(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=${PPG}&page=${pg}&orientation=${ori==='v'?'portrait':'landscape'}&client_id=${key}`);
    if(!r.ok)return ER;
    const d=await r.json();
    return{
      items:(d.results||[]).map(p=>({
        id:p.id,alt:p.alt_description||p.description||'',
        thumb:p.urls.small,full:p.urls.full,
        dl:p.links.download_location,
        user:p.user.name,
        userUrl:p.user.links.html+'?utm_source=app&utm_medium=referral',
        src:'Unsplash'
      })),
      tp:Math.min(d.total_pages||1,333)
    };
  }catch{return ER;}
}

async function fromPexels(key,q,pg,ori){
  if(!key)return{items:[],tp:0};
  try{
    const r=await fetchTO(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=${PPG}&page=${pg}&orientation=${ori==='v'?'portrait':'landscape'}&locale=es-ES`,{
      headers:{Authorization:key}
    });
    if(!r.ok)return ER;
    const d=await r.json();
    return{
      items:(d.photos||[]).map(p=>({
        id:'px'+p.id,alt:p.alt||'',
        thumb:p.src.medium,full:p.src.original,
        user:p.photographer,userUrl:p.photographer_url,src:'Pexels'
      })),
      tp:Math.ceil((d.total_results||0)/PPG)
    };
  }catch{return ER;}
}

async function fromPixabay(key,q,pg,ori){
  if(!key)return{items:[],tp:0};
  try{
    const r=await fetchTO(`https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(q)}&per_page=${PPG}&page=${pg}&orientation=${ori==='v'?'vertical':'horizontal'}&image_type=photo&lang=es`,{headers:{'User-Agent':'Mozilla/5.0 (compatible; Wallpaper/1.0)'}});
    if(!r.ok)return ER;
    const d=await r.json();
    return{
      items:(d.hits||[]).map(h=>({
        id:'pb'+h.id,alt:h.tags||'',
        thumb:ori==='v'?h.webformatURL:h.webformatURL.replace('_640.','_340.'),full:h.largeImageURL||h.webformatURL,
        user:h.user,userUrl:h.pageURL,src:'Pixabay'
      })),
      tp:Math.ceil((d.totalHits||0)/PPG)
    };
  }catch{return ER;}
}

export async function onRequestGet(context){
  const{request,env}=context;
  const u=new URL(request.url);

  const tr=u.searchParams.get('track');
  if(tr&&env.UNSPLASH_KEY){
    try{
      const d=new URL(decodeURIComponent(tr));
      if(d.origin==='https://api.unsplash.com'&&d.pathname.startsWith('/photos/')){
        d.searchParams.set('client_id',env.UNSPLASH_KEY);
        context.waitUntil(fetch(d.href).catch(()=>{}));
      }
    }catch{}
    return new Response('ok',{headers:{'cache-control':'no-store'}});
  }

  const q=u.searchParams.get('q')||DQ;
  const pg=Math.max(1,Math.min(500,parseInt(u.searchParams.get('page')||'1')));
  const ori=u.searchParams.get('ori')||'h';
  const WC1=caches.default,K1=(q,pg)=>new Request(`${u.origin}${u.pathname}?q=${encodeURIComponent(q.trim().toLowerCase())}&page=${pg}&ori=${ori}&l=es`),WK1=K1(q,pg);
  const hit=await WC1.match(WK1);
  if(hit)return hit;

  const[a,b,c]=await Promise.all([
    fromUnsplash(env.UNSPLASH_KEY,q,pg,ori),
    fromPexels(env.PEXELS_KEY,q,pg,ori),
    fromPixabay(env.PIXABAY_KEY,q,pg,ori)
  ]);

  const results=[];
  for(let i=0;i<PPG;i++)for(const s of[a,b,c])if(s.items[i])results.push(s.items[i]);
  if(!results.length&&(a.e||b.e||c.e)){
    const fb=await WC1.match(K1(DQ,1));
    return new Response(JSON.stringify({...(fb?await fb.json():{results:[]}),fb:1}),{status:503,headers:{...RH,'cache-control':'no-store'}});
  }
  const tp=Math.min(Math.max(a.tp,b.tp,c.tp,1),500);

  const out=new Response(JSON.stringify({results,total_pages:tp,total:results.length}),{
    headers:{...RH,'cache-control':results.length?'public,max-age=86400':'no-store'}
  });
  if(results.length)context.waitUntil(WC1.put(WK1,out.clone()));
  return out;
}
