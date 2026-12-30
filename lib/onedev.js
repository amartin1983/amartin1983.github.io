/* onedev v1 (Dec 30, 2026): the new look for the 17 "Pass one device" games (<game>/tablet/).
   Loaded in the head, after the page's own styles. It only draws: nothing about how a game is played is touched.
   The game's painting sits behind every screen, the "pass the phone to..." screens become a full poster, titles use the site's own lettering, and buttons get a raised edge. */
(function(){"use strict";var W=window,d=document,h=d.documentElement;if(W.__onedev)return;W.__onedev=1;
var P=location.pathname.split("/").filter(Boolean),i=P.indexOf("tablet"),G=i>0?P[i-1]:"";if(!G)return;
var A="/art/cards/"+G+".webp",own={avalon:1,deception:1,wise:1}[G],light={telestrations:1,fakeartist:1,popcorn:1}[G];h.classList.add("od","od-"+G);
var T=own?"":"font-family:Caprasimo,Georgia,serif!important;font-weight:400!important;letter-spacing:0!important;";
var s=d.createElement("style");s.id="odC";s.textContent=
'@font-face{font-family:"Caprasimo";src:url(/lib/fonts/caprasimo.woff2) format("woff2");font-display:swap}@font-face{font-family:"Nunito";src:url(/lib/fonts/nunito-var.woff2) format("woff2");font-weight:200 1000;font-display:swap}@font-face{font-family:"Cinzel";src:url(/lib/fonts/cinzel-var.woff2) format("woff2");font-weight:400 900;font-display:swap}'+
(own?"":'html.od{--display:Caprasimo,Georgia,serif}')+
(G==="popcorn"?'':'html.od body{font-family:Nunito,system-ui,sans-serif}')+
/* the painting, behind everything */
'html.od body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:url('+A+') 50% 25%/cover no-repeat;opacity:'+(light?".16":".24")+';animation:none}'+
/* titles and buttons */
'html.od .top .t,html.od .panel h3,html.od .card .w{'+T+'}'+
'html.od .btn,html.od .opt,html.od .ib{font-family:'+(own?'inherit':'Nunito,system-ui,sans-serif')+'}'+
'html.od .btn:not(.s):not(.sec):not(:disabled){box-shadow:0 4px 0 rgba(0,0,0,.38),0 8px 18px rgba(0,0,0,.22),inset 0 2px 0 rgba(255,255,255,.3)}html.od .btn:not(:disabled):active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.38)}'+
'html.od .panel h3 small,html.od .panel h3 span,html.od .top .t small,html.od .top .t span{font-family:Nunito,system-ui,sans-serif!important;font-weight:800!important}'+
/* "Pass the phone to..." : a poster. Screens that show a secret card start at the top and keep the plain backdrop. */
'html.od .cover:not([style*="flex-start"]){--ow:#fff6e4}'+
'html.od body .cover.odp.odp{position:fixed;inset:0;max-width:none!important;width:auto!important;margin:0!important;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;text-align:center;color:#fff6e4;padding:24px 20px max(34px,calc(env(safe-area-inset-bottom) + 22px));background:linear-gradient(rgba(10,6,14,.05) 0,rgba(10,6,14,.2) 32%,rgba(10,6,14,.86) 60%,rgba(10,6,14,.97) 100%),url('+A+') 50% 20%/cover no-repeat #0a060e}'+
'html.od .cover.odp .small,html.od .cover.odp .hint{color:#f3e4c4;font:800 17px/1.35 Nunito,system-ui,sans-serif;margin:0;max-width:34em}'+
'html.od .cover.odp .nm,html.od .cover.odp .big{font:400 clamp(44px,13vw,84px)/1.02 Caprasimo,Georgia,serif;color:#ffd96a;text-shadow:0 3px 0 rgba(0,0,0,.45),0 8px 26px rgba(0,0,0,.6);margin:2px 0 4px;letter-spacing:0;overflow-wrap:anywhere}'+
'html.od .cover.odp .big{font-size:clamp(34px,9vw,60px)}'+
'html.od .cover.odp .btn{width:100%;max-width:440px;margin:12px 0 0;padding:17px 16px;font-size:20px;border-radius:18px}'+
'@media(max-width:520px){html.od-popcorn .top{gap:6px}html.od-popcorn .top .btn,html.od-popcorn .top button{width:auto;flex:0 0 auto;min-width:0;padding:9px 10px!important;font-size:14px!important;gap:4px;white-space:nowrap}html.od-popcorn .top{flex-wrap:wrap;position:relative}html.od-popcorn .top>div:nth-child(2){width:100%;gap:8px!important;margin-top:10px}html.od-popcorn .top>div:nth-child(2)>.muted{flex:1}html.od-popcorn .top>:nth-child(n+3){position:absolute!important;right:0;top:-6px;margin:0!important}}'+
'html.od-popcorn .cover.odp .muted{color:#f3e4c4;font-weight:800}html.od-popcorn .cover.odp .stack{width:100%;display:flex;flex-direction:column;align-items:center}html.od-popcorn .cover.odp .link{color:#ffe9b0}'+
'html.od-soclover .cover.odp .btn{color:#2a1a0c}html.od-soclover .cover.odp>div:not(.big){font-weight:800}html.od .cover.odp>.in{max-width:560px;width:100%}'+
'html.od-fakeartist .cover.odp .btn:not(.s){background:#ffd23f;color:#2a1a0c}html.od-fakeartist .cover.odp .nm{color:#ffd96a!important}'+
/* phone held sideways: the painting on the left, the words on the right */
'@media (orientation:landscape){html.od body .cover.odp.odp{align-items:center;justify-content:center;padding-left:46%;background:linear-gradient(90deg,rgba(10,6,14,0) 18%,rgba(10,6,14,.9) 50%,rgba(10,6,14,.97) 100%),url('+A+') 0 25%/auto 118% no-repeat #0a060e}html.od .cover.odp .nm{font-size:clamp(40px,7vw,96px)}html.od .cover.odp .big{font-size:clamp(28px,4.6vw,64px)}}'+
'@media (orientation:landscape) and (max-aspect-ratio:3/2){html.od body .cover.odp.odp{background-size:auto,cover;background-position:0 0,30% 25%}}'+
'@media (prefers-reduced-motion:no-preference){html.od .cover.odp>*{animation:odU .35s backwards}html.od .cover.odp .btn{animation-delay:.08s}@keyframes odU{from{opacity:0;transform:translateY(16px)}}}';
d.head.appendChild(s);
/* the page's own background moves to <html>, so the painting can sit between it and the game */
function bg(){var c=getComputedStyle(d.body),b=c.backgroundImage,k=c.backgroundColor;h.style.setProperty("background",(b!=="none"?b+" ":"")+"","important");h.style.setProperty("background-color",k==="rgba(0, 0, 0, 0)"?"#120c18":k,"important");if(b!=="none")h.style.setProperty("background-image",b,"important");h.style.setProperty("background-attachment","fixed","important");d.body.style.setProperty("background","none","important")}
/* mark the pass screens: fixed covers with a name and nothing secret on them */
function mark(){if(G==="popcorn"){var z=d.querySelectorAll(".center:not(.odp)");for(var j=0;j<z.length;j++)if(/^\s*Round \d+ · Movie \d+\s*Pass the/.test(z[j].textContent))z[j].classList.add("cover","odp")}var L=d.querySelectorAll(".cover");for(var i=0;i<L.length;i++){var c=L[i];if(c.classList.contains("odp"))continue;if(/flex-start/.test(c.getAttribute("style")||""))continue;if(c.querySelector("button")&&/privately looks|pass|hand the|turn to|your turn|look away|peek|only you/i.test(c.textContent)&&!c.querySelector(".card,canvas,input,textarea,.sheet"))c.classList.add("odp")}}
function go(){bg();mark();new MutationObserver(mark).observe(d.body,{childList:true,subtree:true})}
d.body?go():d.addEventListener("DOMContentLoaded",go)})();
