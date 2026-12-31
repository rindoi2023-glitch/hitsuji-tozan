/* opens offline; checks for a newer page each time it is online */
const V='hitsuji-979307e555',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','remind.ics'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hitsuji-')&&x!==V&&x!=='hitsuji-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('hitsuji-fonts').then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate')return e.respondWith(fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put('index.html',k))}return n}).catch(()=>caches.match('index.html')));
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)))});
