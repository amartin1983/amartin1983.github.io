/* Ticket to Ride TV add-on (Dec 23, 2026): a train whistle on every claimed route, a callout for long routes,
   the last-round bell, and the winner with a train rain. */
(function(){const K=window.GNFXK;if(!K||!window.__tr)return;const st={};
const whistle=()=>{K.tn(587,0,.35,"triangle",.06);K.tn(740,0,.35,"triangle",.05);K.tn(587,.4,.5,"triangle",.06);K.tn(740,.4,.5,"triangle",.05)};
K.poll(()=>window.__tr.G,g=>{if(!g.players)return;
 K.newLines(st,g.log).forEach(tx=>{
  if(/ claimed /.test(tx)){whistle();const pts=+(tx.match(/\(\+(\d+)\)/)||[0,0])[1];if(pts>=7)K.call(`🚂 Big route!<small>${K.esc(tx.replace(/^\W+/,""))}</small>`,"#ffb347",250,"#app")}
  else if(/^🔔/.test(tx)){K.call(`🔔 Last round!<small>${K.esc(tx.replace(/^\W+/,""))}</small>`,"#ff7043",200,"#app");K.sting("whoosh")}
 });
 if(g.phase==="over"&&g.over&&st.done!==g.over){st.done=g.over;const w=(g.over.w||[]).map(i=>g.players[i].name);
  K.call(`🏆 ${K.esc(w.join(" & "))}!<small>All aboard for the win</small>`,"#ffd23f",400,"#app");K.sting("big");whistle();K.rain(()=>`<span style="font-size:${28+Math.random()*16}px">${["🚂","🚃","🎫"][Math.random()*3|0]}</span>`,40)}})})();
