/* Skyjo TV add-on (Dec 23, 2026): callouts (Column cleared!, Last turn!, round scores, winner), a glow on columns that are
   one card from clearing, and a card rain for the winner. */
(function(){const K=window.GNFXK;if(!K)return;
const LS={};
const st=document.createElement("style");st.textContent=`.skmini{display:grid;grid-template-rows:repeat(3,auto);grid-auto-flow:column;gap:2px}.skmini b{width:clamp(14px,1.2vw,24px);height:clamp(19px,1.6vw,32px);border-radius:3px;font:900 clamp(9px,.8vw,14px)/clamp(19px,1.6vw,32px) system-ui;text-align:center;color:#fff;box-shadow:0 1px 0 rgba(0,0,0,.4)}.skmini b.dn{background:linear-gradient(135deg,#3a6ea5,#1d3d63)}.skmini b.gn{background:transparent;box-shadow:none}`;document.head.appendChild(st);
const col=v=>v<0?"#4a5cff":v===0?"#5ab8ff":v<5?"#43a047":v<9?"#e0a800":"#e53935";
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");
 if(felt&&K.tvTable()&&G.ph!=="over"&&G.ph!=="end"){K.seats(felt,G.P.map((P,i)=>{const sum=P.grid.reduce((a,c)=>a+(c&&c.up&&!c.gone?c.v:0),0);return{name:esc(P.name),turn:i===G.cur,
  top:`<div class="skmini">${P.grid.map(c=>!c||c.gone?'<b class="gn"></b>':c.up?`<b style="background:${col(c.v)}">${c.v}</b>`:'<b class="dn"></b>').join("")}</div>`,body:`showing ${sum} · total ${P.total}`}}))}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/clears? a column/.test(tx)){const v=(tx.match(/three (-?\d+)s/)||[])[1];K.call(`✨ Column cleared!<small>${esc(tx.split(" clear")[0])} clears three ${esc(v||"")}s</small>`,"#7ee08a",250,"#table .felt");K.sting("good")}
  else if(/every card face up/.test(tx)){K.call(`⏳ Last turn!<small>${esc(tx.split(" ha")[0])} flipped everything — one more turn each</small>`,"#ffb347",250,"#table .felt");K.sting("whoosh")}
  else if(/wins? with|share the win/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(" wins")[0].split(" share")[0])}!<small>Lowest score wins</small>`,"#ffd23f",500,"#table .felt");K.sting("big");
   K.rain(i=>{const v=[-2,-1,0,3,5,8,10,12][i%8],c=v<0?"#4a5cff":v===0?"#5ab8ff":v<5?"#43a047":v<9?"#fbc02d":"#e53935";return`<div style="width:34px;height:48px;border-radius:6px;background:${c};color:#fff;font:900 18px system-ui;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 3px 6px rgba(0,0,0,.4)">${v}</div>`},36)}
  else if(/^Round \d+ scores/.test(tx)){K.call(`Round over<small>${esc(tx.replace(/^Round \d+ scores: ?/,""))}</small>`,"#9ec5ff",300,"#table .felt")}
 })}
K.hook(fx)})();
