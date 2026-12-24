/* Splendor TV add-on (Dec 23, 2026): gem clinks when chips are taken, callouts for level 3 cards, noble visits,
   15 points reached and the winner; a gem rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const gem=i=>`<div style="width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,${["#e8e8f0","#2f6fd6","#1e9e5a","#d43a3a","#333"][i%5]} 55%,#111 140%);border:3px solid rgba(255,255,255,.7);box-shadow:0 3px 6px rgba(0,0,0,.5)"></div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/ takes? (Diamond|Sapphire|Emerald|Ruby|Onyx)/.test(tx)){const n=(tx.split(" take")[1]||"").split(",").length;for(let k=0;k<n;k++)K.tn(1500+k*220,k*.08,.08,"sine",.05)}
  else if(/buys? a level 3/.test(tx)){K.call(`💎 Level 3!<small>${esc(tx.replace(/\.$/,""))}</small>`,"#9ec5ff",200,"#table .felt");K.sting("good")}
  else if(/noble|visits?/i.test(tx)&&!/^🏆/.test(tx)){K.call(`👑 Noble visit!<small>${esc(tx.replace(/\.$/,""))}</small>`,"#ffd23f",200,"#table .felt");K.sting("good")}
  else if(/reaches 15 points/.test(tx)){K.call(`🏁 15 points!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#ffb347",200,"#table .felt");K.sting("whoosh")}
  else if(/^🏆/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(" win")[0])}!<small>Most prestige</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(gem,44)}
 })}
K.hook(fx)})();
