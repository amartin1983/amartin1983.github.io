/* Catan TV add-on (Dec 23, 2026; the dice roll on the board itself since Dec 29): callouts for 7 + robber, cities, Longest Road, Largest Army,
   development cards and the winner, and a resource rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const res=i=>`<span style="font-size:${26+i%3*8}px">${["🌾","🪵","🧱","🐑","🪨"][i%5]}</span>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/^Rolled (\d+)/))){if(+m[1]===7)K.call(`🎲 7!<small>The robber moves</small>`,"#9aa7c7",850,"#table")}
  else if(/rolled 7!/.test(tx)){K.call(`🦹 Robber!<small>${esc(tx.split(" rolled")[0])} rolled a 7</small>`,"#9aa7c7",850,"#table");K.sting("bad")}
  else if(/upgrades to a city/.test(tx)){K.call(`🏰 City!<small>${esc(tx.split(" upgrades")[0])}</small>`,"#ffb347",200,"#table");K.sting("good")}
  else if(/takes Longest Road/.test(tx)){K.call(`🛣 Longest Road!<small>${esc(tx.replace(/\.$/,""))}</small>`,"#7ee08a",200,"#table");K.sting("good")}
  else if(/takes Largest Army/.test(tx)){K.call(`⚔️ Largest Army!<small>${esc(tx.replace(/\.$/,""))}</small>`,"#ff8a7a",200,"#table");K.sting("good")}
  else if(/wins with \d+ points/.test(tx)){K.call(`🏆 ${esc(tx.split(" wins")[0])}!<small>${esc(tx)}</small>`,"#ffd23f",500,"#table");K.sting("big");K.rain(res,44)}
 })}
K.hook(fx)})();
