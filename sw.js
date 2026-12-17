const C='muscu-v4',F=['./','index.html','manifest.json','icon-180.png','icon-512.png','css/app.css?v=4','js/data.js?v=4','js/figures.js?v=4','js/app.js?v=4','js/boxe.js?v=4','fonts/oswald.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request))));
