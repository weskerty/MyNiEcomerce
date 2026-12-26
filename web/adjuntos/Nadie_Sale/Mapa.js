const{abs,min,max,floor,hypot,sqrt,sin,cos}=Math;
export const CL=(v,a,b)=>min(b,max(a,v)),LP=(a,b,t)=>a+(b-a)*t,AN=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a;};
export const HA=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;},AZ=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const PU=[
  {n:'Salida',ej:'x',x:0,z:22,w:3.2,h:2.4,t:1},{n:'Boveda',ej:'z',x:-68.8,z:18.9,w:1.7,h:2.5,t:2},
  {n:'Backrooms',ej:'z',x:-7,z:28,w:2.2,h:2.3,t:0},{n:'Departamentos',ej:'z',x:7,z:28.1,w:1.8,h:2.2,t:0},{n:'Casona',ej:'x',x:0,z:34,w:2,h:2.2,t:0},
  {n:'Tunel',ej:'z',x:-5.05,z:37.9,w:1.4,h:2.2,t:0},{n:'Pasillo',ej:'z',x:5.35,z:37.9,w:1.4,h:2.2,t:0},{n:'Tunel',ej:'z',x:-30.7,z:36.8,w:1.4,h:2.2,t:0},{n:'Hospital',ej:'x',x:-12,z:38.8,w:1.4,h:2.2,t:0},{n:'Hospital',ej:'x',x:-27.5,z:38.8,w:1.4,h:2.2,t:0},{n:'Carcel',ej:'x',x:14,z:39,w:1.4,h:2.2,t:0},{n:'Carcel',ej:'x',x:23.2,z:39,w:1.4,h:2.2,t:0}];
export const PO={panel:[19.35,21.4],valA:[-66.4,18.75],valB:[-52,37.4],gen:[-6.1,30.6],pal:[2.5,22.4],fus:[[-79.6,33],[-71,36.6],[-75,30]],meta:-72.6,ini:[[-2,31],[2,31],[-2,29],[2,29],[0,32.6],[0,30],[-4.8,28],[4.8,29.5]]};

const IZ=[['b',-28,-11,40,55],['b',-66,-33,20,36],['b',11,21,20,26],['v',-6,6,23,33],['v',-28,-7,36.3,38.3],['v',-28,-11,46,55],['v',-60,-33,20,36],['v',-5,7,38,56],['v',22.6,24,30,38],['b',11,31,53,56],['v',33,39,43,56],['v',11,30,46,48],['g',-5,6,39,55],['g',11,21,20,26],['g',-28,-8,36.3,38.3],['g',-28,-9,22,34],['g',22.6,24,30,38],['j',-28,-11,46,55],['j',11,38,53,56],['j',-60,-34,20,36]],LZ=[[-29,-10,45.6,47.6],[-29,-7,36.3,38.3],[22.6,23.9,30,37],[7,21,37.2,38.6],[-24,-9,24,32],[-50,-34,20,36],[-28,-19,48.5,55],[-5,5,23,33],[-16,-11,40,45],[11,38,39.6,41.6],[11,31,46,48],[33,39,43,56]];
const NZ1=[[-28,-20,40,46],[-6,6,23,33],[-20,-11,40,47],[-28,-19,48,55],[-18,-11,48,55],[-6,-1,28,33],[-60,-45,20,36],[-28,-7,36.3,38.3],[22.6,24,30,38],[11,24,53,56],[-28,-9,22,34],[11,21,20,26],[-44,-33,20,36],[-5,7,38,56],[-80,-71,22,36]],RZ=[[-5,7,38,50],[-28,-20,40,55],[33,39,43,56],[-5,6,24,33]],SZ=[['s',-26,-12,40,46],['p',-24,-9,36.6,38]];
export const IT=IZ.length,cosas=(M,s)=>{const q=AZ(s),P=(a,b,c,d,k)=>{let r=null;for(let i=0;i<240;i++){const x=a+q()*(b-a),z=c+q()*(d-c),j=M.K(x,z);if(!M.va[j]||M.DF[j]<2||k&&M.DF[j]>3)continue;r=[M.X(j),M.Z(j)];break;}r??=M.cerca((a+b)/2,(c+d)/2,2);r[2]=(M.alt(r[0],r[1])??0)+.02;return r;};return{it:IZ.map(([t,...z])=>({t,p:P(...z,1)})),la:LZ.map(z=>P(...z)),no:NZ1.map(z=>P(...z)),ra:RZ.map(z=>P(...z,1)),si:SZ.map(([t,...z])=>({t,p:P(...z)}))};};
export const zona=(x,z)=>z<20.4&&x>-25?z<-72.6?'Iglesia':'Calle':x<-68.8?'Boveda':x<-30.7?'Backrooms':z>38.9&&x>9?'Carcel':z>38.8&&x<-9?'Hospital':z>35.8&&x<-5?'Tunel':x<-7?'Backrooms':z<34.1&&x<7?'Hall':x>5.3&&z>36.8&&z<39||x>22.1?'Pasillo':x>7&&z<36?'Departamentos':'Casona';
export function MP1(g,rl){
  const{x:X0,z:Z0,c:C,nx:NX,nz:NZ}=g,GR=new Uint8Array(NX*NZ),OV=new Uint8Array(NX*NZ),DF=new Uint8Array(NX*NZ);
  for(let i=0,k=0;i<rl.length;i+=2){GR.fill(rl[i+1],k,k+rl[i]);k+=rl[i];}
  for(let k=0;k<GR.length;k++)DF[k]=GR[k]&1?0:9;
  for(let z=1;z<NZ-1;z++)for(let x=1;x<NX-1;x++){const k=z*NX+x;DF[k]=min(DF[k],DF[k-1]+1,DF[k-NX]+1,DF[k-NX-1]+1,DF[k-NX+1]+1);}
  for(let z=NZ-2;z>0;z--)for(let x=NX-2;x>0;x--){const k=z*NX+x;DF[k]=min(DF[k],DF[k+1]+1,DF[k+NX]+1,DF[k+NX+1]+1,DF[k+NX-1]+1);}
  const K=(x,z)=>{const i=floor((x-X0)/C),j=floor((z-Z0)/C);return i<0||j<0||i>=NX||j>=NZ?0:j*NX+i;},X=k=>X0+(k%NX+.5)*C,Z=k=>Z0+(floor(k/NX)+.5)*C;
  const CP=PU.map(p=>{const L=[],a=p.ej==='x'?[p.w/2,.12]:[.12,p.w/2];for(let x=p.x-a[0];x<=p.x+a[0]+.01;x+=.1)for(let z=p.z-a[1];z<=p.z+a[1]+.01;z+=.1){const k=K(x,z);if(!L.includes(k))L.push(k);}return L;});
  const N=NX*NZ,co=new Float32Array(N),de=new Int32Array(N),se=new Uint32Array(N),ce=new Uint32Array(N);let ge=0;
  const M={GR,DF,K,X,Z,NX,NZ,C,
    puerta(i,v){for(const k of CP[i])OV[k]=v;},
    en:(i,x,z)=>CP[i].includes(K(x,z)),
    libre(x,z){const k=K(x,z);return!(GR[k]&1)&&!(OV[k]&1);},
    alt(x,z){const k=K(x,z);return GR[k]&1?null:(GR[k]>>2&31)*.02-.3;},
    cabe(x,z,r){return M.libre(x-r,z-r)&&M.libre(x+r,z-r)&&M.libre(x-r,z+r)&&M.libre(x+r,z+r);},
    mueve(o,dx,dz,r=.13){
      const n=max(1,Math.ceil(hypot(dx,dz)/.09));dx/=n;dz/=n;let t=0;
      for(let i=0;i<n;i++){if(!M.cabe(o.x,o.z,r)){const s=M.cerca(o.x,o.z);o.x+=(s[0]-o.x)*.35;o.z+=(s[1]-o.z)*.35;t=1;}if(M.cabe(o.x+dx,o.z,r))o.x+=dx;else t=1;if(M.cabe(o.x,o.z+dz,r))o.z+=dz;else t=1;}return t;
    },
    cerca(x,z,d=2){const c=K(x,z);let b=c,m=1e9;for(let R=0;R<30&&m>1e8;R++)for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){if(max(abs(i),abs(j))!==R)continue;const k=c+j*NX+i;if(k<0||k>=N||DF[k]<d||OV[k]||!M.va[k])continue;const e=i*i+j*j;if(e<m){m=e;b=k;}}return[X(b),Z(b)];},
    ve(ax,az,bx,bz,m=2){const d=hypot(bx-ax,bz-az),n=Math.ceil(d/.13);for(let i=1;i<n;i++){const k=K(ax+(bx-ax)*i/n,az+(bz-az)*i/n);if(GR[k]&m&&!(GR[k]&1&&DF[k]===0&&i<2)||OV[k]&2)return false;}return true;},
    choca(x,z,a,t){const s=sin(a),c=cos(a);let d=.2;for(;d<t;d+=.12){const k=K(x+s*d,z+c*d);if(GR[k]&2||OV[k]&2)break;}return d;},
    recto(ax,az,bx,bz,q){const d=hypot(bx-ax,bz-az),n=Math.ceil(d/.13);for(let i=1;i<=n;i++){const k=K(ax+(bx-ax)*i/n,az+(bz-az)*i/n);if(DF[k]<q||OV[k])return false;}return true;},
    ruta(ax,az,bx,bz,q=1,tope=26000,tra=0){
      ge++;let s=K(ax,az),e=K(bx,bz);if(DF[e]<q){const r=M.cerca(bx,bz,q);e=K(r[0],r[1]);}const ex=e%NX,ez=floor(e/NX),H=k=>{const a=abs(k%NX-ex),b=abs(floor(k/NX)-ez);return(max(a,b)+.41*min(a,b))*1.25;};
      const hp=[],hk=[];const mete=(p,k)=>{let i=hp.length;hp.push(p);hk.push(k);while(i){const u=i-1>>1;if(hp[u]<=p)break;hp[i]=hp[u];hk[i]=hk[u];i=u;}hp[i]=p;hk[i]=k;},saca=()=>{const r=hk[0],p=hp.pop(),k=hk.pop(),n=hp.length;if(n){let i=0;for(;;){let u=i*2+1;if(u>=n)break;if(u+1<n&&hp[u+1]<hp[u])u++;if(hp[u]>=p)break;hp[i]=hp[u];hk[i]=hk[u];i=u;}hp[i]=p;hk[i]=k;}return r;};
      co[s]=0;de[s]=-1;se[s]=ge;mete(H(s),s);let me=s,mh=H(s),n=0;
      while(hp.length&&n<tope){const k=saca();if(ce[k]===ge)continue;ce[k]=ge;n++;if(k===e){me=e;break;}const h=H(k);if(h<mh){mh=h;me=k;}
        for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const v=k+j*NX+i;if(v<0||v>=N||ce[v]===ge||DF[v]<q&&DF[v]<=DF[k]&&!(DF[s]<q&&DF[v]>0&&n<40)||!DF[v]||OV[v]&4&&!tra)continue;if(i&&j&&(!DF[k+i]||!DF[k+j*NX]))continue;const c=co[k]+(i&&j?1.41:1)+(DF[v]<q+1?1.6:DF[v]<q+2?.5:0)+(OV[v]?4:0);if(se[v]!==ge||c<co[v]){se[v]=ge;co[v]=c;de[v]=k;mete(c+H(v),v);}}}
      const L=[];for(let k=me;k>=0;k=de[k])L.push(k);L.reverse();const R=[];for(let i=2;i<L.length;i+=3)R.push([X(L[i]),Z(L[i])]);if(L.length)R.push([X(L.at(-1)),Z(L.at(-1))]);R.ok=me===e;return R;
    },
    azar(q,x0,x1,z0,z1,d=2){for(let i=0;i<90;i++){const x=x0+q()*(x1-x0),z=z0+q()*(z1-z0);if(DF[K(x,z)]>=d&&M.va[K(x,z)])return[x,z];}return M.cerca((x0+x1)/2,(z0+z1)/2,d);}
  };
  const va=M.va=new Uint8Array(N),vi=new Uint8Array(N),Q=[K(0,28)],B4=[0,1,NX,NX+1];vi[Q[0]]=1;for(let h=0;h<Q.length;h++){for(const d of B4)va[Q[h]+d]=1;for(const d of[-1,1,-NX,NX]){const k=Q[h]+d;if(vi[k]||B4.some(e=>GR[k+e]&1))continue;vi[k]=1;Q.push(k);}}
  return M;
}
