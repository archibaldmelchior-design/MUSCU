const C='muscu-v5',F=['./','index.html','manifest.json','icon-180.png','icon-512.png','css/app.css?v=5','js/data.js?v=5','js/figures.js?v=5','js/app.js?v=5','js/boxe.js?v=5','fonts/oswald.woff2','fonts/anton.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request))));
