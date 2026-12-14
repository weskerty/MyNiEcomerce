const P=Uint8Array.prototype;
P.toHex||(P.toHex=function(){let s='';for(const x of this)s+=x.toString(16).padStart(2,'0');return s;});
P.toBase64||(P.toBase64=function(){let s='';for(const x of this)s+=String.fromCharCode(x);return btoa(s);});
Uint8Array.fromHex||(Uint8Array.fromHex=h=>Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16)));
export default(await import('https://cdn.jsdelivr.net/npm/webtorrent@3.0.21/dist/webtorrent.min.js')).default;
export const WT_T=['wss://tracker.openwebtorrent.com','wss://tracker.webtorrent.dev'];
export{default as WT_P}from'https://cdn.jsdelivr.net/npm/@thaunknown/simple-peer@10.1.2/lite.js/+esm';
