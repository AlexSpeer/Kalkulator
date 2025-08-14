const CACHE_NAME='kalkulator-v11';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS))); self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE_NAME?caches.delete(k):null)))); self.clients.claim();});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method==='GET' && new URL(r.url).origin===location.origin){
    e.respondWith(caches.match(r).then(cached=>cached || fetch(r).then(res=>{
      const cp=res.clone(); caches.open(CACHE_NAME).then(c=>c.put(r,cp)); return res;
    }).catch(()=>caches.match('./index.html'))));
  }
});