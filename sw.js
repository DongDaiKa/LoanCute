const name='loancute-v3-2',files=['./','./index.html','./config.js','./hcm.js','./manifest.webmanifest','./cat.svg','./studio.css','./studio.js','./pets.webp','./weather.js','./winter.webp','./garden.webp','./rain.webp']
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{let u=new URL(e.request.url);u.search='';if(e.request.method!=='GET'||!files.some(x=>new URL(x,self.registration.scope).href===u.href))return;e.respondWith((async()=>{let c=await caches.open(name);try{let r=await fetch(e.request);if(r.ok)await c.put(u.href,r.clone());return r}catch{return await c.match(u.href)||Response.error()}})())}

