/* gncurtain v1 (Dec 24, 2026): one calm loading screen on the TV. A game opened from the TV menu (?tvauto=1 or ?tv=1) used to flash its own
   menu, the online setup page and a half-empty waiting room before the real one. This hides all of that until the join code is on the screen.
   It lifts by itself after a few seconds whatever happens, so it can never get stuck. */
(function(){"use strict";try{var d=document,h=d.documentElement;if(!/[?&](tvauto|tv)=1/.test(location.search)||innerWidth<700||innerWidth<innerHeight||/[?&](solo|key)=/.test(location.search))return;
var s=d.createElement("style");s.textContent="html.gnwait{background:#1a1030!important;overflow:hidden}html.gnwait body{opacity:0!important;pointer-events:none}html.gnwait::before{content:'🎲';position:fixed;left:0;right:0;top:32vh;text-align:center;font-size:17vh;line-height:1;z-index:2147483647;animation:gnwt 1.1s infinite ease-in-out}html.gnwait::after{content:'Getting the game ready…';position:fixed;left:0;right:0;top:56vh;text-align:center;color:#ffd23f;font:900 6vh/1.2 system-ui,sans-serif;z-index:2147483647}@keyframes gnwt{0%,100%{transform:translateY(0) rotate(-12deg)}50%{transform:translateY(-3vh) rotate(12deg)}}@media (prefers-reduced-motion:reduce){html.gnwait::before{animation:none}}";
d.head.appendChild(s);h.classList.add("gnwait");var t0=Date.now(),ld=0,seen=0;
function code(){var A=d.querySelectorAll('[id*="QR"] svg,[id*="qr"] svg,[class*="qr"] svg,[class*="QR"] svg,[id*="QR"] canvas,[id*="qr"] canvas,[class*="qr"] canvas,[id*="QR"] img,[id*="qr"] img,[class*="qr"] img'),i,r;for(i=0;i<A.length;i++){r=A[i].getBoundingClientRect();if(r.width>90&&r.height>90)return 1}return 0}
function up(id){var e=d.getElementById(id);return e&&e.getClientRects().length}
function off(why){clearInterval(iv);window.__gnWait=why+" "+(Date.now()-t0);h.classList.remove("gnwait")}
var iv=setInterval(function(){var n=Date.now();if(d.readyState==="complete"&&!ld)ld=n;
 if(code()||up("game")){if(!seen)seen=n;else if(n-seen>=140){off("ready")}return}
 /* no waiting room is on its way: show whatever the page has */
 if(ld&&n-ld>2600&&!up("lobby")&&!up("room"))off("menu");else if(n-t0>8000)off("late")},60);
}catch(e){document.documentElement.classList.remove("gnwait")}})();
