// Service worker: guarda os arquivos do app para funcionar sem internet.
// Ao publicar uma nova versão, aumente o número em VERSAO.
const VERSAO = "nf-v4";
const ARQUIVOS = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-v3-192.png", "./icons/icon-v3-512.png", "./icons/icon-v3-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Tenta a rede primeiro (pega a versão nova) e cai para o cache quando estiver offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(VERSAO).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
