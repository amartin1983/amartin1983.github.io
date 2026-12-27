/* gnport v1 (Dec 27, 2026): iPads held upright. The board games used to be one long phone page there: a strip of bar in the middle, a small
   board and lots of scrolling. This puts everything on one screen: full-width bar, the board as big as it can be, whose turn and your cards
   under it, the other players side by side, and the story in whatever room is left.
   Nothing is moved in the page, it's all CSS on #game .gridtv plus sizes worked out here. If a game truly can't fit, the page scrolls as before.
   Per-game: CFG[slug] = {off:1} | {top: biggest share of the screen for the board} | {me:"wide"|"side"} | {css:""}. */
(function(){"use strict";try{
/* touch browsers make innerWidth and innerHeight bigger while something sticks out of the page, which made sizes chase their own tail: use the real screen */
function VW(){var e=document.documentElement;return Math.min(window.innerWidth,e.clientWidth?e.clientWidth+(window.innerWidth-e.clientWidth<20?window.innerWidth-e.clientWidth:0):1e9)}
function VH(){var e=document.documentElement,h=e.clientHeight;return h>200?Math.min(window.innerHeight,h+(window.innerHeight-h<20?window.innerHeight-h:0)):window.innerHeight}
var W=window,d=document;if(W.__gnport)return;W.__gnport=1;
var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"",$=function(i){return d.getElementById(i)};
var CFG={zooloretto:{css:"body.gnPT #meBox .encs{grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:7px}body.gnPT #meBox .enc{min-width:0;padding:7px}body.gnPT #meBox .enc .grid>*{min-width:0}"},istanbul:{css:"body.gnPT .isb .nm{font-size:17px!important;line-height:1.1!important}body.gnPT .isb .em{font-size:50px!important}body.gnPT .isb .no{font-size:15px!important;width:auto!important;height:auto!important}"},clue:{off:1},rivercity:{off:1},magicalathlete:{off:1},popcorn:{off:1},lcr:{},yacht:{css:"body.gnPT #meBox td,body.gnPT #meBox th{font-size:14.5px;padding-top:4px;padding-bottom:4px}"},dreamtales:{css:"body.gnPT #meBox .cards{grid-template-columns:repeat(6,minmax(0,1fr))!important}"}};
var C=CFG[SG]||{};if(C.off)return;
function init(){var g=$("game"),grid=g&&g.querySelector(".gridtv"),top=g&&g.querySelector(".top"),T=$("table"),P=$("panel"),S=$("status"),O=$("opps"),M=$("meBox"),L=$("log");
if(!grid||!top||!T||!P||!O||!S||grid.children.length<2||T.parentNode!==grid.children[0]||O.parentNode!==grid.children[1])return;
var A=T.parentNode,B=O.parentNode,LC=L;while(LC&&LC.parentNode!==B)LC=LC.parentNode;
var b="body.gnPT ",s=d.createElement("style");s.textContent=
"body.gnPT{overflow:hidden!important}"+b+"#app,"+b+".wrap{max-width:none!important;padding:0!important;margin:0!important;zoom:1!important;width:auto!important}"+
b+"#game{position:fixed;inset:0;padding-top:var(--gnsat,0px);display:flex;flex-direction:column;overflow:hidden;z-index:1;margin:0;box-sizing:border-box}"+b+"#game.hidden{display:none!important}"+
b+"#game>.top{position:relative!important;top:0!important;flex:none;height:60px;margin:0!important;padding:0 16px!important;box-sizing:border-box;gap:12px;border-radius:0}"+b+"#game>.top>b{font-size:25px!important;max-width:none}"+b+"#tInfo{font-size:16px}"+
b+"#gBanner{flex:none;padding:0 16px}"+b+"#gBanner:empty{display:none}"+
b+"#game .gridtv{flex:1 1 0;min-height:0;display:flex!important;flex-direction:column;gap:10px!important;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box;margin:0!important;overflow:hidden;max-width:none!important;zoom:1!important}"+
"body.gnPT.gnPs #game .gridtv{overflow-y:auto;-webkit-overflow-scrolling:touch}"+
b+".gnPa{flex:0 0 auto;min-height:0;display:flex!important;flex-flow:row wrap;justify-content:center;align-items:center;align-content:flex-start;gap:8px 12px;min-width:0;margin:0!important}"+
b+".gnPa>*{margin:0!important;flex:none;box-sizing:border-box;min-width:0;max-width:none!important}"+b+".gnPa>#table{max-height:none!important}"+b+".gnPa>#table>.felt{max-width:none!important;margin:0!important}"+
b+"#status{width:100%;text-align:center;font-size:16px;line-height:1.25;min-height:0;opacity:1}"+b+"#status:empty,"+b+"#panel:empty,"+b+"#meBox:empty{display:none!important}"+b+"#status.dup{display:none}"+
"body.gnPT.gnPf .gnPa>#table{margin:14px 0!important}"+b+"#panel{position:static!important}"+b+"#panel>.panel,"+b+"#panel>.card{margin:0 0 6px}"+b+"#panel>:last-child{margin-bottom:0}"+
b+".gnPb{flex:1 1 0;min-height:0;display:flex!important;flex-direction:column;align-items:center;gap:8px;margin:0!important;min-width:0;overflow:hidden}body.gnPT.gnPs .gnPb{flex:none;overflow:visible}"+
b+".gnPb>*{margin:0!important;min-width:0;max-width:none!important;box-sizing:border-box}"+
b+"#opps{flex:none;display:grid!important;grid-template-columns:repeat(var(--gnpc,3),minmax(0,1fr))!important;gap:8px;align-items:stretch}"+b+"#opps>*{margin:0!important;min-width:0}"+b+"#opps .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+b+"#opps:empty{display:none!important}"+
b+".gnPl{flex:1 1 0;min-height:0;overflow:hidden}"+b+".gnPl .log{max-height:none!important;overflow:hidden}"+b+".gnPl.no{display:none!important}body.gnPT.gnPs .gnPl{flex:none;display:block!important}body.gnPT.gnPs .gnPl .log{max-height:180px!important}"+
b+"#tvQR{display:none!important}"+b+"#table.gnFl>*{height:100%!important;min-height:0!important;width:100%!important;box-sizing:border-box}"+b+"#gnTB{display:none!important}"+(C.css||"");d.head.appendChild(s);
var on=false,key="",k2="",busy=0,last=0;
function zr(e){return W.gnZr?W.gnZr(e):e.getBoundingClientRect()}
function vis(e){return e&&e.getClientRects().length>0}
function tv(){try{if(NET.tv)return true}catch(e){}return false}
function want(){return VW()>=700&&VW()<=1100&&VH()>VW()*1.08&&!tv()&&!d.body.classList.contains("gnTL")&&vis(g)&&!g.classList.contains("hidden")}
function set(e,z,w){e.style.zoom=z===1?"":String(Math.round(z*100)/100);e.style.width=w?Math.floor(w/z)+"px":""}
function enter(){on=true;[d.querySelector("#app>.wrap,body>.wrap,.wrap"),$("app")].forEach(function(e){if(e)e.style.removeProperty("zoom")});d.body.classList.add("gnPT");A.classList.add("gnPa");B.classList.add("gnPb");if(LC)LC.classList.add("gnPl");W.scrollTo(0,0)}
function leave(){on=false;d.body.classList.remove("gnPT","gnPs");T.classList.remove("gnFl");T.style.height="";A.classList.remove("gnPa");B.classList.remove("gnPb");if(LC)LC.classList.remove("gnPl","no");[T,P,S,M,O,LC].forEach(function(e){if(e)set(e,1)});key=""}
/* does the table fit in w by h? (words sticking out count as not fitting) */
function ok(z,w,h){set(T,z,w);var r=zr(T);return r.height<=h+1&&T.scrollWidth<=T.clientWidth+(d.documentElement.classList.contains("gnt")?18:4)}
/* the biggest table for this room: text tables grow with zoom, drawn boards with width */
function table(w,h){var z,k,fc=T.firstElementChild;
 /* card tables that center their cards: give them a real height and let the cards grow */
 if(fc&&fc.matches(".gxtv,.uxtv")){var th=Math.min(h,w*.72);T.classList.add("gnFl");for(z=1.7;z>=.6;z-=.1){set(T,z,w);T.style.height=Math.floor(th/z)+"px";if(fc.scrollHeight<=fc.clientHeight+3&&fc.scrollWidth<=fc.clientWidth+3&&inside(fc))break}return th}
 if(T.classList.contains("gnFl")){T.classList.remove("gnFl");T.style.height=""}
 for(z=1.7;z>=1;z-=.1)if(ok(z,w,h))return zr(T).height;
 for(k=.96;k>=.36;k-=.04)for(z=1.3;z>=1;z-=.15)if(ok(z,w*k,h))return zr(T).height;
 for(z=.95;z>=.5;z-=.05)if(ok(z,w,h))return zr(T).height;return 0}
function inside(fc){var a=fc.getBoundingClientRect(),y=1;[].forEach.call(fc.querySelectorAll("*"),function(e){if(getComputedStyle(e).position==="absolute"||!e.getClientRects().length)return;var q=e.getBoundingClientRect();if(q.right>a.right+3||q.left<a.left-3||q.bottom>a.bottom+3)y=0});return y}
/* a hand of cards wants the full width; a one-line score can sit beside the panel */
function hand(){if(!M||!vis(M))return false;if(C.me)return C.me==="wide";return M.querySelectorAll("button,[data-c],[data-h],[data-act],.dc,.hc,.pc,.cards>*,.hand>*,td").length>2||M.offsetHeight>92}
function rest(z,w,oz){/* everything but the table, at size z. Gives its height */
 set(S,z,w);var h=0,wide=hand(),both=!wide&&M&&vis(M)&&vis(P);oz=oz||1;
 if(both){set(P,z,w*.7-14);if(zr(P).height>200)both=false}if(both){set(M,z,w*.3);set(P,z,w*.7-14)}else{set(P,z,w);if(M)set(M,oz<1?Math.max(.7,z*Math.max(.8,oz)):z,w*Math.min(1,oz+.1))}
 set(O,z*Math.max(.8,oz),w*Math.min(1,oz+.1));if(LC)set(LC,z,w);
 if(vis(S))h+=zr(S).height+8;var ph=vis(P)?zr(P).height:0,mh=M&&vis(M)?zr(M).height:0;h+=both?Math.max(ph,mh)+8:(ph?ph+8:0)+(mh?mh+8:0);if(vis(O))h+=zr(O).height+10;return h}
var GT=function(){return d.documentElement.classList.contains("gnt")&&T.querySelector(".gntF,.felt")};
function lay(){var w=want();if(w!==on){if(w)enter();else{leave();return}}if(!on)return;
 var n=[].filter.call(O.children,function(e){return getComputedStyle(e).display!=="none"}).length,cols=n<=1?1:n===2||n===4?2:3;O.style.setProperty("--gnpc",cols);var one=n===1&&O.firstElementChild;if(one&&one.childElementCount>1&&getComputedStyle(one).display==="grid"){var m1=[].filter.call(one.children,function(e){return getComputedStyle(e).display!=="none"}).length;one.style.setProperty("grid-template-columns","repeat("+(m1===2||m1===4?2:3)+",minmax(0,1fr))","important")}
 var st0=(S.textContent||"").trim(),pt=(P.textContent||"").replace(/^[^A-Za-z]+/,"");S.classList.toggle("dup",/^Waiting for/.test(st0)||!!st0&&pt.indexOf(st0)===0);
 var cs=getComputedStyle(grid),gw=grid.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),gh=grid.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);if(gw<200||gh<200)return;
 var ps=d.body.classList.contains("gnPs"),tw=gw,fr=0;if(GT()){tw=gw-26;fr=28}d.body.classList.toggle("gnPf",!!fr);gh-=fr;
 var k=[gw,gh,n,T.innerHTML.length>>5,P.innerHTML.length>>3,M?M.innerHTML.length>>4:0,S.textContent.length>>3,O.innerHTML.length>>5].join();
 if(k===key&&(ps||A.scrollHeight<=A.clientHeight+3&&zr(A).height+zr(O).height<=gh+fr+4))return;key=k;d.body.classList.remove("gnPs");if(LC)LC.classList.add("no");
 var over=0;try{var ph=G.ph||G.phase;over=ph==="over"}catch(e){}
 /* what the table would take at full width, then how much of that we can afford */
 var full=table(tw,gh*.9)||gh*.6,z,h,oq=1,got=0,bz=0,need;
 for(z=1.4;z>=.8;z-=.1){h=rest(z,gw);need=Math.min(full,gh*(over?.3:.56));if(gh-h-8>=need){bz=z;break}}
 if(!bz){for(z=1;z>=.72&&!bz;z-=.07)for(var q=1;q>=.45&&!bz;q-=.1){h=rest(z,gw,q);if(gh-h-8>=Math.min(full,gh*(over?.16:q<.8?.28:.34))){bz=z;oq=q}}}
 if(bz)got=table(tw,gh-h-8);
 W.__gnPTd=[full,bz,h,got,gh,oq];if(!bz||!got){/* can't be done on one screen: big enough to read, and the page scrolls */
  rest(1.15,gw);table(tw,gh*.62);d.body.classList.add("gnPs");if(LC)LC.classList.remove("no");return}
 /* room left over: let the words grow into it before the story gets it */
 for(var y=bz+.1;oq===1&&y<=1.6;y+=.1){h=rest(y,gw);if(gh-h-8<got+70){break}bz=y}rest(bz,gw,oq);
 var left=gh+fr-zr(A).height-(vis(O)?zr(O).height+8:0)-10;if(LC&&left>84)LC.classList.remove("no")}
function safe(){if(busy)return;busy=1;try{lay()}catch(e){W.__gnPTerr=String(e&&e.stack||e)}busy=0}
var o=W.render;if(typeof o==="function")W.render=function(){var r=o.apply(this,arguments);safe();return r};
var t;W.addEventListener("resize",function(){clearTimeout(t);t=setTimeout(function(){key="";safe()},120)});
setInterval(safe,350);safe();if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){key="";safe()})}
if(d.readyState==="complete")init();else W.addEventListener("load",init);
}catch(e){}})();
