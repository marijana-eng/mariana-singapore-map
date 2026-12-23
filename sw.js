// Pages, data and code: network first, so updates show at once. Photos and libraries: cache first, so the list works with a weak signal.
const C='bkk-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.css','app.js','guide.js','places.json','basemap.json','lib/maplibre-gl.js','lib/maplibre-gl.css','lib/supercluster.min.js','lib/onest.woff2','lib/onest-ext.woff2'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const put=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
  e.respondWith(/\/(thumb|pin|covers|lib)\//.test(u.pathname)?caches.match(e.request).then(m=>m||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(e.request).then(m=>m||caches.match('./'))))});
