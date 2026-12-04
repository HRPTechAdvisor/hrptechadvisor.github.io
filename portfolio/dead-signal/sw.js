'use strict';
const CACHE='dead-signal-beyond-aster-4.3-'+self.registration.scope;
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('dead-signal-beyond-aster-')&&key.endsWith(self.registration.scope)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));return}if(ASSETS.some(a=>new URL(a,self.registration.scope).href===url.href))event.respondWith(caches.match(req).then(hit=>hit||fetch(req)))});
