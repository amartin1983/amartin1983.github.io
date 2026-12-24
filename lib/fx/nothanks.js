/* No Thanks! TV add-on (Dec 23, 2026): players around the table on the TV with the cards they've taken (runs grouped)
   and their card points, chips stay secret; callouts for big takes and the winner; chip rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const st=document.createElement("style");st.textContent=`.ntrow{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;max-width:220px}.ntrow b{min-width:22px;padding:2px 3px;border-radius:4px;background:#fffaf0;color:#1d6b4a;font:900 12px system-ui;box-shadow:0 1px 0 #9c7d4a}.ntrow b.run{margin-left:-6px;opacity:.75}`;document.head.appendChild(st);
const pts=c=>{const s=[...c].sort((a,b)=>a-b);return s.reduce((a,v,i)=>a+(i&&s[i-1]===v-1?0:v),0)};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");
 if(felt&&K.tvTable()&&G.ph!=="over"){K.seats(felt,G.P.map((P,i)=>{const s=[...P.cards].sort((a,b)=>a-b);return{name:esc(P.name),turn:i===G.cur,body:`<div class="ntrow">${s.map((v,j)=>`<b class="${j&&s[j-1]===v-1?"run":""}">${v}</b>`).join("")||"<span style='opacity:.6'>no cards</span>"}</div>${pts(P.cards)} card pts · 🔴 ?`}}))}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/takes? the (\d+) and (\d+) chip/))&&+m[2]>=5){K.call(`💰 ${m[2]} chips!<small>${esc(tx.split(" take")[0])} grabs the ${m[1]}</small>`,"#ff5a4f",250,"#table .felt");K.sting("good")}
  else if(/^🏁/.test(tx)){const w=(tx.match(/\. ([^.]*?) (wins?|tie)/)||[])[1]||"";K.call(`🏆 ${esc(w)}!<small>Lowest score wins</small>`,"#ffd23f",400,"#table .felt");K.sting("big");K.rain(i=>`<div style="width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9a8f,#d63a2f 60%,#8a1b14);border:2px dashed rgba(255,255,255,.6)"></div>`,40)}
 })}
K.hook(fx)})();
