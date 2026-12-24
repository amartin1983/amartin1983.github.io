/* Scattergories TV add-on (Dec 23, 2026): a big letter-die roll at each round, "Pencils down!", scores and winner callouts,
   a letter rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const die=i=>`<div style="width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe28a,#f4a52a 60%,#a8620a);font:900 20px Georgia,serif;color:#3a1d00;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 6px rgba(0,0,0,.4)">${"ABCDEFGHIJKLMNOPRSTW"[i%20]}</div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/the letter is ([A-Z])/))){for(let k=0;k<12;k++)K.tn(300+k*40,k*.05,.04,"triangle",.05);K.call(`<span style="display:inline-block;width:1.3em;height:1.3em;line-height:1.3em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe28a,#f4a52a 60%,#a8620a);color:#3a1d00;-webkit-text-stroke:0">${m[1]}</span><small>Round ${esc(String(G.rd))} — everything starts with ${m[1]}</small>`,"#ffb347",300,"#table .felt");K.sting("good")}
  else if(/Pencils down/.test(tx)){K.call(`✏️ Pencils down!<small>Check the answers</small>`,"#ff5a4f",200,"#table .felt");K.sting("bad")}
  else if(/^🏁/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(/ wins? /)[0])}!<small>${esc(tx.replace(/^\W+/,"").split(" with ")[1]||"")} points</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(die,36)}
 })}
K.hook(fx)})();
