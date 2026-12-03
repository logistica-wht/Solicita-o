const VERSAO="nf-v4";
const ARQUIVOS=["./","index.html","manifest.webmanifest","icons/icon-v3-192.png","icons/icon-v3-512.png","icons/icon-v3-maskable-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("nf-")&&n!==VERSAO).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Com internet busca a versão nova; sem internet usa a cópia guardada
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(VERSAO).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
