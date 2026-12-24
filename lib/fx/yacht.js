/* Yacht TV add-on (Dec 23, 2026): a felt dice tray, a cup-rattle sound on each roll, held dice lift and glow,
   callouts for big scores (YACHT!, Large straight, Full house, Small straight, bonus Yacht, winner) and a dice rain. */
(function(){const K=window.GNFXK;if(!K)return;
const css=`.dice{background:radial-gradient(ellipse at 50% 30%,#2f8a56,#174a2e 75%);border:6px solid #6b4422;border-radius:18px;box-shadow:inset 0 0 0 2px #d9a53a,inset 0 0 30px rgba(0,0,0,.5),0 10px 24px rgba(0,0,0,.5);padding:12px!important}
.dz{background:radial-gradient(circle at 30% 22%,#fffef8,#f3e9d2 55%,#d9c59b)!important}
.dz.hold,.dz.held,.dz.on{transform:translateY(-8px);box-shadow:0 0 0 3px #ffd23f,0 0 18px rgba(255,210,63,.7),0 10px 18px rgba(0,0,0,.45)!important}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const LS={};let lastRolls=null;
const face=f=>{const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[f]||[];return`<div style="width:44px;height:44px;border-radius:9px;background:#fffaf0;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:5px;box-sizing:border-box;box-shadow:0 3px 0 #9c7d4a">${Array.from({length:9},(_,i)=>P.includes(i+1)?'<i style="width:8px;height:8px;border-radius:50%;background:#222;margin:auto"></i>':"<span></span>").join("")}</div>`};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 const r=G.rolls;if(lastRolls!==null&&r>lastRolls&&K.on())for(let k=0;k<12;k++)K.tn(200+Math.random()*600,k*.04,.035,"square",.04);lastRolls=r;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";const nm=esc(tx.split(" scores")[0].split(" rolls")[0]);let m;
  if(/another Yacht/.test(tx)){K.call(`⛵ YACHT again!<small>${nm} +100 bonus</small>`,"#ffd23f",200,"#table .felt");K.sting("big")}
  else if((m=tx.match(/scores (\d+) in (Yacht|Large straight|Small straight|Full house|Four of a kind)/))&&+m[1]>0){const big=m[2]==="Yacht";
   K.call(`${big?"⛵ YACHT!":"🎲 "+m[2]+"!"}<small>${nm} scores ${m[1]}</small>`,big?"#ffd23f":"#7ee08a",200,"#table .felt");K.sting(big?"big":"good");if(big)K.rain(i=>face(1+i%6),30)}
  else if(/Game over!/.test(tx)){K.call(`🏆 ${esc(tx.replace("Game over! ","").split(" wins")[0].replace(/^You scored.*/,"Final score"))}!<small>${esc(tx.replace("Game over! ",""))}</small>`,"#ffd23f",400,"#table .felt");K.sting("big");K.rain(i=>face(1+i%6),36)}
 })}
K.hook(fx)})();
