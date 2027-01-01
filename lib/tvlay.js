/* TV layout (Dec 23, 2026), modelled on Codenames: one 60px bar (title left, round buttons right), a side column
   (whose turn, players, story) on the left, the board as big as it can be on the right, and no page scrolling.
   Used by every online game when it runs in TV mode on a wide screen. Turn off: ☰ → "TV layout" (localStorage gn_tvlay = "old").
   Per-game changes: add a line to CFG. */
(function(){"use strict";
var W=window,d=document,SG=location.pathname.split("/").filter(Boolean).slice(-1)[0]||"",$=function(i){return d.getElementById(i)};
/* boards: the players' boards are the main thing, so they go beside/below the table, not in the side column
   panel:"main" = the panel is something everyone reads (answers, results), keep it under the board
   side = width of the side column */
var CFG={
 wingspan:{boards:"right",cols:2,split:.36,tm:1.12,css:"body.gnTL .tray .bc{height:auto;padding-bottom:7px}body.gnTL .tray .bc .bn{height:auto;min-height:40px;font-size:11px;letter-spacing:-.02em;line-height:1.05;align-items:flex-start}body.gnTL .goals{grid-template-columns:repeat(4,minmax(0,1fr))}body.gnTL .goal{font-size:10px;padding:5px 4px;overflow-wrap:anywhere}body.gnTL .tray .bc .pw{display:none}"},nimmt:{mw:.95},sheriff:{side:330},diamant:{side:300},dreamtales:{side:250,mw:1},istanbul:{css:"body.gnTL .isb .nm{font-size:11.5px;line-height:1.05;letter-spacing:-.02em;white-space:normal}body.gnTL .isb .em{font-size:19px;margin-top:2px;line-height:1.1}body.gnTL .isb .tk{gap:1px;flex-wrap:nowrap}"},machikoro:{css:"body.gnTL #meBox .lmk .rl{font-size:6.5px;letter-spacing:0;overflow:hidden}body.gnTL #meBox .lmk .nm{font-size:8.6px;padding:0 1px;letter-spacing:-.02em}"},zooloretto:{boards:"right",split:.3,css:"body.gnTL #opps .encs{grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:5px}body.gnTL #opps .enc{padding:4px;min-width:0}body.gnTL #opps .enc .grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}body.gnTL #opps .enc.c4 .grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}body.gnTL #opps .enc .grid>*{min-width:0;width:auto!important}body.gnTL #opps .stsp{width:28px}body.gnTL #opps .enc .sign{gap:1px;font-size:9px;margin-bottom:2px}body.gnTL #opps .enc .sign b{padding:0 3px;font-size:10px}body.gnTL #opps .zoo{min-width:250px;box-sizing:border-box}body.gnTL #opps .stalls{flex-wrap:wrap}body.gnTL #opps .enc .sign span:not(.grow){display:none}body.gnTL #opps .zoo{padding:6px}body.gnTL #opps .barn{margin-top:5px;padding:4px}body.gnTL #opps .enc{padding-top:17px}body.gnTL #opps .pts{color:#3a2600!important}"},railroadink:{boards:"right"},mancala:{max:1.15},linkee:{side:290},skyjo:{boards:"right",cols:2,split:.4,css:"body.gnTL .gxseat{display:none!important}body.gnTL .gxtv{padding:18px 14px!important;min-height:0!important;border-radius:28px!important;min-width:330px}",nofill:1},
 loteria:{side:236},deception:{side:400},chameleon:{side:330},decrypto:{side:200},huesandcues:{side:180},spyfall:{side:210},werewords:{side:330},fakeartist:{side:200},telestrations:{side:180},monikers:{side:190},cockroachpoker:{side:330,css:"body.gnTL #panel .bg0 b{font-size:11px}body.gnTL #panel .bg0{width:66px;height:78px}"},rebirth:{css:"body.gnTL #table .legend{display:none}"},tokaido:{side:270,css:"body.gnTL .road{grid-template-columns:repeat(10,1fr)}body.gnTL #opps .stats{gap:3px;font-size:14px}body.gnTL #opps .stats span{padding:2px 5px}body.gnTL #opps .op{padding:6px 8px}body.gnTL #opps .pbar i{width:6px}"},puertorico:{side:215,css:"body.gnTL.gnOver #meBox{display:none!important}body.gnTL .felt{padding:7px}body.gnTL .bc{font-size:13px}"},soclover:{side:170},tworooms:{side:180},yacht:{me:"right",split:.5},colt:{status:"main",css:"body.gnTL .train{width:100%;min-width:0;box-sizing:border-box}body.gnTL .car{width:auto!important;flex:1 1 0;min-width:0}body.gnTL .car .lb{font-size:25px;line-height:1.1;white-space:nowrap}body.gnTL .car .roof{min-height:38px}body.gnTL .car .body{min-height:84px;padding-top:16px}body.gnTL .car .body span,body.gnTL .car .roof span{font-size:28px;line-height:1.1}"},concordia:{side:225,css:"body.gnTL #table .felt{display:grid!important;grid-template-columns:minmax(0,1fr) 31%;gap:0 8px}body.gnTL #table .cmap{grid-column:1;grid-row:1;width:100%!important}body.gnTL #table .disp{grid-column:2;grid-row:1;display:flex;flex-direction:column;flex-wrap:nowrap;gap:6px;margin:0;min-width:0}body.gnTL #table .disp .cc{flex:1 1 0;min-height:0;min-width:0;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:center;gap:0 4px;text-align:left;padding:2px 3px 2px 5px;font-size:13.5px;letter-spacing:-.03em;line-height:1.1;position:relative}body.gnTL #table .disp .cc .e{grid-row:1/span 2;font-size:16px;margin:0}body.gnTL #table .disp .cc .gd{grid-column:2;font-size:12.5px;letter-spacing:-.05em;word-spacing:-.16em;opacity:1;white-space:nowrap}body.gnTL #table .disp .cc[data-sur]:not([data-sur=\"\"]):after{content:attr(data-sur);position:absolute;left:0;bottom:0;padding:0 3px;border-radius:9px;background:#7a2a0a;color:#fff;font-size:13px;line-height:1.25;font-weight:800}body.gnTL #table .surn{display:none}body.gnTL .hand .cc .gd{font-size:11.5px}body.gnTL .hand .cc{font-size:12.5px;letter-spacing:-.02em}"},everdell:{side:206,css:"body.gnTL #table .mead{grid-template-columns:repeat(8,minmax(0,1fr))}body.gnTL #table .locs{grid-template-columns:repeat(6,minmax(0,1fr))}body.gnTL #table .loc{font-size:13px;min-height:34px}body.gnTL #table .ec{min-height:84px}body.gnTL #table .ec .nm{font-size:12px;min-height:26px}"},loteria:{css:"body.gnTL .lc .no{font-size:15px}body.gnTL .ltab{max-width:640px;flex-basis:480px}body.gnTL .ltab .lc{aspect-ratio:1.18}body.gnTL .ltab .lc .e{font-size:44px;margin-top:5%}body.gnTL .ltab .lc .nm{font-size:15px}"},frontline44:{},bomb:{},smart10:{max:1.25,strict:1,css:"body.gnTL #table .it{font-size:12px;padding:7px 5px 7px 31px}body.gnTL #table .it .n{left:5px}"},dito:{panel:"main",side:250},clue:{off:1},rivercity:{off:1},magicalathlete:{off:1},lcr:{off:1}
};
/* Dec 30, 2026: games whose own player card holds nothing private: the card goes in the side column and the board gets the whole height */
"chess checkers backgammon battleship connect4 mancala sorry liarsdice lasvegas nothanks dominoes uno skyjo cockroachpoker avalon forsale scout frontline44".split(" ").forEach(function(k){CFG[k]=Object.assign({ms:1},CFG[k])});
CFG.forsale=Object.assign({side:300},CFG.forsale);CFG.frontline44=Object.assign({side:340},CFG.frontline44);CFG.liarsdice=Object.assign({side:290,css:"body.gnTL:not(.gnOver) #opps,body.gnTL:not(.gnOver) #meBox{display:none!important}"},CFG.liarsdice);CFG.lasvegas=Object.assign({side:270,css:"body.gnTL:not(.gnOver) #panel .panel:has(button:not(.alt)) .small{display:none}"},CFG.lasvegas);
var C=CFG[SG]||{};if(C.off)return;
function old(){try{return localStorage.getItem("gn_tvlay")==="old"}catch(e){return false}}
if(old()){W.__gnTLold=1;return}
var g=$("game"),grid=g&&g.querySelector(".gridtv"),top=g&&g.querySelector(".top"),T=$("table"),P=$("panel"),S=$("status"),O=$("opps"),M=$("meBox"),L=$("log");
if(!grid||!top||!T||!P||!O||!S||grid.children.length<2)return;
W.__gnTL=1;
var A=T.parentNode,B=O.parentNode,LC=L;while(LC&&LC.parentNode!==B)LC=LC.parentNode;
var home=[S,P,O,M].filter(Boolean).map(function(e){return[e,e.parentNode,e.nextSibling]});
var st=d.createElement("style");st.textContent=
"body.gnTL{overflow:hidden!important}"+
"body.gnTL #app,body.gnTL .wrap{max-width:none!important;padding:0!important;margin:0!important;min-height:0!important}"+
"body.gnTL #game{position:fixed;inset:0;display:flex;flex-direction:column;overflow:hidden;z-index:1;margin:0;padding:0}"+
"body.gnTL #game.hidden{display:none!important}"+
/* the bar */
"body.gnTL #game>.top{position:relative!important;top:0!important;flex:none;height:60px;margin:0!important;padding:0 370px 0 18px!important;box-sizing:border-box;gap:10px;border-radius:0;overflow:visible!important}"+
"body.gnTL #game>.top>.ib,body.gnTL #game>.top>.grow,body.gnTL #game>.top>#gnc{display:none!important}"+
"body.gnTL #game>.top>b{font-size:22px!important;max-width:none}body.gnTL #tInfo{font-size:14px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
"#gnTB{display:none}body.gnTL #gnTB{display:flex;gap:9px;align-items:center;position:absolute;right:14px;top:11px;z-index:9}"+
"#gnTB button{height:38px;min-width:42px;padding:0 13px;border-radius:999px;border:1px solid rgba(255,255,255,.24);background:rgba(12,18,28,.72);color:#fff;font:700 14px/1 system-ui,-apple-system,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;white-space:nowrap}"+
"#gnTB button.gncH{display:inline-flex!important}#gnTB button.r{width:38px;min-width:38px;padding:0;font-size:19px;background:rgba(20,16,12,.8)}#gnTB button:hover,#gnTB button:focus-visible{outline:3px solid #f4c24a;outline-offset:1px}"+
/* body of the screen */
"body.gnTL #gBanner{flex:none;padding:0 16px}body.gnTL #gBanner:empty{display:none}"+
"body.gnTL #game .gridtv{flex:1 1 0;min-height:0;display:grid!important;grid-template-columns:var(--gnsw,250px) minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important;gap:16px!important;padding:10px 14px 12px 18px;box-sizing:border-box;align-items:stretch!important;margin:0!important}"+
"body.gnTL .gnMain{grid-column:2!important;grid-row:1!important;min-width:0;min-height:0;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:8px;overflow:hidden;position:relative}"+
"body.gnTL .gnSide{grid-column:1!important;grid-row:1!important;min-width:0;min-height:0;display:flex!important;flex-direction:column;gap:8px;overflow:hidden}"+
"body.gnTL .gnMain>#table{flex:none;margin:0!important;max-width:none!important;max-height:none!important;box-sizing:border-box}"+
"body.gnTL .gnSide>*{flex:none;margin:0!important;min-width:0;max-width:100%;box-sizing:border-box}"+
"body.gnTL .gnSide #status{font-size:14px;line-height:1.3;text-align:left!important;padding:0 2px;opacity:1;color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.6);min-height:0}body.gnTL .gnSide #status>.small,body.gnTL .gnSide #status>.muted,body.gnTL .gnSide #status>div:only-child{color:#fff!important;opacity:1!important;text-align:left!important}body.gnTL #status.dup{display:none}body.gnTL .gnMain>#status{flex:none;margin:0!important}body.gnTL .gnSide .gnsB{gap:5px!important;margin:6px 0 0!important}body.gnTL .gnSide .gnsB span{padding:3px 10px 3px 4px!important;gap:6px!important;font-size:13px!important;border-width:1px!important}body.gnTL .gnSide .gnsB i{width:20px!important;height:20px!important;font-size:11px!important}body.gnTL #table.gnFill>.felt{max-width:none!important;width:100%;height:100%!important;min-height:0!important;margin:0!important;box-sizing:border-box}body.gnTL #table.gnFill>.gxtv{padding:64px 120px!important}body.gnTL #table.gnFill>.uxtv{padding:24px!important}body.gnTL .gnMain>#table>.felt{max-width:none!important;margin:0!important}body.gnTL .gnSide #status:empty,body.gnTL #meBox:empty,body.gnTL #panel:empty{display:none}"+
"body.gnTL .gnSide #panel{position:static!important;width:auto!important;overflow:auto;scrollbar-width:none}body.gnTL .gnSide #panel::-webkit-scrollbar{display:none}"+
"body.gnTL .gnSide #panel>.card,body.gnTL .gnSide #panel .card{padding:10px 12px;margin:0 0 6px}body.gnTL .gnSide #panel h2,body.gnTL .gnSide #panel h3{font-size:16px!important;line-height:1.25;margin:0 0 4px}"+
"body.gnTL .gnSide #panel input[type=text],body.gnTL .gnSide #panel input:not([type]),body.gnTL .gnSide #panel input[type=number]{min-width:0;flex:1 1 50px}"+
"body.gnTL .gnMain>#panel{width:100%;flex:none;margin:0!important}"+
"body.gnTL #opps{display:flex!important;flex-direction:column;gap:6px;overflow:hidden}body.gnTL #opps>*{margin:0!important;min-width:0;flex:none}"+
"body.gnTL .gnMain>#opps{max-width:none}"+
"body.gnTL .gnSide>.gnLog{flex:1 1 0;min-height:0;overflow:hidden;padding:9px 12px}body.gnTL .gnSide>.gnLog .btn{padding:4px 10px;font-size:12px;min-height:0}body.gnTL .gnSide>.gnLog .log{max-height:none!important;overflow:hidden;font-size:12.5px}body.gnTL .gnSide>.gnLog.no{display:none}"+
"body.gnTL #tvQR,body.gnTL #gnJC{display:none!important}body.gnTL #gnnTV{display:none!important}body.gnTL #gnGo{display:none!important}"+
"body.gnTL.gnOver .gnSide #panel{display:flex;flex-direction:column}body.gnTL.gnOver .gnSide #panel>*{order:3;flex:none}body.gnTL.gnOver .gnSide #panel>.panel:first-child{order:0}body.gnTL.gnOver .gnSide #panel>#again{order:1;margin:0 0 6px}body.gnTL.gnOver .gnSide #panel>#toMenu{order:2;margin:0 0 8px}body.gnTvQ #rmSeats .seat{padding-top:5px;padding-bottom:5px}"+
"body.gnTL .gnNo{display:none!important}body.gnTL.gnOver #game .gridtv{--gnsw:min(400px,40vw)!important}";
if(C.side)st.textContent+="body.gnTL #game .gridtv{--gnsw:"+C.side+"px}";if(C.css)st.textContent+=C.css;d.head.appendChild(st);
/* bar buttons: same order and look in every game */
var bar=d.createElement("div");bar.id="gnTB";
function mk(t,label,fn,cls){var b=d.createElement("button");b.type="button";b.innerHTML=t;b.title=label;b.setAttribute("aria-label",label);if(cls)b.className=cls;b.onclick=function(e){e.stopPropagation();fn(b)};bar.appendChild(b);return b}
mk("📱 Join","Show the join code",function(){if(W.__gnJoin)W.__gnJoin()});
if($("tRules"))mk("📜 Rules","Rules",function(){$("tRules").click()});
var sb=$("tSnd")&&mk("🔊","Sound",function(){$("tSnd").click();snd()});function snd(){if(sb)sb.textContent=$("tSnd").textContent||"🔊"}
if($("tMenu"))mk("⚙️","Game options",function(){$("tMenu").click()});
mk("☰","Menu",function(){if(W.__gnGoOpen)W.__gnGoOpen([{t:"🚪",x:"Leave this game",f:function(){var q=$("tQuit");if(q)q.click()}}])},"r");
g.appendChild(bar);/* outside .top: the phone menu kit hides ☰ and 🔊 buttons in there */
var on=false,H=function(e){return e.getClientRects().length>0};
function want(){var tv=d.body.classList.contains("tv");return tv&&innerWidth>=900&&innerWidth>innerHeight*1.2&&H(g)}
function zr(e){return W.gnZr?W.gnZr(e):e.getBoundingClientRect()}
function setZ(e,z,w){e.style.zoom=z===1?"":z;e.style.width=w?w+"px":""}
function enter(){on=true;d.body.classList.add("gnTL");A.classList.add("gnMain");B.classList.add("gnSide");if(LC)LC.classList.add("gnLog");
 if(C.panel==="main")A.appendChild(P);else B.insertBefore(P,B.firstChild);if(C.status==="main")A.appendChild(S);else B.insertBefore(S,B.firstChild);if(C.boards)A.appendChild(O);if(M){if(C.ms)B.insertBefore(M,O.parentNode===B?O:LC||null);else A.appendChild(M)}d.documentElement.scrollTop=0;W.scrollTo(0,0)}
function leave(){on=false;d.body.classList.remove("gnTL","gnOver");A.classList.remove("gnMain");B.classList.remove("gnSide");if(LC)LC.classList.remove("gnLog","no");
 home.slice().reverse().forEach(function(x){x[1].insertBefore(x[0],x[2]&&x[2].parentNode===x[1]?x[2]:null)});[T,P,O,M,S].forEach(function(e){if(e)setZ(e,1)})}
/* biggest size at which e fits w x h. Text boards grow with zoom; drawn boards (as tall as they are wide) are narrowed instead. */
function best(e,w,h,max,min){NW=0;var q=best1(e,w,h,max,min);if(q===0){NW=1;best1(e,w,h,max,min);NW=0}
 /* one long word shouldn't shrink the whole card to a strip */
 if(C.strict&&e===T&&((+e.style.zoom||1)<.8||e.offsetWidth*(+e.style.zoom||1)<w*.6)){var s=C.strict;C.strict=0;best1(e,w,h,max,min);C.strict=s}}
var NW=0;
function best1(e,w,h,max,min){
 function ok(z,k){setZ(e,z,Math.floor(w*k/z));var r=zr(e);if(r.height>h+1)return false;if(!NW&&e.scrollWidth>e.clientWidth+(C.tol||(d.documentElement.classList.contains("gnt")?16:4)))return false;var f=e.firstElementChild;if(!f||!C.strict||e!==T)return true;for(var i=0;i<f.children.length;i++)if(f.children[i].scrollWidth>f.children[i].clientWidth+4&&f.children[i].clientWidth)return false;return true}
 var lo,hi,i,m,za=0,kb=0;
 if(ok(1,1)){lo=1;hi=max;if(ok(hi,1))return;for(i=0;i<4;i++){m=(lo+hi)/2;if(ok(m,1))lo=m;else hi=m}ok(Math.round(lo*100)/100,1);return}
 if(ok(min,1)){lo=min;hi=1;for(i=0;i<5;i++){m=(lo+hi)/2;if(ok(m,1))lo=m;else hi=m}za=lo}
 if(za<.92){lo=.3;hi=1;if(ok(1,lo)){for(i=0;i<5;i++){m=(lo+hi)/2;if(ok(1,m))lo=m;else hi=m}kb=lo}}
 if(!za&&!kb){/* both */for(m=1;m>=min-.01;m-=.1)if(ok(m,.75)||ok(m,.55)||ok(m,.42)||ok(m,.32))return;ok(min,1);return 0}
 if(kb>za)ok(1,Math.floor(kb*100)/100);else ok(Math.floor(za*100)/100,1)}
/* bigger windows than the TV's 960x540 (computers, iPads): the side column and the player card grow with them */
function KK(){var k=Math.min(innerWidth/960,innerHeight/540);return k<=1.08?1:Math.round(Math.min(1.9,1+(k-1)*.72)*100)/100}
var SW=C.side||250,k9=0;
var key="",hT=0,hP=0;
/* one person playing the computer (Quick play → Just me): their own board sits beside the table and the computers go in the side column */
var SO={rebirth:.62,concordia:.75,everdell:.68,burgundy:.64,puertorico:.74,machikoro:.6,spiceroad:.66,tokaido:.73,takenoko:.6,istanbul:.64,waterdeep:.6,kingdom:.66,catan:.7}[SG];
/* gnBig (set by gnquick): the panel is the play area, so it gets the middle and as much height as it needs */
var C0={boards:C.boards,panel:C.panel,side:C.side};
function big(){var g=d.body.classList.contains("gnBig");if(g===!!C.big)return;if(on)leave();O.style.cssText="";C.big=g;C.boards=g?0:C0.boards;C.panel=g?"main":C0.panel;key="";B.__k=""}
function lay(){big();if(SO&&!C.me&&d.body.classList.contains("gnSolo")){C.me="right";C.split=SO;key=""}if(C.boards&&!C.ms&&d.body.classList.contains("gnSolo")){if(on){leave();if(M)M.style.cssText="";O.style.cssText=""}C.boards=0;C.me="right";C.split=.42;key=""}if(W.__gnQuick&&C.panel!=="main"&&!C.boards&&!d.body.classList.contains("gnSolo")){C.panel="main";if(on)A.appendChild(P);key=""}var w=want();if(w!==on){if(w)enter();else leave();key=""}if(!on)return;
 if(C.panel!=="main"&&P.parentNode!==B)B.insertBefore(P,B.firstChild);if(C.status!=="main"&&S.parentNode!==B)B.insertBefore(S,B.firstChild);
 var G0=null;try{G0=G}catch(e){}var ov=!!(G0&&(G0.ph==="over"||G0.phase==="over"));d.body.classList.toggle("gnOver",ov);snd();
 var st0=(S.textContent||"").trim(),pt=(P.textContent||"").replace(/^[^A-Za-z]+/,"");S.classList.toggle("dup",S.parentNode===B&&(/^Waiting for/.test(st0)||(!!st0&&pt.indexOf(st0)===0)));
 if(C0.panel==="main"&&!C.big){var pw=ov?B:A;if(P.parentNode!==pw){if(ov)B.insertBefore(P,B.firstChild);else A.appendChild(P);P.style.zoom="";P.style.width="";key="";B.__k=""}}
 side(ov);main(ov)}
/* side column: panel first, then players, then the story if there's room */
function side(ov){var Hh=B.clientHeight;if(!Hh)return;var K=KK();if(K!==k9){k9=K;grid.style.setProperty("--gnsw",Math.round(SW*K)+"px");B.__k="";key=""}P.style.maxHeight="";var bw=B.clientWidth,one=function(e){setZ(e,K,K===1?0:Math.floor(bw/K))};if(P.parentNode===B)one(P);if(S.parentNode===B)one(S);if(M&&M.parentNode===B)one(M);if(LC)one(LC);
 var k=[Hh,Math.round(zr(P).height),Math.round(zr(S).height),M&&M.parentNode===B?Math.round(zr(M).height):0,O.parentNode===B?O.scrollHeight+O.childElementCount*1000:0,ov].join();if(B.__k===k)return zap();B.__k=k;
 if(LC)LC.classList.add("no");if(O.parentNode===B)one(O);
 var CH=ov&&P.parentNode===B?[].filter.call(P.children,function(e){return e.querySelector("svg,canvas,.bar,.bars,table")&&(!e.querySelector("table")||/race|recap|stats/i.test((e.textContent||"").slice(0,40)))&&!e.matches(".panel:first-child,button")}):[];
 [].forEach.call(P.querySelectorAll(".gnNo"),function(e){e.classList.remove("gnNo")});/* the end screen: charts go before the scores have to shrink */
 for(var cx=CH.length-1;cx>=0&&zr(P).height>Hh*1.06;cx--)CH[cx].classList.add("gnNo");
 var gap=8,used=(S.parentNode===B&&H(S)?zr(S).height+gap:0)+(M&&M.parentNode===B&&H(M)?zr(M).height+gap:0),ph=P.parentNode===B&&H(P)?zr(P).height:0,oh=O.parentNode===B?zr(O).height:0,left=Hh-used;
 if(O.parentNode===B)ov?O.style.setProperty("display","none","important"):O.style.display="";if(ov&&O.style.display==="none")oh=0;
 if(ph+oh+(oh?gap:0)>left){
  var need=oh?Math.min(oh,Math.max(left*.55,left-ph-gap)):0,pr=left-need-(oh?gap:0);
  if(ph>pr)shrink(P,pr,.62);ph=Math.min(pr,zr(P).height);
  if(oh){shrink(O,left-ph-gap,.5)}}
 B.__pz=P.style.zoom;B.__pw=P.style.width;
 if(LC){var u=0;[].forEach.call(B.children,function(c){if(c!==LC&&H(c))u+=zr(c).height+gap});if(Hh-u>84)LC.classList.remove("no")}}
function zap(){if(B.__pz){P.style.zoom=B.__pz;P.style.width=B.__pw}}
function shrink(e,h,min){var w=B.clientWidth,z;for(z=KK()*.94;z>=min-.001;z-=.06){setZ(e,Math.round(z*100)/100,Math.floor(w/z));if(zr(e).height<=h+1)return}}
function main(){/* 98% of the space, so nothing ends up flush against an edge */var h=Math.floor(A.clientHeight*.98),w=Math.floor(A.clientWidth*.985);if(!h||!w)return;var ex=C.boards?O:C.me?M:null,r=zr(T);if(ex===O&&!r.height){ex.style.setProperty("display","grid","important");ex.style.gridTemplateColumns="repeat("+(C.cols||2)+",minmax(0,1fr))";var k0=w+"e"+h+ex.childElementCount;if(key!==k0||zr(ex).height>h+1){best(ex,w,h,1.5,.4);key=k0}return}
 var ph=0;try{ph=G.ph||G.phase||0}catch(e){}
 var k=w+"x"+h+(ex?ex.childElementCount:""),same=k===key,rh=Math.round(r.height);
 if(ex){A.style.flexDirection="row";A.style.alignItems="center";ex.style.flex="none";
  if(same&&rh<=h+1&&Math.abs(rh-hT)<5&&Math.abs(zr(ex).height-hP)<5)return;var f=C.split||.4;
  if(C.boards)ex.style.setProperty("display","grid","important"),ex.style.gridTemplateColumns="repeat("+(C.cols||(ex.childElementCount>4?3:ex.childElementCount>1?2:1))+",minmax(0,1fr))";
  best(T,Math.floor(w*f)-4,h,C.tm||1.4,.45);best(ex,Math.max(160,w-Math.ceil(T.getBoundingClientRect().width*(W.gnZold&&W.gnZold()&&T.style.zoom||1))-12),h,1.4,.4);key=k;hT=Math.round(zr(T).height);hP=Math.round(zr(ex).height);return}
  if(d.documentElement.classList.contains("gnt")&&!T.classList.contains("gnFill")){w-=26;h-=30}
 /* a big hand or player board under the table gives way first, so the table never ends up cut off */
 var mh=0;if(M&&M.parentNode===A&&H(M)){var mK=KK();M.style.zoom=mK===1?"":mK;/* a hand of cards takes the width it needs, or the cards end up as slivers */if(C.mw&&innerHeight>=640){M.style.width=Math.floor(w*C.mw/mK)+"px";for(var mq=C.mw;mq>.3&&zr(M).height>h*.42;mq-=.05)M.style.width=Math.floor(w*mq/mK)+"px"}else if(C.mw)M.style.width="";for(var mz=mK*.95;mz>=.42&&zr(M).height>h*.44;mz-=.05)M.style.zoom=Math.round(mz*100)/100;mh=zr(M).height+8}if(S.parentNode===A&&H(S))mh+=S.offsetHeight+8;if(P.parentNode===A&&H(P)){if(C.big){P.style.width="";for(var pz=KK();pz>.36;pz-=.05){P.style.zoom=Math.round(pz*100)/100;if(zr(P).height<=($("pad")?h*.97:h*.76-mh))break}mh+=zr(P).height+8}else{P.style.zoom=Math.round(70*KK())/100;mh+=Math.min(h*.5,zr(P).height)+8}}h-=mh;
 var fc=T.firstElementChild;if(fc&&!C.nofill&&fc.matches(".gxtv,.uxtv")){w=A.clientWidth-26;h=A.clientHeight-30;T.classList.add("gnFill");for(var fz=1;fz>.5;fz-=.08){T.style.zoom=fz===1?"":fz;T.style.width=Math.floor(w/fz)+"px";T.style.height=Math.floor(h/fz)+"px";if(fc.scrollHeight<=fc.clientHeight+2&&inside(fc))break}key=k;return}
 if(T.classList.contains("gnFill")){T.classList.remove("gnFill");T.style.height=""}
 if(same&&rh<=h+1&&(Math.abs(rh-hT)<5||rh>h*.86&&rh<=h))return;
 best(T,w,h,C.max||1.6,.45);key=k;hT=Math.round(zr(T).height)}
function inside(fc){var a=0,b=0;[].forEach.call(fc.children,function(c){if(getComputedStyle(c).position!=="absolute")a=Math.max(a,c.offsetTop+c.offsetHeight),b=b||c.offsetTop});return b>=0&&a<=fc.clientHeight}
function hook(){var o=W.render;if(typeof o!=="function")return;W.render=function(){var r=o.apply(this,arguments);try{lay()}catch(e){W.__gnTLerr=String(e&&e.stack||e)}return r};
 var t;addEventListener("resize",function(){clearTimeout(t);t=setTimeout(function(){B.__k=key="";try{lay()}catch(e){}},150)});
 setInterval(function(){try{if(want()!==on)lay();else if(on){var h=A.clientHeight;if(zr(T).height>h+3||B.scrollHeight>B.clientHeight+3&&!B.__t){B.__t=1;B.__k="";key="";lay();setTimeout(function(){B.__t=0},4000)}}}catch(e){}},900)}
if(d.readyState==="complete")hook();else addEventListener("load",hook);
})();
