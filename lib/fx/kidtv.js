/* Little kids games on the TV (Dec 24, 2026): the TV shows the game, any phone can tap for it.
   TV   (?x=1 from the TV shelf, or any page opened in a TV tab): draws a small QR code, sends the four kit panels to online/kids/<CODE>/b.
   Phone (?kp=CODE): same page, but it shows the TV's panels and sends taps back (online/kids/<CODE>/taps). Nothing runs on the phone itself.
   Hidden-hand games (Go Fish, Old Maid) and Animal Upon Animal are left out on purpose. */
(function(){"use strict";var d=document,W=window,Q=new URLSearchParams(location.search),SEG=location.pathname.split("/").filter(Boolean).slice(-1)[0]||"";
if(W.__kidtv||!/^(firstorchard|memory|chickens|squirrel|hootowl|spotmatch|outfoxed|dragomino|snakes|snailrace|woozle|cascadiajr|toppcake)$/.test(SEG))return;W.__kidtv=1;
if(!/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname))return;
var PHONE=(Q.get("kp")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),IDS=["kStart","kGame","kEnd","kSheet"],mock=Q.get("fbmock");
function from(){try{var v=JSON.parse(sessionStorage.getItem("gn_from_tv")||"null");return v&&v.c?v:null}catch(e){return null}}
var TV=!PHONE&&innerWidth>=900&&innerWidth>innerHeight*1.45&&(Q.get("x")==="1"||Q.get("tv")==="1"||Q.get("kc")||from());
if(!PHONE&&!TV)return;
var CFG={apiKey:"AIzaSyDnpQSau4WYf-v8MO2MwZxY0MtEkaqe0-s",authDomain:"nb-game-night.firebaseapp.com",databaseURL:"https://nb-game-night-default-rtdb.firebaseio.com",projectId:"nb-game-night",storageBucket:"nb-game-night.firebasestorage.app",messagingSenderId:"945812072823",appId:"1:945812072823:web:cbd8adb267291cbc9a9972"};
function load(s){return new Promise(function(r,j){var e=d.createElement("script");e.src=s;e.onload=r;e.onerror=function(){j(new Error("load "+s))};d.head.appendChild(e)})}
/* the menu script on every page may be loading Firebase too: give it a moment first so it is only loaded once */
async function fb(){for(var i=0;i<12&&!(W.firebase&&W.firebase.auth&&W.firebase.database);i++)await new Promise(function(r){setTimeout(r,125)});
 if(!(W.firebase&&W.firebase.auth&&W.firebase.database)){if(mock)await load(mock);else for(var x of["app","auth","database"])await load("https://www.gstatic.com/firebasejs/10.12.2/firebase-"+x+"-compat.js")}
 var F=W.firebase;if(!F.apps.length)F.initializeApp(CFG);var a=F.auth();await new Promise(function(r){try{var u=a.onAuthStateChanged(function(){u();r()})}catch(e){r()}});if(!a.currentUser)await a.signInAnonymously();return{uid:a.currentUser.uid,db:F.database()}}
var PX=false;/* since Dec 25: lib/gnkids.js scales every game itself *//* these place pieces by pixels: phones use the TV's board size, scaled down */
function $(i){return d.getElementById(i)}
function css(t){var s=d.createElement("style");s.textContent=t;d.head.appendChild(s)}
function ready(f){if(d.readyState==="complete")setTimeout(f,150);else W.addEventListener("load",function(){setTimeout(f,150)})}
var sigOf=function(e){return e.tagName+"|"+(e.id||"")+"|"+(e.textContent||"").replace(/\s+/g,"").slice(0,24)};

/* ---------- TV ---------- */
if(TV){var KEY="gn_kidtv",code=(Q.get("kc")||"").toUpperCase();if(!/^[A-Z]{4}$/.test(code)){var fr=from();code=fr&&/^[A-Z]{4}$/.test(fr.c)?fr.c:"";if(!code)try{code=sessionStorage.getItem(KEY)||""}catch(e){}
  if(!/^[A-Z]{4}$/.test(code)){code="";for(var i=0;i<4;i++)code+="ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random()*24)]}}
 try{sessionStorage.setItem(KEY,code)}catch(e){}
 var join=location.origin+location.pathname+"?kp="+code+(mock?"&fbmock="+encodeURIComponent(mock):"");
 W.GN_JOIN=function(){return join};
 var last={},ref=null,tm=0,sentAt=0;
 function panel(id){var e=$(id);if(!e)return{h:1,c:""};if(e.hidden)return{h:1,c:""};var c=e.cloneNode(true);
  c.querySelectorAll("#gnc").forEach(function(x){x.remove()});c.querySelectorAll(".khome,#kS2,#kSnd").forEach(function(x){x.setAttribute("data-x","1")});
  c.querySelectorAll("*").forEach(function(x){if(x.classList&&/gnTS/.test(x.className)){x.className=String(x.className).replace(/\s*gnTS\w*/g,"").trim();["left","top","width","zoom","font-size","--tsl","--tsc","--tsz"].forEach(function(k){x.style.removeProperty(k)})}x.style&&x.style.removeProperty("content-visibility")});
  var o={h:0,c:c.innerHTML};if(id==="kGame"&&PX&&$("kBoard")){var kb=$("kBoard"),mw=0;kb.querySelectorAll(":scope>*>*").forEach(function(x){mw=Math.max(mw,x.offsetWidth)});o.w=Math.min(kb.offsetWidth,(mw||900)+24)}return o}
 function send(){tm=0;if(!ref)return;var up={},n=0;IDS.forEach(function(id){var p=panel(id),k=JSON.stringify(p);if(k!==last[id]){last[id]=k;up["b/"+id]=p;n++}});if(n){sentAt=Date.now();ref.update(up).catch(function(){last={}})}}
 function soon(){if(tm||!ref)return;tm=setTimeout(send,Math.max(40,160-(Date.now()-sentAt)))}
 function all(){last={};ref.child("g").set({s:SEG,t:Date.now()});send()}
 var seen={};
 function tap(v){var e=$(v.r);if(!e||e.hidden)return;var p=v.p||[];for(var i=0;i<p.length;i++){e=e.children[p[i]];if(!e)return}if(sigOf(e)!==v.s)return;
  if(e.closest("#gnc,.khome"))return;var r=e.getBoundingClientRect();e.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,view:W,clientX:r.left+r.width/2,clientY:r.top+r.height/2}))}
 var here=0;
 function badge(){var b=$("kidtvB");if(!b){b=d.createElement("div");b.id="kidtvB";d.body.appendChild(b)}
  if(here){b.className="s";b.textContent="📱 "+here+(here>1?" phones":" phone");return}
  if(b.className==="q")return;b.className="q";b.innerHTML="";var im=new Image();im.alt="QR code for phones";
  var mk=function(){try{var q=W.qrcode(0,"M");q.addData(join);q.make();im.src=q.createDataURL(6,12);b.appendChild(im);b.insertAdjacentHTML("beforeend","<span>Scan to play<br>on a phone</span>")}catch(e){b.remove()}};
  if(W.qrcode)mk();else load("../lib/qrcode.js").then(mk,function(){b.remove()})}
 css("#kidtvB{position:fixed;right:12px;bottom:12px;z-index:40;background:#fff;color:#2b2320;border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,.25);font:800 15px/1.2 system-ui,sans-serif;text-align:center;pointer-events:none}#kidtvB.q{padding:7px 7px 9px}#kidtvB img{display:block;width:124px;height:124px;margin:0 auto 4px;image-rendering:pixelated}#kidtvB.s{padding:8px 13px}body:has(#kEnd:not([hidden])) #kidtvB.q,body:has(#kSheet:not([hidden])) #kidtvB.q{display:none}#gnnTV{display:none!important}");
 /* one person per phone (Dec 24, 2026): with 2 or more phones, computer seats turn into people. Tapping 🤖/🧒 yourself switches this off. */
 var manual=false,mine=false,conv=0,openS=function(){var e=$("kStart");return e&&!e.hidden};
 d.addEventListener("click",function(e){if(!mine&&e.target.closest&&e.target.closest("#kStart [data-bot],#kDel"))manual=true},true);
 function hit(q){var e=d.querySelector(q);if(!e)return false;mine=true;try{e.click()}finally{mine=false}return true}
 function people(){return d.querySelectorAll("#kStart .kseat").length-d.querySelectorAll("#kStart .kbtog.on").length}
 function seats(){if(manual||here<2||!openS())return;for(var i=0;i<12&&people()<here;i++){if(!hit("#kStart .kbtog.on")&&!hit("#kAdd"))break}}
 /* a phone that joins after the game started takes over a computer player when its turn comes */
 function late(){var KIT;try{KIT=K}catch(e){return}if(!KIT||!KIT.turn)return;var o=KIT.turn,seen=new WeakSet();KIT.turn=function(p){try{if(p&&p.bot&&!manual&&here>people()+conv&&!seen.has(p)){seen.add(p);p.bot=false;conv++}}catch(e){}return o.apply(this,arguments)}}
 late();new MutationObserver(function(){if(openS()){conv=0;setTimeout(seats,0)}}).observe(d.documentElement,{attributes:true,subtree:true,attributeFilter:["hidden"]});
 ready(async function(){var f;try{f=await fb()}catch(e){return}
  ref=f.db.ref("online/kids/"+code);await ref.set({g:{s:SEG,t:Date.now()}});ref.onDisconnect().remove();
  var up=false;f.db.ref(".info/connected").on("value",function(s){if(s.val()){if(up){ref.onDisconnect().remove();all()}up=true}});
  all();new MutationObserver(soon).observe(d.body,{childList:true,subtree:true,attributes:true,characterData:true});
  ref.child("taps").on("value",function(s){var v=s.val()||{};Object.keys(v).sort().forEach(function(k){if(seen[k])return;seen[k]=1;try{tap(v[k])}catch(e){}ref.child("taps/"+k).remove()})});
  ref.child("here").on("value",function(s){here=Object.keys(s.val()||{}).length;badge();seats();ref.child("n").set(here)});badge();
  /* back to the TV menu: tell the phones first */
  W.__gnTvTell=function(){return ref.child("bye").set(Date.now())}});
 return}

/* ---------- phone ---------- */
css("#gnLay,.kidX [data-x]{display:none!important}#kidW{position:fixed;inset:0;z-index:200;background:var(--bg,#fff6e8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px;font:800 22px/1.35 system-ui,sans-serif;color:#3b2f2a}#kidW a{padding:14px 22px;border-radius:20px;background:var(--ac,#ff7043);color:#fff;text-decoration:none}#kidW[hidden]{display:none}.kidP{outline:4px solid var(--ac2,#ffd54f);border-radius:14px}#kidT{white-space:nowrap;position:fixed;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:45;background:rgba(0,0,0,.6);color:#fff;border-radius:99px;padding:7px 14px;font:700 13px/1 system-ui,sans-serif;pointer-events:none}body.kidX .gnta>*{filter:none!important}body.kidX .gnta{background-image:none!important;padding:0!important;box-shadow:none!important}");
function wait(t,btn){var w=$("kidW");if(!w){w=d.createElement("div");w.id="kidW";d.body.appendChild(w)}w.hidden=!t;w.innerHTML=t?"<div>"+t+"</div>"+(btn||""):""}
/* change only what changed, so spinners, cards and dice still animate */
function same(a,b){return a.nodeType===b.nodeType&&a.nodeName===b.nodeName&&(a.id||"")===(b.id||"")}
function morph(a,b){var A=a.childNodes,B=b.childNodes,i=0;for(;i<B.length;i++){var x=A[i],y=B[i];if(!x)a.appendChild(d.importNode(y,true));else if(!same(x,y))a.replaceChild(d.importNode(y,true),x);
  else if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue}
  else{[].slice.call(x.attributes).forEach(function(t){if(!y.hasAttribute(t.name))x.removeAttribute(t.name)});[].forEach.call(y.attributes,function(t){if(x.getAttribute(t.name)!==t.value)x.setAttribute(t.name,t.value)});morph(x,y)}}
 while(a.childNodes.length>B.length)a.removeChild(a.lastChild)}
/* the TV's panels are our own page's markup, but they come over the network: keep only plain drawing tags */
function clean(h){var t=new DOMParser().parseFromString("<body>"+h,"text/html").body;t.querySelectorAll("script,iframe,object,embed,link,meta,form,base,style").forEach(function(e){e.remove()});
 t.querySelectorAll("*").forEach(function(e){[].slice.call(e.attributes).forEach(function(a){if(/^on/i.test(a.name)||/^\s*(javascript|data:text)/i.test(a.value))e.removeAttribute(a.name)});if(e.tagName==="A")e.removeAttribute("href")});return t}
ready(async function(){d.body.classList.add("kidX");wait("Connecting to the TV…");
 var f,ref,got=0,bye=0,gone=0;try{f=await fb()}catch(e){wait("Can't reach the internet. Check your Wi-Fi, then reload.");return}
 ref=f.db.ref("online/kids/"+PHONE);
 function back(){if(bye)return;bye=1;wait("The TV is going back to the game menu…");setTimeout(function(){location.href="../remote/?c="+PHONE+(mock?"&fbmock="+encodeURIComponent(mock):"")},900)}
 var h=ref.child("here/"+f.uid),on=function(){h.set(Date.now());h.onDisconnect().remove()};
 f.db.ref(".info/connected").on("value",function(s){if(s.val()&&got)on()});
 var pend={};function fit(w){var b=$("kBoard");if(!b)return;var z=Math.min(1,innerWidth/w);b.style.maxWidth="none";b.style.width=w+"px";b.style.flex="none";b.style.margin="0";b.style.zoom=z}
 function show(id){var v=pend[id],e=$(id);if(!e||!v)return;if(e.hidden!==!!v.h)e.hidden=!!v.h;if(!v.h){var m=e.querySelector("#gnc");if(m)m.remove();morph(e,clean(v.c));if(m){var bar=e.querySelector("#kBar");if(bar)bar.appendChild(m);else d.body.appendChild(m)}if(v.w)fit(v.w)}}
 IDS.forEach(function(id){ref.child("b/"+id).on("value",function(s){var v=s.val();if(!v||bye)return;pend[id]=v;if(!got){got=1;on();wait("");var t=d.createElement("div");t.id="kidT";t.textContent="✅ You're in! Tap here, watch the TV";d.body.appendChild(t);setTimeout(function(){t.remove()},5000)}show(id)})});
 var nT=0;ref.child("n").on("value",function(s){var n=+s.val()||0;if(n>1&&n!==nT&&got){var o=$("kidT");if(o)o.remove();var t=d.createElement("div");t.id="kidT";t.textContent="📱 "+n+" phones are in. Each person gets a seat.";d.body.appendChild(t);setTimeout(function(){t.remove()},6000)}nT=n});
 ref.child("bye").on("value",function(s){if(s.val()&&got)back()});
 ref.child("g").on("value",function(s){var v=s.val();clearTimeout(gone);if(!v){gone=setTimeout(function(){if(!bye)wait(got?"The game on the TV has closed.":"This game isn't open on the TV any more.",'<a href="../remote/?c='+PHONE+'">Back to the TV menu</a>')},got?7000:12000);return}if(got)wait("");
  if(v.s!==SEG&&/^[a-z]+$/.test(v.s)){location.replace("../"+v.s+"/?kp="+PHONE+(mock?"&fbmock="+encodeURIComponent(mock):""))}});
 /* taps go to the TV, never to this page */
 d.addEventListener("click",function(e){var r=e.target.closest&&e.target.closest("#kStart,#kGame,#kEnd,#kSheet");if(!r||e.target.closest("#gnc,#gncS"))return;e.preventDefault();e.stopImmediatePropagation();if(!got||bye)return;
  var x=e.target,p=[];while(x!==r){var q=x.parentElement;p.unshift([].indexOf.call(q.children,x));x=q}
  ref.child("taps").push({r:r.id,p:p,s:sigOf(e.target)});try{navigator.vibrate&&navigator.vibrate(12)}catch(z){}
  var g=e.target.closest("button,.kglow,.mmc")||e.target;if(g!==r){g.classList.add("kidP");setTimeout(function(){g.classList.remove("kidP")},260)}},true)});
})();
