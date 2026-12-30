/* Start screens on a TV (Dec 24, 2026): painting, tagline and Start buttons stay on the left at the painting's real size,
   the settings sit on the right (two columns when there are many). Works for every page whose title painting is a .gnta box.
   Only on wide, short screens (a TV browser lays pages out at 960x540). Phones, tablets and Codenames are not touched. */
(function(){"use strict";var W=window,d=document,SG=location.pathname.split("/").filter(Boolean).slice(-1)[0]||"";
if(W.__gnkid)return;if(/^(codenames|tablet|finalgirl|werewolf|tv|trivianight|testnight)$/.test(SG))return;
var st=d.createElement("style");st.textContent=
"body.gnTS .gnTSp:not(.hidden):not([hidden]):not([style*=\"display:none\"]):not([style*=\"display: none\"]){display:block!important}"+
/* never force a screen the game has hidden back into view */
"body.gnTS .gnTSp{max-width:none!important;width:auto!important;margin:0!important;box-sizing:border-box!important;min-height:0!important;padding:18px 68px 14px var(--tsl)!important;columns:var(--tsc,1);column-gap:12px}"+
/* a game with its own sideways-phone padding must not win here (Coup, Flip 7, Air Land & Sea) */"body.gnTS .gnTSp:not(#_g):not(#_g){padding:18px 68px 14px var(--tsl)!important;max-width:none!important}"+
"body.gnTS .gnTSw{max-width:none!important;width:auto!important;margin:0!important;padding:0!important}"+
"body.gnTS .gnTSp>.gnTSr{break-inside:avoid;margin:0 0 10px!important;max-width:none!important;width:auto!important;box-sizing:border-box;zoom:var(--tsz,1)}"+
"body.gnTS .gnTSl{position:fixed!important;margin:0!important;box-sizing:border-box!important;max-width:none!important;z-index:2;text-align:center}"+
"body.gnTS .gnTSp.menu:not(.hidden):not([hidden]):not([style*=\"display:none\"]):not([style*=\"display: none\"]){display:flex!important}body.gnTS .gnTSp.menu{flex-direction:column;justify-content:center;min-height:100vh!important;gap:10px;columns:auto}body.gnTS .gnTSp.menu>.gnTSr{zoom:1;margin:0!important;width:100%!important;flex:none}"+
"body.gnTS.gnTS2 .gnTSr .gnTS4>*{min-width:0!important;width:auto!important}body.gnTS.gnTS2 .gnTSr .gnTS4{display:grid!important;grid-template-columns:1fr 1fr!important;grid-auto-flow:row!important}"+
"body.gnTS .gnTSx{display:none!important}"+
"#gnTSb{position:fixed;left:0;top:0;bottom:0;width:56%;z-index:0;overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(90deg,#000 48%,rgba(0,0,0,.3) 70%,transparent 94%);mask-image:linear-gradient(90deg,#000 48%,rgba(0,0,0,.3) 70%,transparent 94%)}#gnTSb:after{content:\"\";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,rgba(10,6,16,.86))}#gnTSb i{position:absolute;inset:0;background-size:cover;background-position:40% 35%}body.gnTSi>.gnTSw,body.gnTSi>.gnTSp{position:relative;z-index:1;background:none!important}body.gnTSi .gnTSl.gnta,body.gnTSi .gnTSl .gnta{background:none!important;box-shadow:none!important;border:0!important;min-height:0!important;height:auto!important;padding:0!important}body.gnTSi .gnTSl.gnta>*{min-height:0!important;height:auto!important;padding:0!important;margin:0!important}body.gnTSi .gnTSl.gnta :is(h1,.logo,.title){font-size:var(--tsf,92px)!important;text-align:left!important;margin:0!important}body.gnTSi .gnTSl:not(.gnta):not(button):not(a){color:#ffeccb!important;text-align:left!important;text-shadow:0 1px 6px #000!important;opacity:1!important}"+"body.gnTSi .gnTSp>.homepill{position:fixed!important;left:16px!important;top:14px!important;width:auto!important;margin:0!important;z-index:4;background:rgba(12,8,20,.72)!important;color:#fff6e4!important;border:0!important;border-radius:99px!important;padding:10px 15px!important;font:800 14px/1 Nunito,system-ui,sans-serif!important;text-shadow:none!important}"+"body.gnTSi button.gnTSl.ghost{background:rgba(12,8,20,.66)!important;color:#fff6e4!important;border-color:rgba(255,246,228,.45)!important}"+"body.gnTS #gnTipB,body.gnPL #gnTipB{top:auto!important;bottom:10px!important}";
d.head.appendChild(st);
function want(){return innerWidth>=900&&innerHeight>=480&&innerHeight<=1100&&innerWidth>innerHeight*1.45}
function vis(e){return e.getClientRects().length>0&&getComputedStyle(e).position!=="absolute"}
function sg(e){return e.tagName+"."+String(e.className).replace(/\s*gnTS\w*/g,"").trim()}
var oldT=null,pp=null,psig="",sig="",lth=0,P=null,dense=0,busy=0;
function clear(){if(!P)return;P.classList.remove("gnTSp","menu");P.style.removeProperty("--tsl");P.style.removeProperty("zoom");P.style.removeProperty("padding-top");P.style.removeProperty("--tsc");P.style.removeProperty("--tsz");
 d.querySelectorAll(".gnTSl,.gnTSr,.gnTSx,.gnTSw").forEach(function(e){if(e.classList.contains("gnTSl")){["left","top","width","zoom","font-size"].forEach(function(k){e.style.removeProperty(k)})}e.classList.remove("gnTSl","gnTSr","gnTSx","gnTSw")});d.body.classList.remove("gnTS","gnTS2","gnTSi");var b=d.getElementById("gnTSb");if(b)b.remove();P=null}
function back(T){if(SG==="roadtrip")return;var h=T.classList.contains("gnta")?T:T.querySelector(".gnta");if(!h||d.body.classList.contains("gnTSi")&&d.getElementById("gnTSb"))return;var m=/url\([^)]*\)/.exec(h.style.backgroundImage||"");if(!m)return;var b=d.createElement("div");b.id="gnTSb";b.innerHTML="<i></i>";b.firstChild.style.backgroundImage=m[0];d.body.appendChild(b);d.body.classList.add("gnTSi")}
function zh(e){var r=W.gnZr?W.gnZr(e):e.getBoundingClientRect();return r.height/Z}
/* big screens: draw the whole start page larger, instead of tiny on a 1080p monitor */
var Z=1,IH=0,IW=0;
function run(){Z=innerHeight<=720?1:Math.max(1,Math.min(1.7,innerWidth/1180,innerHeight/620));Z=Math.round(Z*100)/100;IH=innerHeight/Z;IW=innerWidth/Z;if(d.body.classList.contains("gnSM")){clear();return}var T=null;[].forEach.call(d.querySelectorAll(".gnta"),function(e){if(!T&&(e.getClientRects().length))T=e});
 /* the page redraws its title without the painting for a moment after every tap: keep the layout, use the bare title in the painting's place */
 if(!T&&P&&!P.isConnected&&pp&&pp.isConnected&&sig){var np=[].filter.call(pp.children,function(e){return sg(e)===psig})[0];if(np)P=np}
 var tmp=0;if(!T&&P&&P.isConnected&&P.getClientRects().length&&sig){T=[].filter.call(P.children,function(e){return sg(e)===sig&&e.getClientRects().length})[0]||null;if(T&&oldT&&!oldT.isConnected&&oldT.firstElementChild&&oldT.firstElementChild.textContent.trim()===T.textContent.trim()){T.parentNode.replaceChild(oldT,T);T=oldT}else T=null}
 if(!T||!want()){clear();return}
 if(T.classList.contains("gnta")){oldT=T;sig=T.firstElementChild?sg(T.firstElementChild):"";[].forEach.call(T.querySelectorAll(".gnTSl"),function(e){e.classList.remove("gnTSl");["left","top","width","zoom"].forEach(function(k){e.style.removeProperty(k)})})}
 var po=T.closest(".poster");if(po)T=po;var Q=T.parentElement;while(Q!==d.body&&Q.parentElement!==d.body&&[].filter.call(Q.children,vis).length<3&&Q.id!=="app"){T=Q;Q=Q.parentElement}
 if(Q===d.body||[].filter.call(Q.children,vis).length<2){clear();return}
 if(P&&P!==Q)clear();var y=W.pageYOffset;P=Q;pp=P.parentElement;psig=sg(P);d.body.classList.add("gnTS");P.classList.add("gnTSp");P.style.setProperty("zoom",Z,"important");for(var u=P.parentElement;u&&u!==d.body;u=u.parentElement)u.classList.add("gnTSw");
 var kids=[].filter.call(P.children,function(e){return e!==T&&!e.classList.contains("homepill")&&!/^(SCRIPT|STYLE)$/.test(e.tagName)});
 kids.forEach(function(e){e.classList.remove("gnTSx")});
 var isBtn=function(e){return e.tagName==="BUTTON"||(e.tagName==="A"&&/btn/.test(e.className))},isTxt=function(e){return !isBtn(e)&&e.tagName!=="FOOTER"&&e.offsetHeight>4&&!e.querySelector("input,select,button,textarea,a")&&((e.offsetHeight<60&&!/panel|kbox/.test(e.className))||e.tagName==="P"||/\b(tag|tagl|sub|ksub|small|hint|muted|fan)\b/.test(e.className))};
 var big=kids.filter(function(e){return vis(e)&&!isBtn(e)&&!isTxt(e)&&e.tagName!=="FOOTER"&&e.offsetHeight>70});
 var menu=!big.length;P.classList.toggle("menu",menu);
 var L=menu?24:28,lw=menu?440:Math.max(330,Math.min(520,IW*.31)),lay=560;if(!menu)back(T);P.style.setProperty("--tsl",(L+lw+(menu?34:20))+"px");
 function put(e,top,w,z){e.classList.remove("gnTSr");e.classList.add("gnTSl");e.style.setProperty("zoom",z||1);var o=1;e.style.setProperty("left",(L/(z||1))+"px","important");e.style.setProperty("width",(w/(z||1))+"px","important");e.style.setProperty("top",(top/(z||1))+"px","important")}
 put(T,0,lw,lw/lay);if(d.body.classList.contains("gnTSi")){var hh=T.querySelector("h1,.logo,.title"),fs=96;if(hh)do{fs-=4;T.style.setProperty("--tsf",fs+"px")}while(fs>48&&(hh.scrollWidth>hh.clientWidth+2||T.scrollWidth>T.clientWidth+2||hh.offsetHeight>240))}var th=Math.max(zh(T),T.scrollHeight*lw/lay);if(tmp)th=lth||th;else lth=th;
 if(menu){kids.forEach(function(e){e.classList.remove("gnTSl");e.classList.add("gnTSr")});put(T,Math.max(14,(IH-th)/2),lw,lw/lay);W.scrollTo(0,0);return}
 /* left column under the painting: short text, then the buttons */
 var txt=kids.filter(function(e){return vis(e)&&isTxt(e)}),btn=kids.filter(function(e){return vis(e)&&isBtn(e)}),rest=kids.filter(function(e){return txt.indexOf(e)<0&&btn.indexOf(e)<0});
 rest.forEach(function(e){if(e.tagName==="FOOTER"){e.classList.add("gnTSx");return}e.classList.remove("gnTSl");if(vis(e)&&e.offsetHeight)e.classList.add("gnTSr")});
 var top=18,avail=IH-16;put(T,top,lw,lw/lay);top+=th+10;
 var hb=0;btn.forEach(function(e){put(e,0,lw,1);hb+=zh(e)+8});
 txt.forEach(function(e,i){put(e,top,lw,1);var h=zh(e);if(top+h+hb>avail-(i?0:0)){e.classList.add("gnTSx");return}top+=h+8});
 if(top+hb>avail){var f=Math.max(.55,(avail-hb-18-10)/(top-18));if(f<1){var w2=lw*f;put(T,18,lw,w2/lay);T.style.setProperty("width",lay+"px","important");T.style.setProperty("left",((L+(lw-w2)/2)/(w2/lay))+"px","important");top=18+zh(T)+10;txt.forEach(function(e){e.classList.add("gnTSx")})}}
 btn.forEach(function(e){put(e,top,lw,1);top+=zh(e)+8});
 var dn=IH-top-26;if(dn>4&&d.body.classList.contains("gnTSi"))P.querySelectorAll(".gnTSl").forEach(function(e){var z=parseFloat(e.style.zoom)||1;e.style.setProperty("top",(parseFloat(e.style.top)+dn/z)+"px","important")});
 /* right side: the least dense layout that fits; once denser, stay there so nothing jumps while you change options */
 if(d.body.classList.contains("gnTSi"))P.style.setProperty("padding-top","18px","important");var O=[[1,1],[1,.9],[2,.88],[2,.8]],H=IH;for(var i=dense;i<O.length;i++){P.style.setProperty("--tsc",O[i][0]);P.style.setProperty("--tsz",O[i][1]);dense=i;d.body.classList.toggle("gnTS2",O[i][0]===2);if(O[i][0]===2)P.querySelectorAll(".gnTSr div").forEach(function(x){var n=x.children.length;if((n===4||n===5)&&[].every.call(x.children,function(c){return !c.querySelector("input,select,textarea,button")&&c.textContent.trim().length>7})&&x.children[0].offsetTop===x.children[1].offsetTop&&!x.closest(".gnTS4"))x.classList.add("gnTS4")});if(P.offsetHeight<=H+2&&P.scrollWidth<=P.clientWidth+4)break}
 if(d.body.classList.contains("gnTSi")){P.style.setProperty("padding-top","18px","important");var ex=(H-P.offsetHeight)/2;if(ex>6)P.style.setProperty("padding-top",(18+ex)+"px","important")}
 if(Math.abs(W.pageYOffset-y)>2)W.scrollTo(0,y)}
/* during play: games with a long board use the width of the TV instead (controls left, board right, like Codenames) */
var A="body.gnPL #app",PLAY={
hive:A+"{max-width:none!important;display:grid;grid-template-columns:280px minmax(0,1fr);grid-template-rows:auto auto auto auto auto minmax(0,1fr);column-gap:14px;height:100vh;box-sizing:border-box;padding:8px 14px!important;align-content:start}"+A+">.bar{grid-column:1/-1;padding-right:56px}"+A+">.ps,"+A+">.st,"+A+">.acts{grid-column:1;margin:0 0 8px!important}"+A+">.ps{display:block}"+A+">.ps .tray{justify-content:flex-start;flex-wrap:wrap}"+A+">.bw{grid-column:2;grid-row:2/-1;margin:0!important}"+A+" #bd{height:calc(100vh - 68px)!important}"+A+">.acts{flex-wrap:wrap}",
patchwork:A+"{max-width:none!important;display:grid;grid-template-columns:min(calc(100vh/var(--pcz,1) - 88px),50vw) minmax(0,1fr);grid-template-rows:auto auto auto auto auto minmax(0,1fr);gap:0 18px;height:calc(100vh/var(--pcz,1));box-sizing:border-box;padding:8px 18px!important;overflow:hidden}"+A+">.top{grid-column:1/-1}"+A+">.pls,"+A+">.track,"+A+">.mk,"+A+">.place{grid-column:2;margin:0 0 8px!important;min-width:0}"+A+">.qw{display:contents}"+A+">.qw>div:first-child{grid-column:1;grid-row:2/-1}"+A+">.qw>div:nth-child(2){grid-column:2;grid-row:6;display:flex;gap:12px;align-items:flex-start;min-height:0;height:100%;overflow:hidden;box-sizing:border-box;padding-bottom:6px}"+A+">.qw>div:nth-child(2)>.quilt{height:min(170px,100%);width:auto;aspect-ratio:1;flex:none;box-sizing:border-box}"+A+">.place{position:static!important;grid-row:5;background:none!important;padding:0!important;transform:none!important;width:auto!important;max-width:none!important}",
carcassonne:A+"{max-width:none!important;display:grid;grid-template-columns:300px minmax(0,1fr);grid-template-rows:auto auto auto auto minmax(0,1fr);column-gap:14px;height:100vh;box-sizing:border-box;padding:8px 14px!important;overflow:hidden}"+A+">.top{grid-column:1/-1;padding-right:56px}"+A+">.pls,"+A+">.banner,"+A+">.tray,"+A+">.log{grid-column:1;margin:0 0 7px!important;min-width:0}"+A+">.pls{flex-direction:column;gap:4px}"+A+">.pls .pl{flex:none;padding:3px 8px}"+A+">.log{overflow:hidden}"+A+">.bwrap{grid-column:2;grid-row:2/-1;margin:0!important;max-height:none!important;height:calc(100vh - 66px)!important}",
sevenwonders:"body.gnPL .gw>div:first-child{display:contents}body.gnPL .gw>div:first-child>*{grid-column:1}body.gnPL .gw>div:first-child>:is(.panel,.sheet){grid-column:2;grid-row:1/span 4;margin:0!important;align-self:start}body.gnPL .gw>div:nth-child(2){grid-column:2;grid-row:1/span 4}body.gnPL .gw:has(>div:first-child>:is(.panel,.sheet))>div:nth-child(2){display:none}body.gnPL .gw .olist:has(>button:nth-child(7)){display:grid;grid-template-columns:1fr 1fr;gap:6px}body.gnPL .gw{row-gap:0!important}",
airlandsea:"body.gnPL .gw .panel .log{max-height:58px!important;overflow:hidden}body.gnPL .th{min-height:0!important}",
huesandcues:"body.gnPL #app{padding:14px 24px 10px!important}body.gnPL .card4{gap:8px!important}body.gnPL .card4 .sw{height:86px!important;min-height:0!important;aspect-ratio:auto!important}body.gnPL .stage .btn{padding-top:10px!important;padding-bottom:10px!important;margin-top:8px!important;margin-bottom:0!important}body.gnPL .stage .hint{margin:4px 0!important}"
};
if(PLAY[SG]){var ps=d.createElement("style");ps.textContent=PLAY[SG];d.head.appendChild(ps)}
function play(){if(!PLAY[SG])return;var on=want()&&!P&&!d.querySelector(".gnta");if(d.body.classList.contains("gnPL")!==on){d.body.classList.toggle("gnPL",on);dispatchEvent(new Event("resize"))}}
/* during play: tap games that run off the bottom of a TV are shrunk to fit (never below 60%). Games with dragging or panning are left out. */
var FIT=/^(airlandsea|avalon|coup|deception|kingoftokyo|pointsalad|sevenwonders|wise|skyteam|cascadiajr|chickens|dragomino|firstorchard|memory|outfoxed|hootowl|snailrace|snakes|spotmatch|oldmaid|gofish)$/.test(SG),MZ=SG==="outfoxed"?.48:.6,fz=null,fk="";
function unfit(){if(fz){fz.style.zoom="";fz=null;fk=""}}
function fitPlay(){if(!FIT)return;if(!want()||P){unfit();return}var C=$k("kGame")||$k("kPlay")||$k("app");if(!C)return;if(fz&&fz!==C)unfit();
 var D=d.documentElement,H=innerHeight,h=D.scrollHeight,k=C.childElementCount+"|"+(C.textContent||"").length+"|"+h;if(k===fk)return;fz=C;
 C.style.zoom="";h=need(C);var z=1,n=0;while(h>H+4&&z>MZ&&n++<8){z=Math.max(MZ,Math.min(z-.03,z*H/h));C.style.zoom=Math.round(z*100)/100;h=need(C)}
 fk=C.childElementCount+"|"+(C.textContent||"").length+"|"+D.scrollHeight}
function $k(i){var e=d.getElementById(i);return e&&e.getClientRects().length?e:null}
function need(C){var m=d.documentElement.scrollHeight;if(m<=innerHeight+4){var b=0;[].forEach.call(C.querySelectorAll("*"),function(e){if(e.closest(".log"))return;/* the story scrolls inside its own box */if(e.children.length>12||/^(svg|IMG|BUTTON|CANVAS)$/i.test(e.tagName)){var r=W.gnZr?W.gnZr(e):e.getBoundingClientRect();if(r.height&&getComputedStyle(e).position!=="fixed")b=Math.max(b,r.bottom)}});m=Math.max(m,b)}return m}
var q=0,MO=new MutationObserver(function(){sync();later()}),busyN=0;
/* start screen: straight away (before the screen is painted, so nothing flashes); our own changes are thrown away with takeRecords so it never re-runs itself */
function sync(){try{var a=!!P;if(a||d.querySelector(".gnta"))run();play()}catch(e){W.__gnTSerr=String(e&&e.stack||e)}W.__gnTSn=(W.__gnTSn||0)+1;MO.takeRecords()}
function later(){if(q)return;q=1;requestAnimationFrame(function(){q=0;try{fitPlay()}catch(e){W.__gnTSerr=String(e&&e.stack||e)}MO.takeRecords()})}
function go(){sync();later()}
MO.observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","class"]});
var lsH=0;setInterval(function(){if(P&&(!P.getClientRects().length||!P.isConnected))go();else if(P&&d.body.classList.contains("gnTSi")&&P.offsetHeight>IH+2&&lsH!==P.scrollHeight){dense=0;go();lsH=P.scrollHeight}},400);
addEventListener("resize",function(){dense=0;go()});if(d.fonts&&d.fonts.ready)d.fonts.ready.then(go);go();setTimeout(go,900)})();
