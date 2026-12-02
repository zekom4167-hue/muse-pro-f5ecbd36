const CACHE='musepro-v2';
const SHELL=['./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
)});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.url.includes('generativelanguage.googleapis.com'))return;
  // network-first for pages/scripts so updates arrive on a normal reload
  e.respondWith(
    fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{});return res})
      .catch(()=>caches.match(e.request))
  );
});
