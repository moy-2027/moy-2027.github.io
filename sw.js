// The page itself: newest first, saved copy when offline. Versioned libraries and fonts: saved copy first.
const C='moy-10';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/config.js','/manifest.webmanifest','/icon-192.png'])))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const keep=async(q,r)=>{if(r.ok)(await caches.open(C)).put(q,r.clone());return r};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
  if(u.origin==location.origin)e.respondWith(fetch(q).then(r=>keep(q,r)).catch(async()=>await caches.match(q)||caches.match('/')));
  else if(u.host=='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')||/^fonts\.(gstatic|googleapis)\.com$/.test(u.host))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>keep(q,r))))});
