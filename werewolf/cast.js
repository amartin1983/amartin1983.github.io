/* Werewolf Moderator — Cast to TV (Game Night website only).
   The moderator's phone sends the TV ONLY what the whole table is allowed to know:
   night/day + number, who is alive (frozen at nightfall so night kills never show early),
   a dead player's role only when Full reveal is on, the morning story and day announcements
   that get read out loud, who is on trial / speaking, the day timer, and the result after a vote.
   Never sent: living players' roles, night steps or targets, saves, notes, the log, the draw screen,
   vote counts while voting is still open.
   Sound (Dec 30, 2026): two switches, one for this phone and one for the TV. The TV gets only "play clip N", "say this line",
   "wind on" for things this phone is saying out loud anyway. The TV sends back only: can I make sound, can I speak, and its own sound switch. */
(()=>{
"use strict";
const PEERJS="/lib/peerjs.min.js";
const qs=new URLSearchParams(location.search),PH=qs.get("peerhost");
const PEER_OPTS=PH?{host:PH.split(":")[0],port:+PH.split(":")[1],path:"/",secure:false,debug:0}:{debug:0};
let peer=null,conn=null,code="",status="",open=false,timer=null,last="",frozen=null,storyC=null;
function load(src){return new Promise((res,rej)=>{if(window.Peer)return res();const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
const T=h=>{const d=document.createElement("div");d.innerHTML=String(h==null?"":h);return(d.textContent||"").replace(/\s+/g," ").trim()};
const g=n=>{try{return(0,eval)(n)}catch(e){return undefined}};

/* ---------- the public snapshot ---------- */
function snap(){const o=snap0();try{o.ft=(g("lettering")||(()=>""))()}catch(e){}
  try{const S=g("S"),nx=(g("lsGet")||(()=>0))("uw-moderator-tvset",0)||0;o.pic=S&&S.started?S.pic||0:nx%3}catch(e){}return o}
function snap0(){const S=g("S");if(!S)return{st:"idle"};
  const TH=g("THEMES")||{},tid=(g("themeId")||(()=>"classic"))(),th=TH[tid]||TH.classic||{},title=th.title||"Werewolf Moderator";
  if(!S.started)return{st:"setup",title,tid,msg:S.tab==="draw"?"The moderator is dealing the cards.":"The moderator is setting up the game."};
  const fr=!!(g("fullReveal")||(()=>false))(),rname=g("rname")||(x=>x),over=S.gameOver&&S.gameOver.shown!==false?S.gameOver:null;
  // living/dead list: frozen at nightfall so nothing that happens during the night shows early
  const key=S.night+"|"+S.players.map(p=>p.id).join(",");let aliveOf;
  if(S.phase==="night"&&!over){if(!frozen||frozen.key!==key)frozen={key,a:Object.fromEntries(S.players.map(p=>[p.id,!!p.alive]))};aliveOf=p=>frozen.a[p.id]!==undefined?frozen.a[p.id]:true}
  else{frozen=null;aliveOf=p=>!!p.alive}
  const players=S.players.map(p=>{const al=aliveOf(p),o={n:p.name,a:al};
    /* the team colour goes out only together with the role: never when roles are kept secret */
    if(over||(!al&&fr)){o.r=rname(p.role);const rm=g("RM"),q=rm&&rm[p.role];if(q)o.t=q.team}
    if(al&&!over&&p.revealed&&p.role==="prince")o.r=rname("prince");
    return o});
  const o={st:over?"over":S.phase,title,tid,n:S.night,players,fr};
  if(over){o.win=T(over.title);o.text=T(over.text);o.story=T(over.story);return o}
  if(S.phase==="night"){o.say=T(th.nightFalls?th.nightFalls(S.night):`Night ${S.night} falls. Everyone, close your eyes.`);return o}
  // day
  try{const st=g("storyText"),d=S.dawn;if(d&&d.night===S.night&&st){const k=d.night+"|"+(d.deaths||[]).join(",")+"|"+(d.extra||[]).length+"|"+S.players.map(p=>p.id).join(",");if(!storyC||storyC.k!==k)storyC={k,t:T(st(d))};o.story=storyC.t}}catch(e){} // cached: a few story lines pick a random wording each time
  o.news=(S.dayLog||[]).map(T).filter(Boolean);
  const dv=S.dv;
  if(dv){const nm=id=>{const p=S.players.find(x=>x.id===id);return p?p.name:"?"},sec=(dv.noms||[]).filter(x=>x.sec).map(x=>nm(x.id));
    if(dv.stage==="nominate")o.vote={stage:"Nominations",names:(dv.noms||[]).map(x=>nm(x.id)+(x.sec?" ✔":""))};
    else if(dv.stage==="defense")o.vote={stage:"Now speaking",names:sec.length?[sec[Math.min(dv.idx||0,sec.length-1)]]:[],trial:sec};
    else if(dv.stage==="vote")o.vote={stage:"Voting now",names:sec};
    else if(dv.stage==="done")o.vote={stage:"The vote",result:T([dv.story||"",dv.result||""].join(" "))}}
  try{o.can=cans()}catch(e){}
  try{const ui=g("ui"),act=g("dtActive"),ms=g("dtMs");if(ui&&ui.dt&&act&&act())o.timer={ms:ms(),run:!!ui.dt.running,done:!!ui.dt.done}}catch(e){}
  return o}

/* ---------- the TV remote can run the day (Dec 30, 2026) ----------
   The TV gets a short list of buttons that make sense right now; none of them says anything the table doesn't already see. Night steps, nominations and
   vote counts are never on the list. A press comes back as {cmd,k}; this phone checks it is still on the list, then presses its own button, so Undo works. */
function cans(){const S=g("S"),P=g("P"),L=[];if(!S||!S.started||S.phase!=="day"||S.sim||S.gameOver&&S.gameOver.shown!==false||!P)return L;const dv=S.dv||{},st=dv.stage,k=[S.night,st,dv.idx||0,S.rounds||0].join("."),sec=(dv.noms||[]).filter(x=>x.sec),t=g("dtS")&&g("dtS")(),act=g("dtActive")&&g("dtActive")();
  /* the list stays the same while the phone asks its owner something secret (the Martyr, a protected target): buttons that vanished would give it away */
  if(st==="nominate"){const need=Math.min(2,Math.max(1,(g("dayLeft")||(()=>1))()));if(sec.length&&sec.length>=need)L.push({a:"toDefense",l:"Start defenses",p:1,k})}
  if(st==="defense"){const i=dv.idx||0;if(i<sec.length-1)L.push({a:"defNext",l:"Next: "+P(sec[i+1].id).name,p:1,k});else L.push({a:"toVote",l:"Start the vote",p:1,k});if(i>0)L.push({a:"defPrev",l:"Back",k})}
  if(t&&st!=="done"){if(!act){if(st==="nominate")L.push({a:"dtStart",l:"Start timer "+t.min+":00",k:"t0"})}else if(t.done)L.push({a:"dtAdd",l:"1 more minute",k:"td"});else if(t.running)L.push({a:"dtPause",l:"Pause timer",k:"t1"});else L.push({a:"dtStart",l:"Resume timer",k:"t2"})}
  return L}
let lastCmd=0;function fromTV(m){const now=Date.now();if(now-lastCmd<350)return;let c=null;try{c=cans().find(x=>x.a===m.cmd&&x.k===m.k)}catch(e){}if(!c){last="";return}lastCmd=now;
  const b=document.createElement("button");b.dataset.act=c.a;b.style.cssText="position:fixed;left:-99px;top:0";document.body.appendChild(b);try{b.click()}finally{b.remove()}try{g("toast")&&g("toast")("📺 From the TV: "+c.l)}catch(e){}try{g("render")()}catch(e){}push()}

/* ---------- sound: this phone, the TV, both or neither ---------- */
const lg=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v==="1"}catch(e){return d}},ls=(k,v)=>{try{localStorage.setItem(k,v?"1":"0")}catch(e){}};
const snd={phone:lg("uw-snd-phone",true),tv:lg("uw-snd-tv",false)};let cap=null; // cap = what the TV says it can do
const tvOk=()=>live()&&!!cap&&cap.au==="on";
/* a TV that can't make sound yet never leaves the table in silence: this phone covers for it */
const loud=()=>snd.phone||(snd.tv&&!tvOk());
const sayWhere=()=>{if(snd.tv&&tvOk()&&cap.tts)return loud()?"both":"tv";return snd.phone||snd.tv?"phone":"none"};
function au(m){if(!snd.tv||!live())return;try{conn.send(Object.assign({},m,{ed:(g("themeId")||(()=>"classic"))()}))}catch(e){}}
function want(){if(!live())return;let narr="phone",a=g("amb");try{narr=g("narratorId")()}catch(e){}try{conn.send({au:"want",on:snd.tv,narr,amb:a&&a.kind||"off",tid:(g("ui")||{}).themeApplied||"classic"})}catch(e){}}
function sync(){try{g("sndSync")&&g("sndSync")()}catch(e){}}
function setSnd(k,v){snd[k]=v;ls("uw-snd-"+k,v);want();sync();draw()}
function heard(d){if(!d||typeof d!=="object")return;if(typeof d.cmd==="string"){fromTV(d);return}if(d.cap){cap={au:String(d.cap.au||""),tts:!!d.cap.tts};if(d.cap.hi)last="";/* a TV that just (re)joined: send it everything again */sync();draw()}if(typeof d.tvsnd==="boolean"&&d.tvsnd!==snd.tv)setSnd("tv",d.tvsnd)}
/* ---------- connection: the TV hosts gnwc-CODE, this phone connects ---------- */
let altTried=false;
async function connect(c,fresh){if(fresh)altTried=false;c=String(c||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);if(c.length!==4){status="Type the 4-letter code on the TV.";draw();return}
  code=c;status="Connecting...";draw();stop(true);
  try{if(!window.GNT)await new Promise((res,rej)=>{const s=document.createElement("script");s.src="../remote/transport.js?v=2";s.onload=res;s.onerror=rej;document.head.appendChild(s)});await GNT.load(PEERJS)}catch(e){if(!altTried&&window.GNT){altTried=true;GNT.flip();return connect(code)}status="Couldn't load the connection. Check the internet.";draw();return}
  peer=new Peer(undefined,PEER_OPTS);
  peer.on("open",()=>{const k=peer.connect("gnwc-"+code.toLowerCase(),{reliable:true});conn=k;
    const fail=setTimeout(()=>{if(conn===k&&!k.open){if(!altTried&&window.GNT){altTried=true;GNT.flip();connect(code);return}status="Couldn't find that TV. Check the code on the TV.";draw()}},altTried?12000:5000);
    k.on("open",()=>{clearTimeout(fail);status="";last="";cap=null;push();want();sync();draw();try{localStorage.setItem("uw-cast-code",code)}catch(e){}});
    k.on("close",()=>{if(conn===k){conn=null;cap=null;sync();status="The TV disconnected.";draw();back()}});k.on("error",()=>{});
    k.on("data",heard)});
  peer.on("error",e=>{if(e&&e.type==="peer-unavailable"&&!altTried&&window.GNT){altTried=true;GNT.flip();connect(code);return}status=e&&e.type==="peer-unavailable"?"Couldn't find that TV. Check the code on the TV.":"Connection problem. Try again.";draw()});
  if(!timer)timer=setInterval(push,600)}
/* the TV dropped (its Wi-Fi blinked, or the page was refreshed): try the same code again for two minutes */
let bt=0;function back(){clearTimeout(bt);let n=0;const go=()=>{if(live()||!code||!timer)return;if(++n>12)return;altTried=false;connect(code);bt=setTimeout(go,10000)};bt=setTimeout(go,2500)}
function push(){if(!conn||!conn.open)return;let s;try{s=snap()}catch(e){return}const j=JSON.stringify(s);if(j===last)return;last=j;try{conn.send(s)}catch(e){}}
function stop(keepUi){try{conn&&conn.close()}catch(e){}try{peer&&peer.destroy()}catch(e){}conn=null;peer=null;cap=null;sync();if(!keepUi){clearTimeout(bt);status="";clearInterval(timer);timer=null}draw()}
const live=()=>!!(conn&&conn.open);

/* ---------- UI: a 📺 button in the header + a small sheet ---------- */
const css=document.createElement("style");css.textContent=`
#gnw-sheet{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.6);display:none;align-items:flex-end;justify-content:center}
#gnw-sheet.on{display:flex}
#gnw-sheet .in{background:#1b1416;color:#f3e6d0;width:min(520px,100%);border-radius:20px 20px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));font:600 16px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 -10px 30px rgba(0,0,0,.5)}
#gnw-sheet h3{margin:0 0 6px;font-size:20px}#gnw-sheet p{margin:6px 0;color:#cdbca4}
#gnw-sheet input{width:100%;box-sizing:border-box;text-align:center;text-transform:uppercase;letter-spacing:.3em;font:800 36px system-ui;padding:10px;border-radius:14px;border:2px solid #6b4a3a;background:#0e0a0b;color:#fff;margin:8px 0}
#gnw-sheet button{width:100%;border:0;border-radius:14px;padding:14px;font:800 17px system-ui;margin:6px 0;cursor:pointer}
#gnw-sheet .go{background:#c9a14a;color:#1b1416}#gnw-sheet .gh{background:transparent;color:#f3e6d0;border:2px solid #4a3a33}
#gnw-sheet .sn{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0 4px}#gnw-sheet .sn button{margin:0;padding:12px 8px;background:#0e0a0b;color:#cdbca4;border:2px solid #4a3a33;line-height:1.3}#gnw-sheet .sn b{display:block;font-size:15px}#gnw-sheet .sn button.on{background:#c9a14a;color:#1b1416;border-color:#c9a14a}#gnw-sheet .sn small{font:700 13px system-ui}#gnw-sheet .in{max-height:92vh;overflow:auto}
#gnw-sheet .ok{color:#8ff0b0;font-weight:800}#gnw-sheet .bad{color:#ffb3ab;font-weight:800}
.iconbtn.gnw-on{box-shadow:0 0 0 2px #8ff0b0}`;
document.head.appendChild(css);
const sheet=document.createElement("div");sheet.id="gnw-sheet";document.body.appendChild(sheet);
function draw(){
  document.querySelectorAll(".gnw-btn").forEach(b=>b.classList.toggle("gnw-on",live()));
  if(!open){sheet.classList.remove("on");return}sheet.classList.add("on");
  const sh=live()&&snd.tv&&!tvOk(),note=!snd.phone&&!snd.tv?"Silent. You read everything out loud yourself.":sh?(cap&&cap.au==="blocked"?"The TV needs one press: press OK on its remote. Until then you'll hear it from this phone.":"Getting the TV's sound ready. Until then you'll hear it from this phone."):!live()&&snd.tv?"The TV takes over once you're connected.":snd.phone&&snd.tv?"Both at once can echo a little. For the clearest voice, use one.":snd.tv?(cap&&!cap.tts?"The narrator and background play on the TV. The few lines with no recording come from this phone.":"Everything plays on the TV."):"Everything plays on this phone.";
  const sounds=`<h3 style="margin-top:14px">🔊 Where the sound plays</h3><div class="sn"><button type="button" class="${snd.phone?"on":""}" data-gnw="sp" aria-pressed="${snd.phone}"><b>📱 This phone</b><small>${snd.phone?"Sound on":"Muted"}</small></button><button type="button" class="${snd.tv?"on":""}" data-gnw="st" aria-pressed="${snd.tv}"><b>📺 The TV</b><small>${snd.tv?"Sound on":"Muted"}</small></button></div><p>${note}</p>`;
  sheet.innerHTML=`<div class="in"><h3>📺 Cast to the TV</h3>
  ${live()?`<p class="ok">● Casting to TV ${code}</p><p>The TV shows only what everyone at the table is allowed to know: night or day, who's alive, dead players' roles (only if Full reveal is on), the stories, who's on trial, the timer and vote results. Roles of living players and everything that happens at night stay on your phone.</p>
  <button class="gh" data-gnw="stop">Stop casting</button>`
  :`<p>On the TV, open <b>amartin1983.github.io/tv</b> and pick Werewolf (or open <b>/werewolf/tv</b>). Type the code it shows:</p>
  <input id="gnw-code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${code}" placeholder="CODE">
  ${status?`<p class="bad">${status}</p>`:""}<button class="go" data-gnw="go">Cast</button>`}
  ${sounds}<button class="gh" data-gnw="close">Close</button></div>`;
  const i=document.getElementById("gnw-code");if(i){i.addEventListener("keydown",e=>{if(e.key==="Enter")connect(i.value,true)})}}
sheet.addEventListener("click",e=>{const b=e.target.closest("[data-gnw]");if(e.target===sheet){open=false;draw();return}if(!b)return;const a=b.dataset.gnw;
  if(a==="go")connect((document.getElementById("gnw-code")||{}).value,true);else if(a==="stop")stop();else if(a==="sp")setSnd("phone",!snd.phone);else if(a==="st")setSnd("tv",!snd.tv);else if(a==="close"){open=false;draw()}});
function addBtn(){const top=document.querySelector("header.top .top-in");if(!top||top.querySelector(".gnw-btn"))return;
  const b=document.createElement("button");b.className="iconbtn gnw-btn"+(live()?" gnw-on":"");b.type="button";b.title="Cast to TV";b.setAttribute("aria-label","Cast to TV");b.textContent="📺";
  b.addEventListener("click",e=>{e.stopPropagation();open=true;draw();const i=document.getElementById("gnw-code");if(i&&!live())setTimeout(()=>i.focus(),50)});
  const u=top.querySelector('[data-act="undo"]');top.insertBefore(b,u||null)}
new MutationObserver(addBtn).observe(document.body,{childList:true,subtree:true});addBtn();
// QR on the TV opens /werewolf/?cast=CODE: open the sheet with the code filled in
const pre=(qs.get("cast")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);if(pre.length===4){code=pre;open=true;setTimeout(draw,300)}
window.GNW={snd,setSnd,loud:loud,sayWhere,au,get cap(){return cap},snap,connect,stop,get live(){return live()},get code(){return code}};
})();
