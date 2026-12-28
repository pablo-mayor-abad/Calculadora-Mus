// guarda la app para usarla sin internet; con conexión carga siempre la versión nueva
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('mus').then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open('mus').then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)));
});
