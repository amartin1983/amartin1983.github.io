/* gnside v1 (Dec 29, 2026): phones held sideways. Every shared-layout game used to be one long upright page there, so you saw half a board and
   had to scroll to find your cards or the button to press. Now the board stays put on the left, as big as the screen allows, and what to do,
   your cards, the other players and the story sit on the right. Only the right side ever scrolls, and what to do comes first.
   All CSS on #game .gridtv plus one measured size for the board. Nothing in the page is moved. Never on for iPads, computers or the TV.
   Per game: CFG[slug] = {off:1} | {max: widest share of the screen for the board} | {css:""}. */
(function(){"use strict";try{
var W=window,d=document;if(W.__gnside)return;W.__gnside=1;var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"",$=function(i){return d.getElementById(i)};
var CFG={colt:{max:.64},magicalathlete:{off:1},finalgirl:{off:1}},C=CFG[SG]||{};if(C.off)return;
function vw(){return d.documentElement.clientWidth||innerWidth}function vh(){return W.visualViewport&&W.visualViewport.scale===1?Math.round(W.visualViewport.height):innerHeight}
function on(){var w=vw(),h=vh(),g=$("game");return h<=500&&w>=540&&w>h*1.35&&w<=1000&&matchMedia("(pointer:coarse)").matches&&g&&!g.classList.contains("hidden")&&!d.body.classList.contains("tv")}
function init(){var g=$("game"),grid=g&&g.querySelector(".gridtv"),top=g&&g.querySelector(".top"),T=$("table"),P=$("panel");if(!grid||!top||!T||!P||T.parentNode.parentNode!==grid)return;
var A=T.parentNode,b="body.gnSd ",s=d.createElement("style");s.textContent=
"body.gnSd{overflow:hidden!important}"+b+"#app,"+b+".wrap{max-width:none!important;padding:0!important;margin:0!important;zoom:1!important;width:auto!important}"+
b+"#game{position:fixed;inset:0;display:flex;flex-direction:column;margin:0;padding:0;box-sizing:border-box;z-index:1}"+b+"#game.hidden{display:none!important}"+
b+"#game>.top{position:relative!important;top:0!important;flex:none;height:38px;min-height:0;margin:0!important;padding:0 calc(env(safe-area-inset-right,0px) + 8px) 0 calc(env(safe-area-inset-left,0px) + 8px)!important;box-sizing:border-box;border-radius:0;max-width:none!important;width:auto!important}"+b+"#game>.top>b{font-size:17px!important}"+b+"#game>.top button{min-height:0!important;height:32px!important;width:auto;min-width:32px;padding:0 9px!important;margin-top:0!important;margin-bottom:0!important}"+
b+"#gBanner{position:fixed;left:50%;top:44px;transform:translateX(-50%);z-index:6;max-width:70vw}"+
b+"#game .gridtv{flex:1 1 0;min-height:0;display:block!important;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;box-sizing:border-box;margin:0!important;max-width:none!important;zoom:1!important;padding:6px calc(env(safe-area-inset-right,0px)*.7 + 8px) calc(env(safe-area-inset-bottom,0px)*.6 + 8px) calc(env(safe-area-inset-left,0px)*.8 + var(--gnsw,0px) + 8px)!important}"+
b+".gnSa{display:flex!important;flex-direction:column;gap:7px;margin:0 0 7px!important;min-width:0}"+b+".gnSa>*{min-width:0;margin:0!important}"+
b+".gnSa>#table{position:fixed!important;left:calc(env(safe-area-inset-left,0px)*.8 + 8px);top:44px;box-sizing:border-box;max-width:none!important;max-height:none!important;transform-origin:0 0;z-index:1}"+
b+"#status{order:1;font-size:13px;line-height:1.25;text-align:left}"+b+"#status:empty,"+b+"#panel:empty,"+b+"#meBox:empty{display:none!important}"+b+"#panel{order:0;position:static!important}"+b+"#panel .panel,"+b+"#panel .card{margin:0 0 6px!important;padding:8px 10px}"+b+"#panel h2,"+b+"#panel h3{font-size:16px!important;margin:0 0 3px!important}"+b+"#panel .btn{padding-top:9px;padding-bottom:9px;margin-top:4px;margin-bottom:4px;min-height:38px}"+b+"#meBox{order:2}"+(C.css||"");
d.head.appendChild(s);A.classList.add("gnSa");
var key="",busy=0;
function off(){if(!d.body.classList.contains("gnSd"))return;d.body.classList.remove("gnSd");key="";T.style.removeProperty("width");T.style.removeProperty("zoom");T.style.removeProperty("top");T.style.removeProperty("left");grid.style.removeProperty("--gnsw");W.dispatchEvent(new Event("resize"))}
/* the real size of what's on the table, also when it sticks out of its frame or sits in a strip that scrolls sideways */
function span(c){var t=T.getBoundingClientRect(),w=c,h=T.offsetHeight||1;[].forEach.call(T.querySelectorAll(":scope > *,:scope > * > *,:scope > * > * > *"),function(e){if(e.ownerSVGElement)return;var s=getComputedStyle(e);if(s.position==="fixed"||s.display==="none"||s.visibility==="hidden")return;var r=e.getBoundingClientRect();if(!r.width)return;var x=/auto|scroll/.test(s.overflowX)||s.overflowX==="hidden"&&e.scrollWidth<r.width*1.2?Math.max(r.width,e.scrollWidth+(s.overflowX==="hidden"&&e.scrollWidth>e.clientWidth+1?6:0)):r.width,y=/auto|scroll/.test(s.overflowY)?e.scrollHeight:r.height;if(s.position==="absolute"&&s.pointerEvents==="none")return;w=Math.max(w,r.left-t.left+x);h=Math.max(h,r.top-t.top+y)});return[Math.round(w),Math.round(h)]}
function fit(){if(busy)return;if(!on()){off();return}busy=1;try{
 var fresh=!d.body.classList.contains("gnSd");if(fresh){d.body.classList.add("gnSd");grid.scrollTop=0}
 var w=vw(),h=vh(),r=T.getBoundingClientRect(),has=T.childElementCount&&getComputedStyle(T).display!=="none";
 var k=[w,h,has,T.innerHTML.length>>5,Math.round(r.width),Math.round(r.height),P.childElementCount?1:0].join();if(k===key&&!fresh){busy=0;return}
 if(!has){grid.style.setProperty("--gnsw","0px");key=k;busy=0;return}
 var H=h-52,X=w*(C.max||.56),best=null;[340,400,470,560,680,820].forEach(function(c){T.style.setProperty("zoom","1");T.style.setProperty("width",c+"px","important");var X2=span(c),q=X2[1],cw=X2[0],z=Math.min(1.35,H/q,X/cw);
  /* biggest pieces win; when it is close, prefer the one that uses the space */var v=z*(cw*z)*(q*z);if(!best||v>best.v*1.02&&z>best.z*.86||z>best.z*1.16)best={c:c,z:z,v:v,w:cw*z}});
 T.style.setProperty("width",best.c+"px","important");T.style.setProperty("zoom",best.z.toFixed(3));T.style.setProperty("top",(44/best.z).toFixed(1)+"px","important");T.style.setProperty("left","calc((env(safe-area-inset-left,0px)*.8 + 8px)/"+best.z.toFixed(3)+")","important");T.style.setProperty("width",(best.w/best.z).toFixed(0)+"px","important");grid.style.setProperty("--gnsw",Math.round(best.w+10)+"px");
 r=T.getBoundingClientRect();key=[w,h,has,T.innerHTML.length>>5,Math.round(r.width),Math.round(r.height),P.childElementCount?1:0].join();W.__gnSd=best;
 }catch(e){W.__gnSdErr=String(e)}busy=0}
var o=W.render;if(typeof o==="function")W.render=function(){var x=o.apply(this,arguments);fit();return x};
var t;W.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(function(){key="";fit()},100)});setInterval(fit,400);fit()}
/* phones held upright: if the box with the next thing to press would be below the screen, it waits at the bottom edge until you scroll to its place */
function float(){var g=$("game"),P=$("panel");if(!g||!P||!g.querySelector(".gridtv"))return;var s=d.createElement("style");s.textContent="body.gnUp #panel{position:sticky!important;bottom:calc(env(safe-area-inset-bottom,0px) + 6px);z-index:6}body.gnUp.gnUpF #panel>*{box-shadow:0 0 0 2px rgba(255,210,63,.75),0 -8px 30px 10px rgba(0,0,0,.5)!important}";d.head.appendChild(s);
 setInterval(function(){var h=vh(),b=d.body,up=vw()<=520&&h>vw()&&!g.classList.contains("hidden")&&P.childElementCount&&!/INPUT|TEXTAREA/.test((d.activeElement||{}).tagName||"");up=!!up&&P.offsetHeight<h*.42&&!!P.querySelector("button,.btn,[data-mv]");b.classList.toggle("gnUp",up);var f=false;if(up){var n=P.nextElementSibling||P.parentNode.nextElementSibling,r=P.getBoundingClientRect();while(n&&!n.getClientRects().length)n=n.nextElementSibling;f=!!n&&n.getBoundingClientRect().top>r.bottom+24&&r.bottom>=h-12}b.classList.toggle("gnUpF",f)},300)}
function both(){init();float()}
if(d.readyState==="complete")both();else W.addEventListener("load",both);
}catch(e){}})();
