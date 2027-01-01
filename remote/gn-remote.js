/* Game Night phone remote — TV (host) side.
   Loaded only on amartin1983.github.io. The TV shows a 📱 Remote button; phones open
   amartin1983.github.io/remote, type the 4-letter code (or scan the QR) and control the game.
   Two modes: OPEN (every phone gets every button and can peek at secrets) and LOBBY
   (phones join as players, pick teams, tap Ready; each phone only gets its own role's secrets and turns).
   Phones connect straight to the TV with WebRTC (PeerJS free cloud broker, no accounts). */
(()=>{
"use strict";
const PEERJS="/lib/peerjs.min.js";
const QRJS="/lib/qrcode.js";
const qs=new URLSearchParams(location.search);
const PH=qs.get("peerhost"); // testing only: use a local PeerServer
const PEER_OPTS=PH?{host:PH.split(":")[0],port:+PH.split(":")[1],path:"/",secure:false,debug:0}:{debug:0};
const path=location.pathname;
const GAME=/\/sevenwonders\//.test(path)?"swd":/\/skyteam\//.test(path)?"skyteam":/\/hive\//.test(path)?"hive":/\/patchwork\//.test(path)?"patchwork":/\/airlandsea\//.test(path)?"als":/\/wise\//.test(path)?"wise":/\/jaipur\//.test(path)?"jaipur":/\/coup\//.test(path)?"coup":/\/deception\//.test(path)?"deception":/\/avalon\//.test(path)?"avalon":/\/poorlyexplained\//.test(path)?"pe":/\/flip7\//.test(path)?"flip7":/\/witsandwagers\//.test(path)?"wits":/\/wavelength\//.test(path)?"wavelength":/\/huesandcues\//.test(path)?"hues":/\/codenames\//.test(path)?"codenames":/\/popcorn\//.test(path)?"popcorn":null;
if(!GAME)return;
const NAMES={swd:"7 Wonders Duel",skyteam:"Sky Team",hive:"Hive",patchwork:"Patchwork",als:"Air, Land & Sea",wise:"Wise & Otherwise",jaipur:"Jaipur",coup:"Coup",deception:"Deception: Murder in HK",avalon:"Avalon",pe:"Poorly Explained",flip7:"Flip 7",wits:"Wits & Wagers",wavelength:"Wavelength",hues:"Hues and Cues",codenames:"Codenames",popcorn:"Pass the Popcorn"};
const loaded={};
function load(src){return loaded[src]||(loaded[src]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.async=true;s.onload=res;s.onerror=()=>{delete loaded[src];rej(new Error("load"))};document.head.appendChild(s)}))}
/* offsetParent is empty for pinned buttons too, and the TV layout pins Start: that hid it from the host's phone */
const vis=e=>!!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden");
const txt=e=>(e?(e.innerText||e.textContent||""):"").replace(/\s+/g," ").trim();
const $t=sel=>txt(document.querySelector(sel));
const gg=name=>{try{return (0,eval)(name)}catch(e){return undefined}}; // read the game's top-level variables
const norm=s=>String(s||"").trim().toLowerCase();
const inList=(arr,n)=>!!arr&&arr.some(x=>norm(x)===norm(n));

/* ---------------- per-game adapters ---------------- */
const AD={
 swd:{
  min:1,
  snap(){const W=window.__swd;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__swd,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__swd;if(!W||!d||d.t!=="swd")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__swd;return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){o.myName=me.name;const mine=o.dec&&norm(o.dec.who)===norm(me.name);const proxy=o.isHost&&o.dec&&!mine&&!live.has(norm(o.dec.who));
   o.mineTurn=!!mine;if(proxy)o.forName=o.dec.who;return o}
 },
 skyteam:{
  min:1,
  snap(){const W=window.__st;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__st,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["again","go"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__st;if(!W||!d||d.t!=="st")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__st;if(list.length>2)return"Sky Team is for 2 players (pilot and co-pilot).";return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 patchwork:{
  min:1,
  snap(){const W=window.__pw;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__pw,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__pw;if(!W||!d||d.t!=="pw")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__pw;if(list.length>2)return"Patchwork is for 2 players (or 1 vs the computer).";return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 als:{
  min:1,
  snap(){const W=window.__als;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__als,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["nextb","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__als;if(!W||!d||d.t!=="als")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__als;return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 wise:{
  min:2,
  snap(){const W=window.__wo;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__wo,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["next","again","skip","readall"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__wo;if(!W||!d||d.t!=="wo")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__wo;if(list.length>12)return"Wise & Otherwise is for 2 to 12 players.";return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 hive:{
  min:1,
  snap(){const W=window.__hv;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__hv,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__hv;if(!W||!d||d.t!=="hv")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__hv;return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 jaipur:{
  min:1,
  snap(){const W=window.__jp;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__jp,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["next","again","reveal"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__jp;if(!W||!d||d.t!=="jp")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__jp;if(list.length>2)return"Jaipur is for 2 players (or 1 vs the computer).";return W.remoteStart(list.map(p=>p.name))},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 coup:{
  min:2,
  snap(){const W=window.__co;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__co,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["allpass","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__co;if(!W||!d||d.t!=="co")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__co;if(list.length>(W.S.reform?10:6))return W.S.reform?"Coup is for up to 10 players.":"Coup is for 2 to 6 players (turn on Reformation on the TV for more).";W.S.names=list.map(p=>p.name).join(", ");W.S.cards="app";W.ACT.start();return W.G&&W.screen==="game"?null:($t(".err")||"Couldn't start the game.")},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 deception:{
  min:4,
  snap(){const W=window.__dc;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__dc,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["crime","nextspk","evgo","rdone","realstart","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__dc;if(!W||!d||d.t!=="dc")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__dc;if(list.length>12)return"Deception is for 4 to 12 players.";W.S.names=list.map(p=>p.name).join(", ");W.S.cards="app";W.S.fsPick="random";W.ACT.start();return W.G&&W.screen==="game"?null:($t(".err")||"Couldn't start the game.")},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act).map(n=>pv[n]);
   return o}
 },
 avalon:{
  min:5,
  snap(){const W=window.__av;return W?W.remoteSnap():{screen:"menu"}},
  btnEls(){const W=window.__av,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["next","play","ladydone","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__av;if(!W||!d||d.t!=="av")return;let actor=d.as;
   if(who&&who.lobby){actor=who.name;if(d.as&&who.host&&norm(d.as)!==norm(who.name)){const q=lobby.get(norm(d.as));if(q&&(!q.peer||q.off))actor=d.as}}
   W.remoteAct(d.op,d.v,actor)},
  teams(){return null},
  start(list){const W=window.__av;if(list.length>10)return"Avalon is for 5 to 10 players.";W.S.names=list.map(p=>p.name).join(", ");W.S.cards="app";W.ACT.start();return W.G&&W.screen==="game"?null:($t(".err")||"Couldn't start the game.")},
  filter(o,me,live){const pv=o.priv||{},k=norm(me.name);delete o.priv;o.mine=pv[k]||null;o.myName=me.name;
   if(o.isHost)o.proxy=Object.keys(pv).filter(n=>n!==k&&!live.has(n)&&pv[n]&&pv[n].act&&pv[n].act!=="propose").map(n=>pv[n]);
   return o}
 },
 pe:{
  min:2,
  snap(){const W=window.__pe,G=W&&W.G;if(!G||W.screen!=="game")return{screen:"menu",who:"Waiting for a game to start on the TV"};
   const c=G.card,N=G.players,o={screen:"game",phase:G.phase,turn:G.turn,total:G.order.length,reader:N[G.reader].name,cat:(W.CATS[c.c]||{name:"Our cards"}).name,
    players:N.map(p=>({name:p.name,color:p.color,score:p.score})),queue:(G.queue||[]).map(i=>N[i].name),out:(G.out||[]).map(i=>N[i].name),
    who:G.phase==="ready"?`${N[G.reader].name} is the reader`:G.phase==="over"?$t(".final .big")+" wins!":""};
   if(G.phase!=="ready"&&G.phase!=="over"){o.clue=c.q;if(G.hints>=1)o.hint1=c.h;if(G.hints>=2)o.hint2=W.letters(c.a);if(G.choices)o.choices=G.choices}
   if(G.phase==="card")o.answer=c.a;
   if(G.phase==="reveal"){o.reveal=c.a;o.result=$t(".reveal .who")}
   if(G.phase==="over")o.standings=N.map(p=>({name:p.name,score:p.score})).sort((a,b)=>b.score-a.score);
   return o},
  btnEls(){const W=window.__pe,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["go","ok","no","hint","none","next","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__pe,G=W&&W.G;if(!G||W.screen!=="game"||d.t!=="buzz")return;let i=+d.e;
   if(who&&who.lobby){const n=norm(who.name);i=G.players.findIndex(p=>norm(p.name)===n)}
   if(i>=0)W.buzz(i)},
  teams(){return null},
  start(list){const W=window.__pe;W.S.names=list.map(p=>p.name).join(", ");W.ACT.start();return W.G&&W.screen==="game"?null:($t(".err")||"Couldn't start the game.")},
  filter(o,me,live){const n=norm(me.name),isReader=norm(o.reader||"")===n,readerLive=live.has(norm(o.reader||""));
   o.isReader=isReader;o.myName=me.name;
   if(!isReader){delete o.answer;if(readerLive)o.buttons=(o.buttons||[]).filter(b=>["next","again"].includes(b.a))}
   return o}
 },
 flip7:{
  min:2,
  snap(){const W=window.__f7,G=W&&W.G;if(!G||W.screen!=="game")return{screen:"menu",who:"Waiting for a game to start on the TV"};
   const N=G.players,o={screen:"game",phase:G.phase,round:G.round,target:G.target,who:$t(".act .who")||$t("h2")||$t(".final h2"),hint:$t(".act .hint"),
    players:N.map((p,i)=>{const r=G.R[i];return{name:p.name,color:p.color,total:p.total,st:r.st,f7:!!r.f7,sc:!!r.sc,x2:!!r.x2,nums:r.nums.map(c=>c.v),mods:r.mods.map(c=>c.v),pts:W.roundPts(i),turn:G.phase==="turn"&&G.cur===i}})};
   if(G.spot&&G.phase!=="turn")o.spot=W.cardLabel(G.spot.c);
   if(G.phase==="turn"){o.cur=N[G.cur].name;o.risk=Math.round(W.riskFor(G.cur)*100);o.showRisk=!!(W.S.odds||W.S.kids);if(W.S.kids)o.tip=W.kidsTip(G.cur).t}
   if(G.phase==="choose"&&G.choice)o.chooser=N[G.choice.p].name;
   return o},
  btnEls(){const W=window.__f7,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["hit","stay","pick","next","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(){},
  teams(){return null},
  start(list){const W=window.__f7;W.S.names=list.map(p=>p.name).join(", ");W.ACT.start();return W.G&&W.screen==="game"?null:($t(".err")||"Couldn't start the game.")},
  roles(){const W=window.__f7,G=W&&W.G;if(!G||W.screen!=="game")return null;
   if(G.phase==="turn"){const n=G.players[G.cur].name;return{act:[n],wait:`${n}'s turn`}}
   if(G.phase==="choose"&&G.choice){const n=G.players[G.choice.p].name;return{act:[n],wait:`${n} is picking a player`}}
   return null}
 },
 wits:{
  min:2,
  snap(){const W=window.__ww,G=W&&W.G;if(!G||W.screen!=="game")return{screen:"menu",who:"Waiting for a game to start on the TV"};
   const q=G.q,E=G.ents,ph=G.phase,o={screen:"game",phase:ph,round:G.round,total:G.total,final:!!G.final,party:!!G.party,q:q.q,unit:q.u==="yr"?"":q.u,yr:q.u==="yr",
    cat:(W.CATS[q.c]||{name:"My questions"}).name,ents:E.map((e,i)=>({name:e.name,members:e.members||[],score:e.score,color:e.color,in:G.guesses[i]!=null,done:!!G.done[i]})),
    timeLeft:G.tEnd?Math.max(0,Math.ceil((G.tEnd-Date.now())/1000)):null,timeUp:!!G.timeUp};
   if(ph==="finalintro")o.who="🔥 All-in final question! Payouts are doubled.";
   if(ph==="guess")o.who="Type your guess";
   if(ph==="bet"||ph==="reveal"){o.slots=[{k:-1,label:"All guesses too high",odds:6,who:""}].concat(G.slots.map((s,k)=>({k,label:W.fmt(s.v,q.u),odds:s.odds,who:s.owners.map(i=>E[i].name).join(", ")})));
    o.bets=G.bets;o.who=ph==="bet"?"Place your bets":"🥁 Drumroll..."}
   if(ph==="reveal"&&G.party)o.who="🥁 Drumroll...";
   if(ph==="reveal"&&!G.anim&&G.res){o.who="The answer";o.answer=W.fmt(q.a,q.u);o.win=G.res.w;o.deltas=G.res.deltas;o.fact=q.f||"";o.result=$t(".stage.rev .who")}
   if(ph==="over"){o.who=$t(".final .big")+" wins!";o.standings=E.map(e=>({name:e.name,score:e.score})).sort((a,b)=>b.score-a.score)}
   return o},
  btnEls(){const W=window.__ww,on=W&&W.G&&W.screen==="game";return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>on?["go","tobets","reveal","next","again"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d,who){const W=window.__ww,G=W&&W.G;if(!G||W.screen!=="game")return;const e=+d.e,en=G.ents[e];if(!en)return;
   if(who&&who.lobby){const n=norm(who.name);if(norm(en.name)!==n&&!(en.members||[]).some(m=>norm(m)===n))return} // lobby: only your own guess and bets
   if(d.t==="wg")W.guess(e,d.v);
   if(d.t==="wb")W.bet(e,+d.m,"s" in d?(d.s===null?null:+d.s):undefined,d.c==null?undefined:+d.c);
   if(d.t==="wd")W.doneBet(e)},
  teams(){const W=window.__ww;if(!W||W.S.mode!=="teams")return null;const t=String(W.S.teams||"").split("\n").map(l=>(l.split(":")[0]||"").trim()).filter(Boolean);return t.length>=2?t:["Blue team","Red team"]},
  start(list){const W=window.__ww,S=W.S;
   if(S.mode==="teams"){const t=this.teams(),lines=t.map(n=>({n,m:list.filter(p=>p.team===n).map(p=>p.name)})).filter(x=>x.m.length);
    if(lines.length<2)return"Put players on at least two teams.";S.teams=lines.map(x=>`${x.n}: ${x.m.join(", ")}`).join("\n")}
   else S.names=list.map(p=>p.name).join(", ");
   S.device="tv";W.ACT.start();return W.G&&W.screen==="game"?null:($t(".err")||"Couldn't start the game.")},
  filter(o,me){const n=norm(me.name);o.myEnt=(o.ents||[]).findIndex(e=>norm(e.name)===n||(e.members||[]).some(m=>norm(m)===n));
   if(o.myEnt<0&&o.phase!=="over")o.wait="You're watching this game";return o}
 },
 wavelength:{
  min:2,
  snap(){const W=window.__wl,G=W&&W.G;if(!G)return{screen:"menu",who:"Waiting for a game to start on the TV"};
   const ph=G.phase,o={screen:"game",phase:ph,who:$t(".who"),hint:$t(".hint"),clue:G.clue||"",card:G.card?[G.card.l,G.card.r]:null,needle:G.needle};
   if(["card","clue"].includes(ph)){o.target=G.target;if(ph==="card")o.hint="Psychic: hold the button below to see the target. Everyone else, look away!"}
   if(ph==="reveal"){o.target=G.target;if(document.querySelector("#res .pts"))o.result=$t("#res")}
   return o},
  btnEls(){const G=window.__wl&&window.__wl.G;return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>G?!["quit","fs","nudge","home"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d){const W=window.__wl,G=W&&W.G;if(!G)return;
   if(d.t==="needle"&&G.phase==="guess")W.setNeedle(+d.v,true);
   if(d.t==="clue"){G.clue=String(d.v).slice(0,40);const i=document.querySelector("input[data-g=clue]");if(i)i.value=G.clue}},
  teams(){const W=window.__wl;if(!W||!W.S||W.S.mode!=="teams")return null;return[W.tName("A"),W.tName("B")]},
  start(list){const W=window.__wl,S=W.S,names=list.map(p=>p.name);
   if(S.mode==="teams"){const t=this.teams(),a=list.filter(p=>p.team===t[0]).map(p=>p.name),b=list.filter(p=>p.team===t[1]).map(p=>p.name);
    if(!a.length||!b.length)return"Each team needs at least one player.";S.playersA=a.join(", ");S.playersB=b.join(", ")}
   else if(S.mode==="coop")S.coopPlayers=names.join(", ");
   else{S.p1=names[0]||(window.GNPN?GNPN(0):"Player 1");S.p2=names[1]||(window.GNPN?GNPN(1):"Player 2")}
   S.device="tv";W.ACT.start();return null},
  roles(all){const W=window.__wl,G=W&&W.G;if(!G)return null;const S=W.S,ph=G.phase,psy=W.psychicName();
   const A=W.names(S.playersA),B=W.names(S.playersB),teams=S.mode==="teams";
   if(ph==="card"||ph==="clue")return psy?{secret:[psy],secretKeys:["target"],act:[psy],keep:/saw it|move target/i,wait:`${psy} is the psychic`}:null;
   if(ph==="guess"){const g=teams?(G.turn==="A"?A:B).filter(n=>norm(n)!==norm(psy)):all.filter(n=>norm(n)!==norm(psy));
    return g.length?{act:g,keep:/saw it/i,wait:teams?`${W.tName(G.turn)} is guessing`:"The team is guessing"}:null}
   if(ph==="bet"&&teams){const o=G.turn==="A"?"B":"A";return{act:o==="A"?A:B,wait:`${W.tName(o)} is calling left or right`}}
   return null}
 },
 hues:{
  min:2,
  snap(){const H=window.__hc,G=H&&H.G;if(!G)return{screen:"menu",who:"Waiting for a game to start on the TV"};
   const ph=G.phase,o={screen:"game",phase:ph,who:$t(".who"),hint:$t(".hint"),clue1:G.clue1||"",clue2:G.clue2||"",kids:!!G.kids,
    cones:G.cones.map(k=>({r:k.r,c:k.c,col:G.players[k.p].color,ini:G.players[k.p].name.trim()[0].toUpperCase()})),sel:G.sel||null,cg:G.cgName};
   if(["cue","peek","clue1","clue2","place","ready","pick"].includes(ph)){o.card=G.card;o.pick=G.pick;o.names=G.card.map(t=>H.paintName(t.r,t.c))}
   if(ph==="place"&&G.queue)o.placer=G.players[G.queue[G.qi]].name;
   if(ph==="reveal"&&G.res){o.target=G.res.t;if(document.querySelector("#res .rrow"))o.result=$t("#res")}
   return o},
  btnEls(){const G=window.__hc&&window.__hc.G;return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>G?!["quit","fs","lsel","pick","tvpick","home"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d){const H=window.__hc,G=H&&H.G;if(!G)return;
   if(d.t==="cell"&&G.phase==="place")H.choose(+d.r,+d.c);
   if(d.t==="pick"){if(G.phase==="pick")H.ACT.tvpick({dataset:{i:String(d.i)}});else H.ACT.pick({dataset:{i:String(d.i)}})}
   if(d.t==="clue"&&(G.phase==="clue1"||G.phase==="clue2")){const i=document.querySelector(`input[data-g=${G.phase}]`);if(i){i.value=String(d.v).slice(0,30);i.dispatchEvent(new Event("input",{bubbles:true}))}}},
  teams(){const H=window.__hc;if(!H||!H.S||H.S.mode!=="teams")return null;const t=H.parseTeams(H.S.teams).map(x=>x.name);return t.length>=2?t:["Blue team","Red team"]},
  start(list){const H=window.__hc,S=H.S;
   if(S.mode==="teams"){const t=this.teams(),lines=t.map(n=>({n,m:list.filter(p=>p.team===n).map(p=>p.name)})).filter(x=>x.m.length);
    if(lines.length<2)return"Put players on at least two teams.";S.teams=lines.map(x=>`${x.n}: ${x.m.join(", ")}`).join("\n")}
   else S.players=list.map(p=>p.name).join(", ");
   S.device="tv";H.ACT.start();return null},
  roles(){const H=window.__hc,G=H&&H.G;if(!G)return null;const ph=G.phase,cg=G.cgName,sk=["card","pick","names"];
   if(["cue","peek","clue1","clue2"].includes(ph))return{secret:[cg],secretKeys:sk,act:[cg],keep:/saw the card/i,wait:`${cg} is giving the cues`};
   if(ph==="place"){const e=G.players[G.queue[G.qi]],who=e.members&&e.members.length?e.members:[e.name];return{secret:[cg],secretKeys:sk,act:who,wait:`${e.name} is placing a cone`}}
   if(ph==="pick")return{secret:[cg],secretKeys:sk,act:[cg],wait:`${cg} is choosing their color`};
   if(ph==="ready")return{secret:[cg],secretKeys:sk};
   return null}
 },
 codenames:{
  min:2,
  snap(){const G=gg("G");if(!G||!G.grid)return{screen:"menu"};const TEAM=gg("TEAM")||{red:"Red",blue:"Blue"},sf=gg("sheetFor");
   const last=G.clues&&G.clues.length?G.clues[G.clues.length-1]:null;
   return{screen:"game",mode:G.mode,words:G.grid,es:(()=>{try{return gg("biOn")?G.grid.map(w=>gg("esOf")(w)||""):null}catch(e){return null}})(),covers:G.covers,by:G.by,turn:G.turn,giver:G.giver,first:G.first,keyA:G.keyA,keyB:G.keyB,code:G.code,
    over:G.over?(G.over.why||"Game over"):null,who:G.over?(TEAM[G.over.kind]&&/^(red|blue)$/.test(G.over.kind)?`🏆 ${TEAM[G.over.kind]} team wins!`:G.over.kind==="green"?"🏆 You all win!":"Game over"):G.mode==="classic"?`${TEAM[G.turn]}'s turn`:`Side ${G.giver} gives the clue`,
    clue:last?{word:last.word,n:last.n,label:last.label}:null,sheet:sf!=null?G.grid[sf]:null,cfg:(()=>{try{const f=gg("codeCfg")(G.code);return{o:f.o,lv:f.lv,es:!!gg("biOn"),undo:(gg("hist")||[]).length,ed:gg("edition"),pick:!!gg("picking"),set:!!gg("settingsOpen"),grid:!!gg("gridOnly"),tvm:!!gg("tvMode")}}catch(e){return null}})(),guesses:G.cg&&G.cg.lim?`${G.cg.lim-G.cg.used} of ${G.cg.lim} guesses left`:""}},
  btnEls(){return[...document.querySelectorAll("main [data-act], .sheet [data-act], [role=dialog] [data-act]")].filter(vis)
   .filter(e=>["deal","endturn","giver","undo","clear","confirmcover","closesheet"].includes(e.dataset.act)||!!e.closest("[role=dialog]"))},
  on(d){const G=gg("G");if(!G)return;
   if(d.t==="tap"){if(gg("tab")!=="board"){const b=document.querySelector('[data-tab="board"]');if(b)b.click()}const c=document.querySelectorAll("#board .cn")[+d.i];if(c)c.click()}
   if(d.t==="clue"){const w=document.getElementById("clueword"),n=document.getElementById("cluen"),f=document.getElementById("clueform");
    if(w&&n&&f){w.value=String(d.w||"").slice(0,24);n.value=String(d.n||"1");if(d.ok&&w.value.trim()&&gg("sendClueNow")){gg("sendClueNow")();return}if(f.requestSubmit)f.requestSubmit();else f.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}))}}},
  teams(){const G=gg("G");return G&&G.mode==="duet"?["Side A","Side B"]:["Red","Blue"]},
  roleList(){const G=gg("G");return G&&G.mode==="duet"?null:["Spymaster","Operative"]},
  start(){if(!gg("tvMode")){const b=document.querySelector('[data-act="tvmode"]');if(b)b.click()}return null},
  filter(o,me,live,lobby){ // key to spymasters, clues to the current spymaster, taps to the current team's operatives
   const L=[...lobby.values()],on=p=>live.has(norm(p.name)),isMe=p=>norm(p.name)===norm(me.name);
   if(o.mode==="duet"){const mine=me.team==="Side B"?"B":"A";o.side=mine;
    if(L.some(p=>on(p)&&p.team&&p.team!==me.team)){if(mine==="A")delete o.keyB;else delete o.keyA}
    const gt="Side "+o.giver;o.canClue=!L.some(p=>on(p)&&p.team===gt)||me.team===gt;o.canTap=true;
    o.buttons=o.buttons.filter(b=>!["deal","undo","clear"].includes(b.a));return o}
   const cur=o.turn==="red"?"Red":"Blue";
   if(L.some(p=>on(p)&&p.role==="Spymaster")&&me.role!=="Spymaster"){delete o.keyA;delete o.keyB}
   const curSpy=L.filter(p=>on(p)&&p.team===cur&&p.role==="Spymaster"),curOps=L.filter(p=>on(p)&&p.team===cur&&p.role!=="Spymaster");
   o.canClue=curSpy.length?curSpy.some(isMe):true;
   o.canTap=curOps.length?curOps.some(isMe):me.role!=="Spymaster";
   o.buttons=o.buttons.filter(b=>{if(["deal","undo","clear","giver"].includes(b.a))return false;if(["endturn","confirmcover","closesheet"].includes(b.a))return o.canTap;return true});
   if(!o.canTap&&!o.canClue)o.wait=`${cur} team's turn`;
   return o}
 },
 popcorn:{
  min:2,
  snap(){const UI=gg("UI"),S=gg("S");if(!UI)return{screen:"menu"};const o={screen:UI.screen};
   if(S&&UI.screen==="reader"){const DECK=gg("DECK"),LABEL=gg("LABEL"),KEY=gg("KEY"),m=DECK[S.card];o.answer=m.a;o.reader=S.players[S.reader].name;o.phase=S.phase;
    o.clue=S.current?{label:LABEL[S.current],txt:m[KEY[S.current]]}:null;o.who=$t(".panel .q")||$t(".confirm .q")||"";
    if(!UI.hideAns){UI.hideAns=true;try{gg("render")()}catch(e){}}}
   else{o.who=$t(".result-title")||$t("h1")||$t(".center h2")||$t(".big")||"";o.hint=$t(".center > p.muted")||""}
   return o},
  btnEls(){return[...document.querySelectorAll("#app button")].filter(vis).filter(e=>!e.closest(".top")&&!/^(Flag|Hide|Show|Sound|Menu|⛶|Undo|↶)/.test(txt(e)))},
  on(){},
  teams(){return null},
  start(list){const UI=gg("UI");UI.names=list.map(p=>p.name);UI.mode=UI.mode||"std";UI.screen="home";gg("act")("start");const S=gg("S");return S?null:(UI.err||"Couldn't start the game.")},
  roles(){const UI=gg("UI"),S=gg("S");if(!UI||!S||!S.players)return null;const reader=S.players[S.reader].name;
   if(UI.screen==="pass")return{act:[reader],wait:`Passing to ${reader}`};
   if(UI.screen==="reader"){const ch=S.players[S.chooser];return{secret:[reader],secretKeys:["answer"],act:S.phase==="choose"&&ch?[ch.name,reader]:[reader],wait:`${reader} is reading`}}
   return null}
 }
};
const A=AD[GAME];

/* ---------------- host state ---------------- */
let peer=null,code=null,timer=null,panelOpen=false,status="",tries=0,mode=GAME==="codenames"?"caps":"open",started=false,lobbyErr="";
const RC=(qs.get("rc")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),RM=qs.get("rm"); // opened from the /tv pairing page
let gaveHost=false,hostWas=null;const isAngel=n=>/^angel\b/i.test(String(n||""));
let hostKey=qs.get("rh")?norm(qs.get("rh")):null; // 👑 the host phone (first to join, or passed from /tv)
const conns=new Map();   // peerId -> {c, key, last}
const lobby=new Map();   // norm(name) -> {name, team, role, ready, peer}
const ALPHA="ABCDEFGHJKMNPQRSTUVWXYZ";
const newCode=()=>Array.from({length:4},()=>ALPHA[Math.floor(Math.random()*ALPHA.length)]).join("");
/* ---- full TV controls, mirrored to the host phone ---- */
function controls(){const sel="#app button,#app input,#app textarea,#app select,main button,main input,main select,main textarea,[role=dialog] button,[role=dialog] input,[role=dialog] select,.sheet button,.modal button,.modal input,.modal select";
 return[...new Set(document.querySelectorAll(sel))].filter(e=>vis(e)&&!e.closest("#gnr-pan")&&e.id!=="gnr-btn"&&e.type!=="hidden"&&e.type!=="file"&&!(GAME==="codenames"&&e.closest("#board,.goside,.goclue"))).slice(0,160)}
const secOf=e=>{const p=e.closest(".panel,.card,.sec,section,.box,[role=dialog],.sheet,nav,header,details,.stage,.top");if(!p)return"";const h=p.querySelector("h3,h2,summary,.eyebrow,.who");return h?txt(h).slice(0,40):(p.tagName==="NAV"?"Tabs":"")};
/* an on/off switch or a list in a row: its name is the row's own words (it used to read "inq" or "Field" on the phone) */
const rowName=e=>{const w=e.closest(".swtch,.sw-row,.opt,.setrow"),s=w&&w.querySelector("span,b");if(!s||s.contains(e))return"";const t=[...s.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join(" ").replace(/\s+/g," ").trim();return t||txt(s).slice(0,44)};
const labelOf=e=>{const rn=rowName(e);if(rn)return rn;if(e.id){const l=document.querySelector(`label[for="${e.id}"]`);if(l)return txt(l).slice(0,60)}let pl=e.previousElementSibling;if(pl&&pl.tagName==="LABEL")return txt(pl).slice(0,60);
 const par=e.parentElement;if(par){const l=par.querySelector("label");if(l&&!l.contains(e))return txt(l).slice(0,60)}return e.getAttribute("aria-label")||e.placeholder||e.name||e.id||"Field"};
function ctlInfo(){return controls().map((e,i)=>{const sec=secOf(e),tag=e.tagName;
  if(tag==="SELECT")return{i,k:"s",t:labelOf(e),v:e.value,o:[...e.options].map(o=>o.value||o.text),sec};
  if(tag==="INPUT"&&(e.type==="checkbox"||e.type==="radio"))return{i,k:"c",t:labelOf(e),v:e.checked,sec};
  if(tag==="INPUT"||tag==="TEXTAREA")return{i,k:tag==="TEXTAREA"?"ta":"in",t:labelOf(e),v:e.value,ph:e.placeholder||"",sec};
  return{i,k:"b",t:(txt(e)&&!/^(on|off)$/i.test(txt(e))?txt(e):rowName(e)||e.getAttribute("aria-label")||e.title||"•").slice(0,44),on:e.getAttribute("aria-pressed")==="true"||e.getAttribute("aria-current")==="page"||e.classList.contains("on"),dis:!!e.disabled,sec}})}
const sigOf=c=>c?c.k+"|"+c.t:"";
function setVal(el,v){if(el.type==="checkbox"||el.type==="radio"){if(el.checked!==!!v)el.click();return}
 const proto=el.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:el.tagName==="SELECT"?HTMLSelectElement.prototype:HTMLInputElement.prototype;
 Object.getOwnPropertyDescriptor(proto,"value").set.call(el,String(v));el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}))}
function baseSnap(){let s={};try{s=A.snap()||{}}catch(e){s={screen:"menu"}}
 const els=A.btnEls();s.g=GAME;s.game=NAMES[GAME];s.code=code;
 s.buttons=els.map((e,i)=>({i,t:txt(e).slice(0,60),a:(e.dataset&&e.dataset.act)||"",dis:!!e.disabled,ghost:/ghost|mini/.test(e.className)})).filter(b=>b.t);return s}
/* the phones already told us who is here: fill the TV's empty names box, and keep it current until someone edits it */
let autoN="";function fillNames(){if(started||mode==="lobby"||conns.size<2)return;let sc="";try{sc=(A.snap()||{}).screen}catch(e){}if(sc!=="menu")return;
 const el=controls().find(e=>/^(INPUT|TEXTAREA)$/.test(e.tagName)&&/^Angel, .*[a-z]$/i.test(e.placeholder||""));if(!el||el===document.activeElement||(el.value.trim()&&el.value!==autoN))return;
 const v=[...lobby.values()].filter(p=>p.peer).map(p=>p.name.replace(/,/g," ")).join(", ");if(v===el.value)return;autoN=v;setVal(el,v)}
function lobbyInfo(){return{teams:A.teams?A.teams():null,roles:A.roleList?A.roleList():null,players:[...lobby.values()].map(p=>({name:p.name,team:p.team||null,role:p.role||null,ready:!!p.ready,phone:!!p.peer,host:norm(p.name)===hostKey}))}}
/* ---- Codenames CAPTAINS mode: first phone is host; up to 2 captains see the key; everyone else is a teammate ---- */
let pick=null; // {id,t0,res:{[team]:name}}
const capList=()=>[...lobby.values()].filter(p=>p.cap&&(p.peer||p.nophone));
const isDefName=n=>/^phone( \d+)?$/i.test(String(n||"").trim());
function capName(p){if(!isDefName(p.name))return p.name;const L=capList();const i=L.indexOf(p);return "Captain "+(i<0?L.length+1:i+1)}
function addOffCap(name){const n=String(name||"").trim().slice(0,20);if(!n||capList().length>=2)return;let k=norm(n),nm=n;let i=2;while(lobby.has(k)){nm=n+" "+i++;k=norm(nm)}
 const p={name:nm,team:null,role:null,ready:true,peer:null,nophone:true,cap:false};lobby.set(k,p);capsSet(p,true)}
function delOffCap(name){const k=[...lobby.keys()].find(k=>{const p=lobby.get(k);return p.nophone&&(norm(p.name)===norm(name)||norm(capName(p))===norm(name))});if(k)lobby.delete(k)}
function capsSet(p,on){const T=A.teams();if(on){if(p.cap)return;if(capList().length>=2)return;p.cap=true;p.team=null;const o=capList().find(q=>q!==p&&q.team);if(o)p.team=T.find(t=>t!==o.team)}else{p.cap=false;p.team=null}}
function doPick(){const L=capList();if(L.length<2)return;const T=A.teams(),a=Math.random()<.5?[L[0],L[1]]:[L[1],L[0]];a[0].team=T[0];a[1].team=T[1];
 panelOpen=false;pick={id:Date.now()+"",t0:Date.now(),teams:T,res:{[T[0]]:capName(a[0]),[T[1]]:capName(a[1])},names:[capName(L[0]),capName(L[1])]};showPick(pick);ui();broadcast(true)}
function showPick(pk){let ov=document.getElementById("gnr-pick");if(ov)ov.remove();ov=document.createElement("div");ov.id="gnr-pick";document.body.appendChild(ov);
 const T=pk.teams,col=t=>/red|side a/i.test(t)?(/side/i.test(t)?"#2f9e5b":"#d9534f"):(/side/i.test(t)?"#3d8f6a":"#4a86e8");
 ov.innerHTML=`<div class="pk-t">🎲 Picking captains…</div><div class="pk-row">${T.map((t,i)=>`<div class="pk-c" style="--c:${col(t)}"><div class="pk-team">${esc(t)}</div><div class="pk-n" id="gnr-pk${i}">?</div></div>`).join("")}</div>`;
 const n0=ov.querySelector("#gnr-pk0"),n1=ov.querySelector("#gnr-pk1"),N=pk.names;let k=0,delay=60;
 const step=()=>{if(!ov.isConnected)return;k++;const f=k%2;n0.textContent=N[f];n1.textContent=N[1-f];if(delay<420){delay*=1.16;setTimeout(step,delay)}else{n0.textContent=pk.res[T[0]];n1.textContent=pk.res[T[1]];ov.classList.add("done");
   ov.querySelector(".pk-t").textContent="👑 Your captains";chime();setTimeout(()=>{ov.classList.add("out");setTimeout(()=>ov.remove(),600)},3200)}};step();
 ov.addEventListener("click",()=>ov.remove())}
function capsPhone(o,me,isHost){const T=A.teams(),gm=o.gmode,L=capList();
 o.caps=L.map(p=>({name:capName(p),team:p.team||null,me:p===me,off:!p.peer}));o.capOpen=L.length<2;o.pick=pick;o.teams=T;
 o.me={name:me.name,team:me.team||null,cap:me.cap===true?true:me.cap===false?false:null,label:me.cap?capName(me):me.name};
 o.mates=[...lobby.values()].filter(p=>p.peer&&!p.cap).map(p=>({name:p.name,team:p.team||null}));
 const cur=gm==="duet"?"Side "+o.giver:(o.turn==="red"?T[0]:T[1]);
 const off=L.filter(p=>!p.peer);
 if(isHost&&off.length){o.pkA=o.keyA;o.pkB=o.keyB;o.offCaps=off.map(p=>{const side=p.team?(p.team===T[1]?"B":"A"):(L.indexOf(p)===1?"B":"A");return{name:capName(p),team:p.team||null,side,canClue:!p.team||p.team===cur}})}
 if(me.cap){if(gm==="duet"){const side=me.team?(me.team===T[1]?"B":"A"):(L.indexOf(me)===1?"B":"A");o.side=side;if(side==="A")delete o.keyB;else delete o.keyA}}
 else{delete o.keyA;delete o.keyB}
 o.canClue=(!!me.cap&&(!me.team||me.team===cur))||isHost;
 o.canTap=isHost||(gm==="duet"?(me.cap?(!!me.team&&me.team!==cur):true):(!me.team||me.team===cur));/* a captain can tap the word their team picked (Dec 24, 2026) */
 o.buttons=(o.buttons||[]).filter(b=>{if(["deal","undo","clear","giver"].includes(b.a))return isHost;if(["endturn","confirmcover","closesheet"].includes(b.a))return o.canTap||isHost;return true});
 if(!o.canTap&&!o.canClue)o.wait=`${cur}'s turn`;
 return o}
function forPhone(base,key){
 const isHost=!!hostKey&&key===hostKey,hostP=hostKey&&lobby.get(hostKey);
 const H={isHost,hostName:hostP?hostP.name:null,hostOn:!!(hostP&&hostP.peer),phones:[...lobby.values()].filter(z=>z.peer).map(z=>z.name)};
 if(isHost&&base._ctl)H.ctl=base._ctl;
 if(mode==="caps"&&GAME==="codenames"){const me=lobby.get(key)||{name:"?"};return capsPhone(Object.assign({},base,H,{gmode:base.mode,mode:"caps"}),me,isHost)}
 if(mode!=="lobby")return Object.assign({},base,{gmode:base.mode,mode:"open"},H);
 const me=lobby.get(key)||{name:"?"};
 const o=Object.assign({},base,H,{gmode:base.mode,mode:"lobby",started,me:{name:me.name,team:me.team||null,role:me.role||null,ready:!!me.ready},lobby:lobbyInfo()});
 if(!started){o.buttons=[];return o}
 const live=new Set([...lobby.values()].filter(p=>p.peer&&!p.off).map(p=>norm(p.name)));
 if(A.filter)return A.filter(o,me,live,lobby);
 let R=null;try{R=A.roles?A.roles([...lobby.values()].map(p=>p.name)):null}catch(e){}
 if(!R)return o;
 const anyLive=arr=>arr&&arr.some(n=>live.has(norm(n)));
 if(R.secret&&!inList(R.secret,me.name)&&(anyLive(R.secret)||!(isHost&&live.has(key))))for(const k of R.secretKeys||[])delete o[k]; // no-phone secret holder: only the host phone can peek
 if(R.act&&anyLive(R.act)&&!inList(R.act,me.name)){o.buttons=o.buttons.filter(b=>R.keep&&R.keep.test(b.t));o.canAct=false;o.wait=R.wait||"Waiting..."}
 return o}
function broadcast(force){if(!conns.size)return;const base=baseSnap();const hp=hostKey&&lobby.get(hostKey);if(hp&&hp.peer){try{base._ctl=ctlInfo()}catch(e){}}
 for(const x of conns.values()){const s=forPhone(base,x.key);delete s._ctl;const j=JSON.stringify(s);if(!force&&j===x.last)continue;x.last=j;try{if(x.c.open)x.c.send(s)}catch(e){}}}
function handle(x,d){if(!d||typeof d!=="object")return;x.seen=Date.now();{const p=lobby.get(x.key);if(p&&p.off){p.off=false;ui()}}if(d.t==="hb"){x.hb=true;return}
 if(d.t==="face"){const p=lobby.get(x.key);if(p&&typeof d.photo==="string"&&d.photo.length<60000&&/^data:image\//.test(d.photo)){p.photo=d.photo;ui()}return}
 const isHost=!!hostKey&&x.key===hostKey;
 try{
  if(d.t==="claimhost"){const hp=hostKey&&lobby.get(hostKey),me=lobby.get(x.key);if(!hp||!hp.peer){if(hostKey&&hostKey!==x.key)hostWas=hostKey;hostKey=x.key;ui()}else if(me&&isAngel(me.name)&&hostKey!==x.key){hostWas=null;hostKey=x.key;ui()}}
  if(isHost&&d.t==="givehost"){const k=norm(d.to);if(lobby.get(k)&&lobby.get(k).peer){hostKey=k;gaveHost=true;hostWas=null;ui()}}
  if(isHost&&d.t==="ctl"){const els=controls(),info=ctlInfo(),el=els[+d.i];if(el&&sigOf(info[+d.i])===d.sig){if(d.op==="click"){if(!el.disabled)el.click()}else setVal(el,d.v)}}
  if(isHost&&d.t==="lob"){const k=norm(d.name),q=lobby.get(k),T=A.teams?A.teams():null,Rl=A.roleList?A.roleList():null;
   if(d.op==="start")startGame();else if(d.op==="mode"){mode=d.v==="lobby"?"lobby":"open";started=false;lobbyErr=""}
   else if(d.op==="add"){const v=String(d.name||"").trim().slice(0,20);if(v&&!lobby.has(norm(v)))lobby.set(norm(v),{name:v,team:null,role:null,ready:true,peer:null})}
   else if(d.op==="del"&&q&&!q.peer)lobby.delete(k);
   else if(d.op==="team"&&q&&T)q.team=T[(T.indexOf(q.team)+1)%T.length];
   else if(d.op==="role"&&q&&Rl)q.role=Rl[(Rl.indexOf(q.role)+1)%Rl.length];
   else if(d.op==="relobby"){started=false;lobby.forEach(z=>z.ready=false)}
   ui()}
  if(mode==="caps"){const p=lobby.get(x.key);
   if(d.t==="cap"&&p){capsSet(p,!!d.on);ui();setTimeout(()=>broadcast(true),30);return}
   if(d.t==="myteam"&&p&&p.cap){const T=A.teams(),t=T.includes(d.team)?d.team:null;if(!t||p.team===t)return;const o=capList().find(z=>z!==p);if(o&&(o.team===t||!o.team))o.team=T.find(z=>z!==t)||null;p.team=t;ui();setTimeout(()=>broadcast(true),30);return}
    if(d.t==="myteam"&&p&&!p.cap){const T=A.teams();p.team=T.includes(d.team)?d.team:null;setTimeout(()=>broadcast(true),30);return}
   if(d.t==="pickcaps"&&isHost){doPick();return}
   if(d.t==="addcap"&&isHost){addOffCap(d.name);ui();setTimeout(()=>broadcast(true),30);return}
   if(d.t==="delcap"&&isHost){delOffCap(d.name);ui();setTimeout(()=>broadcast(true),30);return}}
  if(d.t==="rename"){const p=lobby.get(x.key);let n=String(d.name||"").trim().slice(0,20);
   if(p&&n){const nk=norm(n);if(nk!==x.key){if(lobby.has(nk))n=uniqueName(n);const k2=norm(n);lobby.delete(x.key);p.name=n;lobby.set(k2,p);if(hostKey===x.key)hostKey=k2;x.key=k2}else p.name=n}
   ui();setTimeout(()=>broadcast(true),30);return}
  if(GAME==="codenames"&&d.t==="cnact"){if(!isHost)return;const ok=["deal","mode","undo","clear","endturn","replace","nevershow","cancelrep","orig","lvl","giver","es","gridonly","closesettings","settings","tvmode"];if(!ok.includes(d.a))return;
   if(gg("tab")!=="board"){const tb=document.querySelector('[data-tab="board"]');if(tb)tb.click()}
   if(d.a==="replace"||d.a==="nevershow"){const idx=(Array.isArray(d.idx)?d.idx:[]).map(Number).filter(i=>i>=0&&i<25);if(!idx.length)return;try{(0,eval)("picking=true;selected=new Set(["+idx.join(",")+"])")}catch(e){return}}
   if(d.a==="code"){}
   const b=document.createElement("button");b.dataset.act=d.a;if(d.v!=null)b.dataset.v=String(d.v);b.style.display="none";(document.getElementById("app")||document.body).appendChild(b);b.click();b.remove();
   setTimeout(()=>broadcast(true),80);return}
  if(GAME==="codenames"&&d.t==="cncode"){if(!isHost)return;const c=String(d.code||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);if(c.length===4){try{const G=gg("G");gg("newGame")(G.mode,c,{quiet:true})}catch(e){}}setTimeout(()=>broadcast(true),80);return}
  if(d.t==="tvhome"){for(const z of conns.values()){try{z.c.send({going:"tv"})}catch(_){}}const hp=hostKey&&lobby.get(hostKey);setTimeout(()=>{try{peer.destroy()}catch(_){}},250);location.href="../tv/?c="+code+(hp?"&rh="+encodeURIComponent(hp.name):"")+(PH?"&peerhost="+encodeURIComponent(PH):"")+(qs.get("fbmock")?"&fbmock="+encodeURIComponent(qs.get("fbmock")):"");return}
  if(d.t==="lobby"){const p=lobby.get(x.key);if(p){if("team" in d)p.team=d.team||null;if("role" in d)p.role=d.role||null;if("ready" in d)p.ready=!!d.ready}ui()}
  else if(d.t==="click"){const mine=forPhone(baseSnap(),x.key),b=(mine.buttons||[]).find(z=>z.i===+d.i&&z.t===d.txt);
   if(b){const el=A.btnEls()[b.i];if(el&&!el.disabled)el.click()}}
  else{const mine=forPhone(baseSnap(),x.key);if(mine.canAct===false)return;
   if(GAME==="codenames"&&((mode==="lobby"&&started)||mode==="caps")){if(d.t==="tap"&&!mine.canTap)return;if(d.t==="clue"&&!mine.canClue)return}
   A.on(d,{name:(lobby.get(x.key)||{}).name,lobby:mode==="lobby"&&started,host:isHost})}
 }catch(e){}
 setTimeout(()=>broadcast(true),60)}
function sweep(){const now=Date.now(); // phones ping every 3 s; drop silent ones before the game, mark them offline during it
 for(const [pid,x] of conns){if(!x.hb||now-x.seen<12000)continue;const p=lobby.get(x.key);
  if(!started||mode!=="lobby"){try{x.c.close()}catch(e){}conns.delete(pid);if(p&&p.peer===pid){p.peer=null;if(mode==="lobby")lobby.delete(x.key)}ui()}
  else if(p&&!p.off){p.off=true;ui()}}}
function uniqueName(n){n=(n||"Phone").trim().slice(0,20)||"Phone";const p=lobby.get(norm(n));
 if(!p||!p.peer)return n; // free name, or reconnecting player
 let i=2;while(lobby.get(norm(n+" "+i))&&lobby.get(norm(n+" "+i)).peer)i++;return n+" "+i}
async function start(){
 if(peer)return;status="Starting...";ui();
 try{await load("../remote/transport.js?v=2");await GNT.loadHost(PEERJS)}catch(e){status="Couldn't load the remote. Check the TV's internet.";ui();return}
 code=RC.length===4?RC:newCode();peer=new Peer("gnr-"+code.toLowerCase(),PEER_OPTS);
 peer.on("open",()=>{status="";tries=0;ui();makeQR()});
 peer.on("error",e=>{if(e&&e.type==="unavailable-id"&&tries<(RC?12:4)){tries++;try{peer.destroy()}catch(_){}peer=null;setTimeout(start,RC?1500:0);return}
  if(e&&e.type==="peer-unavailable")return;status="Remote error ("+(e&&e.type||"unknown")+"). Tap Restart.";ui()});
 peer.on("disconnected",()=>{try{peer.reconnect()}catch(e){}});
 peer.on("connection",c=>{
  c.on("open",()=>{const mt=c.metadata||{},did=String(mt.did||"");
   /* the same phone coming back before we noticed it was gone: it takes its own spot back instead of becoming "Mom 2" */
   {const q=lobby.get(norm(String(mt.name||"Phone").trim().slice(0,20)||"Phone")),ox=q&&q.peer&&conns.get(q.peer);if(q&&q.peer&&q.peer!==c.peer&&(did&&q.did?q.did===did:!!ox&&ox.hb&&Date.now()-ox.seen>4500)){conns.delete(q.peer);q.peer=null;if(ox)try{ox.c.close()}catch(e){}}}
   const name=uniqueName(mt.name),key=norm(name);
   const p=lobby.get(key)||{name,team:null,role:null,ready:false};p.peer=c.peer;if(did)p.did=did;lobby.set(key,p);if(!hostKey)hostKey=key;else if(hostWas===key){hostWas=null;hostKey=key}else if(isAngel(name)&&!gaveHost)hostKey=key;
   if(GAME==="codenames"){if(p.cap&&capList().filter(q=>q!==p).length>=2){p.cap=false;p.team=null}if(p.cap===undefined)p.cap=(key===hostKey||capList().filter(q=>q!==p).length>=2)?false:null}
   conns.set(c.peer,{c,key,last:"",seen:Date.now()});p.off=false;ui();broadcast(true);chime()});
  c.on("data",d=>{const x=conns.get(c.peer);if(x)handle(x,d)});
  const bye=()=>{const x=conns.get(c.peer);conns.delete(c.peer);if(x){const p=lobby.get(x.key);if(p&&p.peer===c.peer){p.peer=null;if(!started&&mode==="lobby")lobby.delete(x.key)}}ui()};
  c.on("close",bye);c.on("error",bye)});
 if(!timer)timer=setInterval(()=>{sweep();broadcast(false)},250),setInterval(()=>{if(peer)try{fillNames()}catch(e){}},1000);
 wake();
}
function stop(){try{peer&&peer.destroy()}catch(e){}peer=null;conns.clear();lobby.clear();hostKey=null;hostWas=null;gaveHost=false;code=null;started=false;clearInterval(timer);timer=null;ui()}
function startGame(){
 const list=[...lobby.values()];
 if(list.length<(A.min||2)){lobbyErr=`Need at least ${A.min||2} players.`;ui();return}
 const T=A.teams?A.teams():null;
 if(T){const cnt=t=>list.filter(p=>p.team===t).length;for(const p of list)if(!p.team||!T.includes(p.team)){p.team=T.reduce((a,b)=>cnt(b)<cnt(a)?b:a)}}
 if(GAME==="codenames"&&T&&T[0]==="Red")for(const t of T){const m=list.filter(p=>p.team===t);if(m.length&&!m.some(p=>p.role==="Spymaster"))m[0].role="Spymaster";m.forEach(p=>{if(!p.role)p.role="Operative"})}
 let err=null;try{err=A.start(list)}catch(e){err="Couldn't start the game."}
 if(err){lobbyErr=err;ui();return}
 lobbyErr="";started=true;panelOpen=false;ui();setTimeout(()=>broadcast(true),150);
}
let WL=null;async function wake(){try{if("wakeLock" in navigator&&!WL){WL=await navigator.wakeLock.request("screen");WL.addEventListener("release",()=>{WL=null})}}catch(e){}}
function chime(){try{const a=new(window.AudioContext||window.webkitAudioContext)();[660,880].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.3)})}catch(e){}}

window.GN_JOIN=function(){return peer&&code?joinURL():null};/* gnnight: the room follows the TV remote */
/* ---------------- TV button + panel ---------------- */
const joinURL=()=>location.origin+"/remote/?c="+code+(PH?"&peerhost="+encodeURIComponent(PH):"")+(window.GNT?GNT.qs()+(new URLSearchParams(location.search).get("fbmock")?"&fbmock="+encodeURIComponent(new URLSearchParams(location.search).get("fbmock")):""):"");
let qrSVG="";
async function makeQR(){try{await load(QRJS);const q=qrcode(0,"M");q.addData(joinURL());q.make();qrSVG=q.createSvgTag({cellSize:5,margin:2,scalable:true});ui()}catch(e){}}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css=`#gnr-btn{position:fixed;right:14px;bottom:calc(${GAME==="codenames"?"86px":"16px"} + env(safe-area-inset-bottom));z-index:9998;display:flex;align-items:center;gap:7px;border:2px solid rgba(255,255,255,.35);
 background:#15122b;color:#fff;border-radius:999px;padding:10px 15px;font:800 15px/1 system-ui,-apple-system,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.45);cursor:pointer}
#gnr-btn b{background:#58e08a;color:#062;border-radius:999px;padding:3px 8px;font-size:13px}
#gnr-pan{position:fixed;inset:0;z-index:9999;background:rgba(5,4,14,.72);display:grid;place-items:center;padding:16px}
#gnr-pan .c{background:#1b1838;color:#fff;border-radius:22px;max-width:560px;width:100%;padding:20px 20px 16px;font:600 15px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.6);max-height:94vh;overflow:auto}
#gnr-pan h3{margin:0 0 6px;font:800 22px/1.2 system-ui,sans-serif}
#gnr-pan .code{font:900 54px/1 system-ui,sans-serif;letter-spacing:.2em;text-align:center;color:#f4c24a;margin:10px 0 4px;padding-left:.2em}
#gnr-pan .qr{background:#fff;border-radius:14px;width:170px;height:170px;margin:8px auto;padding:6px}
#gnr-pan .qr svg,#gnr-pan .qr img{width:100%;height:100%}
#gnr-pan .who{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
#gnr-pan .who span{background:rgba(88,224,138,.18);border:1px solid #58e08a;border-radius:999px;padding:4px 10px;font-size:13px}
#gnr-pan .row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
#gnr-pan button{flex:1;border:0;border-radius:12px;padding:12px;font:800 15px system-ui,sans-serif;cursor:pointer;background:#f4c24a;color:#1d1a16}
#gnr-pan button:disabled{opacity:.45}
#gnr-pan button.g{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.3)}
#gnr-pan .seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
#gnr-pan .seg button{background:rgba(0,0,0,.25);color:#fff;border:2px solid rgba(255,255,255,.2);text-align:left;padding:10px 12px}
#gnr-pan .seg button.on{border-color:#f4c24a;background:rgba(244,194,74,.18)}
#gnr-pan .seg small{display:block;font-weight:600;color:#c9c3ee;font-size:12px;margin-top:2px}
#gnr-pan .lp{display:flex;align-items:center;gap:8px;padding:8px 4px;border-top:1px solid rgba(255,255,255,.1)}
#gnr-pan .lp .nm{flex:1;font-weight:800}
#gnr-pan .tag{flex:none;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:5px 10px;font:800 12px system-ui,sans-serif;cursor:pointer}
#gnr-pan .x{flex:none;background:none;color:#ffb3ab;border:0;font:800 16px system-ui;cursor:pointer;padding:4px 6px}
#gnr-pan input{flex:1;min-width:0;padding:10px;border-radius:10px;border:2px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);color:#fff;font:700 15px system-ui,sans-serif}
#gnr-pick{position:fixed;inset:0;z-index:100000;background:rgba(5,4,14,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4vh;font-family:system-ui,-apple-system,sans-serif;color:#fff;transition:opacity .5s}
#gnr-pick.out{opacity:0}#gnr-pick .pk-t{font:900 clamp(26px,5vw,64px)/1.1 system-ui;color:#f4c24a;text-align:center}
#gnr-pick .pk-row{display:flex;gap:4vw;flex-wrap:wrap;justify-content:center}#gnr-pick .pk-c{background:var(--c);border-radius:28px;padding:3vh 3vw;min-width:min(38vw,520px);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5);border:4px solid rgba(255,255,255,.35)}
#gnr-pick .pk-team{font:800 clamp(16px,2.4vw,32px) system-ui;text-transform:uppercase;letter-spacing:.12em;opacity:.9}#gnr-pick .pk-n{font:900 clamp(30px,6vw,86px)/1.1 system-ui;margin-top:1vh;min-height:1.1em}
#gnr-pick.done .pk-c{animation:gnrpk .6s ease}@keyframes gnrpk{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}
#gnr-pan .cq{display:flex;align-items:center;justify-content:center;gap:22px}#gnr-pan .cq .code{margin:0}
#gnr-pan .s{color:#c9c3ee;font-size:13px}#gnr-pan .err{color:#ffb3ab;font-weight:800}
@media (max-height:820px){#gnr-pan .qr{width:112px;height:112px;margin:4px 0}#gnr-pan .code{font-size:40px;margin:0}#gnr-pan .c{padding:12px 18px 10px}#gnr-pan .lp{padding:4px 4px}#gnr-pan .row{margin-top:8px}#gnr-pan button{padding:9px}#gnr-pan .seg button{padding:7px 10px}#gnr-pan .seg small{display:none}#gnr-pan h3{font-size:19px}}
@media (max-height:620px){#gnr-pan .qr{width:92px;height:92px}@media (min-width:900px){#gnr-pan .qr{width:190px;height:190px;padding:8px}#gnr-pan .cq{gap:26px}}#gnr-pan .c{max-height:98vh}}`;
function capsPanel(){const L=capList(),M=[...lobby.values()].filter(p=>p.peer&&!p.cap);
 const slot=i=>{const p=L[i];return p?`<div class="lp"><span>👑</span><span class="nm">${esc(capName(p))}${norm(p.name)===hostKey?" <span class=\"s\">(host)</span>":""}${p.nophone?" <span class=\"s\">(no phone)</span>":""}</span>${p.team?`<span class="tag">${esc(p.team)}</span>`:""}<button class="x" data-capoff="${esc(norm(p.name))}" aria-label="Remove captain">✕</button></div>`:`<div class="lp"><span>💺</span><span class="nm s">Open captain seat</span>${i===L.length?`<input id="gnr-capadd" maxlength="20" placeholder="Captain without a phone" style="flex:0 1 210px;padding:6px 8px;font-size:13px"><button type="button" class="tag" data-capadd>➕ Add</button>`:""}</div>`};
 return`<div class="s">The first phone is the 👑 host. Next, two phones can join as captains (they see the key). Everyone after that plays along as a teammate.</div>
  <div style="margin-top:6px">${slot(0)}${slot(1)}</div>
  ${M.length?`<div class="s" style="margin-top:6px">Teammates: ${M.map(p=>esc(p.name)+(norm(p.name)===hostKey?" 👑":"")+(p.team?` (${esc(p.team)})`:"")).join(", ")}</div>`:""}
  <div class="row"><button type="button" data-pickcaps ${L.length<2?"disabled":""}>🎲 Pick teams for the captains</button></div>`}
function lobbyHTML(){
 const T=A.teams?A.teams():null,Rl=A.roleList?A.roleList():null,list=[...lobby.values()];
 const ready=list.filter(p=>p.ready||!p.peer).length;
 const rows=list.map(p=>`<div class="lp"><span>${p.peer?(p.off?"📴":p.ready?"✅":"⏳"):"🙋"}</span><span class="nm">${p.photo?`<img class="gnav gnsm" src="${p.photo}" alt="">`:""}${norm(p.name)===hostKey?"👑 ":""}${esc(p.name)}${p.peer?"":` <span class="s">(no phone)</span>`}</span>
  ${T?`<button class="tag" data-team="${esc(norm(p.name))}">${esc(p.team||"Pick team")}</button>`:""}${Rl?`<button class="tag" data-role="${esc(norm(p.name))}">${esc(p.role||"Role?")}</button>`:""}
  ${p.peer?"":`<button class="x" data-del="${esc(norm(p.name))}" aria-label="Remove">✕</button>`}</div>`).join("");
 return`<div class="s">Set the game options on the TV first (mode, decks, board...). Players join on their phones, pick ${T?"a team":"their spot"} and tap Ready.</div>
  <div style="margin-top:8px">${rows||`<p class="s">Nobody yet.</p>`}</div>
  <div class="row"><input id="gnr-add" maxlength="20" placeholder="Add a player without a phone"><button type="button" class="g" data-x="add" style="flex:none">Add</button></div>
  ${lobbyErr?`<p class="err">${esc(lobbyErr)}</p>`:""}
  <div class="row"><button type="button" data-x="go" ${list.length<(A.min||2)?"disabled":""}>▶ Start game · ${list.length} player${list.length===1?"":"s"}${list.length?` (${ready} ready)`:""}</button></div>`}
function ui(){
 let st=document.getElementById("gnr-css");if(!st){st=document.createElement("style");st.id="gnr-css";st.textContent=css;document.head.appendChild(st)}
 let b=document.getElementById("gnr-btn");if(!b){b=document.createElement("button");b.id="gnr-btn";b.type="button";b.addEventListener("click",()=>{panelOpen=true;start();ui()});document.body.appendChild(b)}
 b.innerHTML=`📱 ${mode==="lobby"?"Lobby":mode==="caps"?"Phones":"Remote"}${conns.size?` <b>${conns.size}</b>`:""}`;
 let p=document.getElementById("gnr-pan");
 if(!panelOpen){if(p)p.remove();return}
 const keepVal=(document.getElementById("gnr-add")||{}).value||"";const keepCap=(document.getElementById("gnr-capadd")||{}).value||"";
 if(!p){p=document.createElement("div");p.id="gnr-pan";document.body.appendChild(p);p.addEventListener("click",e=>{if(e.target===p){panelOpen=false;ui()}})}
 const names=[...lobby.values()].filter(x=>x.peer).map(x=>`<span>${x.photo?`<img class="gnav gnsm" src="${x.photo}" alt="">`:"📱"} ${esc(x.name)}</span>`).join("");
 p.innerHTML=`<div class="c"><h3>📱 Phone remote · ${NAMES[GAME]}</h3>
  <div class="seg">${GAME==="codenames"?`<button type="button" data-mode="caps" class="${mode==="caps"?"on":""}">👑 Captains<small>2 captains see the key, everyone else plays along</small></button>`:""}<button type="button" data-mode="open" class="${mode==="open"?"on":""}">🎮 Open remote<small>Any phone can tap anything and peek</small></button>
   ${GAME==="codenames"?"":`<button type="button" data-mode="lobby" class="${mode==="lobby"?"on":""}">👥 Lobby<small>Join as players, ready up, secrets only for your role</small></button>`}</div>
  <div class="s">On each phone, scan the code or open <b>amartin1983.github.io/remote</b> and type:</div>
  ${code&&!status?`<div class="cq"><div class="code">${code}</div>${qrSVG?`<div class="qr">${qrSVG}</div>`:""}</div>`:`<p class="${status.startsWith("Starting")?"s":"err"}">${status||"Starting..."}</p>`}
  ${mode==="caps"?capsPanel():mode==="lobby"?(started?`<p class="s">✅ Game started from the lobby. Each phone only sees its own role's secrets and turns.</p><div class="who">${names}</div>
     <div class="row"><button type="button" class="g" data-x="relobby">Back to the lobby (new game)</button></div>`:lobbyHTML())
   :`<div class="s">${conns.size?`${conns.size} phone${conns.size>1?"s":""} connected:`:"No phones connected yet. Works best when the phones and the TV are on the same Wi-Fi."}</div><div class="who">${names}</div>`}
  <div class="row"><button type="button" data-x="close">Done</button>${peer?`<button type="button" class="g" data-x="stop">Stop remote</button>`:`<button type="button" class="g" data-x="restart">Restart</button>`}</div></div>`;
 {const ci=document.getElementById("gnr-capadd");if(ci&&keepCap)ci.value=keepCap}
 const add=document.getElementById("gnr-add");
 const act=k=>{if(k==="close"){panelOpen=false}else if(k==="stop"){stop();panelOpen=false}else if(k==="restart"){stop();panelOpen=true;start()}
  else if(k==="add"){const v=(document.getElementById("gnr-add").value||"").trim().slice(0,20);if(v&&!lobby.has(norm(v)))lobby.set(norm(v),{name:v,team:null,role:null,ready:true,peer:null});document.getElementById("gnr-add").value=""}
  else if(k==="go"){startGame();return}
  else if(k==="relobby"){started=false;lobby.forEach(x=>x.ready=false)}
  ui();broadcast(true)};
 if(add){add.value=keepVal;add.addEventListener("keydown",e=>{if(e.key==="Enter")act("add")})}
 p.querySelectorAll("[data-x]").forEach(x=>x.addEventListener("click",()=>act(x.dataset.x)));
 p.querySelectorAll("[data-pickcaps]").forEach(x=>x.addEventListener("click",()=>{panelOpen=false;doPick()}));
 p.querySelectorAll("[data-capoff]").forEach(x=>x.addEventListener("click",()=>{const q=lobby.get(x.dataset.capoff);if(q){if(q.nophone)lobby.delete(x.dataset.capoff);else capsSet(q,false)}ui();broadcast(true)}));
 p.querySelectorAll("[data-capadd]").forEach(x=>x.addEventListener("click",()=>{const i=document.getElementById("gnr-capadd");addOffCap(i&&i.value);ui();broadcast(true)}));
 {const i=document.getElementById("gnr-capadd");if(i)i.addEventListener("keydown",e=>{if(e.key==="Enter"){addOffCap(i.value);ui();broadcast(true)}})}
 p.querySelectorAll("[data-mode]").forEach(x=>x.addEventListener("click",()=>{mode=x.dataset.mode;started=false;lobbyErr="";ui();broadcast(true)}));
 p.querySelectorAll("[data-del]").forEach(x=>x.addEventListener("click",()=>{lobby.delete(x.dataset.del);ui();broadcast(true)}));
 p.querySelectorAll("[data-team]").forEach(x=>x.addEventListener("click",()=>{const q=lobby.get(x.dataset.team),T=A.teams();if(q){q.team=T[(T.indexOf(q.team)+1)%T.length]}ui();broadcast(true)}));
 p.querySelectorAll("[data-role]").forEach(x=>x.addEventListener("click",()=>{const q=lobby.get(x.dataset.role),R=A.roleList();if(q){q.role=R[(R.indexOf(q.role)+1)%R.length]}ui();broadcast(true)}));
}
window.GNR={tellTV(){for(const z of conns.values()){try{z.c.send({going:"tv"})}catch(_){}}},start,stop,startGame,get code(){return code},get count(){return conns.size},get _c(){return[...conns.values()].map(x=>({k:x.key,hb:!!x.hb,age:Date.now()-x.seen}))},get mode(){return mode},set mode(v){mode=v;started=false;ui()},get started(){return started},lobby,baseSnap,forPhone};
function boot(){ui();if(RC.length===4){mode=GAME==="codenames"?"caps":RM==="lobby"?"lobby":"open";panelOpen=mode==="lobby";start()}else if(GAME==="codenames"){start()} /* Codenames: phone code ready as soon as the page opens */}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
