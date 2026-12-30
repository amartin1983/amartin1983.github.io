/* gnset v1 (Dec 29, 2026): setup screens on a phone held sideways. The Start button used to be one to five screens down the page.
   "New game" pages (#setup): players on the left, choices on the right, Start always at the bottom right.
   Title-picture pages (.gnta): the picture stays on the left, the choices scroll on the right, Start always in view.
   CSS and classes only, nothing in the page is moved. Never on for iPads, computers or the TV. */
(function(){"use strict";try{
var W=window,d=document;if(W.__gnset)return;W.__gnset=1;var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(function(x){return x&&x!=="tablet"&&x!=="phone"}).pop()||"",$=function(i){return d.getElementById(i)};
if(/^(under-falling-skies|codenames|werewolf|remote|tv|league|me|players|whatsplayed|recap|testnight)$/.test(SG))return;
function on(){var w=d.documentElement.clientWidth||innerWidth,h=innerHeight;return h<=500&&w>=540&&w>h*1.35&&w<=1000&&matchMedia("(pointer:coarse)").matches&&!d.body.classList.contains("tv")&&!d.body.classList.contains("gnTS")}
var see=function(e){return !!e&&e.getClientRects().length>0},R="calc(env(safe-area-inset-right,0px)*.8 + 10px)",L="calc(env(safe-area-inset-left,0px)*.8 + 10px)",BT="calc(env(safe-area-inset-bottom,0px)*.5 + 8px)";
var A="body.gnSu1 ",B="body.gnSu2 ",css=
A+".wrap,"+A+"#app{max-width:none!important;margin:0!important;padding:0!important;zoom:1!important}"+
A+"#setup:not(.hidden):not([hidden]):not([style*=\"display: none\"]):not([style*=\"display:none\"]){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 10px;align-items:start;max-width:none!important;margin:0!important;padding:6px "+R+" 66px "+L+"!important;box-sizing:border-box}"+
A+"#setup>*{grid-column:2;min-width:0;margin:0 0 8px!important}"+A+"#setup>.gnSuT{grid-column:1/-1;grid-row:1;padding:0 50px!important;margin:0 0 4px!important}"+A+"#setup>.gnSuT :is(h1,h2){font-size:22px!important;margin:4px 0!important;line-height:1.15}"+
A+"#setup>.gnSuP{grid-column:1;grid-row:2/span 40}"+A+"#setup.gnSuW>*{grid-column:1/-1}"+A+"#setup>.card{padding:9px 11px!important}"+
A+"#setup>.gnSuG{position:fixed!important;right:"+R+";bottom:"+BT+";left:calc(50% + 5px);width:auto!important;margin:0!important;z-index:8;min-height:46px;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 -6px 26px 12px rgba(10,6,22,.72)!important}"+
A+"#setup>button:not(.gnSuG){filter:grayscale(.75) brightness(.72)}"+A+"#setup .card select{max-width:10.5em}"+A+"#setup.gnSuW>.gnSuG{left:"+L+"}"+A+"#gnr-btn{bottom:62px!important}"+
/* picture pages */
B+".gnSuH{position:fixed!important;left:0!important;top:0!important;bottom:0!important;right:auto!important;width:36vw!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;border-radius:0!important;box-sizing:border-box;display:flex!important;flex-direction:column;justify-content:flex-end;padding:56px 12px 18px "+L+"!important;z-index:2;text-align:center;background-size:cover!important}"+
B+".gnSuH :is(h1,.logo,.title):not(:has(h1,.logo,.title)){font-size:min(5.2vw,40px)!important;line-height:1.05!important;letter-spacing:0!important;margin:0!important;max-width:100%;overflow-wrap:normal!important;word-break:normal!important}"+B+".gnSuH p,"+B+".gnSuH small{font-size:12.5px!important;line-height:1.3!important}"+
B+".gnSuA{max-width:none!important;width:auto!important;margin:0!important;padding:8px "+R+" 14px calc(36vw + 12px)!important;box-sizing:border-box}"+
B+".gnSuA>*{max-width:none}"+B+".gnSuF{padding-right:52px!important}"+
B+".gnSuG{position:sticky!important;bottom:"+BT+"!important;z-index:7;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 0 24px 10px rgba(10,6,22,.45)!important}"+
(SG==="soclover"?B+".gnSuA>.cl{display:none!important}"+B+".gnSuA>.menu{padding-top:44px}"+B+".gnSuH .logo{font-size:16px!important}"+B+".gnSuH.gnSuH .logo .t{font-size:34px!important;line-height:1.1}"+B+".gnSuH.gnSuH .logo .s{font-size:14px!important;line-height:1.3}":"")+
"body.gnSu3 .gnSuG{position:sticky!important;bottom:"+BT+"!important;z-index:7;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 0 24px 10px rgba(10,6,22,.55)!important}";
var X={popcorn:"#app .stack>button.btn-pink",barnyard:".card>.btn.red",finalgirl:"#startGame"}[SG]||null;
var st;function put(){if(!st){st=d.createElement("style");st.textContent=css;d.head.appendChild(st)}}
var mark=function(e,c){d.querySelectorAll("."+c).forEach(function(x){if(x!==e)x.classList.remove(c)});if(e&&!e.classList.contains(c))e.classList.add(c)};
var GO=/^\W*(start|deal|begin|launch|let.s|play on|open the case|create a game|explore|to battle|found your|take off|seize|shuffle|sew|show on|play\b)/i,NO=/ghost|\bs\b|\bw\b|sec|opt/;
function off(){["gnSu1","gnSu2","gnSu3"].forEach(function(c){d.body.classList.remove(c)});["gnSuT","gnSuP","gnSuG","gnSuH","gnSuA","gnSuF","gnSuW"].forEach(function(c){mark(null,c)})}
function run(){var b=d.body,m=0,S,h;if(on()){S=$("setup");if(see(S)&&!$("setupBody")){m=1}else{h=[].filter.call(d.querySelectorAll(".gnta.on"),see)[0];if(h&&!see($("menu"))&&!see($("start"))&&h.closest("#menu,#start,#home")==null)m=2;else if($("startGo")&&see($("startGo")))m=3}}
 if(m===1&&SG==="finalgirl")m=3;
 if(!m&&on()&&X&&see(d.querySelector(X))&&(SG!=="popcorn"||/deal the tiles/i.test(d.querySelector(X).textContent)))m=3;
 if(m===1){var k=[].filter.call(S.children,see),go=k.filter(function(e){return e.tagName==="BUTTON"&&(/^(startLocal|startGo|goBtn)$/.test(e.id)||GO.test(e.textContent.trim())&&!NO.test(e.className))})[0]||k.filter(function(e){return e.tagName==="BUTTON"&&/btn/.test(e.className)&&!NO.test(e.className)&&e.offsetWidth>200&&!/back|menu|rules|how to|online|tv\b/i.test(e.textContent)}).pop();if(!go)m=$("startGo")&&see($("startGo"))?3:0;else{put();b.classList.remove("gnSu2","gnSu3");b.classList.add("gnSu1");
   var t=k.filter(function(e){return e.matches(".title,h1,h2,header")||e.querySelector(":scope>h1")})[0],cs=k.filter(function(e){return e!==t&&e!==go&&e.tagName!=="BUTTON"&&e.offsetHeight>40}),p=cs.length>1?cs[0]:null;mark(t,"gnSuT");mark(p,"gnSuP");mark(go,"gnSuG");mark(p?null:S,"gnSuW");
   var n=k.length;S.style.gridTemplateRows="repeat("+(n+1)+",auto) minmax(0,1fr)";if(p)p.style.gridRow="2/span "+(n+1)}}
 else if($("setup")&&$("setup").style.gridTemplateRows){$("setup").style.gridTemplateRows=""}
 if(m===2){var P=h.parentElement,K=[].filter.call(P.children,see),g=K.filter(function(e){return e.classList.contains("gnGoB")})[0]||K.filter(function(e){return e.tagName==="BUTTON"&&/btn/.test(e.className)&&!NO.test(e.className)&&GO.test(e.textContent.trim())})[0];
   put();b.classList.remove("gnSu1","gnSu3");b.classList.add("gnSu2");if(!h.__su||h.__su!==innerWidth){h.__su=innerWidth;setTimeout(function(){var e=[].filter.call(h.querySelectorAll("h1,.logo,.title"),function(x){return !x.querySelector("h1,.logo,.title")})[0];if(!e)return;for(var f=parseFloat(getComputedStyle(e).fontSize),i=0;i<14&&(e.scrollWidth>e.clientWidth+1||h.scrollWidth>h.clientWidth+1);i++){f*=.93;e.style.setProperty("font-size",f+"px","important")}},30)}mark(h,"gnSuH");mark(P,"gnSuA");mark(g,"gnSuG");mark(K.filter(function(e){return e!==h&&getComputedStyle(e).position!=="absolute"&&getComputedStyle(e).position!=="fixed"&&!e.classList.contains("homepill")})[0],"gnSuF")}
 if(m===3){put();b.classList.remove("gnSu1","gnSu2");b.classList.add("gnSu3");mark($("startGo")||d.querySelector(X),"gnSuG")}
 if(!m&&/gnSu[123]/.test(b.className))off()}
function safe(){try{run()}catch(e){W.__gnsetErr=String(e)}}
var q=0;function soon(){if(q)return;q=1;requestAnimationFrame(function(){q=0;safe()})}
function init(){safe();new MutationObserver(soon).observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});W.addEventListener("resize",function(){setTimeout(safe,120)});setInterval(safe,700)}
if(d.readyState==="complete")init();else W.addEventListener("load",init);
}catch(e){}})();
