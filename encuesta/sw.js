// Game Night offline support for encuesta (installs as an app; works offline after one visit).
// Pages: network first, so updates show right away; the saved copy is used only when offline.
// Shared code (.js/.css): network first, saved copy as a fallback.
// Art: saved after first use. Audio: network first. Online play (Firebase, IP lookups): never touched.
const NAME='gn-encuesta',VERSION=NAME+'-v3',SHELL=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "q.js?v=1", "../lib/gncover.js?v=1", "../lib/gnparty.js?v=2", "../lib/gnparty.css?v=1", "../lib/qrcode.js", "../art/bg-encuesta.webp?v=1", "../lib/fonts/caprasimo.woff2", "../lib/fonts/nunito-var.woff2"];
const CDN=['fonts.googleapis.com','fonts.gstatic.com','www.gstatic.com','unpkg.com','cdnjs.cloudflare.com','cdn.jsdelivr.net'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&(k.startsWith(NAME+'-')||!k.startsWith('gn-'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const save=(req,res)=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(VERSION).then(x=>x.put(req,c))}return res};
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url),same=u.origin===location.origin;
  if(!same&&!CDN.includes(u.hostname))return; // online play and anything else: straight to the network
  if(req.mode==='navigate'||(same&&/\.html?$/.test(u.pathname))){
    const key=u.origin+u.pathname;
    e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>save(key,r)).catch(()=>caches.match(key).then(r=>r||caches.match('./')).then(r=>r||Response.error())));return}
  if(same&&/\/audio\//.test(u.pathname)){e.respondWith(fetch(req).then(r=>save(req,r)).catch(()=>caches.match(req).then(r=>r||Response.error())));return}
  if(same&&/\.(js|css|json|webmanifest)$/.test(u.pathname)){
    // Dec 23, 2026: newest copy first, so a fix shows the first time a game is opened; the saved copy only when offline or after 4 seconds.
    e.respondWith(caches.match(req).then(hit=>{const net=fetch(req,{cache:'no-cache'}).then(r=>save(req,r));if(!hit)return net;return Promise.race([net.then(r=>r.ok?r:hit),new Promise(z=>setTimeout(()=>z(hit),4000))]).catch(()=>hit)}));return}
  if(same&&/\/art\//.test(u.pathname)){
    e.respondWith(caches.open(VERSION).then(c=>c.match(req)).then(hit=>{const net=fetch(req,hit?{cache:'no-cache'}:undefined).then(r=>save(req,r));if(hit){net.catch(()=>{});return hit}return net}));return}
  // Dec 30, 2026: a saved picture shows at once and is checked for a newer one in the background
  e.respondWith((same?caches.open(VERSION).then(c=>c.match(req)):caches.match(req)).then(hit=>{if(hit&&!same)return hit;const net=fetch(req,hit?{cache:'no-cache'}:undefined).then(r=>save(req,r));if(hit){net.catch(()=>{});return hit}return net}));
});
