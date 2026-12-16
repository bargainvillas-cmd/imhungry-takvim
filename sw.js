const V='ih-kabuk-2',SHELL=['./','./index.html','./manifest.webmanifest','./pwa.js','./mont.ttf','./ekmek-fon.png','./logo-ref.jpg','./mutfak-ref.jpg','./icon-192.png','./icon-512.png']
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>skipWaiting()))})
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))})
addEventListener('fetch',e=>{
 let u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin)return
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){let c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))
})
