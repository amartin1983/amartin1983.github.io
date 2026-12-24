/* Can't Stop TV add-on (Dec 23, 2026): dice rattle on each roll, callouts (Bust!, column claimed, winner), climber rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/ rolls? /.test(tx))for(let k=0;k<8;k++)K.tn(220+Math.random()*500,k*.04,.035,"square",.04);
  if(/Bust!/.test(tx)){K.call(`💥 Bust!<small>${esc(tx.split(" roll")[0])} loses this turn's climb</small>`,"#ff5a4f",400,"#table .felt");K.sting("bad")}
  else if(/Claims column/.test(tx)){K.call(`🏁 Column ${esc((tx.match(/column ([\d and]+)/)||[])[1]||"")}!<small>${esc(tx.split(" stop")[0])} reaches the top</small>`,"#ffd23f",300,"#table .felt");K.sting("good")}
  else if(/^🏆/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(" win")[0])}!<small>${esc(tx.replace(/^\W+/,"").split(" with ")[1]||"")}</small>`,"#ffd23f",500,"#table .felt");K.sting("big");K.rain(i=>`<div style="width:22px;height:30px;border-radius:50% 50% 30% 30%;background:${["#e74c3c","#3498db","#2ecc71","#f1c40f","#fff"][i%5]};box-shadow:0 2px 4px rgba(0,0,0,.5)"></div>`,40)}
 })}
K.hook(fx)})();
