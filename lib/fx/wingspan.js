/* Wingspan TV add-on (Dec 23, 2026): bird chirps when a bird is played, callouts for hunts that catch, round goals
   and the winner; a feather rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function chirp(){for(let k=0;k<3;k++){K.tn(2200+Math.random()*600,k*.09,.05,"sine",.05);K.tn(2800+Math.random()*600,k*.09+.04,.04,"sine",.04)}}
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/^(.+?) plays? (.+?) in the (forest|grassland|wetland)/))){chirp();K.call(`🐦 ${esc(m[2])}<small>${esc(m[1])} adds it to the ${m[3]}</small>`,"#7ee08a",200,"#table .felt")}
  else if(/hunts:.*caught/.test(tx)){K.call(`🦅 Caught!<small>${esc(tx.replace(/ — caught.*/,""))}</small>`,"#ffb347",200,"#table .felt");K.tn(500,0,.2,"sawtooth",.04)}
  else if(/^End of round \d/.test(tx)){K.call(`🏅 Round goal<small>${esc(tx.replace(/^End of round \d+ · /,""))}</small>`,"#9ec5ff",300,"#table .felt")}
  else if(/wins with \d+ points/.test(tx)){K.call(`🏆 ${esc(tx.split(" wins")[0])}!<small>${esc(tx)}</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(i=>`<span style="font-size:${26+i%3*8}px">${["🪶","🥚","🐦","🌿"][i%4]}</span>`,40)}
 })}
K.hook(fx);K.fitSide("#opps")})();
