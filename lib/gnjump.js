/* gnjump v1 (Dec 29, 2026): upright phones. In the board games the page runs board, what to do, your things, then everyone else,
   two or three screens long. A small bar at the bottom jumps straight to each part and shows where you are. It only appears when the
   page is clearly longer than the screen, and never on iPads, computers, the TV or a phone held sideways.
   Per game: CFG[slug] = {off:1} | {css:""}. */
(function(){"use strict";try{
var W=window,d=document;if(W.__gnjump)return;W.__gnjump=1;var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"",$=function(i){return d.getElementById(i)};
var U="body.gnJu ",CFG={finalgirl:{off:1},magicalathlete:{off:1},clue:{off:1},rivercity:{off:1},
 railroadink:{css:U+".gnJa{display:flex;flex-direction:column}"+U+"#table{order:0}"+U+"#meBox{order:1;margin-top:6px}"+U+"#panel{order:2}"+U+"#status{order:3}"+U+"#meBox .me{padding:7px 10px}"+U+"#meBox .dice{margin:3px 0;gap:5px;flex-wrap:nowrap}"+U+"#meBox .die.sp{width:48px!important;height:48px!important;flex:0 1 48px}"},
 puertorico:{off:1},catan:{off:1},tokaido:{off:1},takenoko:{off:1},istanbul:{off:1},santorini:{off:1},kingdom:{off:1},concordia:{off:1},burgundy:{off:1},fivetribes:{off:1},heat:{off:1},spiceroad:{off:1},everdell:{off:1},waterdeep:{off:1},machikoro:{off:1},sheriff:{off:1},diamant:{off:1},cantstop:{off:1},hanamikoji:{off:1},schottentotten:{off:1},zooloretto:{off:1},colt:{off:1},rebirth:{off:1},railroadink:{off:1},azul:{off:1},kingdomino:{off:1},cartographers:{off:1},qwirkle:{off:1},blokus:{off:1},boop:{off:1},bomb:{off:1}},C=CFG[SG]||{};if(C.off)return;
function init(){var g=$("game"),T=$("table"),P=$("panel"),M=$("meBox"),O=$("opps");if(!g||!g.querySelector(".gridtv")||!T||!M||!O)return;
 var A=T.parentNode;A.classList.add("gnJa");var s=d.createElement("style");s.textContent="#gnJ{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 7px);z-index:7;display:none;gap:3px;padding:4px;border-radius:999px;background:rgba(14,18,28,.94);border:1px solid rgba(255,255,255,.22);box-shadow:0 5px 18px rgba(0,0,0,.5)}body.gnJu #gnJ{display:flex}#gnJ button{all:unset;box-sizing:border-box;min-height:38px;padding:0 15px;border-radius:999px;font:800 14px/38px system-ui,-apple-system,sans-serif;color:#d5dde8;cursor:pointer;text-align:center;white-space:nowrap;-webkit-tap-highlight-color:transparent}#gnJ button.on{background:#ffd75e;color:#221a05}#gnJ button:focus-visible{outline:3px solid #fff}body.gnJu #game{padding-bottom:62px}body.gnJu.gnUp #panel{bottom:calc(env(safe-area-inset-bottom,0px) + 62px)!important}"+(C.css||"");d.head.appendChild(s);
 var bar=d.createElement("nav");bar.id="gnJ";bar.setAttribute("aria-label","Jump to a part of the page");var L=[["Board",T],["You",M],["Others",O]];
 L.forEach(function(x){var b=d.createElement("button");b.type="button";b.textContent=x[0];b.onclick=function(){pin=x;go(x[1]);tick()};x[2]=b;bar.appendChild(b)});d.body.appendChild(bar);
 /* keep the pressed name lit until the page is moved by hand */var pin=null;["touchmove","wheel","keydown"].forEach(function(e){addEventListener(e,function(){pin=null},{passive:true})});
 function topH(){var t=g.querySelector(".top");if(!t)return 0;var r=t.getBoundingClientRect(),p=getComputedStyle(t).position;return p==="sticky"||p==="fixed"?r.height+Math.max(0,r.top>0&&r.top<60?r.top:0):0}
 function go(e){var y=e.getBoundingClientRect().top+scrollY-topH()-8;W.scrollTo({top:Math.max(0,y),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
 var live=function(e){return e.childElementCount>0&&e.getClientRects().length>0&&e.offsetHeight>8};
 function tick(){var w=innerWidth,h=innerHeight,b=d.body,typing=/INPUT|TEXTAREA/.test((d.activeElement||{}).tagName||""),up=w<=520&&h>w&&!g.classList.contains("hidden")&&!b.classList.contains("tv")&&!typing&&live(T)&&(live(M)||live(O))&&d.documentElement.scrollHeight-h>300;
  if(b.classList.contains("gnJu")!==up)b.classList.toggle("gnJu",up);if(!up)return;var mid=topH()+(h-topH())*.38,best=null,bd=1e9;
  L.forEach(function(x){var ok=live(x[1]);x[2].style.display=ok?"":"none";if(!ok)return;var r=x[1].getBoundingClientRect(),q=r.top<=mid&&r.bottom>=mid?0:Math.min(Math.abs(r.top-mid),Math.abs(r.bottom-mid));if(q<bd){bd=q;best=x}});
  if(scrollY+h>=d.documentElement.scrollHeight-4&&live(O))best=L[2];if(scrollY<6)best=L.slice().sort(function(p,q){return p[1].getBoundingClientRect().top-q[1].getBoundingClientRect().top}).filter(function(x){return live(x[1])})[0];
  if(pin&&live(pin[1]))best=pin;L.forEach(function(x){var on=x===best;if(x[2].classList.contains("on")!==on)x[2].classList.toggle("on",on)})}
 setInterval(tick,350);var t;addEventListener("scroll",function(){if(!t)t=setTimeout(function(){t=0;tick()},90)},{passive:true});addEventListener("resize",tick);tick()}
if(d.readyState==="complete")init();else W.addEventListener("load",init);
}catch(e){}})();
