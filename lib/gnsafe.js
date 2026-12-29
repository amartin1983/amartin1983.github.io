/* gnsafe v4 (Dec 28, 2026: sound comes back after leaving the app, see the end; quick taps on a button no longer zoom the page in; pinching still works): iPhone and iPad, opened from the Home Screen. The page runs under the clock and the home bar, and taps there don't
   reach the page. The older gn-safe helper (html.gnsa) covers most games; this covers the rest and puts a plain strip behind the clock while
   the page is scrolled. Does nothing where the screen has no such edges (Safari tabs, computers, TVs). */
(function(){"use strict";try{var W=window,d=document;if(W.__gnsafe)return;W.__gnsafe=1;
var T="env(safe-area-inset-top,0px)",B="env(safe-area-inset-bottom,0px)",L="env(safe-area-inset-left,0px)",R="env(safe-area-inset-right,0px)",s=d.createElement("style");
s.textContent=
/* no weight of its own, so a game that sets its own touch rules (dragging, drawing) keeps them */
":where(*){touch-action:manipulation}:where(button){-webkit-user-select:none;user-select:none}"+
"#kBar{top:"+T+"!important}.toast{bottom:calc(22px + "+B+")!important}#gnr-btn{margin-bottom:"+B+"}#gnTVp{margin-top:"+T+"}"+
".modal{max-height:calc(94vh - "+T+" - "+B+")}#gnGoS{padding-top:calc(14px + "+T+")!important;padding-bottom:calc(14px + "+B+")!important}"+
/* Codenames, just the grid */
"html.gridonly .top{top:calc(8px + "+T+")!important;left:calc(16px + "+L+")!important}html.gridonly .goexit{bottom:calc(16px + "+B+")!important;right:calc(12px + "+R+")!important}"+
"html.gridonly .top-in>#gnc{display:grid!important;margin-left:auto}"+
"@media(orientation:landscape){html.gridonly main.bview{padding-left:max(10px,"+L+")!important;padding-right:max(10px,"+R+")!important}}"+
"@media(orientation:landscape) and (max-height:500px){html.gridonly .top .brand{display:none!important}html.gridonly .goexit{top:10px!important;bottom:auto!important;right:calc(76px + "+R+")!important;padding:8px 11px;font-size:12px}}"+
"@media(max-width:699px) and (orientation:portrait){html.gridonly .top{position:static!important;margin:0!important;padding:4px 14px 6px!important}}"+
"html.gridonly body main.bview.bview{min-height:calc(100vh - 60px - "+T+" - "+B+")!important}"+
"#gnSfT{position:fixed;left:0;right:0;top:0;height:"+T+";z-index:99980;pointer-events:none;opacity:0;transition:opacity .15s}#gnSfT.on{opacity:1}";
d.head.appendChild(s);
var t=0,b=0,bar=null;
function px(side){var e=d.createElement("div");e.style.cssText="position:fixed;visibility:hidden;width:1px;height:env(safe-area-inset-"+side+",0px)";d.documentElement.appendChild(e);var h=e.offsetHeight;e.remove();return h}
W.gnSafe=function(){return{t:t,b:b}};
function solid(c){var m=/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?\)/.exec(c||"");return m&&(m[4]===undefined||+m[4]>.75)?"rgb("+m[1]+","+m[2]+","+m[3]+")":""}
/* the strip takes the color of the bar under it, or of the page */
function color(){var e=[].filter.call(d.querySelectorAll(".top,#kBar"),function(x){return x.getClientRects().length})[0],c=e&&solid(getComputedStyle(e).backgroundColor);return c||solid(getComputedStyle(d.body).backgroundColor)||solid(getComputedStyle(d.documentElement).backgroundColor)||"#10131c"}
function scroll(){if(!bar)return;var on=(W.pageYOffset||0)>5;if(on!==bar.classList.contains("on")){if(on)bar.style.background=color();bar.classList.toggle("on",on)}}
function size(){t=px("top");b=px("bottom");/* iPad Safari can report a top edge too, not only the Home Screen app: keep the bars clear of it */if(t)d.documentElement.classList.add("gnsa");if(t&&!bar){bar=d.createElement("div");bar.id="gnSfT";d.body.appendChild(bar);W.addEventListener("scroll",scroll,{passive:true});setInterval(scroll,700)}if(bar)bar.style.display=t?"":"none"}
function go(){size();W.addEventListener("resize",function(){setTimeout(size,250)})}
if(d.body)go();else d.addEventListener("DOMContentLoaded",go);
}catch(e){}})();

/* Sound after leaving the app and coming back. The iPhone and iPad mark a game's sound "interrupted" (not "suspended", which is all the games look for),
   or call it running while it stands still. So: on the way back, and on every tap until it works, wake up every sound engine that isn't moving. */
(function(){"use strict";try{var W=window,d=document,A=W.AudioContext||W.webkitAudioContext;if(!A||W.__gnwake)return;W.__gnwake=1;var all=[],stale=false,last=0;
["createOscillator","createGain","createBufferSource"].forEach(function(k){var P=(W.BaseAudioContext&&W.BaseAudioContext.prototype[k])?W.BaseAudioContext.prototype:A.prototype,f=P[k];if(!f)return;P[k]=function(){if(all.indexOf(this)<0&&this.resume&&!(W.OfflineAudioContext&&this instanceof W.OfflineAudioContext))all.push(this);return f.apply(this,arguments)}});
function up(c){try{var p=c.resume();if(p&&p.catch)p.catch(function(){})}catch(e){}}
function wake(tap){if(d.hidden)return;all=all.filter(function(c){return c.state!=="closed"});var now=Date.now();
 all.forEach(function(c){if(c.state!=="running")up(c)});if(!stale||now-last<450)return;last=now;
 var was=all.map(function(c){return c.currentTime});setTimeout(function(){var bad=false;all.forEach(function(c,i){if(i>=was.length)return;if(c.state==="running"&&c.currentTime>was[i]){c.__gnbad=0;return}bad=true;if(!tap)return;
  /* says it's running but stands still: off and on again. After three taps, tell the game to start a fresh one */
  c.__gnbad=(c.__gnbad||0)+1;if(c.__gnbad>=3)c.__gndead=1;else if(c.state==="running")try{c.suspend().then(function(){up(c)},function(){})}catch(e){}});if(!bad)stale=false},400)}
d.addEventListener("visibilitychange",function(){if(d.hidden)stale=true;else wake()});W.addEventListener("pagehide",function(){stale=true});W.addEventListener("pageshow",function(){wake()});W.addEventListener("focus",function(){wake()});
["touchend","pointerup","click","keydown"].forEach(function(e){d.addEventListener(e,function(){wake(true)},{capture:true,passive:true})});
}catch(e){}})();
