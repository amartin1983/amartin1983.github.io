/* LCR pirate captain (Dec 23, 2026): a recorded pirate voice (art/voice/lcr) calls the big moments:
   the start, robberies, down to two, back in the game, plunder, an overflowing chest, lucky rolls, the winner
   and the tournament champion. It speaks on the TV (or the one device in local play); in online play each
   phone only hears "Yer turn, matey!". Follows the Sound switch, plus "Pirate voice" in ⚙️ Extras (lcr_voice). */
(function(){if(window.__lcrv)return;window.__lcrv=1;const BASE="../art/voice/lcr/";let cur=null,lastKey="",lastRs=null,lastMine=false;
 const vOn=()=>{try{return localStorage.getItem("lcr_voice")!=="0"&&!(window.S&&S.sound===false)}catch(e){return true}};
 function play(n,d){if(!vOn())return;setTimeout(()=>{try{const a=new Audio(BASE+n+".mp3");if(cur&&!cur.ended)cur.pause();cur=a;const p=a.play();p&&p.catch(()=>{})}catch(e){}},d||0)}
 const PR=["win","two","steal","back","plunder","over","keep3"];
 function fx(){if(typeof G==="undefined"||!G||!G.P)return;const g=G;const online=typeof MODE!=="undefined"&&MODE==="online";const tv=typeof VIEW!=="undefined"&&VIEW<0;const speaker=!online||tv;
  const f0=g.log.length?JSON.stringify(g.log[0]):"";if(f0!==lastRs){lastRs=f0;lastKey="";if(speaker&&g.ph!=="over"&&g.log.length<=3)play("start",400)}
  const L=g.last;if(L&&speaker){const key=L.turn+":"+(L.ev?L.ev.length:0);if(key!==lastKey){const prevTurn=lastKey.split(":")[0],n0=prevTurn===String(L.turn)?+lastKey.split(":")[1]:0;lastKey=key;
    const E=(L.ev||[]).slice(n0);const e=E.slice().sort((a,b)=>PR.indexOf(a.k)-PR.indexOf(b.k))[0];
    if(e&&PR.includes(e.k)){const n=e.k==="win"?(g.ph==="over"&&g.o&&g.o.rounds>1?"champ":"win"):e.k;play(n,n==="win"||n==="champ"?1600:1400)}}}
  if(online&&!tv&&typeof VIEW!=="undefined"&&VIEW>=0){let mine=false;try{const N=window.LCR;const d=N&&N.dec(g);mine=!!(d&&d.who===VIEW&&g.ph!=="over"&&g.ph!=="between")}catch(e){}
   if(mine&&!lastMine)play("yourturn",300);lastMine=mine}}
 const o=window.render;if(typeof o==="function")window.render=function(){const r=o.apply(this,arguments);try{fx()}catch(e){}return r};
 /* "Pirate voice" switch in ⚙️ Extras */
 new MutationObserver(()=>{const si=document.getElementById("sheetIn");if(!si||!/Extras/.test(si.textContent)||document.getElementById("lcrVoiceSw"))return;
  const lab=document.createElement("label");lab.className="tg";lab.innerHTML=`<span>🏴‍☠️ Pirate voice<br><span class="small muted">A pirate captain calls the big moments</span></span><input type="checkbox" class="sw" id="lcrVoiceSw" ${localStorage.getItem("lcr_voice")!=="0"?"checked":""}>`;
  const first=si.querySelector("label.tg");(first?first.parentNode:si).insertBefore(lab,first?first.nextSibling:si.firstChild);
  lab.querySelector("input").onchange=e=>{try{localStorage.setItem("lcr_voice",e.target.checked?"1":"0")}catch(x){}if(e.target.checked)play("steal")}}).observe(document.body,{childList:true,subtree:true});
})();
