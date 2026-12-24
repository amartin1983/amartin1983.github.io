/* For Sale TV add-on (Dec 23, 2026): players around the table on the TV with their houses (and checks in phase 2),
   current bids and who has passed; callouts for big wins and the winner; money rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const st=document.createElement("style");st.textContent=`.fsrow{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;max-width:210px}.fsrow b{min-width:22px;padding:2px 4px;border-radius:4px;background:#fffaf0;color:#3a5a8a;font:900 12px system-ui;box-shadow:0 1px 0 #9c7d4a}.fsrow b.ck{background:#c9f0c4;color:#2d6a2a}`;document.head.appendChild(st);
const bill=i=>`<div style="width:56px;height:26px;border-radius:3px;background:linear-gradient(135deg,#9fd99a,#4f9e4a);border:2px solid #2d6a2a;color:#1d4a1b;font:900 12px system-ui;display:flex;align-items:center;justify-content:center">$${[1,2,5,10,15][i%5]}k</div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");
 if(felt&&K.tvTable()&&G.ph!=="over"){K.seats(felt,G.P.map((P,i)=>({name:esc(P.name),turn:i===G.cur,dim:P.out,body:`<div class="fsrow">${(P.props||[]).map(v=>`<b>🏠${v}</b>`).join("")}${(P.checks||[]).map(v=>`<b class="ck">$${v}k</b>`).join("")}</div>${P.out?"passed":P.bid?"bid $"+P.bid+"k":"&nbsp;"}`})))}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/wins? house (\d+) for \$(\d+)k/))){K.call(`🏠 House ${m[1]}!<small>${esc(tx.split(" win")[0])} pays $${m[2]}k</small>`,"#9ec5ff",250,"#table .felt");K.sting("good")}
  else if(/^Phase 2/.test(tx)){K.call(`💵 Phase 2<small>Sell your houses for checks</small>`,"#7ee08a",300,"#table .felt")}
  else if(/^🏆/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(/ wins? | tie /)[0])}!<small>${esc(tx.replace(/^\W+/,"").split(" with ")[1]||"")}</small>`,"#ffd23f",400,"#table .felt");K.sting("big");K.rain(bill,40)}
 })}
K.hook(fx)})();
