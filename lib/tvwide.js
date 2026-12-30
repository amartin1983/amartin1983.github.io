/* tvwide v1 (Dec 25, 2026): one-screen TV layout for the eight older online games that lib/tvlay.js can't lay out
   (Dominion, Splendor, Citadels, 7 Wonders, Sushi Go, Welcome To, Nana, Jaipur). Same look as tvlay: 60px bar, nothing scrolls.
   While playing: the PLAY columns. When the game is over: winner, Rematch and scores first, then the final table; charts only if there is room.
   Follows the same "TV layout" switch (localStorage gn_tvlay = "old"). */
(function(){"use strict";try{
var W=window,d=document,SG=location.pathname.split("/").filter(Boolean).slice(-1)[0]||"";
/* [parts, width share, biggest zoom] left to right; LOG = the story card, FELT = the card table */
var PLAY={dominion:[[["FELT"],1.12,1.7],[["status","play","opps"],1,1.25]],splendor:[[["nobles","market","supply"],1.05,1.5],[["panel","opps","LOG"],1,1.25]],
 citadels:[[["track","players"],1.75,1.4],[["panel","LOG"],.8,1.1]],nana:[[["midBox","revBox"],1.15,1.7],[["panel","opps"],1,1.3]],jaipur:[[["board","market"],1.35,1.6],[["panel","opps","tvSide","LOG"],.8,1.2]],
 "7wonders":[[["tvBox"],1,1.6]],sushigo:[[["oppBox"],1.75,2.4],[["panel","boardBox","lastBox","LOG"],1,1.3]],welcometo:[[["panel","comboBox","plansBox"],.42,1.5],[["sheetBox","opsBox"],1.6,1.8]]}[SG];
if(!PLAY||W.__gnTvW)return;try{if(localStorage.getItem("gn_tvlay")==="old")return}catch(e){}
var g=d.getElementById("game"),top=g&&g.querySelector(".top");if(!g||!top)return;W.__gnTvW=1;
function get(i){if(i==="LOG"){var l=d.getElementById("log");return l&&(l.closest(".card")||l)}if(i==="FELT")return g.querySelector(".felt");return d.getElementById(i)}
var st=d.createElement("style");st.textContent="body.gnTW{overflow:hidden!important}body.gnTW #game{zoom:1!important;width:auto!important;max-width:none!important}body.gnTW #game>*:not(.top):not(#gBanner):not(#gnTw):not(#gnTB){display:none!important}"+
"#gnTw{position:fixed;left:0;right:0;top:60px;bottom:0;display:flex;gap:16px;padding:10px 18px 12px;box-sizing:border-box;z-index:1}#gnTw>div{min-width:0;height:100%;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center}#gnTw>div.s{justify-content:flex-start}#gnTw>div>div{flex:none;box-sizing:border-box}#gnTw>div>div>*{max-width:none!important;margin-left:0!important;margin-right:0!important}#gnTw>div>div>:first-child{margin-top:0!important}"+
"#gnTw .log{max-height:96px!important;overflow:hidden!important}#gnTw #logMore{display:none}body.gnTW #tvQR,body.gnTW #gnJC,body.gnTW #gnnTV,body.gnTW #gnGo,body.gnTW #gnLay{display:none!important}"+
"body.gnTW #game>.top{position:fixed!important;left:0;right:0;top:0;height:60px;margin:0!important;z-index:3;padding:0 370px 0 18px!important;box-sizing:border-box;gap:10px;border-radius:0}body.gnTW #game>.top>.ib,body.gnTW #game>.top>.grow,body.gnTW #game>.top>#gnc{display:none!important}body.gnTW #gBanner{position:fixed;left:18px;right:18px;top:62px;z-index:4}"+
"#gnTB{display:none}body.gnTW #gnTB{display:flex;gap:9px;align-items:center;position:fixed;right:14px;top:11px;z-index:9}#gnTB button{height:38px;min-width:42px;padding:0 13px;border-radius:999px;border:1px solid rgba(255,255,255,.24);background:rgba(12,18,28,.72);color:#fff;font:700 14px/1 system-ui,-apple-system,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;white-space:nowrap}#gnTB button.gncH{display:inline-flex!important}#gnTB button.r{width:38px;min-width:38px;padding:0;font-size:19px}#gnTB button:hover,#gnTB button:focus-visible{outline:3px solid #f4c24a;outline-offset:1px}"+
"#gnTw .gnNo{display:none!important}#gnTw.ov>div:first-child>div>*{margin-top:0!important;margin-bottom:10px!important}"+
({welcometo:"#gnTw .combos{grid-template-columns:1fr!important;gap:6px;max-width:132px!important;margin:0 auto}#gnTw .plans{gap:3px;margin:5px 0 0}#gnTw .tvg{grid-template-columns:repeat(var(--pc,2),minmax(0,1fr))!important}#gnTw .combos{max-width:none!important}",citadels:"#gnTw #players{display:grid;grid-template-columns:repeat(var(--pc,2),minmax(0,1fr));gap:8px}#gnTw #players>*{margin:0!important;min-width:0}",sushigo:"#gnTw .board .mt{grid-template-columns:repeat(4,minmax(0,1fr))!important}#gnTw .tvg{grid-template-columns:repeat(var(--pc,2),minmax(0,1fr))!important}#gnTw #oppBox>*{margin-bottom:0}#gnTw .last{flex-wrap:wrap!important;overflow:visible!important}",dominion:"#gnTw .felt{width:100%!important}#gnTw .playarea .dc{width:58px}","7wonders":"#gnTw .tvg{grid-template-columns:repeat(var(--pc,2),minmax(0,1fr))!important}"}[SG]||"");d.head.appendChild(st);
/* the bar's buttons, same order as everywhere else */
var bar=d.createElement("div");bar.id="gnTB";function mk(t,label,fn,c){var b=d.createElement("button");b.type="button";b.innerHTML=t;b.title=label;b.setAttribute("aria-label",label);if(c)b.className=c;b.onclick=function(e){e.stopPropagation();fn()};bar.appendChild(b);return b}
function $(i){return d.getElementById(i)}
mk("📱 Join","Show the join code",function(){if(W.__gnJoin)W.__gnJoin()});if($("tRules"))mk("📜 Rules","Rules",function(){$("tRules").click()});
var sb=$("tSnd")&&mk("🔊","Sound",function(){$("tSnd").click();snd()});function snd(){if(sb)sb.textContent=$("tSnd").textContent||"🔊"}
if($("tMenu"))mk("⚙️","Game options",function(){$("tMenu").click()});
mk("☰","Menu",function(){if(W.__gnGoOpen)W.__gnGoOpen([{t:"🚪",x:"Leave this game",f:function(){var q=$("tQuit");if(q)q.click()}}])},"r");
g.appendChild(bar);
var box=null,home=[],q=0,zs=[],mode="",CF=null;
function want(){var tv=false;try{tv=MODE==="tv"&&!!NET.tv}catch(e){}/* Quick play and Just me run as a local game: lib/gnwide.js lays those out */return tv&&!d.body.classList.contains("gnQuick")&&d.body.classList.contains("tv")&&innerWidth>=900&&innerWidth>innerHeight*1.2&&!g.classList.contains("hidden")&&g.getClientRects().length>0}
function over(){var x=null;try{x=G}catch(e){}return !!(x&&(x.ph==="over"||x.phase==="over"))}
function build(cf,ov){off();CF=cf;box=d.createElement("div");box.id="gnTw";if(ov)box.className="ov";cf.forEach(function(c,k){var o=d.createElement("div"),i=d.createElement("div");o.style.flex=c[1]+" 1 0";if(k||ov)o.className="s";o.appendChild(i);box.appendChild(o);c[0].forEach(function(id){var e=get(id);if(!e)return;home.push([e,e.parentNode,e.nextSibling]);i.appendChild(e)})});g.appendChild(box);d.body.classList.add("gnTW");W.GNNOFIT=true;zs=[];d.documentElement.scrollTop=0}
function off(){g.querySelectorAll(".gnNo").forEach(function(e){e.classList.remove("gnNo")});home.reverse().forEach(function(h){if(h[2]&&h[2].parentNode===h[1])h[1].insertBefore(h[0],h[2]);else h[1].appendChild(h[0])});home=[];if(box)box.remove();box=null;d.body.classList.remove("gnTW")}
function set(i,z,w){i.style.zoom=z;i.style.width=Math.floor(w/z)+"px"}
var MW={welcometo:335,'7wonders':255,sushigo:190}[SG]||0;
function fits(i,z,w,H,V){set(i,z,w);if(MW&&z>.36){var c=i.querySelector('.tvg>*');if(c&&c.offsetWidth<MW)return false}return i.offsetHeight*z<=H+1&&i.scrollWidth<=i.clientWidth+3}
/* biggest size that fits; a picture-like table (as tall as it is wide) is narrowed instead of shrunk */
function best(i,V,H,mx){var z,k;for(z=mx;z>=.5;z=Math.round((z-.05)*100)/100){if(fits(i,z,V,H))return z;if(z<=1.2)for(k=.9;k>=.6;k-=.1)if(fits(i,z,V*k,H))return z}for(z=.5;z>=.3;z-=.05)if(fits(i,z,V,H))return z;return 0}
/* the end screen: the panel is split in two, buttons right under the winner. Charts and recaps go first when space is short */
function ends(){var p=$("panel");if(!p)return;var a=$("again"),m=$("toMenu"),f=p.firstElementChild;if(f&&f.nextElementSibling!==a&&a)p.insertBefore(a,f.nextElementSibling);if(m&&f&&(a||f).nextElementSibling!==m)p.insertBefore(m,(a||f).nextElementSibling);
 [].forEach.call(p.children,function(e){if(e===f||e===a||e===m)return;var x=!e.querySelector("table")&&!e.matches("table")||/recap|race|chart|most picked|match stats|game stats/i.test((e.textContent||"").slice(0,60));e.classList.toggle("gnNo",x&&!!e.querySelector("svg,table,canvas"))})}
function fit(){q=0;var w=want();if(!w){if(box)off();mode="";return}var ov=over(),md=ov?"over":"play";if(md!==mode||!box){mode=md;build(ov?[[["panel"],1.15,1.3]].concat(SG==="7wonders"?[]:[[OV[SG]||["opps"],1,1.15]]):PLAY,ov)}
 snd();if(ov)ends();var n=0;try{n=G.P.length}catch(e){}
 [].forEach.call(box.children,function(o,k){var i=o.firstChild,H=Math.floor(o.clientHeight*.98),V=Math.floor(o.clientWidth*.985)/* leave a small edge */,key=H+"|"+V+"|"+i.textContent.length+"|"+i.querySelectorAll("*").length;if(zs[k]===key&&i.offsetHeight*(+i.style.zoom||1)<=H+1)return;
  var mx=(CF[k][2]||1.4)*Math.max(1,Math.min(1.8,innerHeight/600)),G1=i.querySelector(SG==="citadels"?"#players":".tvg");
  if(G1){/* try each number of columns, keep the one with the biggest text */var bz=0,bc=1;for(var c=1;c<=(SG==="citadels"?2:Math.min(4,n));c++){G1.style.setProperty("--pc",c);var z=best(i,V,H,mx);if(z>bz+.03){bz=z;bc=c}}G1.style.setProperty("--pc",bc)}
  best(i,V,H,mx);zs[k]=key})}
var OV={dominion:["FELT","opps"],splendor:["opps","LOG"],citadels:["players"],sushigo:["boardBox","oppBox"],welcometo:["sheetBox"],nana:["opps","midBox"],jaipur:["opps","board"]};
function later(){if(!q){q=1;requestAnimationFrame(function(){try{fit()}catch(e){q=0;W.__gnTvErr=String(e&&e.stack||e)}MO.takeRecords()})}}
var MO=new MutationObserver(later);MO.observe(g,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});MO.observe(d.body,{attributes:true,attributeFilter:["class"]});
W.addEventListener("resize",function(){zs=[];later()});setInterval(function(){if(want()!==!!box||box&&(over()?"over":"play")!==mode)later()},400);later();if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){zs=[];later()});
}catch(e){}})();
