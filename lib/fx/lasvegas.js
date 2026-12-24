/* Las Vegas TV add-on (Dec 23, 2026): dice rattle and casino chime, payout callouts and a money rain for the winner. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const bill=i=>`<div style="width:56px;height:26px;border-radius:3px;background:linear-gradient(135deg,#9fd99a,#4f9e4a);border:2px solid #2d6a2a;color:#1d4a1b;font:900 12px system-ui;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,.4)">$${[10,20,50,90][i%4]}k</div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/ rolls? /.test(tx))for(let k=0;k<10;k++)K.tn(220+Math.random()*500,k*.04,.035,"square",.04);
  if(/^💰 Payouts/.test(tx)){K.call(`💰 Payday!<small>${esc(tx.replace("💰 Payouts: ","").replace(/\.$/,""))}</small>`,"#7ee08a",300,"#table .felt");K.sting("good")}
  else if(/^🎰 Round (\d)/.test(tx)&&!/Round 1 /.test(tx)){K.call(`🎰 Round ${tx.match(/Round (\d)/)[1]}`,"#ff5fa2",300,"#table .felt")}
  else if(/^🏆/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(/ wins? | tie /)[0])}!<small>${esc(tx.replace(/^\W+/,"").split(" with ")[1]||"")}</small>`,"#ffd23f",3200,"#table .felt");setTimeout(()=>{K.sting("big");K.rain(bill,40)},3200)}
 })}
K.hook(fx)})();
