// İnternetsiz açılış: önce ağdan en yenisini dener, 3 saniyede gelmezse telefondaki kopyayı açar.
const V='insatiable-d8fa6e7237',F=["./", "index.html", "moves.js", "programs.js", "foods.js", "figure.js", "app.js", "zxing.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "barlow-latin-ext-400-normal.woff2", "barlow-latin-400-normal.woff2", "barlow-latin-ext-500-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-ext-600-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-semi-condensed-latin-ext-600-normal.woff2", "barlow-semi-condensed-latin-600-normal.woff2", "barlow-semi-condensed-latin-ext-700-normal.woff2", "barlow-semi-condensed-latin-700-normal.woff2", "barlow-semi-condensed-latin-ext-800-italic.woff2", "barlow-semi-condensed-latin-800-italic.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('insatiable-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const hit=()=>caches.match(r,{ignoreSearch:true});
 if(/\.(woff2|png)$/.test(u.pathname))return e.respondWith(hit().then(x=>x||fetch(r)));
 e.respondWith((async()=>{const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x});net.catch(()=>{});
  try{return await Promise.race([net,new Promise((_,n)=>setTimeout(()=>n(Error('yavaş')),3000))])}catch{return await hit()||(r.mode==='navigate'&&await caches.match('index.html'))||net}})())});
