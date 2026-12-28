const C='peakcut-v6',F=['./','index.html','config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&(n.startsWith('peakcut-')||n==='libs-v1'||n==='transformers-cache')).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),own=u.origin===location.origin;
  if(e.request.method!=='GET'||(!own&&u.hostname!=='cdn.jsdelivr.net'))return;
  const net=()=>fetch(e.request,own?{cache:'no-cache'}:undefined).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,copy)))}return res});
  const hit=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(own?net().catch(hit):hit().then(r=>r||net()));
});
