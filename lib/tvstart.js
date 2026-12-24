/* Start screens on a TV (Dec 24, 2026): painting, tagline and Start buttons stay on the left at the painting's real size,
   the settings sit on the right (two columns when there are many). Works for every page whose title painting is a .gnta box.
   Only on wide, short screens (a TV browser lays pages out at 960x540). Phones, tablets and Codenames are not touched. */
(function(){"use strict";var W=window,d=document,SG=location.pathname.split("/").filter(Boolean).slice(-1)[0]||"";
if(/^(codenames|popcorn|finalgirl|werewolf|tv|trivianight|testnight)$/.test(SG))return;
var st=d.createElement("style");st.textContent=
"body.gnTS .gnTSp{display:block!important;max-width:none!important;width:auto!important;margin:0!important;box-sizing:border-box!important;min-height:0!important;padding:18px 68px 14px var(--tsl)!important;columns:var(--tsc,1);column-gap:12px}"+
"body.gnTS .gnTSw{max-width:none!important;width:auto!important;margin:0!important;padding:0!important}"+
"body.gnTS .gnTSp>.gnTSr{break-inside:avoid;margin:0 0 10px!important;max-width:none!important;width:auto!important;box-sizing:border-box;zoom:var(--tsz,1)}"+
"body.gnTS .gnTSl{position:fixed!important;margin:0!important;box-sizing:border-box!important;max-width:none!important;z-index:2;text-align:center}"+
"body.gnTS .gnTSp.menu{display:flex!important;flex-direction:column;justify-content:center;min-height:100vh!important;gap:10px;columns:auto}body.gnTS .gnTSp.menu>.gnTSr{zoom:1;margin:0!important;width:100%!important;flex:none}"+
"body.gnTS.gnTS2 .gnTSr .gnTS4>*{min-width:0!important;width:auto!important}body.gnTS.gnTS2 .gnTSr .gnTS4{display:grid!important;grid-template-columns:1fr 1fr!important;grid-auto-flow:row!important}"+
"body.gnTS .gnTSx{display:none!important}"+
"body.gnTS #gnTipB{top:auto!important;bottom:10px!important}";
d.head.appendChild(st);
function want(){return innerWidth>=900&&innerHeight>=480&&innerHeight<=720&&innerWidth>innerHeight*1.45}
function vis(e){return e.getClientRects().length>0&&getComputedStyle(e).position!=="absolute"}
function sg(e){return e.tagName+"."+String(e.className).replace(/\s*gnTS\w*/g,"").trim()}
var oldT=null,pp=null,psig="",sig="",lth=0,P=null,dense=0,busy=0;
function clear(){if(!P)return;P.classList.remove("gnTSp","menu");P.style.removeProperty("--tsl");P.style.removeProperty("--tsc");P.style.removeProperty("--tsz");
 d.querySelectorAll(".gnTSl,.gnTSr,.gnTSx,.gnTSw").forEach(function(e){if(e.classList.contains("gnTSl")){["left","top","width","zoom","font-size"].forEach(function(k){e.style.removeProperty(k)})}e.classList.remove("gnTSl","gnTSr","gnTSx","gnTSw")});d.body.classList.remove("gnTS","gnTS2");P=null}
function zh(e){var r=W.gnZr?W.gnZr(e):e.getBoundingClientRect();return r.height}
function run(){var T=null;[].forEach.call(d.querySelectorAll(".gnta"),function(e){if(!T&&(e.getClientRects().length))T=e});
 /* the page redraws its title without the painting for a moment after every tap: keep the layout, use the bare title in the painting's place */
 if(!T&&P&&!P.isConnected&&pp&&pp.isConnected&&sig){var np=[].filter.call(pp.children,function(e){return sg(e)===psig})[0];if(np)P=np}
 var tmp=0;if(!T&&P&&P.isConnected&&P.getClientRects().length&&sig){T=[].filter.call(P.children,function(e){return sg(e)===sig&&e.getClientRects().length})[0]||null;if(T&&oldT&&!oldT.isConnected&&oldT.firstElementChild&&oldT.firstElementChild.textContent.trim()===T.textContent.trim()){T.parentNode.replaceChild(oldT,T);T=oldT}else T=null}
 if(!T||!want()){clear();return}
 if(T.classList.contains("gnta")){oldT=T;sig=T.firstElementChild?sg(T.firstElementChild):"";[].forEach.call(T.querySelectorAll(".gnTSl"),function(e){e.classList.remove("gnTSl");["left","top","width","zoom"].forEach(function(k){e.style.removeProperty(k)})})}
 var po=T.closest(".poster");if(po)T=po;var Q=T.parentElement;while(Q!==d.body&&Q.parentElement!==d.body&&[].filter.call(Q.children,vis).length<3&&Q.id!=="app"){T=Q;Q=Q.parentElement}
 if(Q===d.body||[].filter.call(Q.children,vis).length<2){clear();return}
 if(P&&P!==Q)clear();var y=W.pageYOffset;P=Q;pp=P.parentElement;psig=sg(P);d.body.classList.add("gnTS");P.classList.add("gnTSp");for(var u=P.parentElement;u&&u!==d.body;u=u.parentElement)u.classList.add("gnTSw");
 var kids=[].filter.call(P.children,function(e){return e!==T&&!/^(SCRIPT|STYLE)$/.test(e.tagName)});
 kids.forEach(function(e){e.classList.remove("gnTSx")});
 var isBtn=function(e){return e.tagName==="BUTTON"||(e.tagName==="A"&&/btn/.test(e.className))},isTxt=function(e){return !isBtn(e)&&e.tagName!=="FOOTER"&&e.offsetHeight>4&&!e.querySelector("input,select,button,textarea,a")&&((e.offsetHeight<60&&!/panel|kbox/.test(e.className))||e.tagName==="P"||/\b(tag|tagl|sub|ksub|small|hint|muted|fan)\b/.test(e.className))};
 var big=kids.filter(function(e){return vis(e)&&!isBtn(e)&&!isTxt(e)&&e.tagName!=="FOOTER"&&e.offsetHeight>70});
 var menu=!big.length;P.classList.toggle("menu",menu);
 var L=menu?24:22,lw=menu?440:340,lay=560;P.style.setProperty("--tsl",(L+lw+(menu?34:20))+"px");
 function put(e,top,w,z){e.classList.remove("gnTSr");e.classList.add("gnTSl");e.style.setProperty("zoom",z||1);var o=1;e.style.setProperty("left",(L/(z||1))+"px","important");e.style.setProperty("width",(w/(z||1))+"px","important");e.style.setProperty("top",(top/(z||1))+"px","important")}
 put(T,0,lw,lw/lay);var th=Math.max(zh(T),T.scrollHeight*lw/lay);if(tmp)th=lth||th;else lth=th;
 if(menu){kids.forEach(function(e){e.classList.remove("gnTSl");e.classList.add("gnTSr")});put(T,Math.max(14,(innerHeight-th)/2),lw,lw/lay);W.scrollTo(0,0);return}
 /* left column under the painting: short text, then the buttons */
 var txt=kids.filter(function(e){return vis(e)&&isTxt(e)}),btn=kids.filter(function(e){return vis(e)&&isBtn(e)}),rest=kids.filter(function(e){return txt.indexOf(e)<0&&btn.indexOf(e)<0});
 rest.forEach(function(e){if(e.tagName==="FOOTER"){e.classList.add("gnTSx");return}e.classList.remove("gnTSl");if(vis(e)&&e.offsetHeight)e.classList.add("gnTSr")});
 var top=18,avail=innerHeight-16;put(T,top,lw,lw/lay);top+=th+10;
 var hb=0;btn.forEach(function(e){put(e,0,lw,1);hb+=zh(e)+8});
 txt.forEach(function(e,i){put(e,top,lw,1);var h=zh(e);if(top+h+hb>avail-(i?0:0)){e.classList.add("gnTSx");return}top+=h+8});
 if(top+hb>avail){var f=Math.max(.55,(avail-hb-18-10)/(top-18));if(f<1){var w2=lw*f;put(T,18,lw,w2/lay);T.style.setProperty("width",lay+"px","important");T.style.setProperty("left",((L+(lw-w2)/2)/(w2/lay))+"px","important");top=18+zh(T)+10;txt.forEach(function(e){e.classList.add("gnTSx")})}}
 btn.forEach(function(e){put(e,top,lw,1);top+=zh(e)+8});
 /* right side: the least dense layout that fits; once denser, stay there so nothing jumps while you change options */
 var O=[[1,1],[1,.9],[2,.88],[2,.8]],H=innerHeight;for(var i=dense;i<O.length;i++){P.style.setProperty("--tsc",O[i][0]);P.style.setProperty("--tsz",O[i][1]);dense=i;d.body.classList.toggle("gnTS2",O[i][0]===2);if(O[i][0]===2)P.querySelectorAll(".gnTSr div").forEach(function(x){var n=x.children.length;if((n===4||n===5)&&[].every.call(x.children,function(c){return !c.querySelector("input,select,textarea,button")&&c.textContent.trim().length>7})&&x.children[0].offsetTop===x.children[1].offsetTop&&!x.closest(".gnTS4"))x.classList.add("gnTS4")});if(P.offsetHeight<=H+2&&P.scrollWidth<=P.clientWidth+4)break}
 if(Math.abs(W.pageYOffset-y)>2)W.scrollTo(0,y)}
/* during play: tap games that run off the bottom of a TV are shrunk to fit (never below 60%). Games with dragging or panning are left out. */
var FIT=/^(airlandsea|avalon|coup|deception|kingoftokyo|pointsalad|sevenwonders|wise|skyteam|cascadiajr|chickens|dragomino|firstorchard|memory|outfoxed|hootowl|snailrace|snakes|spotmatch|oldmaid|gofish)$/.test(SG),MZ=SG==="outfoxed"?.48:.6,fz=null,fk="";
function unfit(){if(fz){fz.style.zoom="";fz=null;fk=""}}
function fitPlay(){if(!FIT)return;if(!want()||P){unfit();return}var C=$k("kGame")||$k("kPlay")||$k("app");if(!C)return;if(fz&&fz!==C)unfit();
 var D=d.documentElement,H=innerHeight,h=D.scrollHeight,k=C.childElementCount+"|"+(C.textContent||"").length+"|"+h;if(k===fk)return;fz=C;
 C.style.zoom="";h=need(C);var z=1,n=0;while(h>H+4&&z>MZ&&n++<8){z=Math.max(MZ,Math.min(z-.03,z*H/h));C.style.zoom=Math.round(z*100)/100;h=need(C)}
 fk=C.childElementCount+"|"+(C.textContent||"").length+"|"+D.scrollHeight}
function $k(i){var e=d.getElementById(i);return e&&e.getClientRects().length?e:null}
function need(C){var m=d.documentElement.scrollHeight;if(m<=innerHeight+4){var b=0;[].forEach.call(C.querySelectorAll("*"),function(e){if(e.children.length>12||/^(svg|IMG|BUTTON|CANVAS)$/i.test(e.tagName)){var r=W.gnZr?W.gnZr(e):e.getBoundingClientRect();if(r.height&&getComputedStyle(e).position!=="fixed")b=Math.max(b,r.bottom)}});m=Math.max(m,b)}return m}
var q=0,MO=new MutationObserver(function(){sync();later()}),busyN=0;
/* start screen: straight away (before the screen is painted, so nothing flashes); our own changes are thrown away with takeRecords so it never re-runs itself */
function sync(){try{var a=!!P;if(a||d.querySelector(".gnta"))run()}catch(e){W.__gnTSerr=String(e&&e.stack||e)}W.__gnTSn=(W.__gnTSn||0)+1;MO.takeRecords()}
function later(){if(q)return;q=1;requestAnimationFrame(function(){q=0;try{fitPlay()}catch(e){W.__gnTSerr=String(e&&e.stack||e)}MO.takeRecords()})}
function go(){sync();later()}
MO.observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","class"]});
addEventListener("resize",function(){dense=0;go()});if(d.fonts&&d.fonts.ready)d.fonts.ready.then(go);go();setTimeout(go,900)})();
