/* Carcassonne TV add-on (Dec 23, 2026): a fanfare when a city, road or monastery scores, with a callout
   for the big ones, and the winner with a castle rain. */
(function(){const K=window.GNFXK;if(!K||!window.__cc)return;const st={};
K.poll(()=>window.__cc.G,g=>{if(!g.players)return;
 K.newLines(st,g.log).forEach(tx=>{const m=tx.match(/^(🏰|🛣️|⛪)\s(.+?) \+(\d+)/);if(!m)return;const pts=+m[3];
  K.tn(784,0,.1,"triangle",.05);K.tn(1046,.09,.18,"triangle",.05);
  const what={"🏰":"City complete!","🛣️":"Road complete!","⛪":"Monastery!"}[m[1]];
  if(g.phase!=="over"&&(pts>=8||m[1]==="⛪"&&pts>=9))K.call(`${m[1]} ${what}<small>${K.esc(m[2])} +${pts}</small>`,"#ffd23f",200,"#app")});
 if(g.phase==="over"&&g.over&&st.done!==g.over){st.done=g.over;const w=(g.over.w||[]).map(i=>g.players[i].name);
  K.call(`🏆 ${K.esc(w.join(" & "))}!<small>Lord of the land</small>`,"#ffd23f",600,"#app");K.sting("big");K.rain(()=>`<span style="font-size:${28+Math.random()*16}px">${["🏰","⛪","🛣️"][Math.random()*3|0]}</span>`,40)}})})();
