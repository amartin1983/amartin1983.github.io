/* Mancala TV add-on (Dec 23, 2026): stone clicks as they are sown, callouts (Capture!, Go again!, winner), stone rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const stone=i=>`<div style="width:${18+i%3*6}px;height:${16+i%3*5}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,${["#e74c3c","#3498db","#2ecc71","#f1c40f","#9b59b6","#1abc9c"][i%6]} 45%,#222 120%);box-shadow:0 2px 4px rgba(0,0,0,.5)"></div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";const m=tx.match(/sows? (\d+)/);
  if(m)for(let k=0;k<Math.min(+m[1],12);k++)K.tn(1200+Math.random()*500,k*.07,.03,"sine",.05);
  if(/captures (\d+)/.test(tx)){K.call(`💎 Capture!<small>${esc(tx.split(" sow")[0])} takes ${tx.match(/captures (\d+)/)[1]} stones</small>`,"#7ee08a",500,"#table .felt");K.sting("good")}
  else if(/goes again|go again/.test(tx)){K.call(`🔁 Go again!<small>${esc(tx.split(" sow")[0])} lands in the store</small>`,"#9ec5ff",500,"#table .felt");K.sting("whoosh")}
  else if(/^🏁/.test(tx)){K.call(/tie/.test(tx)?`🤝 It's a tie!<small>${esc(tx.replace(/^\W+/,""))}</small>`:`🏆 ${esc(tx.replace(/^\W+/,"").split(". ")[1].split(" win")[0])}!<small>${esc(tx.replace(/^\W+/,"").split(".")[0])} stones</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(stone,44)}
 })}
K.hook(fx)})();
