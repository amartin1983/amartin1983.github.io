// Game Night offline support for home (installs as an app; works offline after one visit).
// Pages: network first, so updates show right away; the saved copy is used only when offline.
// Shared code (.js/.css): network first, saved copy as a fallback.
// Art: saved copy at once, checked for a newer one in the background (Dec 23, 2026: used to keep the first copy forever). Audio: network first. Online play (Firebase, IP lookups): never touched.
const NAME='gn-home',VERSION=NAME+'-v4',SHELL=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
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

// Dec 31, 2026: "It's your turn" alerts (sent by the alert helper; see lib/gnalert.js).
const inSite=u=>{try{const x=new URL(u||'/mygames/',location.origin);return x.origin===location.origin?x.href:location.origin+'/mygames/'}catch(e){return location.origin+'/mygames/'}};
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(x){}
  const n=+m.n;if(n>0&&self.navigator.setAppBadge)self.navigator.setAppBadge(n).catch(()=>{});
  e.waitUntil(self.registration.showNotification(String(m.title||'Game Night').slice(0,90),{body:String(m.body||'').slice(0,140),tag:String(m.tag||'gn'),renotify:true,icon:'icon-192.png',badge:'icon-192.png',data:{u:inSite(m.url)}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=inSite(e.notification.data&&e.notification.data.u),t=new URL(u),g=t.searchParams.get('g');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const hit=L.find(c=>{const x=new URL(c.url);return x.pathname===t.pathname&&(!g||x.searchParams.get('g')===g)});if(hit)return hit.focus();return self.clients.openWindow(u)}))});
