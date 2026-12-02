/* Game Night phone remote — TV (host) side.
   Loaded only on amartin1983.github.io. The TV shows a 📱 Remote button; phones open
   amartin1983.github.io/remote, type the 4-letter code (or scan the QR) and control the game.
   Phones connect straight to the TV with WebRTC (PeerJS free cloud broker, no accounts). */
(()=>{
"use strict";
const PEERJS="https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
const QRJS="https://unpkg.com/qrcode-generator@1.4.4/qrcode.js";
const qs=new URLSearchParams(location.search);
const PH=qs.get("peerhost"); // testing only: use a local PeerServer
const PEER_OPTS=PH?{host:PH.split(":")[0],port:+PH.split(":")[1],path:"/",secure:false,debug:0}:{debug:0};
const path=location.pathname;
const GAME=/\/wavelength\//.test(path)?"wavelength":/\/huesandcues\//.test(path)?"hues":/\/codenames\//.test(path)?"codenames":/\/popcorn\//.test(path)?"popcorn":null;
if(!GAME)return;
const NAMES={wavelength:"Wavelength",hues:"Hues and Cues",codenames:"Codenames",popcorn:"Pass the Popcorn"};
const loaded={};
function load(src){return loaded[src]||(loaded[src]=new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.async=true;s.onload=res;s.onerror=()=>{delete loaded[src];rej(new Error("load"))};document.head.appendChild(s)}))}
const vis=e=>!!(e&&e.offsetParent!==null&&getComputedStyle(e).visibility!=="hidden");
const txt=e=>(e?(e.innerText||e.textContent||""):"").replace(/\s+/g," ").trim();
const $t=sel=>txt(document.querySelector(sel));
const gg=name=>{try{return (0,eval)(name)}catch(e){return undefined}}; // read the game's top-level variables

/* ---------------- per-game adapters ---------------- */
const AD={
 wavelength:{
  snap(){const W=window.__wl,G=W&&W.G;if(!G)return{screen:"menu",who:"Waiting for a game to start on the TV"};
   const ph=G.phase,o={screen:"game",phase:ph,who:$t(".who"),hint:$t(".hint"),clue:G.clue||"",card:G.card?[G.card.l,G.card.r]:null,needle:G.needle};
   if(["card","clue"].includes(ph)){o.target=G.target;if(ph==="card")o.hint="Psychic: hold the button below to see the target. Everyone else, look away!"}
   if(ph==="reveal"){o.target=G.target;if(document.querySelector("#res .pts"))o.result=$t("#res")}
   return o},
  btnEls(){const G=window.__wl&&window.__wl.G;return[...document.querySelectorAll("#app [data-act]")].filter(vis).filter(e=>G?!["quit","fs","nudge","home"].includes(e.dataset.act):e.dataset.act==="start")},
  on(d){const W=window.__wl,G=W&&W.G;if(!G)return;
   if(d.t==="needle"&&G.phase==="guess")W.setNeedle(+d.v,true);
   if(d.t==="clue"){G.clue=String(d.v).slice(0,40);const i=document.querySelector("input[data-g=clue]");if(i)i.value=G.clue}}
 },
 hues:{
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
   if(d.t==="clue"&&(G.phase==="clue1"||G.phase==="clue2")){const i=document.querySelector(`input[data-g=${G.phase}]`);if(i){i.value=String(d.v).slice(0,30);i.dispatchEvent(new Event("input",{bubbles:true}))}}}
 },
 codenames:{
  snap(){const G=gg("G");if(!G||!G.grid)return{screen:"menu"};const TEAM=gg("TEAM")||{red:"Red",blue:"Blue"},sf=gg("sheetFor");
   const last=G.clues&&G.clues.length?G.clues[G.clues.length-1]:null;
   return{screen:"game",mode:G.mode,words:G.grid,covers:G.covers,by:G.by,turn:G.turn,giver:G.giver,first:G.first,keyA:G.keyA,keyB:G.keyB,code:G.code,
    over:G.over?(G.over.why||"Game over"):null,who:G.over?"Game over":G.mode==="classic"?`${TEAM[G.turn]}'s turn`:`Side ${G.giver} gives the clue`,
    clue:last?{word:last.word,n:last.n,label:last.label}:null,sheet:sf!=null?G.grid[sf]:null,guesses:G.cg&&G.cg.lim?`${G.cg.lim-G.cg.used} of ${G.cg.lim} guesses left`:""}},
  btnEls(){return[...document.querySelectorAll("main [data-act], .sheet [data-act], [role=dialog] [data-act]")].filter(vis)
   .filter(e=>["deal","endturn","giver","undo","clear","confirmcover","closesheet"].includes(e.dataset.act)||!!e.closest("[role=dialog]"))},
  on(d){const G=gg("G");if(!G)return;
   if(d.t==="tap"){if(gg("tab")!=="board"){const b=document.querySelector('[data-tab="board"]');if(b)b.click()}const c=document.querySelectorAll("#board .cn")[+d.i];if(c)c.click()}
   if(d.t==="clue"){const w=document.getElementById("clueword"),n=document.getElementById("cluen"),f=document.getElementById("clueform");
    if(w&&n&&f){w.value=String(d.w||"").slice(0,24);n.value=String(d.n||"1");if(f.requestSubmit)f.requestSubmit();else f.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}))}}},
  onJoin(){}
 },
 popcorn:{
  snap(){const UI=gg("UI"),S=gg("S");if(!UI)return{screen:"menu"};const o={screen:UI.screen};
   if(S&&UI.screen==="reader"){const DECK=gg("DECK"),LABEL=gg("LABEL"),KEY=gg("KEY"),m=DECK[S.card];o.answer=m.a;o.reader=S.players[S.reader].name;
    o.clue=S.current?{label:LABEL[S.current],txt:m[KEY[S.current]]}:null;o.who=$t(".panel .q")||$t(".confirm .q")||"";
    if(!UI.hideAns){UI.hideAns=true;try{gg("render")()}catch(e){}}}
   else{o.who=$t(".result-title")||$t("h1")||$t(".center h2")||"";o.hint=$t(".center > p.muted")||""}
   return o},
  btnEls(){return[...document.querySelectorAll("#app button")].filter(vis).filter(e=>!e.closest(".top")&&!/^(Flag|Hide|Show|Sound|Menu|⛶|Undo|↶)/.test(txt(e)))},
  on(){}
 }
};
const A=AD[GAME];

/* ---------------- host connection ---------------- */
let peer=null,code=null,conns=new Map(),last="",timer=null,panelOpen=false,status="",tries=0;
const ALPHA="ABCDEFGHJKMNPQRSTUVWXYZ";
const newCode=()=>Array.from({length:4},()=>ALPHA[Math.floor(Math.random()*ALPHA.length)]).join("");
function snapshot(){let s={};try{s=A.snap()||{}}catch(e){s={screen:"menu"}}
 const els=A.btnEls();s.g=GAME;s.game=NAMES[GAME];s.code=code;s.buttons=els.map((e,i)=>({i,t:txt(e).slice(0,60),dis:!!e.disabled,ghost:/ghost|mini/.test(e.className)})).filter(b=>b.t);return s}
function broadcast(force){if(!conns.size)return;const s=snapshot(),j=JSON.stringify(s);if(!force&&j===last)return;last=j;
 for(const {c} of conns.values()){try{if(c.open)c.send(s)}catch(e){}}}
function handle(c,d){if(!d||typeof d!=="object")return;
 try{if(d.t==="click"){const els=A.btnEls(),el=els[+d.i];if(el&&txt(el).slice(0,60)===d.txt&&!el.disabled)el.click()}else A.on(d)}catch(e){}
 setTimeout(()=>broadcast(true),60)}
async function start(){
 if(peer)return;status="Starting...";ui();
 try{await load(PEERJS)}catch(e){status="Couldn't load the remote. Check the TV's internet.";ui();return}
 code=newCode();peer=new Peer("gnr-"+code.toLowerCase(),PEER_OPTS);
 peer.on("open",()=>{status="";tries=0;ui();makeQR()});
 peer.on("error",e=>{if(e&&e.type==="unavailable-id"&&tries<4){tries++;try{peer.destroy()}catch(_){}peer=null;start();return}
  status="Remote error ("+(e&&e.type||"unknown")+"). Tap Restart.";ui()});
 peer.on("disconnected",()=>{try{peer.reconnect()}catch(e){}});
 peer.on("connection",c=>{
  c.on("open",()=>{conns.set(c.peer,{c,name:String((c.metadata&&c.metadata.name)||"Phone").slice(0,20)});if(A.onJoin)A.onJoin();ui();
   try{c.send(snapshot())}catch(e){}chime()});
  c.on("data",d=>handle(c,d));
  const bye=()=>{conns.delete(c.peer);ui()};c.on("close",bye);c.on("error",bye)});
 if(!timer)timer=setInterval(()=>broadcast(false),250);
 wake();
}
function stop(){try{peer&&peer.destroy()}catch(e){}peer=null;conns.clear();code=null;clearInterval(timer);timer=null;ui()}
let WL=null;async function wake(){try{if("wakeLock" in navigator&&!WL){WL=await navigator.wakeLock.request("screen");WL.addEventListener("release",()=>{WL=null})}}catch(e){}}
function chime(){try{const a=new(window.AudioContext||window.webkitAudioContext)();[660,880].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.3)})}catch(e){}}

/* ---------------- TV button + panel ---------------- */
const joinURL=()=>location.origin+"/remote/?c="+code+(PH?"&peerhost="+encodeURIComponent(PH):"");
let qrSVG="";
async function makeQR(){try{await load(QRJS);const q=qrcode(0,"M");q.addData(joinURL());q.make();qrSVG=q.createSvgTag({cellSize:5,margin:2,scalable:true});ui()}catch(e){}}
const css=`#gnr-btn{position:fixed;right:14px;bottom:calc(${GAME==="codenames"?"86px":"16px"} + env(safe-area-inset-bottom));z-index:9998;display:flex;align-items:center;gap:7px;border:2px solid rgba(255,255,255,.35);
 background:#15122b;color:#fff;border-radius:999px;padding:10px 15px;font:800 15px/1 system-ui,-apple-system,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.45);cursor:pointer}
#gnr-btn b{background:#58e08a;color:#062;border-radius:999px;padding:3px 8px;font-size:13px}
#gnr-pan{position:fixed;inset:0;z-index:9999;background:rgba(5,4,14,.72);display:grid;place-items:center;padding:16px}
#gnr-pan .c{background:#1b1838;color:#fff;border-radius:22px;max-width:440px;width:100%;padding:20px 20px 16px;font:600 15px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.6);max-height:92vh;overflow:auto}
#gnr-pan h3{margin:0 0 6px;font:800 22px/1.2 system-ui,sans-serif}
#gnr-pan .code{font:900 54px/1 system-ui,sans-serif;letter-spacing:.2em;text-align:center;color:#f4c24a;margin:10px 0 4px;padding-left:.2em}
#gnr-pan .qr{background:#fff;border-radius:14px;width:190px;height:190px;margin:10px auto;padding:6px}
#gnr-pan .qr svg{width:100%;height:100%}
#gnr-pan .who{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
#gnr-pan .who span{background:rgba(88,224,138,.18);border:1px solid #58e08a;border-radius:999px;padding:4px 10px;font-size:13px}
#gnr-pan .row{display:flex;gap:8px;margin-top:12px}
#gnr-pan button{flex:1;border:0;border-radius:12px;padding:12px;font:800 15px system-ui,sans-serif;cursor:pointer;background:#f4c24a;color:#1d1a16}
#gnr-pan button.g{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.3)}
#gnr-pan .s{color:#c9c3ee;font-size:13px}#gnr-pan .err{color:#ffb3ab}`;
function ui(){
 let st=document.getElementById("gnr-css");if(!st){st=document.createElement("style");st.id="gnr-css";st.textContent=css;document.head.appendChild(st)}
 let b=document.getElementById("gnr-btn");if(!b){b=document.createElement("button");b.id="gnr-btn";b.type="button";b.addEventListener("click",()=>{panelOpen=true;start();ui()});document.body.appendChild(b)}
 b.innerHTML=`📱 Remote${conns.size?` <b>${conns.size}</b>`:""}`;
 let p=document.getElementById("gnr-pan");
 if(!panelOpen){if(p)p.remove();return}
 if(!p){p=document.createElement("div");p.id="gnr-pan";document.body.appendChild(p);p.addEventListener("click",e=>{if(e.target===p){panelOpen=false;ui()}})}
 const names=[...conns.values()].map(x=>`<span>📱 ${x.name.replace(/[<>&"]/g,"")}</span>`).join("");
 p.innerHTML=`<div class="c"><h3>📱 Phone remote</h3>
  <div class="s">Control ${NAMES[GAME]} from your phones. On each phone, scan the code or open <b>amartin1983.github.io/remote</b> and type:</div>
  ${code&&!status?`<div class="code">${code}</div>${qrSVG?`<div class="qr">${qrSVG}</div>`:""}`:`<p class="${status.startsWith("Starting")?"s":"err"}">${status||"Starting..."}</p>`}
  <div class="s">${conns.size?`${conns.size} phone${conns.size>1?"s":""} connected:`:"No phones connected yet. Works best when the phones and the TV are on the same Wi-Fi."}</div>
  <div class="who">${names}</div>
  <div class="row"><button type="button" data-x="close">Done</button>${peer?`<button type="button" class="g" data-x="stop">Stop remote</button>`:`<button type="button" class="g" data-x="restart">Restart</button>`}</div></div>`;
 p.querySelectorAll("[data-x]").forEach(x=>x.addEventListener("click",()=>{const k=x.dataset.x;if(k==="close"){panelOpen=false}else if(k==="stop"){stop();panelOpen=false}else{stop();panelOpen=true;start()}ui()}));
}
window.GNR={start,stop,get code(){return code},get count(){return conns.size},snapshot};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ui);else ui();
})();
