/* Service worker Portal Rapor CNR — versi a4391a95ae
   - Aset aplikasi (assets/*): cache dulu (cepat, bisa offline); versi baru = nama cache baru, cache lama dihapus.
   - Halaman (index.html): jaringan dulu, cadangan cache saat offline.
   - Firebase SDK & font Google: disimpan setelah unduhan pertama.
   - Data Firestore/Auth TIDAK pernah di-cache. */
const V='rapor-a4391a95ae', CORE=['./','index.html','assets/app.js','assets/app.css','icon.svg','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('rapor-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const cacheFirst=async req=>{const c=await caches.open(V),hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req,r.clone());return r};
const netFirst=async req=>{const c=await caches.open(V);try{const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}catch(e){return (await c.match(req,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}};
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin===location.origin){
    if(req.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/')) return e.respondWith(netFirst(req));
    if(u.pathname.includes('/assets/')||/\.(svg|webmanifest)$/.test(u.pathname)) return e.respondWith(cacheFirst(req));
    return;
  }
  if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')) return e.respondWith(cacheFirst(req));
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com') return e.respondWith(cacheFirst(req));
});
