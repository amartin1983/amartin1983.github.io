/* gncover v1 (Dec 30, 2026): a page stays covered until its final look has settled, so nobody sees the older look underneath being repainted.
   Loaded first thing in every page's head. Only the page's own background shows meanwhile, and three dots if it takes a while.
   It lifts when the page is parsed, every add-on script it asked for has arrived, the fonts are in, and nothing big has moved for a moment.
   It always lifts by itself (3.5 s after the page is parsed, 7 s at most), so it can never get stuck.
   A page that builds itself from something it fetches can say GNCV.hold() and later GNCV.done(). Test: ?nocover=1 turns it off. */
(function(){"use strict";var W=window,d=document,h=d.documentElement;if(W.GNCV)return;var held=0,on=1,wait=0,parsed=0,last="",same=0,t0=Date.now(),mo=null,iv=0;
W.GNCV={hold:function(){held++},done:function(){held=Math.max(0,held-1)},lift:lift,on:function(){return !!on}};
if(/[?&]nocover=1/.test(location.search)){on=0;return}
var s=d.createElement("style");s.id="gncvC";s.textContent="html.gncv{overflow:hidden}html.gncv body{opacity:0!important}html.gncv::after{content:'';position:fixed;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#ffd23f;box-shadow:-24px 0 #ffd23f,24px 0 #ffd23f;opacity:0;animation:gncvA 1s .9s ease-in-out infinite alternate}@keyframes gncvA{from{opacity:.15;transform:scale(.8)}to{opacity:.95;transform:none}}html.gncvo body{animation:gncvB .16s}@keyframes gncvB{from{opacity:0}}";
(d.head||h).appendChild(s);h.classList.add("gncv");
function lift(){if(!on)return;on=0;clearInterval(iv);if(mo)mo.disconnect();W.removeEventListener("click",eat,true);h.classList.add("gncvo");h.classList.remove("gncv");setTimeout(function(){h.classList.remove("gncvo")},260);try{W.dispatchEvent(new Event("gncover"))}catch(e){}}
function eat(e){if(e.isTrusted&&!d.getElementById("gnCur")){e.preventDefault();e.stopPropagation()}}W.addEventListener("click",eat,true);
/* add-on scripts and styles the page asks for as it goes (our own files only) */
function add(n){if(n.nodeType!==1||n.__cv)return;var u=n.tagName==="SCRIPT"?n.src:n.tagName==="LINK"&&/stylesheet/i.test(n.rel)?n.href:"";if(!u||u.indexOf(location.origin)!==0||/peerjs|qrcode|gnlog/.test(u))return;if(!parsed&&n.tagName==="SCRIPT"&&!n.async&&n.parentNode!==d.head)return;n.__cv=1;wait++;var z=function(){if(n.__cv===1){n.__cv=2;setTimeout(function(){wait--},0)}};n.addEventListener("load",z);n.addEventListener("error",z);if(!parsed)d.addEventListener("DOMContentLoaded",function(){if(!n.async)z()})}
try{mo=new MutationObserver(function(L){L.forEach(function(m){m.addedNodes.forEach(add)})});mo.observe(h,{childList:true,subtree:true})}catch(e){}
d.addEventListener("DOMContentLoaded",function(){parsed=Date.now()});
function look(){var o="",w=innerWidth,H=innerHeight,i,j,e,r;for(i=1;i<4;i++)for(j=1;j<6;j++){e=d.elementFromPoint(w*i/4,H*j/6);if(!e){o+="-";continue}r=e.getBoundingClientRect();o+=e.tagName+e.id+(r.left>>2)+","+(r.top>>2)+","+(r.width>>2)+","+(r.height>>2)+";"}return o+(d.body?d.body.className:"")}
iv=setInterval(function(){try{var n=Date.now();if(n-t0>7000||parsed&&n-parsed>(held?1800:3500))return lift();if(!parsed||held||wait>0||n-parsed<120)return;if(d.fonts&&d.fonts.status==="loading"&&n-parsed<1500)return;var k=look();if(k===last){if(++same>=3)lift()}else{last=k;same=0}}catch(e){lift()}},50);
W.addEventListener("pageshow",function(e){if(e.persisted)lift()})})();
