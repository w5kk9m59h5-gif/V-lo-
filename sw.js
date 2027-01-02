// Ouverture sans réseau. Changer le numéro quand un fichier de ecoute/ change.
const V='coque-1',CDN='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/',BASE=['./',CDN+'leaflet.min.css',CDN+'leaflet.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('coque-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),ici=u.origin===location.origin;
 if(r.mode==='navigate'&&ici){ // la dernière version si le réseau répond en 4 s, sinon celle du téléphone
  e.respondWith((async()=>{const c=await caches.open(V),n=fetch(r).then(async x=>{if(x.ok)await c.put('./',x.clone());return x});n.catch(()=>{});e.waitUntil(n.catch(()=>{}));const g=await c.match('./');if(!g)return n;return Promise.race([n.then(x=>x.ok?x:g).catch(()=>g),new Promise(k=>setTimeout(()=>k(g),4000))])})());return}
 if(u.href.startsWith(CDN)||ici&&/\/ecoute\/[^/]+\.(js|mjs|wasm)$/.test(u.pathname))e.respondWith((async()=>{const c=await caches.open(V),g=await c.match(r.url);if(g)return g;const x=await fetch(r.url);if(x.ok)await c.put(r.url,x.clone());return x})())});
