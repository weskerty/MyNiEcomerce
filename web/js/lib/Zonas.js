const B3='0123456789bcdefghjkmnpqrstuvwxyz';
export function GE1(a,o,n){
  const A=[-90,90],O=[-180,180];let s='',e=1,v=0,k=0;
  while(s.length<n){const r=e?O:A,x=e?o:a,m=(r[0]+r[1])/2,b=x>=m?1:0;v=v*2+b;r[b?0:1]=m;e^=1;if(++k===5){s+=B3[v];v=k=0;}}
  return s;
}
export function GD1(g){
  const A=[-90,90],O=[-180,180];let e=1;
  for(const c of g){const v=B3.indexOf(c);for(let k=4;k>=0;k--){const r=e?O:A;r[v>>k&1?0:1]=(r[0]+r[1])/2;e^=1;}}
  return[(A[0]+A[1])/2,(O[0]+O[1])/2];
}
let ZL=null;
export function ZC1(){
  return ZL||(ZL=Promise.all(['georelays@main/nostr_relays.csv','bitchat@main/relays/online_relays_gps.csv'].map(f=>fetch('https://cdn.jsdelivr.net/gh/permissionlesstech/'+f).then(r=>r.ok?r.text():'').catch(()=>'').then(t=>t.split(/\r?\n/).map(l=>l.split(',')).filter(r=>r.length>2&&r[1]&&+r[1]===+r[1]).map(r=>[r[0].trim().replace(/^wss:\/\//,'').replace(/:443$/,'').replace(/\/$/,''),+r[1],+r[2]])))).then(l=>{if(!l[0].length&&!l[1].length)ZL=null;return l;}));
}
export function ZN2(l,g,n){
  const[a,o]=GD1(g),p=Math.PI/180,h=r=>Math.sin(p*(r[1]-a)/2)**2+Math.cos(p*a)*Math.cos(p*r[1])*Math.sin(p*(r[2]-o)/2)**2;
  return l.map(r=>[h(r),r[0]]).sort((x,y)=>x[0]-y[0]).slice(0,n).map(r=>r[1]);
}
export async function ZR1(g,d){const l=await ZC1(),s=[...new Set(l.flatMap(x=>ZN2(x,g,5)))];return s.length?s:d;}

export const ZP={'6e':'Paraguay','6ex0':'Asuncion y Luque','6erp':'San Lorenzo, Lambare y alrededores','6g3n':'Ciudad del Este','6g0k':'Encarnacion','6g':'Este de Paraguay y sur de Brasil'};
const ZK='2hTO 2jWS 2sPF 66CL 69AR 6cUY 6dAR 6ePY 6gBR 6mPE 6pEC 6sBO 9fGT 9gMX d1CR d2CO d4HN d5BZ d6AW d7DO d9VE dbGF dcSR ddBB dePR dhCU dkBS dpCA drUS dtBM e6CV e9GN ebGH ecLR edSN eeMR efBF evMA eyPT ezES fgGL gbGG gcGB geIS ggFO k7NA kdLS keZA kqAO krCD ksZW ktZM kvMW kxRW kyTZ kzKE mhMG mjYT mkMU mpSC qqID qyTL r3AU rcNZ rqPG rsNC ruFJ rwSB rxNR ryTV s0CM s1NG s2CF s4NE s6TD s8SS scET sdSD sfDJ smLY snDZ spAD sqMT srIT stEG svIL swGR sxTR syLB szAM t0SO t8MV tcLK thSA tjKW tkPK tnIR tpAZ tqTM ttIN tuNP twAF txUZ u0FR u1NL u2AT u3DE u4NO u6SE u8UA u9BY ucRU udFI w2MY w4TH w6KH w7VN w8BN wcPW wdPH weHK whBD wsTW wxCN wyKR x4GU x9FM xbKI xcMH xnJP y2MN tdIN teIN tsIN 6fBR 6uBR 6vBR 7hBR 7jBR d3CO 9qUS 9vUS 9xUS dnUS djUS c2US';
export const ZC2=c=>/^[A-Z]{2}$/.test(c)&&(ZK.match(new RegExp('(?:^| )(..)'+c+'(?= |$)'))||[])[1]||'';
export const ZV=['','Zona','Region','Zona','Provincia','Ciudad','Barrio','Cuadra','Edificio'];
let DN=null;
export function ZN1(g){
  if(ZP[g])return ZP[g];
  const m=ZK.match(new RegExp('(?:^| )'+g.slice(0,2)+'([A-Z]{2})'));
  if(g.length<2||!m)return'Zona '+g;
  try{DN=DN||new Intl.DisplayNames(['es'],{type:'region'});return(g.length>2?(ZV[g.length]||'Zona')+' en ':'')+DN.of(m[1]);}catch(e){return'Zona '+g;}
}
export function ZB1(g){
  const[a,o]=GD1(g),n=g.length*5,x=360/2**Math.ceil(n/2),y=180/2**Math.floor(n/2),R=new Set([g]);
  for(const i of[-1,0,1])for(const j of[-1,0,1])if(Math.abs(a+i*y)<90)R.add(GE1(a+i*y,(o+j*x+540)%360-180,g.length));
  return[...R];
}
