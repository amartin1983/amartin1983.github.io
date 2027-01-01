/* gnfollow v3 (Dec 30, 2026): phones follow the TV into every game, and back.
   The TV menu (/tv) has a 4-letter code. Whatever game the TV then opens, picked on a phone or with the TV remote, this file (on the TV) writes
   the game's room to online/tvlink/CODE {path, gid, duo, t} and the code to online/tvroom/GID. The phones read it: remote/index.html goes to the game,
   this file (on the phone) sits the player down once, and remote/gn-tvback.js brings everyone back when the TV returns to the menu.
   v2: "Put this on the TV" in the ☰ of a game that is already running on phones. The phone writes online/tvlink/CODE/put {path,gid,duo,t}; the TV (on its menu, or in
   another game) takes the note away and opens that room as its table screen. The game started on the phones, so when the TV leaves it, the phones stay in the game.
   The TV menu clears the room when it opens. Nothing here touches a game's rules or its saved state. */
(function(){"use strict";var W=window,d=document;if(W.__gnfw)return;W.__gnfw=1;
var P=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean),slug=P[P.length-1]||"";if(!slug||P.length!==1||/^(tv|remote|me|players|recap|league|trivianight|whatsplayed|testnight|mygames)$/.test(slug))return;
function ss(k){try{return JSON.parse(sessionStorage.getItem(k)||"null")}catch(e){return null}}
function q(k){return new URLSearchParams(location.search).get(k)}
function db(cb){var n=0,t=setInterval(function(){var f=W.firebase;if(++n>1200){clearInterval(t);return}try{if(f&&f.apps&&f.apps.length&&f.auth&&f.auth().currentUser&&f.database){clearInterval(t);cb(f.database())}}catch(e){}},500)}
var F=ss("gn_from_tv"),onTV=!!(F&&F.c&&Date.now()-(F.t||0)<12*3600e3);
/* kept in this tab, because games tidy their address and a TV may be refreshed */var PG="";try{PG=sessionStorage.getItem("gn_put")||""}catch(e){}var PUT=q("put")==="1"||!!PG&&PG===(q("g")||"").toUpperCase();
/* the TV, in a game: a phone may put another game here. Notes already there when the page opens are old. */
function takePut(D,code){var r=D.ref("online/tvlink/"+code+"/put"),base;r.on("value",function(s){var v=s.val(),t=v&&v.t||0;if(base===undefined){base=t;return}if(!t||t===base)return;base=t;
  if(!/^[a-z0-9-]{2,30}$/.test(v.path||"")||!/^[A-Z0-9]{4,8}$/.test(v.gid||""))return;try{sessionStorage.setItem("gn_put",v.gid)}catch(e){}var u="/"+v.path+"/?g="+v.gid+"&"+(v.duo?"table=1":"tv=1")+"&put=1"+["fbmock","peerhost","net"].filter(q).map(function(x){return"&"+x+"="+encodeURIComponent(q(x))}).join("");
  r.set(null).then(function(){location.href=u},function(){location.href=u})})}
if(onTV){/* the TV: tell the phones which room is open */
 db(function(D){takePut(D,F.c);if(PUT)return;/* a game that came from the phones keeps to itself */var last=null,ref=D.ref("online/tvlink/"+F.c);
  function look(){var g=(q("g")||"").toUpperCase();if(!/^[A-Z0-9]{4,8}$/.test(g))g="";if(g===last)return;var was=last;last=g;
   if(g){ref.update({path:slug,game:slug,gid:g,duo:W.GNDuo?1:0,t:Date.now()}).catch(function(){last=null});D.ref("online/tvroom/"+g).set({c:F.c,t:Date.now()}).catch(function(){})}
   else if(was)ref.update({gid:null,path:null}).catch(function(){})}
  if(!W.__gnTvTell)W.__gnTvTell=function(){return ref.update({gid:null,path:null,menu:{t:Date.now()}})};
  look();setInterval(look,800)});return}
/* a phone in a room */
function putCss(){if(d.getElementById("gnPutC"))return;var s=d.createElement("style");s.id="gnPutC";s.textContent="#gnPut{position:fixed;inset:0;z-index:99996;background:rgba(0,0,0,.62);display:grid;place-items:center;padding:16px}#gnPut .p{width:min(400px,100%);box-sizing:border-box;background:#1f1b17;color:#fff6e4;border-radius:22px;padding:20px;font:600 16px/1.4 system-ui,-apple-system,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,.5)}#gnPut h3{margin:0 0 8px;font:800 21px/1.2 system-ui;color:#f4c24a}#gnPut p{margin:0 0 10px}#gnPut input{width:100%;box-sizing:border-box;text-align:center;text-transform:uppercase;letter-spacing:.3em;font:800 34px system-ui;padding:10px;border-radius:14px;border:2px solid #6b5a3a;background:#0e0a0b;color:#fff;margin:4px 0 12px}#gnPut button{width:100%;border:0;border-radius:14px;padding:14px;font:800 17px system-ui;margin:0 0 8px;cursor:pointer;background:#f4c24a;color:#2a1d0a}#gnPut button.g{background:transparent;color:#fff6e4;border:2px solid #4a4038;margin:0}#gnPut button:disabled{opacity:.55}#gnPut .m{min-height:22px;color:#ffd9ae;font-weight:700}#gnPut .m.ok{color:#8ff0b0}";d.head.appendChild(s)}
/* v4 (Jan 1, 2027): a phone that is already on the TV says so, and isn't asked for the TV's letters again */
function tvst(){var s=W.GNPAD&&GNPAD.st&&GNPAD.st();if(s)return s;var t=mine();return t?{c:t.c,on:false,known:false,here:null,n:""}:null}
function onNow(s){putCss();var o=d.getElementById("gnPut");if(o)o.remove();o=d.createElement("div");o.id="gnPut";o.innerHTML='<div class="p" role="dialog" aria-label="Already on the TV"><h3>✓ Already on the TV</h3><p>This phone is connected to TV <b>'+s.c+'</b>, and this game is on it. Nothing else to do.</p><button class="y">📺 Open the TV remote</button><button class="g">Close</button></div>';d.body.appendChild(o);
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest(".g"))o.remove();else if(e.target.closest(".y")){o.remove();if(W.GNPAD)GNPAD.open()}})}
function putUI(){var z=tvst();if(z&&z.here)return onNow(z);putCss();var o=d.getElementById("gnPut");if(o)o.remove();var c0="";try{c0=z&&z.c||localStorage.getItem("gn_tvcode")||""}catch(e){}var s=d.createElement("div");s.id="gnPut";
 s.innerHTML='<div class="p" role="dialog" aria-label="Put this on the TV"><h3>📺 Put this on the TV</h3><p>On the TV, open the Game Night menu. Type the 4 letters it shows:</p><input maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE" aria-label="TV code"><div class="m" role="status"></div><button class="y">Put it on the TV</button><button class="g">Close</button><p style="margin:12px 0 0;font-size:14px;opacity:.8">The game keeps going. The TV shows the table, and your cards stay on your phone.</p></div>';
 d.body.appendChild(s);var i=s.querySelector("input"),m=s.querySelector(".m"),y=s.querySelector(".y"),off=null;i.value=c0;function say(t,k){m.textContent=t;m.className="m"+(k?" ok":"")}function close(){if(off)off();s.remove()}
 s.addEventListener("click",function(e){if(e.target===s||e.target.closest(".g"))close()});["keydown","keyup","keypress"].forEach(function(n){s.addEventListener(n,function(e){e.stopPropagation();if(n==="keydown"&&e.key==="Escape")close();if(n==="keydown"&&e.key==="Enter"&&e.target===i)y.click()})});
 y.onclick=function(){var c=i.value.toUpperCase().replace(/[^A-Z]/g,""),g=(q("g")||"").toUpperCase();if(c.length!==4){say("Type the 4 letters from the TV.");return}if(!g){say("This game isn't online any more.");return}y.disabled=true;say("Looking for the TV…");
  db(function(D){var r=D.ref("online/tvlink/"+c+"/put"),t0=Date.now(),seen=false,done=false,T;function end(t,k){if(done)return;done=true;clearTimeout(T);r.off("value",cb);off=null;y.disabled=false;say(t,k);if(k){try{localStorage.setItem("gn_tvcode",c);sessionStorage.setItem("gn_put_"+(q("g")||""),c)}catch(e){}y.style.display="none";s.querySelector(".g").textContent="Done"}}
   function cb(x){var v=x.val();if(v&&v.t===t0)seen=true;else if(!v&&seen)end("It's opening on the TV. ✓",1)}off=function(){done=true;clearTimeout(T);r.off("value",cb)};
   r.set({path:slug,gid:g,duo:W.GNDuo?1:0,t:t0}).then(function(){if(done)return;seen=true;r.on("value",cb);T=setTimeout(function(){end("No answer from TV "+c+". Check the letters, and that the TV is on the Game Night menu.");r.set(null).catch(function(){})},12000)},function(){end("Couldn't send it. Check your internet.")})})};
 if(!c0)setTimeout(function(){i.focus()},60)}
W.__gnPut=putUI;
/* the button sits in the ☰ of any game that is running online on this phone */
function row(){var P=d.querySelector("#gncS .p");if(!P||P.classList.contains("r")||P.querySelector(".gnPutR")||!q("g")||q("tv")||q("table"))return;var b=d.createElement("button");b.className="i gnPutR";b.type="button";b.onclick=function(e){e.stopPropagation();var S=d.getElementById("gncS");if(S)S.remove();putUI()};P.insertBefore(b,P.firstChild);
 /* looks again while the menu is open: the TV's answer can take a few seconds */
 var was="";function look(){var s=tvst(),pc="",m=!s?"put":s.here?"on":s.here===null?"wait":s.on?"else":"gone",k;try{pc=m==="put"&&sessionStorage.getItem("gn_put_"+(q("g")||""))||""}catch(e){}if(pc)m="sent";k=m+pc+(s?s.c+s.n:"");if(k===was)return;was=k;var ok=m==="on"||m==="wait";
  b.innerHTML=m==="on"?'<span class="e">✅</span>On the TV now<span class="v">TV '+s.c+"</span>":m==="sent"?'<span class="e">✅</span>Sent to the TV<span class="v">'+pc+" · send again</span>":m==="wait"?'<span class="e">📺</span>Connected<span class="v">TV '+s.c+"</span>":m==="else"?'<span class="e">📺</span>Put this on the TV<span class="v">TV '+s.c+" is on</span>":m==="gone"?'<span class="e">📺</span>Put this on the TV<span class="v">TV '+s.c+" isn't answering</span>":'<span class="e">📺</span>Put this on the TV';
  b.style.cssText="margin-bottom:4px;"+(ok?"background:rgba(52,199,110,.2);color:#9df5bd":"background:rgba(244,194,74,.16);color:#ffd766");
  /* already connected: no "TV mode" or "Phone remote", they are for starting over */
  [].forEach.call(P.querySelectorAll("a[href]"),function(a){var h="";try{h=new URL(a.href).pathname}catch(e){}if(/^\/(tv|remote)\/(index\.html)?$/.test(h))a.style.display=ok?"none":""})}
 look();var t=setInterval(function(){if(!b.isConnected){clearInterval(t);return}look()},700)}
if(d.body)new MutationObserver(row).observe(d.body,{childList:true});else addEventListener("DOMContentLoaded",function(){new MutationObserver(row).observe(d.body,{childList:true})});
function back(){if(W.__gntvb||d.querySelector('script[src*="gn-tvback"]'))return;var s=d.createElement("script");s.src="/remote/gn-tvback.js?v=2";d.head.appendChild(s)}
function mine(){var T=ss("gn_tv");return T&&T.c&&Date.now()-(T.t||0)<6*3600e3?T:null}
var tries=0;
function sit(){/* sit down by itself: only when it came here from the TV, only before the game starts, at most three presses */
 var gk="gn_sat_"+(q("g")||"").toUpperCase();if(!mine()||W.GNDuo)return;try{if(sessionStorage.getItem(gk))return}catch(e){}var n=0,t=setInterval(function(){if(++n>60||tries>=3){clearInterval(t);return}var b=d.getElementById("rmJoinBtn"),i=d.getElementById("rmMyName");if(!b||!b.getClientRects().length||b.disabled)return;
  if(i&&!i.value.trim()){var nm="";try{nm=JSON.parse(localStorage.getItem("gnr_name")||'""')||(JSON.parse(localStorage.getItem("gn_me")||"{}")||{}).name||""}catch(e){try{nm=localStorage.getItem("gnr_name")||""}catch(x){}}if(!nm)return;i.value=String(nm).slice(0,16);i.dispatchEvent(new Event("input",{bubbles:true}))}
  tries++;n+=6;try{sessionStorage.setItem(gk,"1")}catch(e){}b.click()},500)}
/* v3: a texted link or a scanned code seats you by itself too, when this phone knows your name (the 28 gn-duo games always did this).
   Not under a made-up name, not when that name is already at the table (your other phone), not when it's full, not after you left. */
function savedName(){try{return String((JSON.parse(localStorage.getItem("gn_me")||"{}")||{}).name||"")}catch(e){return""}}
function link(){if(mine()||W.GNDuo||q("tv")||q("table")||q("gnauto"))return;var K="gn_sat_"+(q("g")||"").toUpperCase();try{if(sessionStorage.getItem(K))return}catch(e){}
 function mark(){try{sessionStorage.setItem(K,"1")}catch(e){}}
 var n=0,ok=0,t=setInterval(function(){if(++n>75){clearInterval(t);return}var b=d.getElementById("rmJoinBtn"),i=d.getElementById("rmMyName"),L=d.getElementById("rmSeats"),c=(d.getElementById("rmCount")||{}).textContent||"",m=c.match(/(\d+)\D+(\d+)/);
  if(!b||!i||!L||!L.getClientRects().length||!m){ok=0;return}
  if(/\(you\)/.test(L.textContent)){mark();clearInterval(t);return}
  if(!b.getClientRects().length||b.disabled||+m[1]>=+m[2]||!+m[1]){ok=0;return}/* an empty list means the seats are still loading */
  if(d.activeElement===i){mark();clearInterval(t);return}/* already typing a name */
  if(++ok<3)return;var nm=(i.value.trim()||savedName()).slice(0,16);
  if(!nm||W.GNDEF&&W.GNDEF(nm)||[].some.call(L.querySelectorAll(".seat b"),function(x){return x.textContent.trim().toLowerCase()===nm.toLowerCase()})){clearInterval(t);return}
  clearInterval(t);mark();if(!i.value.trim()){i.value=nm;i.dispatchEvent(new Event("input",{bubbles:true}))}b.click();said(nm)},400)}
function said(nm){var k=0,t=setInterval(function(){var L=d.getElementById("rmSeats");if(++k>25){clearInterval(t);return}if(!L||!/\(you\)/.test(L.textContent))return;clearInterval(t);putCss();
  var s=d.createElement("div");s.id="gnIn";s.setAttribute("role","status");s.style.cssText="position:fixed;left:50%;top:calc(62px + env(safe-area-inset-top));width:max-content;transform:translateX(-50%);z-index:99980;display:flex;gap:12px;align-items:center;max-width:calc(100vw - 24px);box-sizing:border-box;background:#1f1b17;color:#fff6e4;border-radius:99px;padding:8px 8px 8px 18px;font:700 16px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 8px 26px rgba(0,0,0,.5)";
  var x=d.createElement("span");x.textContent="✓ You're in as "+nm;s.appendChild(x);
  if(typeof NET==="object"&&NET&&NET.uid&&typeof ref==="function"){var b=d.createElement("button");b.type="button";b.textContent="Not you?";b.style.cssText="border:0;border-radius:99px;padding:11px 16px;background:#f4c24a;color:#2a1d0a;font:800 15px system-ui;cursor:pointer;white-space:nowrap";b.onclick=function(){s.remove();rename(nm)};s.appendChild(b)}
  d.body.appendChild(s);setTimeout(function(){s.remove()},9000)},300)}
function rename(old){var s=d.createElement("div");s.id="gnPut";s.innerHTML='<div class="p" role="dialog" aria-label="Your name"><h3>Who are you?</h3><input maxlength="16" autocomplete="off" aria-label="Your name" style="text-transform:none;letter-spacing:0;font-size:24px"><div class="m" role="status"></div><button class="y">Save</button><button class="g">Cancel</button></div>';d.body.appendChild(s);var i=s.querySelector("input");
 s.addEventListener("click",function(e){if(e.target===s||e.target.closest(".g"))s.remove()});["keydown","keyup","keypress"].forEach(function(n){s.addEventListener(n,function(e){e.stopPropagation();if(n==="keydown"&&e.key==="Enter")s.querySelector(".y").click()})});
 s.querySelector(".y").onclick=function(){var v=i.value.trim().slice(0,16);if(!v){s.querySelector(".m").textContent="Type your name.";return}
  try{if(!NET.seats[NET.uid]){s.remove();return}ref("g/"+NET.gid+"/seats/"+NET.uid+"/name").set(v).then(function(){s.remove()},function(){s.querySelector(".m").textContent="Couldn't save it. Try again."})}catch(e){s.remove()}};setTimeout(function(){i.focus()},60)}
if(q("g")){sit();link();if(mine())back();else{var g=q("g").toUpperCase();/* scanned the game's own code: remember the TV, so this phone comes back to the menu too */
 db(function(D){D.ref("online/tvroom/"+g).once("value").then(function(s){var v=s.val();if(!v||!/^[A-Z]{4}$/.test(v.c||"")||Date.now()-(v.t||0)>6*3600e3||mine())return;var k=["fbmock","peerhost","net"].filter(q).map(function(x){return"&"+x+"="+encodeURIComponent(q(x))}).join("");
  try{sessionStorage.setItem("gn_tv",JSON.stringify({c:v.c,r:"j",h:"",t:Date.now(),q:k}))}catch(e){}back()}).catch(function(){})})}}
else if(mine()&&!q("tvt"))back();
})();
