/* Boggle TV add-on (Dec 23, 2026): letter cubes shake and settle at each new round, a ticking warning in the last 10 seconds
   (when the page shows a timer), callouts (Shake!, Time's up, scores, winner) and a letter-cube rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};let rd=-1;
const st=document.createElement("style");st.textContent=`.bgshake .felt{animation:bgshk .12s linear 7}@keyframes bgshk{0%{transform:translate(-3px,1px) rotate(-.6deg)}50%{transform:translate(3px,-2px) rotate(.6deg)}100%{transform:none}}`;document.head.appendChild(st);
const cube=i=>`<div style="width:38px;height:38px;border-radius:7px;background:radial-gradient(circle at 30% 22%,#fffef8,#efe4c8 60%,#d6c39a);font:900 20px Georgia,serif;color:#1d2b4a;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 0 #9c7d4a">${"ABCDEFGHIJKLMNOPRSTUW"[i%21]}</div>`;
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 if(G.rd!==rd){if(rd!==-1&&K.on()){document.body.classList.add("bgshake");setTimeout(()=>document.body.classList.remove("bgshake"),900);for(let k=0;k<14;k++)K.tn(180+Math.random()*400,k*.05,.04,"square",.05)}rd=G.rd}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/^Round \d+ — new letters/.test(tx)){K.call(`🎲 Round ${G.rd}!<small>New letters — find words!</small>`,"#ffd23f",900,"#table .felt")}
  else if(/^Scores: /.test(tx)){K.call(`⏱ Time's up!<small>${esc(tx.replace("Scores: ",""))}</small>`,"#9ec5ff",200,"#table .felt");K.sting("whoosh")}
  else if(/^🏁/.test(tx)){K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(/ wins? /)[0])}!<small>${esc(tx.replace(/^\W+/,"").split(" with ")[1]||"")}</small>`,"#ffd23f",2600,"#table .felt");setTimeout(()=>{K.sting("big");K.rain(cube,36)},2600)}
 })}
K.hook(fx)})();
