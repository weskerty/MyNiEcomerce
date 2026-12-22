const ALLOWED_ORIGIN='https://cheagana.com';
const H={'Content-Type':'application/json','Access-Control-Allow-Origin':ALLOWED_ORIGIN,'Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'};

export async function onRequest(context){
  const{request,env}=context;
  if(request.method==='OPTIONS')return new Response('',{status:204,headers:H});
  if(request.method!=='POST')return new Response('',{status:405,headers:{...H,Allow:'POST, OPTIONS'}});
  const qs=new URL(request.url).search;
  const ip=request.headers.get('cf-connecting-ip')||'';
  const init={method:request.method,headers:{'x-bridge-key':env.BRIDGE_KEY,'Content-Type':'application/json','x-fwip':ip}};
  init.body=await request.text();
  const res=await fetch(`${env.SERVER_URL}/productos${qs}`,init);
  return new Response(res.body,{status:res.status,headers:{...H,'Content-Type':res.headers.get('Content-Type')||'application/json'}});
}