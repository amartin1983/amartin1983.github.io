/* Insider TV add-on (Dec 23, 2026): callouts for the Master, Word found!, Caught!, Got away with it!, Time's up and the winner,
   a suspense sting on the vote, and a magnifying-glass rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/is the Master/.test(tx)){K.call(`🎤 Ask away!<small>${esc(tx.replace(/^\W+/,"").split(" is the")[0])} is the Master</small>`,"#9ec5ff",300,"#table .felt")}
  else if(/The word was/.test(tx)){const w=(tx.match(/"([^"]+)"/)||[])[1]||"";K.call(`✅ "${esc(w)}"!<small>Now — who was the Insider?</small>`,"#7ee08a",200,"#table .felt");K.sting("good")}
  else if(/Caught!/.test(tx)){K.call(`🕵️ Caught!<small>${esc(tx.replace(/^\W+/,"").replace("Caught! ",""))}</small>`,"#ffd23f",600,"#table .felt");K.tn(200,0,.4,"sawtooth",.05);setTimeout(()=>K.sting("big"),400)}
  else if(/got away with it/.test(tx)){K.call(`😎 Got away with it!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#ff5fa2",600,"#table .felt");K.sting("bad")}
  else if(/Time's up/.test(tx)){K.call(`⏱ Time's up!<small>${esc(tx.replace(/^\W+/,"").replace("Time's up! ",""))}</small>`,"#ff5a4f",200,"#table .felt");K.sting("bad")}
  else if(/^🏁/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(/ wins?!?/)[0])}!`,"#ffd23f",2400,"#table .felt");setTimeout(()=>{K.sting("big");K.rain(i=>`<span style="font-size:${28+i%3*8}px">${["🔍","🕵️","❓"][i%3]}</span>`,30)},2400)}
 })}
K.hook(fx)})();
