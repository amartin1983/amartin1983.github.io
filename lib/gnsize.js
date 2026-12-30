/* gnsize v2 (Dec 25, 2026): iPads and computers. Many pages were drawn as a phone-width column (560 to 680 px), which left wide empty edges and small
   text on an iPad held upright, and half-empty screens on a computer. This enlarges that column to use the screen: as big as fits on one page,
   and at least a bit bigger when the page scrolls anyway. Phones and TVs are left alone, and so is any game that already has its own wide layout. */
(function(){"use strict";try{
/* touch browsers make innerWidth and innerHeight bigger while something sticks out of the page, which made sizes chase their own tail: use the real screen */
function VW(){var e=document.documentElement;return Math.min(window.innerWidth,e.clientWidth?e.clientWidth+(window.innerWidth-e.clientWidth<20?window.innerWidth-e.clientWidth:0):1e9)}
function VH(){var e=document.documentElement,h=e.clientHeight;return h>200?Math.min(window.innerHeight,h+(window.innerHeight-h<20?window.innerHeight-h:0)):window.innerHeight}
var W=window,d=document;if(W.__gnsize||W.__gnkid)return;W.__gnsize=1;
var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";
if(/^(tv|remote|werewolf|codenames|hive|pandemic|roborally|carcassonne|wavelength|patchwork|whiteelephant|roadtrip|barnyard)$/.test(SG)||!/\/[a-z0-9-]+\/(index\.html)?$/.test(location.pathname))return;
function tv(){if(VH()<=620&&VW()>VH()*1.3)return true;try{return !!sessionStorage.getItem("gn_from_tv")}catch(e){return false}}
var el=null,z=1,key="",kid=false,tries=0,back=0;
function own(){var c=d.body.classList;return c.contains("gnTL")||c.contains("gnPT")||c.contains("gnWD")||c.contains("gnCO")||c.contains("gnLob")||c.contains("gnPL")||c.contains("tv")||[].some.call(d.querySelectorAll("#gnSt,.gnSt,.gnta.on"),function(e){return e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden"})||d.documentElement.classList.contains("pcz")}
function set(v){if(!el)return;v=Math.round(v*100)/100;if(v>.97&&v<1.05)v=1;z=v;if(v===1){el.style.removeProperty("zoom");if(kid)el.style.removeProperty("width")}else el.style.setProperty("zoom",v)}
function css2(){if(css2.d)return;css2.d=1;var s=d.createElement("style");s.textContent="html.gnS2on #app>.wrap,html.gnS2on body>.wrap,html.gnS2on .wrap,html.gnS2on .wrapM{max-width:980px!important}#setup.gnS2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px 16px;align-items:start}#setup.gnS2.hidden{display:none}#setup.gnS2>*{margin-top:0!important;margin-bottom:0!important}#setup.gnS2>.title,#setup.gnS2>.homepill,#setup.gnS2>h1,#setup.gnS2>h2{grid-column:1/-1}";d.head.appendChild(s)}
function drop(){if(el&&z!==1)set(1);el=null;z=1;key=""}
/* the space the drawn parts really take */
function box(e){var a=1e9,b=-1e9,t=1e9,u=-1e9;[].forEach.call(e.querySelectorAll("*"),function(x){if(x.childElementCount&&!/^(BUTTON|svg|CANVAS|IMG)$/i.test(x.tagName))return;if(x.closest("svg")&&x.tagName!=="svg")return;var r=x.getBoundingClientRect();if(r.width<3||r.height<3)return;a=Math.min(a,r.left);b=Math.max(b,r.right);t=Math.min(t,r.top);u=Math.max(u,r.bottom)});return b>a?{w:b-a,h:u-t,t:t}:null}
function shown(){return [].map.call(d.querySelectorAll("section,#menu,#setup,#room,#lobby,#game,#kStart,#kGame,#kEnd,#panel>*:first-child"),function(e){return e.getClientRects().length?e.id||1:0}).join("")}
function fit(){var w=VW(),H=VH();if(w<700||tv()||own()||W.gnZold&&gnZold()){drop();return}
 var K=d.getElementById("kBoard"),e;kid=!!(K&&K.getClientRects().length);e=kid?K:d.querySelector("#app>.wrap,body>.wrap,.wrap")||d.getElementById("app");if(e&&!kid&&!e.getClientRects().length)e=d.getElementById("app");
 if(!e||!e.getClientRects().length){drop();return}
 /* an iPad or computer screen on its side: the New game page puts its cards side by side instead of scrolling */
 var S2=d.getElementById("setup"),two=!!(S2&&S2.getClientRects().length&&w>=1000&&w>H*1.15&&S2.querySelectorAll(":scope>.card").length>1);
 if(two&&!S2.classList.contains("gnS2")){if((d.scrollingElement||d.documentElement).scrollHeight>H+2){S2.classList.add("gnS2");d.documentElement.classList.add("gnS2on");key="";css2()}}else if(!two&&d.documentElement.classList.contains("gnS2on")){S2.classList.remove("gnS2");d.documentElement.classList.remove("gnS2on");key=""}
 var k=w+"x"+H+"|"+shown().replace(/panel.*/,"");
 /* measured while the board was still arriving? if it stayed at normal size, look again twice (Dec 30) */
 if(e!==el||k!==key)tries=0;else if(z!==1&&!el.style.zoom&&back<3){back++;z=1;key=""}/* another helper cleared our size: put it back */if(e!==el)back=0;
 if(e!==el||k!==key||z===1&&tries<4&&++tries%2===0){if(el&&z!==1)set(1);el=e;key=k;
  if(kid){var b=box(e);if(!b){key="";return}set(Math.max(.66,Math.min(1.75,(w-36)/b.w,(H-b.t-26)/b.h)));var n=0;while(z>.66&&n++<14&&(d.documentElement.scrollHeight>H+2||e.scrollWidth>e.clientWidth+3))set(z-.06);return}
  var w0=e.offsetWidth,h0=e.offsetHeight,r=(w-20)/w0;
  if(r>1.08)set(Math.min(r,w>H?1.5:1.38,Math.max(H/h0,w>H?1:1.2)));
  else if(h0<H*.72)set(Math.min(1.35,H/h0*.96,w/500));
  if(z>1)wide(w);return}
 /* the page grew: ease off once instead of making people scroll for a sliver */
 if(z>1){var o=(d.scrollingElement||d.documentElement).scrollHeight-H,lo=kid?1:w>H?1:1.2;if(o>2&&z>lo&&(kid||o<H*.2))set(Math.max(lo,z*H/(H+o)-.01));wide(w)}}
/* title paintings may bleed past the edge: clip those. A button past the edge means it's too big: step down */
function wide(w){for(var n=0;n<9&&z>1;n++){if(d.documentElement.scrollWidth<=w+1)return;var bad=[].some.call(el.querySelectorAll("button,input,select,[data-act],.buy,.pls>.pl"),function(e){var r=e.getBoundingClientRect();if(!r.width||r.right<=w+2)return false;for(var p=e.parentElement;p&&p!==el;p=p.parentElement)if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX))return false;return true});if(!bad){d.documentElement.style.overflowX="clip";return}set(z-.05)}}
function go(){try{fit()}catch(e){}}
function start(){go();setInterval(go,450);W.addEventListener("resize",function(){key="";go()})}
if(d.readyState==="complete")start();else W.addEventListener("load",start);
}catch(e){}})();
