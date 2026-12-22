const CACHE='reckoning-v1';
const CORE=['./','index.html','manifest.webmanifest','stories.json','icon-32.png','icon-180.png','icon-192.png','icon-512.png','maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(CORE);const l=await (await fetch('stories.json')).json();await c.addAll(l.stories||[])}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/\.(png|woff2?|ttf)$/.test(u.pathname)||u.hostname.includes('fonts.g')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>put(r,x))));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>put(r,x)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
