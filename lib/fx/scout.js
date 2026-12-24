/* Scout TV add-on (Dec 23, 2026): players around the table on the TV with a fan for their hand size, captured cards and
   scout chips; callouts for big shows, scouts, round ends and the winner; card rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const st=document.createElement("style");st.textContent=`.scfan{position:relative;height:40px;width:90px}.scfan i{position:absolute;left:50%;bottom:0;width:22px;height:34px;margin-left:-11px;border-radius:4px;border:2px solid #fff;background:linear-gradient(135deg,#7b2d8e,#3a1a5c);transform-origin:50% 120%}`;document.head.appendChild(st);
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");
 if(felt&&K.tvTable()&&G.ph!=="over"){K.seats(felt,G.P.map((P,i)=>{const n=P.hand.length,m=Math.min(n,9);return{name:esc(P.name),turn:i===G.cur,
  top:`<div class="scfan">${Array.from({length:m},(_,j)=>`<i style="transform:rotate(${(j-(m-1)/2)*9}deg)"></i>`).join("")}</div>`,body:`${n} in hand · 🃏${P.pile} · 🎟${P.chips}`}}))}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/ shows? /.test(tx)&&(tx.split(" and")[0].match(/\d+/g)||[]).length>=4){K.call(`🎪 Big show!<small>${esc(tx.split(" (")[0].split(" — ")[0])}</small>`,"#ff5fa2",250,"#table .felt");K.sting("good")}
  else if(/ scouts? a /.test(tx)){K.tn(900,0,.06,"triangle",.05)}
  else if(/^Round \d+ ends/.test(tx)){K.call(`Round over<small>${esc(tx.replace(/^Round \d+ ends \([^)]*\)\. Scores: ?/,""))}</small>`,"#9ec5ff",300,"#table .felt")}
  else if(/^🏆/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(/ wins| share/)[0])}!<small>${esc(tx.replace(/^\W+/,"").split(" with ")[1]||"")}</small>`,"#ffd23f",400,"#table .felt");K.sting("big");K.rain(i=>`<div style="width:30px;height:46px;border-radius:5px;background:#fffaf0;border:3px solid ${["#e74c3c","#3498db","#2ecc71","#f1c40f","#9b59b6"][i%5]};font:900 16px system-ui;display:flex;align-items:center;justify-content:center;color:#333">${1+i%10}</div>`,36)}
 })}
K.hook(fx)})();
