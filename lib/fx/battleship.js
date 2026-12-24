/* Battleship TV add-on (Dec 23, 2026): whistle-and-boom on each shot, splash/explosion ripples on the target cell,
   callouts (Hit!, Sunk the Destroyer!, winner) and a shell rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const st=document.createElement("style");st.textContent=`.bc.bsfx{position:relative;z-index:3}.bc.bsfx:after{content:"";position:absolute;inset:-60%;border-radius:50%;border:3px solid var(--bsc);animation:bsring .8s ease-out forwards;pointer-events:none}@keyframes bsring{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.6);opacity:0}}`;document.head.appendChild(st);
function ripple(hit){const cells=[...document.querySelectorAll("#table .bc")];const c=cells.find(e=>/hit|miss|sunk|x\b/.test(e.className)&&e.classList.contains("last"))||null;if(!c)return;c.style.setProperty("--bsc",hit?"#ff6a3d":"#bfe8ff");c.classList.add("bsfx")}
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";if(!/ — /.test(tx)&&!/^🏁/.test(tx))return;
  const hit=/hit!|sank/.test(tx);if(/ — /.test(tx)){K.tn(1200,0,.25,"sine",.04);K.tn(700,.1,.2,"sine",.03);setTimeout(()=>{if(hit){K.tn(90,0,.35,"sawtooth",.09);K.tn(60,.05,.4,"triangle",.08)}else{K.tn(400,0,.15,"triangle",.04);K.tn(260,.05,.2,"sine",.04)}ripple(hit)},380)}
  if(/sank/.test(tx)){const ship=(tx.match(/sank (?:\S+ )?(?:the )?(Carrier|Battleship|Cruiser|Submarine|Destroyer)/)||[])[1]||"a ship";K.call(`💥 Sunk!<small>${esc(tx.split(":")[0])} sank the ${esc(ship)}</small>`,"#ff6a3d",450,"#table .felt");K.sting("big")}
  else if(/hit!/.test(tx)){K.call(`🔥 Hit!<small>${esc(tx.split(" —")[0])}</small>`,"#ff8a3d",450,"#table .felt")}
  else if(/^🏁/.test(tx)){K.call(`⚓ ${esc(tx.replace(/^\W+/,"").split(" sink")[0])} wins!<small>${esc(tx.replace(/^\W+/,"").replace(/^.*?sinks? /,"Sank "))}</small>`,"#ffd23f",900,"#table .felt");setTimeout(()=>{K.sting("big");K.rain(i=>`<div style="width:14px;height:34px;border-radius:7px 7px 3px 3px;background:linear-gradient(90deg,#9aa7c7,#e6ebf5,#7a869f);box-shadow:0 2px 4px rgba(0,0,0,.4)"></div>`,40)},900)}
 })}
K.hook(fx)})();
