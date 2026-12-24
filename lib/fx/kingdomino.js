/* Kingdomino TV add-on (Dec 23, 2026): a knock when a domino is placed, a bell when a king picks,
   a sad note on a discard, and the winning kingdom with a crown rain. */
(function(){const K=window.GNFXK;if(!K||!window.__kd)return;const st={};
K.poll(()=>window.__kd.G,g=>{if(!g.players)return;
 K.newLines(st,g.log).forEach(tx=>{
  if(/ placed domino/.test(tx)){K.tn(220,0,.08,"square",.05);K.tn(330,.07,.1,"square",.04)}
  else if(/ chose domino/.test(tx)){K.tn(1320,0,.25,"sine",.04)}
  else if(/discarded/.test(tx)){K.call(`🗑️ No room!<small>${K.esc(tx.replace(/^\W+/,""))}</small>`,"#ff8a65",150,"#app");K.sting("bad")}
  else if(/^🏁/.test(tx)&&g.over){const w=(g.over.w||[]).map(i=>g.players[i].name);const sc=g.over.sc?(g.over.w||[]).map(i=>g.over.sc[i]&&(g.over.sc[i].total!=null?g.over.sc[i].total:g.over.sc[i])).filter(x=>typeof x==="number"):[];
   K.call(`👑 ${K.esc(w.join(" & "))}!<small>The greatest kingdom${sc.length?" · "+sc[0]+" points":""}</small>`,"#ffd23f",400,"#app");K.sting("big");K.rain(()=>`<span style="font-size:${28+Math.random()*16}px">👑</span>`,40)}
 })})})();
