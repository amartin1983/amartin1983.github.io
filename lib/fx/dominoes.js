/* Dominoes TV add-on (Dec 23, 2026): the newest tile clacks into place, callouts (Domino!, Blocked!, winner), tile rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};let last="";
const st=document.createElement("style");st.textContent=`.dt.gxnew{animation:dmnew .5s cubic-bezier(.2,.9,.3,1.3)}@keyframes dmnew{0%{transform:translateY(-40px) rotate(-20deg) scale(1.3);opacity:.2}100%{transform:none;opacity:1}}`;document.head.appendChild(st);
const tile=i=>`<div style="width:30px;height:58px;border-radius:6px;background:#fffaf0;box-shadow:inset 0 -2px 3px rgba(0,0,0,.2),0 3px 6px rgba(0,0,0,.4);display:flex;flex-direction:column;align-items:center;justify-content:space-around;font:900 16px system-ui;color:#222"><span>${i%7}</span><span style="width:70%;height:2px;background:#333"></span><span>${(i*3)%7}</span></div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/plays \[/.test(tx)){K.tn(1400,0,.03,"square",.05);K.tn(900,.03,.05,"triangle",.05)}
  if(/goes out|go out/.test(tx)){K.call(`🁫 Domino!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#ffd23f",250,"#table .felt");K.sting("good")}
  else if(/Blocked/.test(tx)){K.call(`🧱 Blocked!<small>${esc(tx.replace(/^\W+/,"").replace("Blocked! ",""))}</small>`,"#ffb347",250,"#table .felt");K.sting("bad")}
  else if(/^🏁/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(" win")[0])}!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#ffd23f",2400,"#table .felt");setTimeout(()=>{K.sting("big");K.rain(tile,32)},2400)}
 })}
K.hook(fx)})();
