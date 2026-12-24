/* Takenoko TV add-on (Dec 23, 2026): weather callouts with sounds, munching panda, objective callouts, Emperor and winner;
   a bamboo rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/rolls the weather: (\S+) ([^:]+):?/))){K.call(`${m[1]} ${esc(m[2])}<small>${esc(tx.split(": ").slice(2).join(": ")||"")}</small>`,"#9ec5ff",200,"#table .felt");K.tn(900,0,.15,"sine",.05)}
  else if(/panda eats/.test(tx)){K.tn(300,0,.06,"square",.04);K.tn(260,.08,.06,"square",.04)}
  else if((m=tx.match(/completes an objective: (.+) \(\+(\d+)\)/))){K.call(`🎯 +${m[2]}<small>${esc(tx.split(" completes")[0])}: ${esc(m[1])}</small>`,"#7ee08a",200,"#table .felt");K.sting("good")}
  else if(/Emperor/.test(tx)&&!/Welcome/.test(tx)){K.call(`👑 The Emperor!<small>${esc(tx.replace(/\.$/,""))}</small>`,"#ffd23f",200,"#table .felt");K.sting("good")}
  else if(/wins with \d+ points/.test(tx)){K.call(`🏆 ${esc(tx.replace("The garden is complete! ","").split(" wins")[0])}!<small>${esc(tx)}</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(i=>`<span style="font-size:${26+i%3*8}px">${["🎋","🐼","🌸"][i%3]}</span>`,40)}
 })}
K.hook(fx)})();
