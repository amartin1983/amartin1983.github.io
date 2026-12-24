/* Machi Koro TV add-on (Dec 23, 2026): dice rattle, coin jingles on payouts, callouts for doubles, landmarks and the winner;
   a coin rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if(/ rolls? \d/.test(tx))for(let k=0;k<8;k++)K.tn(220+Math.random()*500,k*.04,.035,"square",.04);
  if(/\+\d/.test(tx)&&/·|\+\d$/.test(tx))for(let k=0;k<4;k++)K.tn(1600+k*200,k*.06,.05,"triangle",.04);
  if(/^Doubles!/.test(tx)){K.call(`🎲🎲 Doubles!<small>Roll again</small>`,"#ffb347",200,"#table .felt")}
  else if((m=tx.match(/^(.+?) opens the (.+?)!/))){K.call(`🏛 ${esc(m[2])}!<small>${esc(m[1])} opens a landmark</small>`,"#9ec5ff",200,"#table .felt");K.sting("good")}
  else if(/last landmark and wins/.test(tx)){K.call(`🏆 ${esc(tx.split(" builds")[0])}!<small>All four landmarks built</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(i=>`<div style="width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f6c445 55%,#a86d0c);border:2px solid #8a5a06;font:900 12px system-ui;color:#6e4305;display:flex;align-items:center;justify-content:center">${[1,5,10][i%3]}</div>`,40)}
 })}
K.hook(fx)})();
