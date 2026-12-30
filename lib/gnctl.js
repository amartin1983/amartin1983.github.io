/* One shared copy since Dec 30, 2026 (it used to be pasted into every page). */
/* gnctl v1.1: one ☰ in the same corner of every game — home, how to play, sound, vibration, art, layout, full screen (Dec 15) */
(function(){if(window.__gnctl)return;window.__gnctl=1;window.__gnfs=1;var LL=/\/loveletter\//.test(location.pathname);/* only Love Letter draws these buttons with no text in them */var ROOT=(document.currentScript&&document.currentScript.src||"").replace(/lib\/gnctl\.js.*$/,"")||"../";/* the old ⤢ buttons are folded into ☰ */
var d=document,LS={g:function(k,v){try{var x=localStorage.getItem(k);return x===null?v:x}catch(e){return v}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var on=function(k){return LS.g(k,"1")!=="0"};
/* ---- one sound switch for every game: everything that plays goes through here ---- */
var muted=!on("gn_sound"),masters=[],medias=new Set();
var AC=window.AudioContext||window.webkitAudioContext;
if(AC&&window.AudioNode){var oc=AudioNode.prototype.connect,mk=new WeakMap();
 var master=function(ctx){var m=mk.get(ctx);if(!m){m=ctx.createGain();oc.call(m,ctx.destination);m.gain.value=muted?0:1;mk.set(ctx,m);masters.push(m)}return m};
 AudioNode.prototype.connect=function(dst){if(dst&&dst.context&&dst===dst.context.destination&&this!==mk.get(dst.context)){var a=[].slice.call(arguments);a[0]=master(dst.context);oc.apply(this,a);return dst}return oc.apply(this,arguments)}}
if(window.HTMLMediaElement){var op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){medias.add(this);if(muted)this.muted=true;return op.apply(this,arguments)}}
if(window.speechSynthesis){var sp=speechSynthesis.speak.bind(speechSynthesis);try{speechSynthesis.speak=function(u){if(muted)return;return sp(u)}}catch(e){}}
if(navigator.vibrate){var vb=navigator.vibrate.bind(navigator);try{navigator.vibrate=function(p){if(!on("gn_vib"))return false;return vb(p)}}catch(e){}}
function setSound(v){muted=!v;LS.s("gn_sound",v?"1":"0");masters.forEach(function(m){try{m.gain.value=muted?0:1}catch(e){}});medias.forEach(function(a){a.muted=muted});d.querySelectorAll("audio,video").forEach(function(a){a.muted=muted});if(muted&&window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}}
/* ---- find the game's own controls (they stay in the page, hidden, and ☰ presses them) ---- */
var ICON=/^(📜|📖|📘|🔊|🔇|🔈|🔉|☰|⤢|⛶|≡)$/;
function txt(e){return (e.textContent||"").replace(/\s+/g," ").trim()}
function own(re,vis){return [].slice.call(d.querySelectorAll("button,a,[role=button],.ib")).filter(function(e){if(e.closest("#gnc,#gncS"))return false;var t=txt(e)+" "+(e.getAttribute("aria-label")||"")+" "+(e.title||"");if(!re.test(t))return false;return vis?e.getClientRects().length>0||e.classList.contains("gncH"):true})}
function sweep(){if(!d.body)return;
 [].forEach.call(d.querySelectorAll("button,.ib,[role=button]"),function(e){if(e.closest("#gnc,#gncS")||e.classList.contains("gncH"))return;var t=txt(e);
  if(ICON.test(t)||/^sound$/i.test(t)||LL&&!t&&!e.firstElementChild&&/^(rules2?|sound|snd)$/.test(e.dataset.act||"")){/* its own sound off? turn it on inside the game; ☰ is the real switch now */if(/^(🔇|🔈)$/.test(t)&&!e.dataset.gncOn){e.dataset.gncOn=1;try{e.click()}catch(x){}}e.classList.add("gncH");if(/^(📜|📖|📘)$/.test(t))e.dataset.gncR=1;if(/^(☰|≡)$/.test(t))e.dataset.gncM=1}});
 /* "🔊 Sound" switch rows on setup screens */
 [].forEach.call(d.querySelectorAll("label,.row,.opt,.tog,.sw,div"),function(r){if(r.dataset.gncS||r.children.length>6)return;var t=txt(r);if(!/^(🔊\s*)?Sound( on| effects)?$/i.test(t))return;var c=r.querySelector("input[type=checkbox]");var tg=r.querySelector(".kbtog,.switch,.tgl,[role=switch]");if(!c&&!tg)return;r.dataset.gncS=1;if(c&&!c.checked){c.checked=true;c.dispatchEvent(new Event("change",{bubbles:true}));c.dispatchEvent(new Event("input",{bubbles:true}))}r.classList.add("gncH")});}
/* ---- the ☰ button + sheet ---- */
var site=/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname);
var FS=!!(d.fullscreenEnabled||d.webkitFullscreenEnabled),isFs=function(){return !!(d.fullscreenElement||d.webkitFullscreenElement)};
function toggleFs(){try{if(isFs())(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{var r=(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen).call(d.documentElement);if(r&&r.catch)r.catch(function(){})}}catch(e){}}
function css(){var st=d.createElement("style");st.id="gncCss";st.textContent=
 ".gncH{display:none!important}html.gnLayHide #gnLay,#gnLay,#gnLayM,.gnfs-float,[data-gnfs]{display:none!important}"+
 "#gnc{position:fixed;top:calc(env(safe-area-inset-top) + 8px);right:calc(env(safe-area-inset-right) + 8px);z-index:99990;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(20,16,12,.62);color:#fff;font:22px/1 system-ui;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 4px 12px rgba(0,0,0,.3);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}"+
 "#gnc.in{position:static;flex:none;width:38px;height:38px;font-size:20px;margin-left:auto;align-self:center;box-shadow:none}#gnc.in~*{order:0}"+"#gnc:active{transform:scale(.92)}body.tv #gnc{display:none}"+
 "#gncS{position:fixed;inset:0;z-index:99991;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:flex-end;padding:calc(env(safe-area-inset-top) + 56px) 10px 10px}"+
 "#gncS .p{width:min(320px,100%);max-height:calc(100vh - 80px);overflow:auto;background:#1f1b17;color:#fff6e4;border-radius:20px;padding:8px;box-shadow:0 16px 40px rgba(0,0,0,.5);font:700 16px/1.2 system-ui,-apple-system,sans-serif}"+
 "#gncS .i{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:0;background:none;color:inherit;font:inherit;text-align:left;border-radius:12px;cursor:pointer;text-decoration:none;box-sizing:border-box}"+
 "#gncS .i:hover{background:rgba(255,255,255,.08)}#gncS .i .e{width:26px;text-align:center;font-size:20px}#gncS .i .v{margin-left:auto;font-size:13px;opacity:.75}"+
 "#gncS .sep{height:1px;background:rgba(255,255,255,.12);margin:6px 8px}"+
 "#gncS .sw{margin-left:auto;width:44px;height:26px;border-radius:13px;background:#5a524b;position:relative;flex:none;transition:background .15s}#gncS .sw::after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}#gncS .sw.on{background:#43a047}#gncS .sw.on::after{left:21px}"+
 "#gncS .seg{display:flex;gap:4px;margin-left:auto}#gncS .seg b{padding:6px 8px;border-radius:9px;background:rgba(255,255,255,.08);font-size:13px}#gncS .seg b.on{background:#f4c24a;color:#2a1d0a}"+
 "#gncS.r{justify-content:center;align-items:flex-start}#gncS .p.r{width:min(560px,100%);padding:6px 18px 18px;font:500 16px/1.45 system-ui,-apple-system,sans-serif;position:relative}#gncS .p.r h2,#gncS .p.r h3{font-weight:800;color:#f4c24a;margin:16px 0 6px}#gncS .p.r h2{font-size:22px}#gncS .p.r h3{font-size:18px}#gncS .p.r p,#gncS .p.r li{margin:0 0 8px}#gncS .p.r ul,#gncS .p.r ol{padding-left:22px;margin:0 0 8px}#gncS .p.r .x{position:sticky;top:0;float:right;margin:6px -8px 0 0;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:20px/1 system-ui;cursor:pointer}";
 d.head.appendChild(st)}
function sheet(){var old=d.getElementById("gncS");if(old){old.remove();return}sweep();
 var R=own(/📜|📖|📘|How to play|HOW TO PLAY|^ *Rules|Rules$/,true).filter(function(e){return e.dataset.gncR||e.getClientRects().length})[0];
 var RF=!R&&typeof window.GN_RULES==="function"?window.GN_RULES:null;
 var M=d.querySelector("[data-gnc-m]")||[].slice.call(d.querySelectorAll(".gncH")).filter(function(e){return e.dataset.gncM})[0];
 var Q=[].slice.call(d.querySelectorAll('[data-act="quit"],#kHome,.top .ib,header .ib,#bar button,.topbar button')).filter(function(e){return !e.classList.contains("gncH")&&e.getClientRects().length&&/^(✕|×|←|‹)/.test(txt(e))})[0];
 var lay=LS.g("gnLayout","auto"),hasLay=!!window.gnLayoutApply;
 var h='<div class="p" role="menu">'+
  (site?'<a class="i" href="'+ROOT+'"><span class="e">🏠</span>Game Night home</a>':'')+
  (Q?'<button class="i" data-k="quit"><span class="e">↩️</span>Leave this game</button>':'')+
  (R||RF?'<button class="i" data-k="rules"><span class="e">📜</span>How to play</button>':'')+
  (M?'<button class="i" data-k="menu"><span class="e">🎮</span>Game options</button>':'')+
  '<div class="sep"></div>'+
  '<button class="i" data-k="snd"><span class="e">'+(muted?'🔇':'🔊')+'</span>Sound<span class="sw'+(muted?'':' on')+'"></span></button>'+
  (navigator.vibrate?'<button class="i" data-k="vib"><span class="e">📳</span>Vibration<span class="sw'+(on("gn_vib")?' on':'')+'"></span></button>':'')+
  '<button class="i" data-k="art"><span class="e">🎨</span>Painted art<span class="sw'+(LS.g("gn_art","1")!=="0"?' on':'')+'"></span></button>'+
  (hasLay?'<div class="i"><span class="e">🖥️</span>Layout<span class="seg">'+[["auto","Auto"],["pc","Computer"],["phone","Phone"]].map(function(x){return '<b data-l="'+x[0]+'" class="'+(lay===x[0]?'on':'')+'">'+x[1]+'</b>'}).join("")+'</span></div>':'')+
  '<button class="i" data-k="rf"><span class="e">↻</span>Refresh<span class="v">get updates</span></button>'+(FS?'<button class="i" data-k="fs"><span class="e">⤢</span>'+(isFs()?'Exit full screen':'Full screen')+'</button>':(/iPhone|iPod/.test(navigator.userAgent)&&site?'<button class="i" data-k="ios"><span class="e">⤢</span>Full screen<span class="v">how?</span></button>':''))+
  '</div>';
 var s=d.createElement("div");s.id="gncS";s.innerHTML=h;d.body.appendChild(s);
 s.addEventListener("click",function(e){if(e.target===s){s.remove();return}var l=e.target.closest("[data-l]");if(l){LS.s("gnLayout",l.dataset.l);try{window.gnLayoutApply()}catch(x){}s.remove();return}
  var b=e.target.closest("[data-k]");if(!b)return;var k=b.dataset.k;
  if(k==="snd"){setSound(muted);b.querySelector(".sw").classList.toggle("on",!muted);b.querySelector(".e").textContent=muted?"🔇":"🔊";return}
  if(k==="vib"){var v=!on("gn_vib");LS.s("gn_vib",v?"1":"0");b.querySelector(".sw").classList.toggle("on",v);if(v)try{navigator.vibrate(30)}catch(x){}return}
  if(k==="art"){var a=LS.g("gn_art","1")!=="0";LS.s("gn_art",a?"0":"1");b.querySelector(".sw").classList.toggle("on",!a);var w=d.querySelector(".gnta");if(w){w.style.backgroundImage=a?"none":"";w.classList.toggle("on",!a&&!!w.style.backgroundImage)}if(!a)location.reload();return}
  s.remove();
  if(k==="rules"){if(R){R.classList.remove("gncH");R.click();if(R.dataset.gncR)R.classList.add("gncH")}else{var out;try{out=RF()}catch(x){}if(typeof out==="string")rulesSheet(out)}}
  else if(k==="menu"){M.classList.remove("gncH");M.click();M.classList.add("gncH")}
  else if(k==="quit")Q.click();
  else if(k==="rf")gnRefresh();
  else if(k==="fs")toggleFs();
  else if(k==="ios")alert("iPhone doesn't allow full screen in Safari. Tap Share → Add to Home Screen, then open Game Night from your home screen.")})}
function gnRefresh(){var go=function(){location.reload()};setTimeout(go,2500);try{var p=[];if(window.caches)p.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}));if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)p.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update().catch(function(){})}))}));Promise.all(p).then(go,go)}catch(e){go()}}
function rulesSheet(html){var s=d.createElement("div");s.id="gncS";s.className="r";s.innerHTML='<div class="p r" role="dialog" aria-label="How to play"><button class="x" aria-label="Close">✕</button>'+html+'</div>';d.body.appendChild(s);s.addEventListener("click",function(e){if(e.target===s||e.target.closest(".x"))s.remove()})}
/* sit inside the game's own top bar when it has one, else in the corner */
var BTN=null;function place(){var b=BTN;if(!b)return;if(!b.isConnected){d.body.appendChild(b);if(!d.getElementById("gncCss"))css()}var bars=[].slice.call(d.querySelectorAll(".top-in,.top,#kBar,.topbar,.mtop,.rrtop")).filter(function(e){if(e.closest("#gncS")||!e.getClientRects().length)return false;var r=e.getBoundingClientRect();return r.top<90&&r.bottom>0&&r.width>220&&r.height<120&&getComputedStyle(e).display.indexOf("flex")>=0});
 var t=bars.filter(function(e){return !e.querySelector(".top-in")})[0];
 if(t){if(b.parentNode!==t||t.lastElementChild!==b)t.appendChild(b);b.classList.add("in")}else{if(b.parentNode!==d.body)d.body.appendChild(b);b.classList.remove("in")}}
function ui(){if(d.getElementById("gnc"))return;css();var b=BTN=d.createElement("button");b.id="gnc";b.type="button";b.setAttribute("aria-label","Menu: home, how to play, sound, settings");b.textContent="☰";b.onclick=function(e){e.stopPropagation();sheet()};d.body.appendChild(b);
 sweep();new MutationObserver(function(){clearTimeout(ui.t);ui.t=setTimeout(sweep,60)}).observe(d.body,{childList:true,subtree:true});place();setInterval(place,500)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",ui);else ui();
})();
