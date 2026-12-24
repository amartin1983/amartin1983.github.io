/* gnstage (Dec 24, 2026): the TV table for every "everyone's phone" game that uses remote/gn-duo.js.
   - the game's own painting as a big soft backdrop (TV and phones)
   - the table fills the TV: it grows or shrinks by itself so nothing scrolls
   - per-game layout and look: add a line to T.  light:1 = the page has dark text, so the backdrop is veiled in cream. */
(function(){"use strict";var W=window,d=document;if(W.GNStage)return;
var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";
var wood="background:linear-gradient(180deg,rgba(74,45,24,.96),rgba(44,25,12,.97))!important;border:1px solid rgba(255,214,150,.28)!important;color:#fff4df!important";
var T={
 azul:{css:"@ .tvg{grid-template-columns:330px 1fr;gap:18px;align-items:center}@ .tvg .fac{width:100px;height:100px;padding:15px;box-shadow:0 6px 0 #a98a50,0 12px 22px rgba(0,0,0,.5)}@ .tvg .fac .tile{--s:32px}@ .facs{gap:9px}@ .tvg .mini{--s:21px}@ .tvg .others{gap:12px}@ .pb{margin:0;background:linear-gradient(160deg,#fbf1dc,#e6d2a8);box-shadow:0 10px 24px rgba(0,0,0,.45)}@ .center{background:rgba(8,28,48,.6);border-color:rgba(255,255,255,.35)}"},
 camelup:{css:"@{display:grid;grid-template-columns:1fr 300px;gap:0 16px;align-items:start}@>.top{grid-column:1/-1}@>.tv{grid-row:2/span 4;grid-column:1}@>.panel,@>.pls{grid-column:2;margin:0 0 10px}@ .pls{display:grid;grid-template-columns:1fr 1fr;gap:6px}@ .pl{margin:0}@ .bets{flex-wrap:wrap}@ .track{box-shadow:0 12px 30px rgba(70,30,0,.5)}@ .log{max-height:150px;overflow:hidden}"},
 kingdomino:{css:"@ .tvg{grid-template-columns:400px 1fr;gap:18px;align-items:center}@ .tvg .others{gap:12px}@ .lines{zoom:1.35}@ .pb{margin:0;background:linear-gradient(160deg,#fbf3df,#e3d0a3);box-shadow:0 10px 24px rgba(0,0,0,.45)}@ .lines{background:rgba(20,40,14,.62);border-radius:18px;padding:10px}",cols:1},
 qwixx:{light:1,css:"@ .tvg{grid-template-columns:1fr}@ .tvg .others{grid-template-columns:1fr 1fr;gap:12px}@ .dice{min-height:54px;display:flex;justify-content:center;align-items:center;gap:10px}@ .pb{margin:0;box-shadow:0 10px 24px rgba(0,0,0,.22)}"},
 lostcities:{css:"@ .tv{max-width:none}@ .slot,@ .deck .cd{box-shadow:0 8px 18px rgba(0,0,0,.45)}"},
 thegame:{css:"@{display:grid;grid-template-columns:1fr 250px;gap:0 18px;align-items:start}@>.top,@>.banner{grid-column:1/-1}@>.tv{grid-row:3/span 8;grid-column:1}@>.pl,@>.panel{grid-column:2;margin:0 0 8px}@ .pile{box-shadow:0 14px 30px rgba(0,0,0,.55)}@ .log{max-height:140px;overflow:hidden}"},
 themind:{css:"@ .tv{display:grid;grid-template-columns:1fr 300px;gap:22px;align-items:center}@ .tv>.banner{grid-column:1/-1;margin:0}@ .pile{min-height:300px;display:grid;place-items:center;margin:0}@ .big.empty{font-size:44px!important;line-height:1.25!important;padding:20px;text-align:center}@ .pl{padding:12px 14px}"},
 justone:{css:"@{display:flex;flex-direction:column;justify-content:center;gap:10px}@>.top{align-self:stretch}@ .panel{font-size:1.25em;padding:26px;text-align:center}@ .score span{font-size:18px;padding:8px 16px}"},
 cartographers:{light:1,css:"@>.who{display:none}@ .tvg{grid-template-columns:230px 1fr;gap:14px;align-items:center}@ .edicts{grid-template-columns:1fr!important;gap:6px}@ .minis{grid-template-columns:repeat(var(--mc,4),1fr)!important;gap:10px}@>.banner{margin:4px 0}"},
 forbiddenisland:{css:"@ .tvg{grid-template-columns:560px 1fr;gap:20px;align-items:center}@ .isl{width:560px}"},
 skull:{css:"@ .mats{display:grid;grid-template-columns:repeat(var(--mc,3),1fr);gap:14px}@ .mat{padding:16px;background:rgba(30,16,8,.84);box-shadow:0 12px 26px rgba(0,0,0,.55)}@ .log{max-height:90px;overflow:hidden}"},
 loveletter:{css:"@{display:grid;grid-template-columns:1fr 280px;gap:0 18px;align-items:start}@>.top{grid-column:1/-1}@>.tv{grid-column:1;grid-row:2/span 4}@>.panel{grid-column:2;margin:0 0 10px}@ .pl{background:rgba(48,8,18,.86);box-shadow:0 8px 20px rgba(0,0,0,.4)}@ .log{max-height:220px;overflow:hidden}"},
 coup:{css:"@ .gwrap{align-items:center}@ .seats>*{box-shadow:0 12px 26px rgba(0,0,0,.6)}"},
 wavelength:{css:"@ .spec{font-size:.82em}"},flip7:{},huesandcues:{raw:1},carcassonne:{raw:1},hive:{raw:1},skyteam:{raw:1},patchwork:{raw:1},sevenwonders:{raw:1},airlandsea:{raw:1},
 quacks:{w:1100},hanabi:{w:760},thecrew:{w:820},tickettoride:{w:720},fakeartist:{w:1000}
};
var C=T[SG]||{},ON=0,tv=0,z=1,tm=0,mo=null,bg=null;
var root=location.pathname.indexOf("/"+SG+"/")>=0?location.pathname.slice(0,location.pathname.lastIndexOf("/"+SG+"/")+1):"/";
function css(){if(d.getElementById("gnSTc"))return;var s=d.createElement("style");s.id="gnSTc";
 s.textContent="#gnSTb{position:fixed;inset:0;z-index:-1;overflow:hidden;background:#120c0a;pointer-events:none}#gnSTb i{position:absolute;inset:-30px;background:center/cover no-repeat;filter:blur(9px) saturate(1.1)}#gnSTb b{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,rgba(8,6,10,.42),rgba(8,6,10,.8))}#gnSTb.lt b{background:radial-gradient(ellipse at 50% 38%,rgba(255,251,240,.8),rgba(246,234,208,.93))}"+
 "html.gnSTh{background:#120c0a!important}body.gnSTg{background:none!important}"+
 "body.gnST{overflow:hidden!important}body.gnST #app{max-width:none!important;margin-top:0!important;margin-right:0!important;margin-bottom:0!important;padding:0 16px 10px!important;box-sizing:border-box!important;min-height:0!important}"+
 "body.gnST #app>.top{margin:0 -16px 10px!important;padding:9px 16px!important;background:rgba(10,8,14,.82);color:#fff8e8;border-bottom:1px solid rgba(255,214,150,.22)}body.gnST #app>.top .ib{background:rgba(255,255,255,.12);color:#fff}"+
 "body.gnST #app>.banner,body.gnST #app .tv>.banner{background:rgba(10,8,14,.72)!important;color:#fff8e8!important;border:1px solid rgba(255,214,150,.4)!important;font-size:21px;padding:10px 14px;margin:0 0 12px}body.gnST #app .banner small{color:#f0d9b0!important;font-size:14px}"+
 "body.gnST.gnSTl #app>.banner{background:rgba(255,255,255,.92)!important;color:#221a10!important;border-color:rgba(60,40,10,.25)!important}body.gnST.gnSTl #app .banner small{color:#6b5a3c!important}"+
 "body.gnST #gnTipB{display:none!important}body.gnST .turn{animation:gnSTt 2.2s ease-in-out infinite}@keyframes gnSTt{50%{filter:brightness(1.1)}}@media (prefers-reduced-motion:reduce){body.gnST .turn{animation:none}}"+
 (C.css||"").replace(/@(?!media|keyframes)/g,"body.gnST #app");d.head.appendChild(s)}
function back(){if(C.nobg)return;if(!bg){bg=d.createElement("div");bg.id="gnSTb";if(C.light)bg.className="lt";bg.innerHTML="<i></i><b></b>";bg.firstChild.style.backgroundImage="url("+root+"art/cards/"+SG+".webp)";var im=new Image();im.onerror=function(){bg.style.display="none";d.body.classList.remove("gnSTg")};im.src=root+"art/cards/"+SG+".webp"}
 if(!bg.isConnected)d.body.insertBefore(bg,d.body.firstChild);d.documentElement.classList.add("gnSTh");d.body.classList.add("gnSTg")}
function wide(){return innerWidth>=900&&innerWidth>innerHeight*1.2}
function set(a,k){z=k;a.style.zoom=k;a.style.width=(C.w?Math.min(C.w,innerWidth/k):innerWidth/k)+"px";a.style.setProperty("margin-left",C.w?Math.max(0,(innerWidth/k-C.w)/2)+"px":"0","important")}
function tall(a){return a.getBoundingClientRect().height*(CSSz?1:z)}
/* does getBoundingClientRect already include zoom? (Chrome 128+ yes, older no) */
var CSSz=(function(){try{var e=d.createElement("div");e.style.cssText="position:absolute;zoom:2;width:10px;height:10px;visibility:hidden";d.body.appendChild(e);var r=e.getBoundingClientRect().height>15;e.remove();return r}catch(e){return true}})();
function fit(force){if(!ON||!tv)return;var a=d.getElementById("app");if(!a)return;if(!wide()){clear();return}
 d.body.classList.add("gnST");d.body.classList.toggle("gnSTl",!!C.light);
 var n=a.querySelectorAll(".minis>*,.mats>*").length;if(n)a.style.setProperty("--mc",SG==="skull"?(n<=4?2:3):Math.min(6,Math.max(2,n<=4?n:Math.ceil(n/2))));
 var H=innerHeight;if(!force){var h0=tall(a);if(h0<=H&&h0>=H*.86)return}
 var lo=.42,hi=1.55,best=.42;for(var i=0;i<7;i++){var m=(lo+hi)/2;set(a,m);if(tall(a)<=H&&a.scrollWidth<=a.clientWidth+2){best=m;lo=m}else hi=m}set(a,Math.floor(best*100)/100);
 var gap=H-tall(a);a.style.paddingTop="0";var t=a.querySelector(":scope>.top");if(t)t.style.setProperty("margin-bottom",(10+Math.max(0,gap*.35/z))+"px","important")}
function clear(){d.body.classList.remove("gnST","gnSTl");var a=d.getElementById("app");if(a){a.style.zoom="";a.style.width="";a.style.removeProperty("margin-left")}z=1}
function soon(){clearTimeout(tm);tm=setTimeout(function(){fit(false)},40)}
W.GNStage={on:function(seat){if(C.raw)return;css();back();ON=1;tv=seat<0;if(tv){if(!mo){mo=new MutationObserver(soon);var a=d.getElementById("app");if(a)mo.observe(a,{childList:true,subtree:true,characterData:true})}fit(true);setTimeout(function(){fit(true)},350)}else clear()},
 off:function(){ON=0;tv=0;clear();if(mo){mo.disconnect();mo=null}if(bg&&bg.isConnected)bg.remove();d.documentElement.classList.remove("gnSTh");d.body.classList.remove("gnSTg")}};
W.addEventListener("resize",function(){if(ON)fit(true)});
})();
