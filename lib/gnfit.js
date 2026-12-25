/* gnfit v1 (Dec 25, 2026): every TV screen on one page. The TV browser's idea of "full screen height" (100vh) can be a little taller than what it
   really shows, so pages built to be exactly one screen tall ended up scrolling by a sliver. This measures the real window and shrinks the page
   just enough (usually 1 to 3%). Waiting rooms may shrink more, because everything in them has to be reachable. Really long pages still scroll. */
(function(){"use strict";try{var W=window,d=document;if(W.__gnfit||W.__gnkid)return;W.__gnfit=1;
if(/\/(tv|remote|testnight|werewolf|me|players|league|recap)\//.test(location.pathname)||/\/(index\.html)?$/.test(location.pathname)&&location.pathname.split("/").filter(Boolean).length===0)return;
var z=1,sig="",p=null;
function tv(){var w=innerWidth,h=innerHeight;if(w<900||w<h*1.3)return false;if(h<=620)return true;try{return !!sessionStorage.getItem("gn_from_tv")}catch(e){return false}}
/* 100vh in real pixels */
function vh(){if(!p){p=d.createElement("div");p.id="gnVh";p.setAttribute("aria-hidden","true");p.style.cssText="position:fixed;left:-9px;top:0;width:1px;height:100vh;visibility:hidden;pointer-events:none";d.documentElement.appendChild(p)}return p.offsetHeight||innerHeight}
function vis(i){var e=d.getElementById(i);return !!(e&&e.getClientRects().length)}
function set(v){v=Math.round(v*1000)/1000;if(v===z)return;z=v;d.body.style.zoom=v===1?"":v}
function hid(){return getComputedStyle(d.body).overflowY==="hidden"||getComputedStyle(d.documentElement).overflowY==="hidden"}
function fit(){if(!d.body||d.documentElement.classList.contains("gnwait"))return;var E=d.scrollingElement||d.documentElement,H=innerHeight;
 if(!tv()||d.body.classList.contains("gnTL")||d.body.classList.contains("gnLob")){set(1);sig="";return}/* the TV game layout already measures the real window */
 var hm=parseFloat(getComputedStyle(d.documentElement).minHeight)||0;if(hm>H)d.documentElement.style.minHeight=H+"px";
 var room=vis("room"),ph="";try{ph=G&&(G.ph||G.phase)||""}catch(e){}
 var s=[innerWidth,H,room,ph,d.body.className,d.documentElement.className,d.querySelectorAll("section:not(.hidden)").length,d.body.childElementCount].join("|"),fresh=s!==sig;sig=s;
 if(!fresh&&E.scrollHeight<=H&&!room)return;
 var y=W.pageYOffset;if(fresh)set(1);
 var base=vh()>H+.5?Math.floor(H/vh()*995)/1000:1;
 if(hid()){if(fresh)set(base);return}
 var min=room?.66:.86,k,n;for(k=0;k<6;k++){n=E.scrollHeight;if(n<=H)break;var q=Math.min(z*H/n*.997,k||z<1?z-.004:base);if(q<min){set(room?min:base<1&&n-H<H*.05?base:1);break}set(q)}
 if(y&&W.pageYOffset!==y)W.scrollTo(0,y)}
function css(){var s=d.createElement("style");s.textContent="@media(min-width:900px) and (max-height:700px) and (orientation:landscape){body.gnTvQ #room{padding-bottom:6px!important}body.gnTvQ #rmWait{margin:4px 0!important}body.gnTvQ #room .gnBk2{display:grid;grid-template-columns:1fr 1fr;gap:8px}body.gnTvQ #room .gnBk2>*{margin:0!important}}";d.head.appendChild(s)}
/* the two Back buttons share a row */
function row(){var l=d.getElementById("rmLeave");if(!l||!d.body.classList.contains("gnTvQ")||l.parentNode.classList.contains("gnBk2"))return;var n=l.nextElementSibling;if(!n||!/Back to/.test(n.textContent))return;var w=d.createElement("div");w.className="gnBk2";l.parentNode.insertBefore(w,l);w.appendChild(l);w.appendChild(n);sig=""}
function go(){try{row();fit()}catch(e){}}
function start(){css();go();setInterval(go,350);W.addEventListener("resize",function(){sig="";go()});W.addEventListener("load",go)}
W.__gnfitZ=function(){return z};if(d.body)start();else d.addEventListener("DOMContentLoaded",start);
}catch(e){}})();
