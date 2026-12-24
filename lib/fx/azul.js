/* Azul TV add-on (Dec 23, 2026): tile clacks when tiles are taken, a thud when they crash to the floor,
   a callout with everyone's points at wall tiling, and the winner with a tile rain. */
(function(){const K=window.GNFXK;if(!K||!window.__az)return;const st={};let last=null;
const tile=i=>`<div style="width:30px;height:30px;border-radius:5px;background:${["#2f6fd6","#f2c230","#d43a3a","#222","#9fd9e8"][i%5]};border:2px solid rgba(255,255,255,.6);box-shadow:0 3px 6px rgba(0,0,0,.5)"></div>`;
K.poll(()=>window.__az.G,g=>{if(!g.players)return;const sc=g.players.map(p=>p.score||0);
 K.newLines(st,g.log).forEach(tx=>{
  if(/ took \d/.test(tx)){const n=+(tx.match(/took (\d+)/)||[0,1])[1];for(let k=0;k<Math.min(n,5);k++)K.tn(900+k*120,k*.06,.06,"square",.035);
   if(/→ floor/.test(tx)){K.tn(140,.15,.25,"sawtooth",.06)}
   if(n>=4)K.call(`🧱 Big grab!<small>${K.esc(tx)}</small>`,"#9fd9e8",150,"#app")}
  else if(/^🧱 Wall tiling/.test(tx)&&last){const gains=g.players.map((p,i)=>`${K.esc(p.name)} ${sc[i]-last[i]>=0?"+":""}${sc[i]-last[i]}`).join(" · ");K.call(`🧱 Wall tiling<small>${gains}</small>`,"#f2c230",200,"#app");K.sting("good")}
  else if(/^🏁/.test(tx)&&g.over){const w=(g.over.w||[]).map(i=>g.players[i].name);K.call(`🏆 ${K.esc(w.join(" & "))}!<small>The finest wall</small>`,"#ffd23f",400,"#app");K.sting("big");K.rain(tile,44)}
 });if(!g.log||!/^🧱/.test(g.log[g.log.length-1]||""))last=sc})})();
