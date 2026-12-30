// 처음 한 번 저장해 두고, 다음부터는 인터넷 없이도 연다
const V='mth-5efd0cb7c1',F=["gen.js", "host.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "parent.html", "parent.webmanifest", "text.js"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mth-')&&x!=V&&x!='mth-font').map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(u.origin==location.origin)e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r)));
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('mth-font').then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{c.put(r,x.clone());return x}))))});
