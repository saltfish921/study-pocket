const name='study-v1',root=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.add(root)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.open(name).then(c=>c.match(root))))})