/* Sorry! TV add-on (Dec 23, 2026): the drawn card shown big in the middle of the board, flipping over as it is drawn,
   with its rule; glossy pawns; callouts (SORRY!, Bumped!, Slide!, Home!, Swap!, Draw again, winner) and a pawn rain. */
(function(){const K=window.GNFXK;if(!K)return;
const RULE={0:"Take a pawn from Start and bump any opponent back to Start",1:"Move a pawn out of Start, or forward 1",2:"Move out of Start or forward 2 — then draw again",3:"Move forward 3",4:"Move backward 4",5:"Move forward 5",7:"Move forward 7, or split it between two pawns",8:"Move forward 8",10:"Move forward 10, or backward 1",11:"Move forward 11, or switch places with an opponent",12:"Move forward 12"};
const css=`.srycard{position:absolute;left:50%;top:63%;z-index:4;transform:translate(-50%,-50%);width:clamp(120px,19%,250px);aspect-ratio:5/7;perspective:800px;pointer-events:none}
.srycard .in{position:absolute;inset:0;border-radius:12px;background:linear-gradient(160deg,#fffdf6,#f1e7cf);border:4px solid #33206e;box-shadow:0 12px 26px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6%;padding:8%;box-sizing:border-box;text-align:center}
.srycard.flip .in{animation:sryflip .6s cubic-bezier(.2,.8,.3,1)}@keyframes sryflip{0%{transform:rotateY(180deg) scale(.6);opacity:.3}100%{transform:none;opacity:1}}
.srycard .n{font:900 clamp(40px,6vw,110px)/1 Georgia,serif;color:#33206e;text-shadow:2px 2px 0 #ffd23f}
.srycard.s .n{font-size:clamp(22px,2.8vw,52px);color:#e53935;text-shadow:2px 2px 0 #33206e;transform:rotate(-8deg)}
.srycard .r{font:700 clamp(9px,.95vw,17px)/1.25 system-ui;color:#33206e}
html:not(.ovOwn) .felt svg circle{filter:drop-shadow(0 1.2px 1px rgba(0,0,0,.45))}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const LS={};let lastCard="";
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");if(!felt)return;
 if(!(window.OV&&OV.own)&&G.card>=0&&G.ph!=="over"){const key=G.turn+":"+G.card;const c=document.createElement("div");c.className="srycard"+(G.card===0?" s":"")+(key!==lastCard&&K.on()?" flip":"");
  c.innerHTML=`<div class="in"><div class="n">${G.card===0?"SORRY!":G.card}</div><div class="r">${RULE[G.card]||""}</div></div>`;felt.style.position="relative";felt.appendChild(c);
  if(key!==lastCard)K.tn(700,0,.05,"triangle",.05);lastCard=key}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/every pawn home/.test(tx)){K.call(`🏁 ${esc(tx.replace(/^\W+/,"").split(" get")[0])}!<small>Every pawn home</small>`,"#ffd23f",400,"#table .felt");K.sting("big");K.rain(i=>`<svg width="34" height="46" viewBox="0 0 34 46"><circle cx="17" cy="10" r="8" fill="${["#e53935","#1e88e5","#43a047","#fbc02d"][i%4]}"/><path d="M8 44 Q17 14 26 44Z" fill="${["#e53935","#1e88e5","#43a047","#fbc02d"][i%4]}"/></svg>`,36)}
  else if(/says SORRY!/.test(tx)){K.call(`SORRY!<small>${esc(tx.split(" (")[0])} bumps ${esc((tx.split("SORRY! to ")[1]||"").split(/[ .—]/)[0])} back to Start</small>`,"#e53935",250,"#table .felt");K.sting("bad")}
  else if(/swaps places/.test(tx)){K.call(`⇄ Swap!<small>${esc(tx.split(" (")[0])} switches places</small>`,"#9ec5ff",250,"#table .felt");K.sting("whoosh")}
  else if(/bumps/.test(tx)){K.call(`💥 Bumped!<small>${esc(tx.split(" (")[0])} sends ${esc((tx.split("bumps ")[1]||"").split(/[ ,.]/)[0])} back to Start</small>`,"#ff8a3d",250,"#table .felt");K.sting("bad")}
  else if(/slides/.test(tx)){K.call(`🛝 Slide!`,"#7ee08a",250,"#table .felt");K.sting("whoosh")}
  else if(/home! 🏠/.test(tx)){K.call(`🏠 Home!<small>${esc(tx.split(" (")[0])} gets a pawn home</small>`,"#ffd23f",250,"#table .felt");K.sting("good")}
 })}
K.hook(fx)})();
