/* gnkeys v1 (Dec 25, 2026): everything a TV remote can't do easily, on any page opened from the TV menu.
   1. An on-screen keypad for every text or number box (the TV's own keyboard covers the game).
   2. Drawing: click to put the pen down, move, click again to lift it. No holding.
   3. "Hold to peek" cards open and close with a click.
   4. "Pass the phone to…" covers in the older-style games say "look away" instead.
   Test anywhere with ?tvkeys=1. */
(function(){"use strict";try{
var W=window,d=document;if(W.__gnkeys)return;W.__gnkeys=1;
var on=/[?&]tvkeys=1/.test(location.search);try{on=on||!!sessionStorage.getItem("gn_from_tv")}catch(e){}
if(!on||/\/(tv|remote)\//.test(location.pathname)||innerWidth<800||innerWidth<innerHeight*1.25)return;
var $=function(i){return d.getElementById(i)},box=null,inp=null,find=null,arrows=false,closed=null,fresh=false;
var css=d.createElement("style");css.textContent=
"#gnKey{position:fixed;left:50%;bottom:8px;transform:translateX(-50%);z-index:99995;width:min(97vw,122vh);box-sizing:border-box;background:#151a2b;border:3px solid #ffd23f;border-radius:20px;padding:10px 12px 12px;box-shadow:0 14px 50px rgba(0,0,0,.7);font:800 clamp(17px,2.1vw,40px)/1 Nunito,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none}#gnKey.up{bottom:auto;top:8px}#gnKey.num{width:min(60vw,74vh)}"+
"#gnKey .tx{min-height:1.5em;display:flex;align-items:center;gap:10px;margin:0 4px 8px;background:#fff;color:#1b1f2e;border-radius:12px;padding:6px 14px;overflow:hidden;white-space:pre}#gnKey .tx i{font-style:normal;opacity:.45;font-weight:600}#gnKey .tx:after{content:'';width:3px;height:1.1em;background:#e5383b}"+
"#gnKey .lb{margin:2px 6px 8px;color:#ffd23f;font-size:.9em;line-height:1.2;text-align:center}#gnKey .k{display:grid;grid-template-columns:repeat(10,1fr);gap:6px}#gnKey.num .k{grid-template-columns:repeat(4,1fr)}#gnKey button{all:unset;box-sizing:border-box;text-align:center;cursor:pointer;background:#2c3450;border-radius:11px;padding:.5em 0;color:#fff;font:inherit}#gnKey button:hover,#gnKey button:focus{background:#ffd23f;color:#241804}#gnKey .w2{grid-column:span 2}#gnKey .w3{grid-column:span 3}#gnKey .w4{grid-column:span 4}#gnKey .ok{background:#1f9d55}"+
"#gnPenT{position:fixed;left:14px;bottom:12px;z-index:80;background:#ffd23f;color:#241804;font:800 clamp(15px,1.8vw,32px) Nunito,system-ui,sans-serif;padding:8px 20px;border-radius:99px;pointer-events:none;white-space:nowrap}#gnPenT.dn{background:#e5383b;color:#fff}";
css.textContent+=".cover:not(#cover) .small{font-size:clamp(20px,2.7vw,52px)!important;font-weight:800;opacity:1!important}.cover:not(#cover) .nm,.cover:not(#cover) .who{font-size:clamp(44px,7vw,130px)!important;line-height:1.1!important}.cover:not(#cover) p,.cover:not(#cover) .hint{font-size:clamp(16px,1.9vw,36px)!important}.cover:not(#cover) .btn{font-size:clamp(20px,2.3vw,44px)!important;padding:14px 30px!important;max-width:none!important;width:auto!important}";
d.head.appendChild(css);
function vis(e){if(!e||!e.isConnected||e.disabled||e.readOnly)return false;var r=e.getBoundingClientRect();return r.width>8&&r.height>8&&getComputedStyle(e).visibility!=="hidden"&&!e.closest(".hidden")}
function isBox(e){return !!e&&(e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&/^(text|number|search|tel|)$/.test(e.getAttribute("type")||""))}
function numeric(e){return e.type==="number"||/^(numeric|decimal)$/.test(e.dataset.gnim||e.getAttribute("inputmode")||"")}
/* games redraw while you type, so the box is looked up again each time */
function ref(e){if(e.id){var i=e.id;return function(){return $(i)}}var L=[].filter.call(d.querySelectorAll("input,textarea"),isBox),n=L.indexOf(e);return function(){return e.isConnected?e:[].filter.call(d.querySelectorAll("input,textarea"),isBox)[n]}}
function open(e){if(box&&inp===e)return;close();inp=e;fresh=true;find=ref(e);if(!e.dataset.gnim)e.dataset.gnim=e.getAttribute("inputmode")||"text";e.setAttribute("inputmode","none");
 var N=numeric(e),K=N?["1","2","3","⌫","4","5","6","−","7","8","9",".","0:2","OK:2"]:"q w e r t y u i o p a s d f g h j k l ⌫ z x c v b n m ' - , 1 2 3 4 5 6 7 8 9 0 Clear:2 Space:4 .:1 !:1 OK:2".split(" ");
 box=d.createElement("div");box.id="gnKey";if(N)box.className="num";box.setAttribute("role","group");box.setAttribute("aria-label","On-screen keyboard");
 box.innerHTML='<div class="tx"></div><div class="k">'+K.map(function(k){var p=k.length>1?k.split(":"):[k],w=p[1]&&p[1]!=="1"?" w"+p[1]:"";return'<button type="button" class="'+(p[0]==="OK"?"ok":"")+w+'" data-k="'+(p[0]==="'"?"&#39;":p[0])+'">'+(p[0].length===1&&/[a-z]/.test(p[0])?p[0].toUpperCase():p[0]==="OK"?"✔ Done":p[0])+"</button>"}).join("")+"</div>";
 var lb=[e.labels&&e.labels[0],e.previousElementSibling,e.parentNode&&e.parentNode.previousElementSibling].map(function(x){return x&&!x.querySelector("input,textarea,button")?(x.textContent||"").trim():""}).filter(function(x){return x&&x.length<70&&/[a-z]{2}/i.test(x)})[0];if(lb){var l=d.createElement("div");l.className="lb";l.textContent=lb;box.insertBefore(l,box.firstChild)}
 
 box.addEventListener("mousedown",function(v){v.preventDefault()});box.addEventListener("pointerdown",function(v){v.stopPropagation()});
 box.addEventListener("click",function(v){v.stopPropagation();var b=v.target.closest("[data-k]");if(b)press(b.dataset.k)});
 d.body.appendChild(box);show();var r=e.getBoundingClientRect(),h=box.offsetHeight+10;if(r.bottom>innerHeight-h&&h-r.top<r.bottom-(innerHeight-h))box.classList.add("up");if(arrows)box.querySelector("button").focus()}
function close(){if(box)box.remove();box=null;inp=null}
function show(){var e=find&&find();if(!box||!e)return;var t=box.querySelector(".tx");t.textContent="";if(e.value)t.textContent=e.value.slice(-34);else{var i=d.createElement("i");i.textContent=e.placeholder||(numeric(e)?"Pick a number":"Type here");t.appendChild(i)}}
function set(e,v){var P=e.tagName==="TEXTAREA"?HTMLTextAreaElement:HTMLInputElement,m=e.maxLength;if(m>0&&v.length>m&&v.length>e.value.length)return;Object.getOwnPropertyDescriptor(P.prototype,"value").set.call(e,v);e.dispatchEvent(new Event("input",{bubbles:true}))}
function press(k){var e=find&&find();if(!e){close();return}var v=e.value;
 if(k==="OK"){done(e);return}
 if(fresh&&(W.GNDEF?GNDEF(v):/^(Player|Team|Guest|Person) ?\d+$/i.test(v))&&k!=="Space")v="";fresh=false;
 if(k==="⌫")v=v.slice(0,-1);else if(k==="Clear")v="";else if(k==="Space")v+=" ";else if(k==="−")v=v.charAt(0)==="-"?v.slice(1):"-"+v;
 else v+=(!v||/ $/.test(v)&&/words/.test(e.autocapitalize||""))&&e.autocapitalize!=="off"?k.toUpperCase():k;
 set(e,v);show()}
/* Done: closes the keypad and lets the game's own button send it */
function done(e){closed=e;close();e.dispatchEvent(new Event("change",{bubbles:true}));if(e.value.trim()&&e.enterKeyHint==="done")e.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true,cancelable:true}));try{e.blur()}catch(x){}}
var down=0;["pointerdown","mousedown"].forEach(function(n){W.addEventListener(n,function(){down=Date.now()},true)});["click","keydown"].forEach(function(n){W.addEventListener(n,function(){down=0},true)});
/* a press on the box opens the keypad when it is let go: opening earlier would put a key under the pointer */
d.addEventListener("focusin",function(v){if(Date.now()-down<900)return;if(isBox(v.target)&&!(box&&find&&find()===v.target)){if(v.target===closed&&Date.now()-lastC>400){return}open(v.target)}});
var lastC=0;
W.addEventListener("click",function(v){lastC=Date.now();if(isBox(v.target)){closed=null;open(v.target)}else if(box&&!box.contains(v.target)){var e=find&&find();closed=e;close()}},true);
W.addEventListener("keydown",function(v){var D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key];if(D)arrows=true;if(!box)return;var c=d.activeElement,inB=box.contains(c);
 if(v.key==="Escape"){v.preventDefault();v.stopImmediatePropagation();closed=find();close();return}
 if(D){v.preventDefault();v.stopImmediatePropagation();var L=[].slice.call(box.querySelectorAll("button"));if(!inB){L[0].focus();return}var r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,best=null,bd=1e9;L.forEach(function(b){if(b===c)return;var q=b.getBoundingClientRect(),dx=q.left+q.width/2-x,dy=q.top+q.height/2-y,m=dx*D[0]+dy*D[1];if(m<8)return;var s=m+Math.abs(dx*D[1]+dy*D[0])*2.4;if(s<bd){bd=s;best=b}});if(best)best.focus();return}
 if(inB){v.stopImmediatePropagation();if(v.key.length===1&&v.key!==" "){v.preventDefault();press(v.key)}else if(v.key==="Backspace"){v.preventDefault();press("⌫")}}},true);
d.addEventListener("input",function(){if(box)show()});
/* ---- the pen ---- */
var pen=null;
function pad(e){var t=e.target&&e.target.closest?e.target.closest("#pad"):null;return t}
function stop(v){v.preventDefault();v.stopImmediatePropagation()}
W.addEventListener("pointerdown",function(v){if(!v.isTrusted)return;var p=pad(v);if(!pen)return;if(p){var o={bubbles:true,clientX:v.clientX,clientY:v.clientY,pointerId:v.pointerId,isPrimary:true};stop(v);var q=pen;pen="up";p.dispatchEvent(new PointerEvent("pointermove",o));p.dispatchEvent(new PointerEvent("pointerup",o));pen=null;skip=Date.now();tip()}else{pen=null}},true);
var skip=0;
["pointerup","pointercancel"].forEach(function(n){W.addEventListener(n,function(v){if(!v.isTrusted)return;var p=pad(v);if(!p)return;if(Date.now()-skip<700){skip=0;stop(v);return}if(!pen){pen="down";stop(v);try{p.releasePointerCapture(v.pointerId)}catch(e){}tip()}},true)});
function tip(){var p=$("pad"),t=$("gnPenT");if(!vis(p)){if(t)t.remove();pen=null;return}if(!t){t=d.createElement("div");t.id="gnPenT";d.body.appendChild(t)}var s=pen==="down"?"✏️ Drawing: click where the line ends":"✏️ Click where a line starts";if(t.textContent!==s)t.textContent=s;t.classList.toggle("dn",pen==="down")}
/* ---- every half second ---- */
function swap(){[].forEach.call(d.querySelectorAll(".cover .small,.cover .hint,.cover p"),function(e){if(e.children.length)return;var t=e.textContent,n=t.replace(/^Signal: pass the phone to$/i,"Everyone else, look away! Signal from").replace(/^(Pass|Hand) the phone(?: to)?$/i,"Everyone else, look away! It's time for").replace(/look away! Pass the phone to/i,"look away! Next up:").replace(/Pass the phone to/i,"Everyone else, look away! Next up:");if(n!==t)e.textContent=n});[].forEach.call(d.querySelectorAll("#app p,#app .hint"),function(e){if(!e.children.length&&/^Pass the phone so everyone can privately/.test(e.textContent))e.textContent="One team at a time, peek at your cards and remember them while everyone else looks away."})}
function tick(){
 if(box){var e=find&&find();if(!vis(e))close();else if(e!==inp){inp=e;if(!e.dataset.gnim)e.dataset.gnim=e.getAttribute("inputmode")||"text";e.setAttribute("inputmode","none")}}
 else if(!d.querySelector("#cover:not(.hidden),.sheet:not(.hidden),#gnQk")){var L=[].filter.call(d.querySelectorAll("#panel input,#panel textarea"),function(x){return isBox(x)&&vis(x)});if(L.length===1&&!L[0].value&&[].filter.call(d.querySelectorAll("#panel button"),vis).length<3&&!/^or type/i.test(L[0].placeholder)&&!(closed&&(closed===L[0]||closed.id&&closed.id===L[0].id)))open(L[0]);if(!L.length)closed=null}
 var k=$("pk");if(k&&!k.__tv){k.__tv=1;k.onpointerup=k.onpointerleave=k.onpointercancel=null;k.onpointerdown=function(v){v.preventDefault();k.classList.toggle("show")}}
 tip();swap()}
setInterval(tick,450);tick();
}catch(e){}})();
