const TC=["#ff9a3c","#4f9bff"];
const infoT=g=>`Round ${Math.min(g.r+1,g.o.rounds)} of ${g.o.rounds}`,simPh=()=>false,secretH=()=>"",ptsT=(g,p)=>g.pt[p]||"",nextT=g=>g.ph==="intro"?"🎬 Start round 1":g.r>=g.o.rounds?"🏁 See who won":"🎬 Start round "+(g.r+1);
const doing=(g,d)=>d.kind==="ready"?"is up next":"is giving clues",statusT=g=>({over:"Game over",intro:"Two teams",ready:"Get ready",turn:"Shout it out!",rev:"Round over"}[g.ph]);
function sttFor(g,p){if(g.ph==="over")return g.w<0||MK.tm(p)===g.w?ok("🏆"):"";if((g.ph==="turn"&&g.gi===p)||(g.ph==="ready"&&MK.giver(g)===p))return`<span class="stt rd">🎭</span>`;return""}
const rowX=(g,p)=>`<i class="tdot" style="--k:${TC[MK.tm(p)]}">${MK.TN[MK.tm(p)]}</i>`;
const gotH=c=>c.length?`<div class="gt0">${c.map(i=>`<span>✓ ${esc(MK_CARDS[i])}</span>`).join("")}</div>`:"";
function renderBoard(g,d,v){const R=MK.RU[Math.min(g.r,g.o.rounds-1)],on=g.ph==="turn"||g.ph==="ready"?g.t:-1;let h=`<div class="felt scr"><div class="scs">${[0,1].map(t=>`<div class="tm0${on===t?" on":""}" style="--k:${TC[t]}"><span>${MK.TE[t]} ${MK.TN[t]}</span><b>${g.S[t]}</b><small>${MK.mem(g,t).map(i=>esc(g.P[i].name)).join(", ")}</small></div>`).join("")}</div>`;
 const rule=`<div class="rl0"><b>Round ${Math.min(g.r+1,g.o.rounds)}: ${R[0]}</b>${R[1]}</div>`;
 if(g.ph==="over")h+=`<div class="sc"><h2 style="color:${g.w<0?"#fff":TC[g.w]}">${g.w<0?"It's a tie!":MK.TN[g.w]+" team wins!"}</h2><p>${g.R.slice(0,g.o.rounds).map((r,i)=>`Round ${i+1}: ${r[0]} to ${r[1]}`).join(" &nbsp;·&nbsp; ")}</p></div>`;
 else if(g.ph==="intro")h+=rule+`<div class="sc"><p class="bigp">Same ${g.all.length} cards every round. Pay attention, you'll need it later!</p></div>`;
 else if(g.ph==="rev")h+=`<div class="sc"><h2>🎉 Round ${g.r} is over!</h2><p class="bigp">${g.r<g.o.rounds?`${MK.TN[g.t]} keeps going with ${g.left} seconds.`:"That's every round."}</p></div>`+(g.r<g.o.rounds?rule:"");
 else if(g.ph==="ready")h+=rule+`<div class="sc"><h2 style="color:${TC[g.t]}">${esc(g.P[d.who].name)}, you're up!</h2><p class="bigp">${g.left?g.left+" seconds left from last round. ":""}${g.dk.length} card${g.dk.length===1?"":"s"} to go.</p>${g.lt?`<p>${esc(g.P[g.lt.p].name)} got ${g.lt.n} last turn.</p>${gotH(g.lt.c)}`:""}</div>`;
 else h+=`<div class="tw0"><div class="ck" style="color:${TC[g.t]}">${g.o.secs}</div><div><b class="wh0" style="color:${TC[g.t]}">${esc(g.P[g.gi].name)}</b><small>${R[0]} · ${g.dk.length+1} card${g.dk.length?"s":""} to go</small></div></div>${gotH(g.got)}`;
 setH($("table"),h+`</div>`);g.ph==="turn"?clk(g.end,MK.tup,1):clkStop()}
const idleH=(g,d,v)=>`<div class="pm">${MK.tm(v)===g.t?"Your team is up. Shout your guesses!":"The other team is guessing. Shh!"}</div>`;
function panelH(g,d,v){if(d.kind==="ready"){const R=MK.RU[g.r];return`<h3>🎭 You're giving the clues</h3><div class="pm">${R[0]}. ${R[1]}</div><button class="btn buzz" data-act="go">▶ Start the clock</button>`}
 return`<div class="nm1">${esc(MK_CARDS[g.cur])}</div><button class="btn buzz" data-act="got:${g.cur}">✔ Got it</button><button class="btn sec" ${g.dk.length?`data-act="skip:${g.cur}"`:"disabled"}>${g.dk.length?"⏭ Skip":"Last card, no skipping"}</button><div class="ck ckp">${g.o.secs}</div>`}
const wireP=()=>{};
