/* gnmenu v1 (Dec 26, 2026): one look for every in-game menu, pop-up and set-up page, matching the start pages (lib/gnstart.js) and quick start (lib/gnquick.js).
   Look: a violet panel (same in every game, never brown), cream words, Caprasimo headings, green main button, clear pills for the rest, yellow when picked.
   Behavior: "New game" and "Main menu" go to the NEW start page. On the TV that's the TV start screen (?tvauto=1), never the old players list.
   Also keeps the floating "Room" pill, ✕ and ‹ Back from sitting on top of each other. */
(function(){"use strict";try{var W=window,d=document,L=location;if(W.__gnmn)return;W.__gnmn=1;
var SEG=L.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";if(/^(tv|remote)$/.test(SEG))return;
function $(i){return d.getElementById(i)}
/* one color everywhere, the violet of the quick start screens: no browns, same menu in every game */
var LIGHT=/^(7wonders|cascadia|clever|dorfromantik|gentlerain|nana|sushigo|welcometo)$/.test(SEG);
var PAN="background:repeating-conic-gradient(from 0deg at 50% 0,rgba(255,255,255,.028) 0 9deg,transparent 9deg 18deg),linear-gradient(170deg,hsl(258 52% 30%),hsl(258 52% 15%))!important;border:0!important;color:#fff6e4!important;box-shadow:0 0 0 2px rgba(255,246,228,.2),0 18px 50px rgba(0,0,0,.6)!important;";
var CRM="background:#fff6e4!important;border:0!important;color:#2b1a3e!important;box-shadow:0 18px 50px rgba(0,0,0,.6)!important;";
var S="html body #sheet :is(.in,#sheetIn)",Q=["#setup","#lobby","#room"];
function all(p,x){return Q.map(function(q){return"html body "+q+" "+x}).concat([S+" "+x]).join(",")+"{"+p+"}"}
function pg(p,x){return Q.map(function(q){return"html body "+q+(x?" "+x:"")}).join(",")+"{"+p+"}"}
var st=d.createElement("style");st.id="gnMnC";st.textContent=
'@font-face{font-family:Caprasimo;src:url(/lib/fonts/caprasimo.woff2) format("woff2");font-display:swap}@font-face{font-family:Nunito;src:url(/lib/fonts/nunito-var.woff2) format("woff2");font-weight:200 1000;font-display:swap}'+
/* pop-ups */
"html body #sheet{background:rgba(8,5,18,.66)!important;padding:0;z-index:99970!important}"+
S+"{"+(LIGHT?CRM:PAN)+"border-radius:24px 24px 0 0!important;font-family:Nunito,system-ui,sans-serif;padding:18px 16px calc(env(safe-area-inset-bottom) + 18px)}"+
"@media(min-width:700px){html body #sheet{align-items:center!important;justify-content:center!important;padding:14px}"+S+"{border-radius:24px!important;max-height:calc(100vh - 28px)!important;padding:20px}}"+
S+" h2,"+S+" h3{font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;letter-spacing:0;text-transform:none;color:"+(LIGHT?"#2b1a3e":"#fff6e4")+"!important}"+S+" h2{font-size:24px}"+S+" h3{font-size:21px;margin:4px 0 10px}"+S+" h3:not(:first-child){font-size:18px;margin-top:14px}"+
/* the Menu itself: four big tiles */
S+".gnMt{max-width:560px!important;display:grid;grid-template-columns:1fr 1fr;gap:10px}"+S+".gnMt>*{grid-column:1/-1;margin:0!important}"+S+".gnMt>.btn.gnT{grid-column:auto;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;border-radius:18px!important;background:#fff6e4!important;color:#2b1a3e!important;font:400 18px/1.1 Caprasimo,Georgia,serif!important;box-shadow:0 5px 0 rgba(0,0,0,.35)!important;padding:10px!important}"+S+".gnMt>.btn.gnT i{font:normal 32px/1 system-ui,sans-serif}"+S+".gnMt>.btn.gnT.w{grid-column:1/-1;min-height:64px;flex-direction:row}"+S+".gnMt>.btn.gnT.w i{font-size:26px}"+
(LIGHT?S+".gnMt>.btn.gnT{background:hsl(258 52% 30%)!important;color:#fff6e4!important}":"")+
/* buttons */
all("background:linear-gradient(#47c46f,#1f8f47)!important;color:#fff!important;border:0!important;border-radius:15px!important;font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;letter-spacing:0!important;text-shadow:none!important;text-transform:none;box-shadow:0 4px 0 #0f5a2a!important",".btn")+
all("background:rgba(255,246,228,.16)!important;color:#fff6e4!important;font-family:Nunito,system-ui,sans-serif!important;font-weight:800!important;border-radius:99px!important;box-shadow:none!important",".btn.sec")+
all("background:linear-gradient(#e85a4f,#b52f27)!important;box-shadow:0 4px 0 #6d1712!important",".btn.red")+all("border-radius:99px!important;box-shadow:none!important;font-family:Nunito,system-ui,sans-serif!important;font-weight:800!important",".btn.sm")+
(LIGHT?S+" .btn.sec{background:rgba(43,26,62,.1)!important;color:#2b1a3e!important}":"")+
all("outline:4px solid #ffd23f!important;outline-offset:2px",".btn:focus-visible")+"@media(hover:hover){"+all("filter:brightness(1.12)",".btn:hover")+"}"+
/* set-up pages: painting up top melting into the game's color */
"html body:has(#setup:not(.hidden)),html body:has(#lobby:not(.hidden)),html body:has(#room:not(.hidden)){background:repeating-conic-gradient(from 0deg at 50% 0,rgba(255,255,255,.022) 0 9deg,transparent 9deg 18deg) fixed,linear-gradient(hsl(258 52% 24%),hsl(258 52% 11%) 70vh) fixed,#180d3a!important}"+
pg("max-width:720px!important;margin-left:auto!important;margin-right:auto!important;font-family:Nunito,system-ui,sans-serif;color:#fff6e4")+
pg("font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;color:#fff6e4!important;background:none!important;-webkit-text-fill-color:currentColor;letter-spacing:0!important;text-transform:none!important;text-shadow:0 3px 0 rgba(0,0,0,.4),0 6px 22px rgba(0,0,0,.6)!important","h1")+pg("font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;color:#fff6e4!important;letter-spacing:0;text-transform:none","h3")+pg("color:#ffeccb!important;font-family:Nunito,system-ui,sans-serif!important;font-style:normal!important;font-weight:700",".title .sub")+
pg("background:linear-gradient(170deg,hsl(258 52% 30%/.93),hsl(258 52% 21%/.93))!important;border:0!important;border-radius:20px!important;box-shadow:0 0 0 2px rgba(255,246,228,.13),0 6px 0 rgba(0,0,0,.25)!important;color:#fff6e4!important",".card")+
all("background:rgba(8,5,18,.5)!important;color:#fff6e4!important;border:2px solid rgba(255,246,228,.24)!important;border-radius:13px!important;font-family:Nunito,system-ui,sans-serif;font-weight:700","input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color])")+all("background-color:rgba(8,5,18,.5)!important;color:#fff6e4!important;border:2px solid rgba(255,246,228,.24)!important;border-radius:13px!important;font-weight:700","select")+all("color:#2b1a0e;background:#fff","select option")+
all("border-color:#ffd23f!important;outline:none","input:focus")+all("border-color:#ffd23f!important;outline:none","select:focus")+
all("background:rgba(255,246,228,.16)!important;color:#fff6e4!important;border:0!important;border-radius:99px!important",".prow button:not([style*='background'])")+
all("border-color:rgba(255,246,228,.16)!important",".tg")+(LIGHT?pg("color:#e9dcf2!important",".muted"):all("color:#e9dcf2!important",".muted"))+all("accent-color:#47c46f","input[type=checkbox]")+all("background-color:rgba(255,246,228,.28)!important","input.sw:not(:checked)")+all("background-color:#3aa85f!important","input.sw:checked")+
(LIGHT?S+" input.sw:not(:checked){background-color:rgba(43,26,62,.28)!important}"+S+" input:not([type=checkbox]):not([type=radio]),"+S+" select{background-color:#fff!important;color:#2b1a3e!important;border-color:rgba(43,26,62,.25)!important}":"")+
/* site-wide pop-ups */
"html body #gncS .p,html body #gnGoS .p,html body #gnnW .p,html body #gnnS .p{"+PAN+"font-family:Nunito,system-ui,sans-serif}html body #gnGoS .gnGoH,html body #gnnW h2,html body #gnnS h2,html body #gncS .p.r h2,html body #gncS .p.r h3{font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;color:#fff6e4!important}"+
/* pop-ups of the games built differently: hive, patchwork, sky team, phone rooms, first-timer tips */
"html body .ov>.sheet,html body .modal-bg>.modal,html body #gnduo .gd-card,html body #gnTipS>div{"+PAN+"border-radius:24px!important;font-family:Nunito,system-ui,sans-serif}html body #gnTipS{align-items:center;padding:14px}html body .ov>.sheet h2,html body .ov>.sheet h4,html body #gnduo .gd-card h2,html body #gnTipS h3{font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;color:#fff6e4!important}html body #gnTipS button{background:linear-gradient(#47c46f,#1f8f47);color:#fff;font-family:Nunito,system-ui,sans-serif}html body #gnTipS button.s{background:rgba(255,246,228,.16);color:#fff6e4}html body #gnduo .gd-card input{background:rgba(8,5,18,.5);border:2px solid rgba(255,246,228,.24)}html body #gnduo .gd-card .gd-b:not(.gd-s){background:linear-gradient(#47c46f,#1f8f47);color:#fff}"+
/* the yellow Tips tab sat on top of words on every page: tips live in the ☰ menu now. ☰ steps aside while a pop-up is open */
"#gnTipB,#gnhBtn,#gnTvBack{display:none!important}"+(SEG==="codenames"?"@media(max-width:480px){.score .plate-ct small,.top .golbl{display:none!important}.top .iconbtn{padding-left:9px!important;padding-right:9px!important;min-width:0!important}.top .brand{flex:none!important;min-width:0}.top .sp{display:none}.top .sync{margin-left:auto;padding-left:8px;padding-right:8px}.top .top-in{gap:5px!important}}":"")+"body:has(#gnduo .gd-card,#gnTipS,#sheet:not(.hidden),.ov>.sheet,.modal-bg) :is(#gnc,#gnGo){visibility:hidden!important}"+
/* overlaps: the Room pill never sits on a game's own top bar (Players and Join are in the menus); one way out at the top left, not two */
"body:has(#game:not(.hidden)) button#gnnTV{display:none!important}body.gnLob button#gnnTV{left:26.5vw;right:auto;top:15px;bottom:auto;max-height:36px}body.gnLob #gnnTV .gnav:nth-of-type(n+5){display:none}.top:has(#gnBk) #tQuit{display:none!important}.gnMn1 #setup,.gnMn1 #setup *{visibility:hidden!important}";
(d.head||d.documentElement).appendChild(st);
/* on the TV? (not body.tv: wide computers use that layout too) */
function tv(){try{if(/[?&](tvauto|tv)=1/.test(L.search)||W.NET&&W.NET.tv||sessionStorage.getItem("gn_from_tv"))return true}catch(e){}try{return !!NET.tv}catch(e){}return false}
function fromTV(){try{return !!sessionStorage.getItem("gn_from_tv")}catch(e){return false}}
function mock(){var m=L.search.match(/[?&](fbmock=[^&]+)/);return m?m[1]:""}
function start(){L.href=L.pathname+"?tvauto=1"+(mock()?"&"+mock():"")}
function shut(){try{closeSheet()}catch(e){var s=$("sheet");if(s)s.classList.add("hidden")}}
d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#xNew,#xQuit,#xQ,#toMenu,#xHome");if(!b)return;
 if(b.id==="xHome"){e.preventDefault();e.stopImmediatePropagation();out();return}
 if(tv()&&$("menu")){/* let the game clean up and save, then open the new TV start screen */
  if(b.id==="xNew"){e.preventDefault();e.stopImmediatePropagation();shut();try{leaveGame()}catch(x){}}
  setTimeout(start,b.id==="xNew"?30:90);return}
 if(b.id==="xNew"&&typeof W.leaveGame==="function"){e.preventDefault();e.stopImmediatePropagation();shut();W.leaveGame()}},true);
function out(){shut();try{if(typeof W.leaveGame==="function")W.leaveGame()}catch(e){}var a=d.createElement("a");a.href="../";if(fromTV()||tv()){a.href="../tv/";a.setAttribute("data-gntv","")}a.style.display="none";d.body.appendChild(a);setTimeout(function(){a.click()},60)}
/* dress the Menu sheet: tiles with an icon, clear names */
var EM=/^((?:[\u2600-\u27bf\u2b00-\u2bff\u2300-\u23ff]|[\ud83c-\ud83e][\ud000-\udfff])(?:\ufe0f|\u200d|[\ud83c-\ud83e][\ud000-\udfff])*)\s*/;
function dress(){var n=$("sheetIn")||d.querySelector("#sheet .in");if(!n)return;var q=n.querySelector("#xQuit"),H=n.querySelector("h3");
 if(!q){/* solo games: same tiles, their own buttons */if(H&&/Menu$/.test(H.textContent.trim())){if(!H.__gm){H.__gm=1;n.classList.add("gnMt");tiles(n,tv())}}else if(n.classList.contains("gnMt"))n.classList.remove("gnMt");return}
 if(q.__gm)return;q.__gm=1;
 var nw=n.querySelector("#xNew"),T=tv();n.classList.add("gnMt");
 function name(b,t){b.textContent=t}
 if(nw)name(nw,"🔄 New game");
 if(T||nw){/* "Main menu" used to land on the same page as New game: send it one level further out */var c=q.cloneNode(false);c.id="xHome";name(c,fromTV()||T?"📺 TV menu":"🏠 All games");if(!nw&&$("menu"))name(q,"🔄 New game"),q.parentNode.insertBefore(c,q.nextSibling);else{q.parentNode.replaceChild(c,q);c.__gm=1;var h=d.createElement("i");h.id="xQuit";h.hidden=true;h.__gm=1;n.appendChild(h)}}
 tiles(n,T)}
function tiles(n,T){var A=[].filter.call(n.children,function(b){return b.matches(".btn")&&!b.hasAttribute("data-close")});
 A.forEach(function(b){var t=b.textContent.trim(),m=t.match(EM);b.classList.add("gnT");if(m){b.innerHTML='<i aria-hidden="true"></i><span></span>';b.firstChild.textContent=m[1];b.lastChild.textContent=t.slice(m[0].length).replace(/ \((game|your battle is) saved\)/,"")}});if(A.length%2)A[A.length-1].classList.add("w");
 var z=n.querySelector("[data-close]");if(z)z.classList.add("sec"),z.textContent=$("game")&&!$("game").classList.contains("hidden")?"Keep playing":"Close";
 if(T&&A[0])setTimeout(function(){if(!n.contains(d.activeElement))A[0].focus()},30)}
/* arrow keys (TV remote, keyboard) inside any pop-up: move between its buttons, scroll the long ones */
W.addEventListener("keydown",function(e){var D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],s=$("sheet");if(!D&&e.key!=="Escape"||!s||s.classList.contains("hidden")||!s.getClientRects().length||d.querySelector("#gnKey,#gnQk,#gncS,#gnnW,#gnGoS"))return;
 if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();shut();return}
 var c=d.activeElement,I=$("sheetIn")||s;if(s.contains(c)&&(c.tagName==="SELECT"&&D[1]||/^(text|number|range)$/.test(c.type||"")&&D[0]))return;e.preventDefault();e.stopImmediatePropagation();
 var L=[].filter.call(s.querySelectorAll("button,a[href],select,input"),function(b){return !b.disabled&&b.getClientRects().length});if(!s.contains(c)){(L[0]||I).focus();if(L.length>1||I.scrollHeight<=I.clientHeight+4)return;c=L[0]}
 var r=c.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,best=null,bd=1e9;L.forEach(function(b){if(b===c)return;var q=b.getBoundingClientRect(),dx=q.left+q.width/2-x,dy=q.top+q.height/2-y,m=dx*D[0]+dy*D[1];if(m<8)return;var v=m+Math.abs(dx*D[1]+dy*D[0])*(D[1]?.6:2.4);if(v<bd){bd=v;best=b}});
 if(best&&(!D[1]||Math.abs(best.getBoundingClientRect().top-y)<I.clientHeight))best.focus();else if(D[1])I.scrollBy(0,D[1]*120)},true);
function boot(){var s=$("sheet");if(s){new MutationObserver(dress).observe(s,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]})}}
/* 🎓 Tips row in whichever menu opens */
function tips(){row("gnhBtn","gnHoR","🎄","Holiday look","on / off");row("gnTipB","gnTpR","🎓","Tips for first-timers","");var P=d.querySelector("#gncS .p:not(.r)");if(!P||!/TV menu/.test(P.textContent))row("gnTvBack","gnTvR","📺","TV menu","everyone goes back")}
function row(id,cl,ic,tx,v){var b=$(id);if(!b)return;var P=d.querySelector("#gncS .p:not(.r)"),G=d.querySelector("#gnGoS .gnGoL");
 if(P&&!P.querySelector("."+cl)){var r=d.createElement("button");r.type="button";r.className="i "+cl;r.innerHTML='<span class="e">'+ic+'</span>'+tx+(v?'<span class="v">'+v+'</span>':'');r.onclick=function(e){e.stopPropagation();var s=$("gncS");if(s)s.remove();b.click()};var a=P.querySelector("[data-k=rules],[data-k=quit]");if(a)a.parentNode.insertBefore(r,a.nextSibling);else P.appendChild(r)}
 if(G&&!G.querySelector("."+cl)){var l=d.createElement("a");l.href="#";l.className=cl;l.innerHTML="<span>"+ic+"</span>"+tx.replace(" for first-timers","");l.onclick=function(e){e.preventDefault();e.stopPropagation();var s=$("gnGoS");if(s)s.remove();b.click()};G.appendChild(l)}}
function boot2(){new MutationObserver(tips).observe(d.body,{childList:true})}
if(d.body)boot2();else d.addEventListener("DOMContentLoaded",boot2);
if(d.body)boot();else d.addEventListener("DOMContentLoaded",boot);
}catch(e){}})();
