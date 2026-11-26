const C='louage-rush-v1',F=["./","index.html","manifest.webmanifest","three.min.js","icon-192.png","icon-512.png","apple-touch-icon.png","f0.woff2","f1.woff2","f2.woff2","f3.woff2","f4.woff2","f5.woff2","f6.woff2","f7.woff2","f8.woff2","f9.woff2","fonts.css"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
