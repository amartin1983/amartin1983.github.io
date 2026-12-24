/* Dominion TV add-on (Dec 23, 2026): coin clinks when treasure is played, callouts for Provinces, Gold, attacks and the winner;
   a coin-and-castle rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/ plays? .*(Copper|Silver|Gold)/.test(tx)){const n=Math.min(6,(tx.match(/Copper|Silver|Gold/g)||[]).length+((tx.match(/\d/g)||[]).length));for(let k=0;k<n;k++)K.tn(1700+Math.random()*500,k*.06,.05,"triangle",.04)}
  if(/buys? a Province/.test(tx)){K.call(`🏰 Province!<small>${esc(tx.split(" buy")[0])} +6 VP</small>`,"#7ee08a",200,"#table .felt");K.sting("good")}
  else if(/plays? a (Witch|Bandit)/.test(tx)){K.call(`⚔️ ${esc(tx.match(/(Witch|Bandit)/)[1])}!<small>${esc(tx.split(" play")[0])} attacks</small>`,"#ff8a7a",200,"#table .felt");K.sting("bad")}
  else if(/wins with \d+ VP/.test(tx)){K.call(`🏆 ${esc(tx.split(" wins")[0])}!<small>${esc(tx)}</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(i=>`<span style="font-size:${26+i%3*8}px">${["🪙","🏰","👑"][i%3]}</span>`,40)}
 })}
K.hook(fx)})();
