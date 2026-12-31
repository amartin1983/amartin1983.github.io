/* Game Night "two phones" online play for 2-player games (Dec 2026). Website only.
   One small panel: your name, Create (or join nearby / invite / code), a room with code + QR + Share/AirDrop.
   The game starts by itself as soon as the second phone sits down.
   Firebase: online/<game>/g/<gid>/{cfg,seats/<uid>,here/<uid>,st:{v,s}}  (covered by the `online` rule).
   The game gives an adapter:
     GNDuo.setup({game,title,
       fresh(players)  -> state object for a new match; players=[{uid,name},{uid,name}] in seat order
       rematch(state)  -> state for the next match (e.g. colors swapped)
       apply(state,seat,first) -> show this state; seat = this phone's player index (-1 = watching)
       left()          -> this phone left the online game (go back to the menu)
       mount           -> element id on the game's menu for the nearby/invite cards (optional)})
   and calls GNDuo.push(state) after every local move. */
(function(){
  const CFG={apiKey:"AIzaSyDnpQSau4WYf-v8MO2MwZxY0MtEkaqe0-s",authDomain:"nb-game-night.firebaseapp.com",databaseURL:"https://nb-game-night-default-rtdb.firebaseio.com",projectId:"nb-game-night",storageBucket:"nb-game-night.firebasestorage.app",messagingSenderId:"945812072823",appId:"1:945812072823:web:cbd8adb267291cbc9a9972"};
  const FBV="10.12.2",QS=new URLSearchParams(location.search);
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ROOT=((document.querySelector('script[src*="gn-duo.js"]')||{}).src||"").replace(/remote\/gn-duo\.js.*$/,"");
  const loadS=src=>new Promise((res,rej)=>{if(ROOT&&src.slice(0,3)==="../")src=ROOT+src.slice(3);const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>rej(new Error("load "+src));document.head.appendChild(s)});
  const lsName={get(){try{return localStorage.getItem("gn_name")||JSON.parse(localStorage.getItem("cit_name")||'""')||""}catch(e){return localStorage.getItem("gn_name")||""}},set(v){try{localStorage.setItem("gn_name",v)}catch(e){}}};
  const D={A:null,db:null,uid:null,gid:null,cfg:null,seats:{},here:{},watch:{},v:0,st:null,seat:-1,offs:[],hb:0,panel:null,view:"home",starting:false};
  let fbP=null;const MAX=()=>(D.A&&D.A.max)||2,MIN=()=>(D.A&&D.A.min)||2;
  function fb(){if(!fbP)fbP=(async()=>{const mock=QS.get("fbmock");for(let w=0;w<80&&!(window.firebase&&window.firebase.auth&&window.firebase.database)&&document.querySelector('script[src*="firebasejs"],script[src*="__fb"]');w++)await new Promise(r=>setTimeout(r,100));if(window.firebase&&window.firebase.auth&&window.firebase.database);else if(mock)await loadS(mock);else for(const x of["app","auth","database"])await loadS(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${x}-compat.js`);
    const fz=window.firebase;if(!fz.apps.length)fz.initializeApp(CFG);const auth=fz.auth();await new Promise(r=>{try{const u=auth.onAuthStateChanged(()=>{u();r()})}catch(e){r()}});if(!auth.currentUser)await auth.signInAnonymously();D.uid=auth.currentUser.uid;D.db=fz.database();return D.db})().catch(e=>{fbP=null;throw e});return fbP}
  const R=p=>D.db.ref("online/"+D.A.game+"/"+p);
  const gidNew=()=>{const a="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<5;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
  const url=gid=>location.origin+location.pathname+"?g="+gid+"&j=1"+(QS.get("fbmock")?"&fbmock="+encodeURIComponent(QS.get("fbmock")):"")+(QS.get("spot")?"&spot="+encodeURIComponent(QS.get("spot")):"");
  const seatList=()=>Object.keys(D.seats).map(u=>Object.assign({uid:u},D.seats[u])).sort((a,b)=>a.t-b.t);

  function css(){if(document.getElementById("gnduo-css"))return;const s=document.createElement("style");s.id="gnduo-css";s.textContent=`
#gnduo{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:max(16px,env(safe-area-inset-top)) 14px 24px;font:16px/1.4 system-ui,-apple-system,sans-serif;color:#f4f1ea}
#gnduo,#gnduo *{box-sizing:border-box}#gnduo .gd-card{width:min(420px,100%);background:#1d2230;border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:18px 18px 16px;box-shadow:0 20px 50px rgba(0,0,0,.5)}
#gnduo h2{margin:0 0 4px;font-size:22px}#gnduo .gd-sub{opacity:.7;font-size:14px;margin:0 0 14px}
#gnduo label{display:block;font-size:13px;opacity:.75;margin:10px 0 4px}
#gnduo input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#11151f;color:inherit;font:inherit}
#gnduo .gd-b{display:block;width:100%;margin:10px 0 0;padding:13px;border:0;border-radius:14px;font:700 17px system-ui,sans-serif;background:#3fbf73;color:#06210f;cursor:pointer}
#gnduo .gd-b.gd-s{background:rgba(255,255,255,.1);color:inherit;font-weight:600;font-size:15px}
#gnduo .gd-row{display:flex;gap:8px;align-items:center}#gnduo .gd-row input{flex:1}#gnduo .gd-row .gd-b{width:auto;margin:0;padding:12px 16px}
#gnduo .gd-code{font:800 34px/1 ui-monospace,Menlo,monospace;letter-spacing:6px;text-align:center;margin:6px 0 10px}
#gnduo .gd-qr{display:flex;justify-content:center;margin:6px 0}#gnduo .gd-qr svg,#gnduo .gd-qr img{width:170px;height:170px;background:#fff;border-radius:10px;padding:6px}
#gnduo .gd-seat{display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.06);margin:6px 0}
#gnduo .gd-dot{width:9px;height:9px;border-radius:50%;background:#3fbf73}#gnduo .gd-wait{text-align:center;opacity:.8;margin:12px 0 0}
#gnduo .gd-x{float:right;background:none;border:0;color:inherit;font-size:22px;opacity:.7;cursor:pointer}
#gnduo:has(.gd-tv){padding:0;background:#120c0a;overflow:hidden}#gnduo .gd-tv{position:relative;width:100%;height:100vh;display:grid;grid-template-columns:1fr auto 1fr;gap:3.4vw;align-items:center;padding:3vh 3.4vw;box-sizing:border-box;color:#fff8e8;isolation:isolate}
#gnduo .gd-tv::before{content:"";position:absolute;inset:-40px;z-index:-2;background:var(--a) center/cover;filter:blur(14px)}#gnduo .gd-tv::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(rgba(10,7,12,.62),rgba(10,7,12,.84))}
#gnduo .gd-pic{aspect-ratio:3/2;background:var(--a) center/cover;border-radius:18px;box-shadow:0 18px 44px rgba(0,0,0,.6);max-height:56vh}#gnduo .gd-tvl h1{font:900 clamp(28px,4.2vw,60px)/1.05 Georgia,serif;margin:2.4vh 0 0;text-align:center;text-wrap:balance}
#gnduo .gd-tvm{text-align:center}#gnduo .gd-tvm p{font:700 clamp(15px,1.8vw,24px) system-ui;margin:12px 0 4px}#gnduo .gd-tvm .gd-qr svg,#gnduo .gd-tvm .gd-qr img{width:min(46vh,30vw);height:min(46vh,30vw);border-radius:16px;padding:10px;box-sizing:border-box}
#gnduo .gd-tvr h2{font-size:clamp(22px,2.7vw,38px)}#gnduo .gd-tvr h2 small{font-size:.6em;opacity:.75}#gnduo .gd-ss{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0;max-height:50vh;overflow:auto}#gnduo .gd-tv .gd-seat{margin:0;padding:10px 12px;font-size:clamp(15px,1.7vw,24px);background:rgba(255,255,255,.12);min-width:0}#gnduo .gd-tv .gd-seat b{overflow:hidden;text-overflow:ellipsis}#gnduo .gd-em{grid-column:1/-1;opacity:.75}#gnduo .gd-tvr .gd-b{font-size:clamp(17px,2vw,28px)}#gnduo .gd-tvr .gd-b:disabled{opacity:.4}#gnduo .gd-tvr .gd-s{font-size:16px;width:auto;padding:9px 18px}#gnduo .gd-b:focus-visible{outline:4px solid #ffe08a;outline-offset:3px}
#gnTVp{position:fixed;right:76px;top:14px;z-index:9400;border:0;border-radius:99px;padding:12px 20px;font:800 17px/1 system-ui,sans-serif;background:linear-gradient(#ffe08a,#f0a91f);color:#2a1800;box-shadow:0 6px 18px rgba(0,0,0,.45);cursor:pointer}
#gnduo .gd-or{text-align:center;opacity:.5;font-size:13px;margin:14px 0 2px}`;document.head.appendChild(s)}

  let stP=null;const stage=()=>stP||(stP=loadS("../lib/gnstage.js?v=9").catch(()=>{stP=null}));
  function panel(){css();if(!D.panel){D.panel=document.createElement("div");D.panel.id="gnduo";document.body.appendChild(D.panel);
      D.panel.addEventListener("click",onClick)}return D.panel}
  function close(){if(D.panel){D.panel.remove();D.panel=null}}
  function draw(){const p=panel();
    if(D.view==="home"){
      p.innerHTML=`<div class="gd-card"><button class="gd-x" data-d="close" aria-label="Close">✕</button><h2>${MAX()>2?"📱 Everyone's phone":"📱 Two phones"}</h2><p class="gd-sub">Each of you plays ${esc(D.A.title)} on your own phone.</p>
      <div id="gnduoLink"></div>
      <label>Your name</label><input id="gdName" maxlength="16" value="${esc(lsName.get())}" placeholder="Your name">
      <button class="gd-b" data-d="create">Create a game</button>
      <div class="gd-or">or join with a code</div>
      <div class="gd-row"><input id="gdCode" maxlength="5" placeholder="CODE" style="text-transform:uppercase;letter-spacing:3px"><button class="gd-b gd-s" data-d="code">Join</button></div>
      ${canTV()?`<button class="gd-b gd-s" data-d="tvhost">📺 Make this screen the table (phones scan a code)</button>`:""}${D.A.tv?`<button class="gd-b gd-s" data-d="tvjoin">📺 Show the game with the code above</button>`:""}</div>`;
      if(window.GNLink)GNLink.mountTo(document.getElementById("gnduoLink"));
    }else if(D.view==="room"){
      const ss=seatList(),u=url(D.gid);
      const multi=MAX()>2,host=D.cfg&&(D.cfg.host===D.uid||D.cfg.tv),enough=ss.length>=MIN();
      p.innerHTML=`<div class="gd-card"><h2>${multi?`Players: ${ss.length}`:"Waiting for player 2"}</h2><p class="gd-sub">${D.cfg&&D.cfg.tv?"📺 You're in! The game shows on the TV.":"Phones on your Wi-Fi will see a Join button. Or scan, share, or type the code."}</p>
      <div class="gd-code">${esc(D.gid)}</div><div class="gd-qr" id="gdQR"></div>
      <button class="gd-b gd-s" data-d="share">📲 Share / AirDrop the link</button>
      ${ss.map(s=>`<div class="gd-seat" data-gnuid="${s.uid}"><span class="gd-dot"></span><b style="flex:1">${esc(s.name)}</b>${s.uid===D.uid?"<small>(you)</small>":""}</div>`).join("")}
      ${multi?(host?`<button class="gd-b" data-d="start" ${enough?"":"disabled"}>▶ Start with ${ss.length} player${ss.length>1?"s":""}</button><p class="gd-wait">${enough?`Up to ${MAX()} players. Start when everyone's in.`:`Need at least ${MIN()} players.`}</p>`:`<p class="gd-wait">Waiting for ${esc((D.cfg&&D.cfg.hostName)||"the host")} to start…</p>`):`<p class="gd-wait">The game starts as soon as they join.</p>`}
      <button class="gd-b gd-s" data-d="leave">✕ Cancel</button></div>`;
      qr(document.getElementById("gdQR"),u);
    }else if(D.view==="tvroom"){
      const ss=seatList(),u=url(D.gid),enough=ss.length>=MIN(),two=MAX()===2,art="../art/cards/"+D.A.game+".webp";
      p.innerHTML=`<div class="gd-tv" style="--a:url(${art})"><div class="gd-tvl"><div class="gd-pic"></div><h1>${esc(D.A.title)}</h1></div>
      <div class="gd-tvm"><div class="gd-qr" id="gdQR"></div><p>Point your phone's camera here</p><div class="gd-code">${esc(D.gid)}</div></div>
      <div class="gd-tvr"><h2>${two?"Two players":"Players"} <small>${ss.length} of ${MAX()}</small></h2><div class="gd-ss">${ss.map(s=>`<div class="gd-seat" data-gnuid="${s.uid}"><span class="gd-dot"></span><b>${esc(s.name)}</b></div>`).join("")||`<div class="gd-seat gd-em">Waiting for the first phone…</div>`}</div>
      ${two?`<p class="gd-wait">The game starts as soon as both phones are in.</p>`:`<button class="gd-b" id="gdGo" data-d="start" ${enough?"":"disabled"}>▶ Start${ss.length?" with "+ss.length+" player"+(ss.length>1?"s":""):""}</button><p class="gd-wait">${enough?"Everyone in? Start here or on any phone.":`Needs at least ${MIN()} players.`}</p>`}
      ${soloOK()?`<button class="gd-b" data-d="solo" style="margin-top:10px">🎮 Just the TV remote<small style="display:block;font-size:.7em;font-weight:600;opacity:.85">vs. the computer, no phones</small></button>`:""}<button class="gd-b gd-s" data-d="leave">Back</button></div></div>`;
      qr(document.getElementById("gdQR"),u);const go=document.getElementById("gdGo");if(go&&enough)try{go.focus()}catch(e){}
    }else if(D.view==="name"){
      p.innerHTML=`<div class="gd-card"><h2>Join ${esc((D.cfg&&D.cfg.hostName)||"the")} game</h2><label>Your name</label><input id="gdName" maxlength="16" value="${esc(lsName.get())}"><button class="gd-b" data-d="sit">Join</button><button class="gd-b gd-s" data-d="leave">✕ Cancel</button></div>`;
    }else if(D.view==="full"){
      const ps=(D.st&&D.st.players)||[],w=D.watch[D.uid]||{};
      p.innerHTML=!D.st?`<div class="gd-card"><h2>That game is full</h2><p class="gd-sub">All seats are taken.</p><button class="gd-b" data-d="watch">👀 Watch</button><button class="gd-b gd-s" data-d="leave">✕ Back</button></div>`:
      `<div class="gd-card"><h2>${D.lost>=0?"You're out of your seat":"This game already started"}</h2><p class="gd-sub">${ps.some((x,i)=>openSeat(i))?"Take over a seat now, with its score and everything in it:":"No open seat right now. The host can swap you in for someone."}</p>
      ${ps.map((x,i)=>openSeat(i)?`<button class="gd-b" data-d="take" data-i="${i}">${!x.uid&&D.A.bots?"🤖 ":""}Play as ${esc(x.name)}${i===D.lost?" (your seat)":""}</button>`:"").join("")}
      <button class="gd-b gd-s" data-d="next">${w.in?"✓ You're in the next round":"🙋 Put me in the next round"}</button><button class="gd-b gd-s" data-d="watch">👀 Watch for now</button><button class="gd-b gd-s" data-d="leave">✕ Leave</button></div>`;
    }else if(D.view==="msg"){p.innerHTML=`<div class="gd-card"><h2>${esc(D.msg)}</h2><button class="gd-b gd-s" data-d="close">OK</button></div>`}
  }
  let qrLib=null;async function qr(el,u){if(!el)return;try{if(!window.qrcode){if(!qrLib)qrLib=loadS("/lib/qrcode.js");await qrLib}const q=qrcode(0,"M");q.addData(u);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:2})}catch(e){el.innerHTML=""}}
  /* a clear "Play on this TV" button on the game's start screen, only on big wide screens */
  const canTV=()=>!!(D.A&&(D.A.tv||/^(coup|wavelength|flip7|huesandcues)$/.test(D.A.game)));
  function tvPill(){const e=document.getElementById("gnTVp"),ok=D.A&&canTV()&&!D.gid&&!D.hostTV&&!D.panel&&innerWidth>=900&&innerWidth>innerHeight&&MAX()>1&&document.querySelector(".gnta")&&!document.querySelector("#app>.top .ib[data-act=quit]");
    if(!ok){if(e)e.remove();return}if(e)return;css();const b=document.createElement("button");b.id="gnTVp";b.type="button";b.textContent="📺 Play here, phones scan a code";b.onclick=()=>GN.hostTV();document.body.appendChild(b)}
  const nameIn=()=>{const e=document.getElementById("gdName");const n=(e?e.value:lsName.get()).trim();if(n)lsName.set(n);return n};

  const soloOK=()=>[...document.querySelectorAll('[data-act="mode"][data-v="pass"]')].some(m=>/computer|alone|solo/i.test(m.textContent));
  async function onClick(e){const b=e.target.closest("[data-d]");if(!b)return;const a=b.dataset.d;
    if(a==="close"){close();return}
    if(a==="create"){const n=nameIn();if(!n){document.getElementById("gdName").focus();return}await GN.create(n);return}
    if(a==="tvhost"){GN.hostTV();return}
    if(a==="code"){const c=(document.getElementById("gdCode").value||"").trim().toUpperCase();if(c.length<4)return;nameIn();GN.join(c);return}
    if(a==="share"){const u=url(D.gid),text=`Play ${D.A.title} with me!`;if(navigator.share)navigator.share({title:D.A.title,text,url:u}).catch(()=>{});else{try{navigator.clipboard.writeText(u)}catch(_){}}return}
    /* no phones: the game's own one-screen setup, where the computer can fill the other seats */
    if(a==="solo"){GN.leave();let k=0;const w=setInterval(()=>{const m=document.querySelector('[data-act="mode"][data-v="pass"]');if(m&&m.getClientRects().length){clearInterval(w);m.click();setTimeout(()=>{try{scrollTo(0,0);[...document.querySelectorAll("button")].find(b=>/^\W*(start|shuffle|deal|play)/i.test(b.textContent.trim())&&b.getClientRects().length).focus({preventScroll:true})}catch(_){}},150)}else if(++k>30)clearInterval(w)},80);return}
    if(a==="leave"){GN.leave();return}
    if(a==="start"){startNow();return}
    if(a==="tvjoin"){const c=(document.getElementById("gdCode").value||"").trim().toUpperCase();if(c.length<4){document.getElementById("gdCode").focus();return}GN.watch(c);return}
    if(a==="sit"){const n=nameIn();if(!n)return;sit(n);return}
    if(a==="watch"){D.view="watch";close();return}
    if(a==="take"){b.disabled=true;GN.give(+b.dataset.i,D.uid,lsName.get()||"Player");return}
    if(a==="next"){const w=D.watch[D.uid]||{};R("g/"+D.gid+"/watch/"+D.uid).set({name:lsName.get()||"Player",t:Date.now(),in:w.in?null:1});return}
  }

  function stop(){D.offs.forEach(f=>f());D.offs=[];clearInterval(D.hb);if(D.gid&&D.uid){try{R("g/"+D.gid+"/here/"+D.uid).remove()}catch(e){}}}
  async function listen(gid){stop();D.gid=gid;D.cfg=null;D.seats={};D.here={};D.watch={};D.lost=-1;D.v=0;D.st=null;D.seat=-1;
    const on=(p,cb)=>{const r=R("g/"+gid+"/"+p);r.on("value",cb);D.offs.push(()=>r.off("value",cb))};
    await new Promise(res=>{let got=0;on("cfg",s=>{D.cfg=s.val();if(!got){got=1;res()}else if(!D.cfg){D.msg="That game was closed.";D.view="msg";draw();GN.leave(true)}})});
    on("seats",s=>{D.seats=s.val()||{};seatsChanged()});
    on("here",s=>{D.here=s.val()||{};if(D.A.presence)try{D.A.presence(GN.oppHere())}catch(e){}});
    on("watch",s=>{D.watch=s.val()||{};if(D.view==="full"&&D.panel)draw()});
    on("st",s=>{const v=s.val();if(!v)return;if(v.v<D.v)return;const first=!D.st;D.v=v.v;const was=D.seat;try{D.st=JSON.parse(v.s)}catch(e){return}
      if(window.GNLink)GNLink.stop(gid);
      const ps=(D.st&&D.st.players)||[];D.seat=ps.findIndex(p=>p.uid===D.uid);if(D.seat>=0){D.watching=false;if(D.watch[D.uid])R("g/"+D.gid+"/watch/"+D.uid).remove();if(D.view==="full")D.view="room";close()}else if(was>=0&&!D.hostTV&&!D.watching){D.lost=was;late()}else if(first&&D.joining&&!D.hostTV&&!D.watching){const m=ps.findIndex(p=>!p.uid&&p.was===D.uid);if(m>=0&&!ps[m].gone)GN.give(m,D.uid,ps[m].name);late()}else if(D.view!=="full")close();else if(D.panel)draw();D.A.apply(D.st.state,D.seat,first);if(window.GNStage)GNStage.on(D.seat);else stage().then(()=>{if(D.st&&window.GNStage)GNStage.on(D.seat)})});
    const hr=R("g/"+gid+"/here/"+D.uid);hr.set(Date.now());try{hr.onDisconnect().remove()}catch(e){}D.hb=setInterval(()=>hr.set(Date.now()),25000);
    try{history.replaceState(null,"",location.pathname+"?g="+gid+(D.hostTV?"&table=1":"")+(QS.get("fbmock")?"&fbmock="+encodeURIComponent(QS.get("fbmock")):"")+(QS.get("spot")?"&spot="+encodeURIComponent(QS.get("spot")):""))}catch(e){}
  }
  function seatsChanged(){const ss=seatList();
    if(window.GNLink&&D.seats[D.uid])GNLink.remember(ss.filter(x=>x.uid!==D.uid));
    if(!D.st&&(D.view==="room"||D.view==="tvroom"))draw();
    /* host starts the match as soon as two are seated */
    if(!D.st&&D.cfg&&(D.cfg.host===D.uid||(D.cfg.tv&&D.seats[D.uid]))&&MAX()===2&&ss.length>=2&&!D.starting)startNow()}
  function startNow(){const ss=seatList();if(D.st||D.starting||ss.length<MIN())return;{D.starting=true;if(window.GNLink)GNLink.stop(D.gid);
      const players=ss.slice(0,MAX()).map(s=>({uid:s.uid,name:s.name}));
      const st={players,state:D.A.fresh(players)};
      R("g/"+D.gid+"/st").transaction(cur=>cur?undefined:{v:1,s:JSON.stringify(st)}).then(()=>{D.starting=false}).catch(()=>{D.starting=false})}}
  async function sit(n){if(D.st)return;const ss=seatList();if(D.seats[D.uid]){D.view="room";draw();return}
    if(ss.length>=MAX()){D.view="full";draw();return}
    await R("g/"+D.gid+"/seats/"+D.uid).set({name:n,t:Date.now()});if(!D.st){D.view="room";draw()}}

  /* Game Night /tv launcher (Dec 14): the TV menu sends the TV here with ?tvt=CODE, the host phone with ?tvh=CODE, other phones with ?tvj=CODE (+ tvn = launch id, n = name).
     The host creates the game as usual; its code goes to online/tvlink/CODE; the TV then watches as the table and the other phones sit down by themselves. */
  async function tvFlow(role,c,n){const nm=QS.get("n");if(nm)lsName.set(nm.slice(0,16));try{const q=["peerhost","net","fbmock"].filter(k=>QS.get(k)).map(k=>"&"+k+"="+encodeURIComponent(QS.get(k))).join("");sessionStorage.setItem("gn_tv",JSON.stringify({c,r:role,h:QS.get("rh")||"",t:Date.now(),q}))}catch(e){}
    if(role==="h"){D.tvc=c;D.tvn=n;D.view="home";draw();D.tvNote=1;const h=D.panel&&D.panel.querySelector("h2");if(h)h.insertAdjacentHTML("afterend",`<p class="gd-sub" style="background:rgba(63,191,115,.15);border-radius:10px;padding:8px 10px">📺 The TV is waiting. Tap <b>Create a game</b>. The TV becomes the table and everyone else joins by themselves.</p>`);
      fb().catch(()=>{D.msg="Couldn't connect. Check your internet.";D.view="msg";draw()});return}
    D.msg=role==="t"?`📺 This screen is the table for ${D.A.title}. Waiting for the host to create the game on their phone…`:`Waiting for the host to create ${D.A.title} on their phone…`;D.view="msg";draw();
    try{await fb()}catch(e){D.msg="Couldn't connect. Check your internet.";D.view="msg";draw();return}
    const L=D.db.ref("online/tvlink/"+c);let done=false;
    const cb=s=>{const v=s.val();if(done||!v||!v.gid||(n&&v.n!==n)||Date.now()-(v.t||0)>6*3600e3)return;done=true;L.off("value",cb);if(role==="t")GN.watch(v.gid);else GN.join(v.gid)};
    L.on("value",cb)}
  /* ---- people coming and going (Dec 25, 2026): see remote/gn-duoseats.js for the panel ---- */
  const fresh=u=>!!(u&&D.here[u]&&Date.now()-D.here[u]<70000);
  /* a seat anyone may take: the computer has it (and its owner isn't here), or nobody does */
  function openSeat(i){const p=D.st&&D.st.players[i];return !!p&&!p.uid&&(!fresh(p.was)||p.was===D.uid||p.gone)}
  /* a phone that isn't playing: offer a seat, the next round, or watching */
  function late(){D.view="full";const w=D.watch[D.uid];if(!w){const r=R("g/"+D.gid+"/watch/"+D.uid);r.set({name:lsName.get()||"Player",t:Date.now(),in:1});try{r.onDisconnect().remove()}catch(e){}}draw()}
  /* the host among the people; the TV and this phone can change any seat */
  function bossUid(){const c=D.cfg||{},ps=(D.st&&D.st.players)||[];if(c.boss&&(ps.some(p=>p.uid===c.boss)||D.watch[c.boss]))return c.boss;const a=ps.find(p=>p.uid&&/^angel\b/i.test(p.name||""));if(a)return a.uid;if(!c.tv&&ps.some(p=>p.uid===c.host))return c.host;return(ps.find(p=>fresh(p.uid))||ps.find(p=>p.uid)||{}).uid||""}
  /* one device moves the computer players: the TV, else the host's phone, else the first phone that is here */
  function driver(){const c=D.cfg||{};if(!D.st)return"";if(c.tv&&(fresh(c.host)||c.host===D.uid))return c.host;const b=bossUid();if(fresh(b)||b===D.uid)return b;return(D.st.players.find(p=>fresh(p.uid))||{}).uid||""}
  function seatOp(f){return R("g/"+D.gid+"/st").transaction(cur=>{if(!cur)return cur===null?null:undefined;let o;try{o=JSON.parse(cur.s)}catch(e){return}const S=o.state&&(o.state.players||o.state.P||o.state.pl);if(f(o.players,Array.isArray(S)?S:[],o.state||{})===false)return;return{v:cur.v+1,s:JSON.stringify(o)}}).catch(()=>null)}
  const GN={
    /* seat i goes to this person, score and all */
    give:(i,uid,name)=>seatOp((ps,S,st)=>{const p=ps[i];if(!p)return false;const old=ps.findIndex(x=>x.uid===uid);if(old>=0&&old!==i)return false;let n=String(name||"Player").slice(0,16),k=2;while(ps.some((x,j)=>j!==i&&x.name===n))n=String(name).slice(0,14)+" "+k++;ps[i]={uid,name:n};if(S[i]){if("name"in S[i])S[i].name=n;if("bot"in S[i])S[i].bot=false;if("uid"in S[i])S[i].uid=uid}
      const nm=st.names;if(Array.isArray(nm))nm[i]=n;else if(nm&&typeof nm==="object"&&nm["PC"[i]]!=null)nm["PC"[i]]=n;if(Array.isArray(st.uids))st.uids[i]=uid}),
    /* the computer plays this seat; back(i) returns it to its owner */
    auto:(i,gone)=>seatOp((ps,S)=>{const p=ps[i];if(!p||!p.uid)return false;ps[i]={uid:null,name:p.name,was:p.uid};if(gone)ps[i].gone=1;if(D.A.bots&&S[i])S[i].bot=true}),
    back:i=>{const p=D.st.players[i];return p&&p.was?GN.give(i,p.was,p.name):null},
    setBoss:u=>R("g/"+D.gid+"/cfg/boss").set(u),
    async quitSeat(){const i=D.seat;if(i>=0){D.watching=true;await GN.auto(i,true)}GN.leave()},
    get drive(){return !!(D.gid&&D.st)&&driver()===D.uid},get info(){return D.st&&D.gid?{players:D.st.players,here:u=>fresh(u),watch:D.watch,boss:bossUid(),me:D.uid,seat:D.seat,tv:!!D.hostTV,room:!!(D.cfg&&D.cfg.tv),bots:!!(D.A&&D.A.bots),max:MAX(),any:!!D.hostTV||bossUid()===D.uid,title:D.A.title}:null},
    late:()=>{if(D.st&&D.seat<0)late()},
    setup(a){D.A=a;
      const isSite=/(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);if(!isSite)return false;
      loadS("../remote/gn-link.js").then(fb).then(()=>{if(!window.GNLink)return;
        GNLink.init({game:a.game,title:a.title,db:D.db,uid:D.uid,mount:a.mount?document.getElementById(a.mount):null,join:gid=>GN.join(gid),quick:()=>GN.create(lsName.get()||(window.GNPN?GNPN.any():"Player"))})}).catch(()=>{});
      if(QS.get("g")&&QS.has("table"))GN.hostTV(QS.get("g").toUpperCase());
      else if(QS.has("tvauto")&&canTV())GN.hostTV();
      else if(QS.get("g"))GN.join(QS.get("g").toUpperCase());
      else{const c=(QS.get("tvt")||QS.get("tvh")||QS.get("tvj")||"").toUpperCase();if(c)tvFlow(QS.get("tvt")?"t":QS.get("tvh")?"h":"j",c,QS.get("tvn")||"")}
      setTimeout(()=>{try{if(sessionStorage.getItem("gn_tv")){const s=document.createElement("script");s.src="../remote/gn-tvback.js?v=2";document.head.appendChild(s)}}catch(e){}},300);
      setTimeout(tvPill,900);setInterval(tvPill,1500);stage();loadS("../remote/gn-duoseats.js?v=4").catch(()=>{});
      return true},
    available(){return /(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)},
    open(){D.view="home";draw();fb().catch(()=>{D.msg="Couldn't connect. Check your internet.";D.view="msg";draw()})},
    async create(name){await fb();const gid=gidNew();name=name||lsName.get()||(window.GNPN?GNPN.any():"Player");lsName.set(name);
      await R("g/"+gid+"/cfg").set({host:D.uid,hostName:name,created:Date.now()});
      await listen(gid);await R("g/"+gid+"/seats/"+D.uid).set({name,t:Date.now()});
      D.view="room";draw();if(window.GNLink)GNLink.created(gid,name,2);if(D.tvc){try{D.db.ref("online/tvlink/"+D.tvc).set({game:D.A.game,gid,n:D.tvn,host:name,t:Date.now()})}catch(e){}}},
    /* the TV opens its own room (Dec 24): no seat, a full-screen waiting room with the code, any phone can start */
    async hostTV(old){D.hostTV=true;D.watching=true;tvPill();const p=panel();p.innerHTML='<div class="gd-card"><h2>📺 Opening the table…</h2></div>';
      try{await fb()}catch(e){D.hostTV=false;D.msg="Couldn't connect. Check your internet.";D.view="msg";draw();return}
      let gid=old;if(!gid){gid=gidNew();await R("g/"+gid+"/cfg").set({host:D.uid,hostName:"the TV",tv:1,created:Date.now()})}
      await listen(gid);if(!D.cfg){D.hostTV=false;if(old){GN.hostTV();return}D.msg="Couldn't open the table.";D.view="msg";draw();return}
      if(D.st)return;D.view="tvroom";draw()},
    /* a table screen (TV/tablet): follows the game without taking a seat; apply() gets seat -1 */
    async watch(gid){try{await fb()}catch(e){D.msg="Couldn't connect.";D.view="msg";draw();return}D.watching=true;await listen(gid);
      if(!D.cfg){D.msg="No game with code "+gid+".";D.view="msg";draw();GN.leave(true);return}
      if(D.st){close();return}D.msg="📺 Table screen ready. The game shows here when the host starts it.";D.view="msg";draw()},
    async join(gid){D.joining=true;D.watching=false;try{await fb()}catch(e){D.msg="Couldn't connect. Check your internet.";D.view="msg";draw();return}
      await listen(gid);if(!D.cfg){D.msg="No game with code "+gid+".";D.view="msg";draw();GN.leave(true);return}
      if(D.st){const ps=D.st.players||[];if(ps.some(p=>p.uid===D.uid))return;/* already playing */const m=ps.findIndex(p=>!p.uid&&p.was===D.uid);if(m>=0&&!ps[m].gone){GN.give(m,D.uid,ps[m].name);return}/* back again: the seat was only being kept warm */if(D.view!=="full")late();return}
      const n=lsName.get();if(D.seats[D.uid]){D.view="room";draw()}else if(n)sit(n);else{D.view="name";draw()}},
    /* redo(latestState) -> new state: optional, re-applies this phone's action if the other phone moved at the same moment */
    async push(state,redo,baseV){if(!D.gid||!D.st)return false;if(D.joining&&D.seat<0&&!D.hostTV&&driver()!==D.uid)return false;/* watching only */const players=D.st.players,v=baseV!=null?baseV:D.v;const s=JSON.stringify({players,state});
      const res=await R("g/"+D.gid+"/st").transaction(cur=>{if(cur&&cur.v!==v){if(!redo)return;let o;try{o=JSON.parse(cur.s)}catch(e){return}const ns=redo(o.state);if(!ns)return;return{v:cur.v+1,s:JSON.stringify({players:o.players,state:ns})}}return{v:v+1,s}});const ok=!!(res&&res.committed);
      /* lost a race with the other phone: snap back to the shared state so this phone can try again */
      if(!ok&&D.st&&D.A&&D.A.apply){try{D.A.apply(JSON.parse(JSON.stringify(D.st.state)),D.seat,false)}catch(e){}}
      return ok},
    async rematch(){if(!D.st)return;/* people who left are out, people who asked to join are in */
      let L=D.st.players.filter(p=>p.uid||D.A.bots&&!p.gone).map(p=>p.uid?{uid:p.uid,name:p.name}:Object.assign({},p,{bot:true}));Object.keys(D.watch).filter(u=>D.watch[u].in&&fresh(u)&&!L.some(p=>p.uid===u)).forEach(u=>{let n=D.watch[u].name,k=2;while(L.some(p=>p.name===n))n=D.watch[u].name+" "+k++;if(L.length<MAX())L.push({uid:u,name:n})});
      if(L.length<MIN()&&D.A.bots)D.st.players.filter(p=>!p.uid&&p.gone).slice(0,MIN()-L.length).forEach(p=>L.push(Object.assign({},p,{bot:true})));if(L.length<MIN()){alert("Need at least "+MIN()+" players for another round. Ask someone to scan the code.");return}
      const ps=L.slice(1).concat(L.slice(0,1));/* next player starts (same as swapping for 2) */const v=D.v;const s=JSON.stringify({players:ps,state:D.A.rematch?D.A.rematch(D.st.state,ps):D.A.fresh(ps)});
      await R("g/"+D.gid+"/st").transaction(cur=>{if(cur&&cur.v!==v)return;return{v:v+1,s}})},
    leave(quiet){D.hostTV=false;D.joining=false;const gid=D.gid,host=D.cfg&&D.cfg.host===D.uid,started=!!D.st;stop();
      if(gid&&!started){try{R("g/"+gid+"/seats/"+D.uid).remove();if(host){R("g/"+gid).remove()}}catch(e){}if(window.GNLink)GNLink.stop(gid)}
      D.gid=null;D.st=null;D.seat=-1;D.cfg=null;if(!quiet)close();try{history.replaceState(null,"",location.pathname+(QS.get("fbmock")?"?fbmock="+encodeURIComponent(QS.get("fbmock")):""))}catch(e){}
      if(window.GNStage)GNStage.off();if(D.A&&D.A.left)D.A.left();tvPill()},
    get on(){return !!(D.gid&&D.st)},get version(){return D.v},get state(){return D.st&&D.st.state||null}/* read only: lib/gnmine.js */,get seat(){return D.seat},get gid(){return D.gid},
    oppHere(){const ps=(D.st&&D.st.players)||[];const o=ps.find(p=>p.uid!==D.uid);return !!(o&&D.here[o.uid]&&Date.now()-D.here[o.uid]<70000)}
  };
  window.GNDuo=GN;
})();
