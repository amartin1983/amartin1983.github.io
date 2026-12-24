/* ---- shared kit: rows, log, coach, panel ---- */
const nmL=(g,a)=>a.map(i=>esc(g.P[i].name)).join(" & ");
const COL=["#ff6b5e","#3fb6c9","#f4c24a","#b79cff","#5fd68a","#ff8fd1","#ff9f43","#8fd3ff","#c7f464","#e8e8e8"];
function renderStatus(g,d,v){setH($("status"),`<div class="small muted" style="text-align:center;margin:2px 0 4px">${statusT(g,d,v)}</div>`)}
function row(g,p,v,d,cls){const P=g.P[p];const here=(MODE==="online"||MODE==="tv")&&!P.bot?`<span class="dot${isHere(P.id)?"":" off"}"></span>`:"";
 return`<div class="${cls}${d.who===p&&!d.free?" turn":""}" style="--c:${COL[p%10]}"><div class="hd">${here}<span class="nm" data-gnuid="${P.bot?"":(P.id||"")}">${esc(P.name)}${p===v&&P.name!=="You"?" (you)":""}${P.bot?" 🤖":""}${P.coach&&p===v?`<span class="cbadge">🎓 Coach</span>`:""}</span>${sttFor(g,p,v)}<span class="pts">${ptsT(g,p)}</span></div>${rowX(g,p,v)}</div>`}
function renderMe(g,v,d){setH($("meBox"),v<0?"":row(g,v,v,d,"me"))}
function renderOpps(g,v,d){setH($("opps"),g.P.map((P,p)=>p===v?"":row(g,p,v,d,"op")).join(""))}
function renderLog(g,v){const L=g.log.slice(-(renderLog.all?300:5));if(setH($("log"),L.map(l=>`<div class="${l.p===v&&v>=0?"me2":""}">${esc(l.t)}</div>`).join("")))$("log").scrollTop=1e6}
$("logMore").onclick=()=>{renderLog.all=!renderLog.all;$("logMore").textContent=renderLog.all?"Less":"More";render()};
function coachOff(){const v=VIEW;if(v<0)return;const nm=G.P[v].name;if(MODE==="online"){stEdit(g=>{g.P[v].coach=false;g.log.push({t:nm+" turned Coach off."})})}else{G.P[v].coach=false;G.log.push({t:nm+" turned Coach off."});saveLocal();render()}tip("Coach is off for "+esc(nm))}
const ok=(x)=>`<span class="stt ok">${x}</span>`,no=(x)=>`<span class="stt no">${x}</span>`,st=(x)=>`<span class="stt">${x}</span>`;
const owing=(g,p)=>g.q.indexOf(p)>=g.qi;
function renderPanel(g,d,v){netBanner(g);let h="";const done=()=>{if(setH($("panel"),h)){$("panel").querySelectorAll("[data-act]").forEach(b=>{const a=b.dataset.act;b.onclick=a==="coff"?coachOff:a==="cshow"?()=>{if(CB&&CB.best.id)choose(CB.best.id)}:()=>{SFX.tap();choose(a)}});
   if($("nudge"))$("nudge").onclick=()=>nudge(g.P[d.who].name);wireP(g,d,v)}updTimer(g,d)};
 if(g.ph==="over"){h=overHTML(g);if(setH($("panel"),h))wireOver();return}
 if(d.free){h=`<div class="panel">${secretH(g,v)}${freeH(g,d,v)}<div id="tmr"></div></div>`;done();return}
 if(d.kind==="rev"){h=`<div class="panel">${mine(d,v)?`<button class="btn" data-act="next">${nextT(g)}</button>`:`<div class="small muted">Waiting for ${esc(g.P[d.who].name)} to go on…</div>`}<div id="tmr"></div></div>`;done();return}
 const me=v>=0?g.P[v]:null;
 if(!mine(d,v)){const P=g.P[d.who];const wt=g.q&&g.q.length&&simPh(g)?g.q.slice(g.qi).map(i=>g.P[i].name).join(", "):"";
  h=`<div class="panel">${secretH(g,v)}${me&&wt?`<div class="wt">⏳ Waiting for ${esc(wt)}</div>`:`<h3>⏳ ${esc(P.name)}${P.bot?" 🤖":""} ${doing(g,d)}…</h3>`}${me?idleH(g,d,v):""}${MODE==="online"&&!P.bot?`<button class="btn sm sec" id="nudge">📲 Nudge ${esc(P.name)}</button>`:""}<div id="tmr"></div></div>`;done();return}
 h=`<div class="panel">${secretH(g,v)}${panelH(g,d,v)}<div id="tmr"></div></div>`;if(CB)h=coachPanel(me.name,CB.best)+h;done()}
/* read aloud on the TV or this device, never on the other phones */
function say(t){if(FAST||!S.sound||S.voice===false||!(MODE==="tv"||MODE==="local")||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
const segH=(k,a,cur)=>`<div class="mseg">${a.map(x=>`<button type="button" data-seg="${k}" data-v="${x[0]}" class="${String(cur)===String(x[0])?"on":""}"><b>${x[1]}</b><small>${x[2]}</small></button>`).join("")}</div>`;
const selH=(k,t,a,cur)=>`<div class="row" style="padding:6px 0"><span class="grow">${t}</span><select data-o="${k}" style="width:auto">${a.map(x=>`<option value="${x[0]}" ${String(cur)===String(x[0])?"selected":""}>${x[1]}</option>`).join("")}</select></div>`;
const catH=(cats,off)=>`<div class="yrs"><div class="small muted" style="margin:6px 0 2px">Categories</div><div class="cats">${Object.keys(cats).map(k=>`<button type="button" class="dc${off.includes(k)?"":" on"}" data-cat="${k}">${cats[k].emo} ${esc(cats[k].name)}</button>`).join("")}</div></div>`;
function wireOpts(box){const re=()=>{LS.set(KEYO,GO);box.innerHTML=optsHTML(box.id==="optBox"?"l_":"o_");wireOpts(box);if(box.id==="rmOptIn")pushOpts()};
 box.querySelectorAll("[data-o]").forEach(i=>i.onchange=()=>{const v=i.value;GO[i.dataset.o]=/^-?\d+$/.test(v)?+v:v;re()});
 box.querySelectorAll("[data-seg]").forEach(b=>b.onclick=()=>{const v=b.dataset.v;GO[b.dataset.seg]=/^-?\d+$/.test(v)?+v:v;re()});
 box.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{const k=b.dataset.cat,o=(GO.off||[]).slice();GO.off=o.includes(k)?o.filter(x=>x!==k):o.concat(k);if(!optsOK()){GO.off=o;tip("Keep more categories on")}re()})}
function pushOpts(){if(!NET.on||!NET.isHost||G||!NET.cfg)return;const v=Object.assign({},GO);ref("g/"+NET.gid+"/cfg/opts").set(v);ref("lobby/"+NET.gid+"/o").set(v)}
function roomOpts(){const c=$("rmOpts");if(!c)return;const on=NET.isHost&&!G;c.classList.toggle("hidden",!on);if(!on||c.dataset.g===NET.gid)return;c.dataset.g=NET.gid;$("rmOptIn").innerHTML=optsHTML("o_");wireOpts($("rmOptIn"))}
/* cards already played on this device come up last next time */
function seenL(){const s=LS.get(KEYO+"_seen",[]);return Array.isArray(s)?s:[]}
function markSeen(i){if(!(MODE==="local"||NET.isHost))return;const s=seenL();if(!s.includes(i)){s.push(i);LS.set(KEYO+"_seen",s.slice(-SEENMAX))}}
function overBase(g,W,sub,cols,extra){const ord=g.P.map((P,p)=>p).sort((a,b)=>(W.includes(b)-W.includes(a))||g.P[b].sc-g.P[a].sc);
 let h=`<div class="panel" style="text-align:center"><div class="bigE">${EMO}🏆</div><h3 style="font-size:24px">${W.map(i=>esc(g.P[i].name)).join(" & ")} ${W.length>1?"win together!":(g.P[W[0]].name==="You"?"win!":"wins!")}</h3><div class="small muted">${sub}</div></div>
 <div class="card"><table class="st"><tr><th>Player</th>${cols.map(c=>`<th>${c[0]}</th>`).join("")}</tr>${ord.map(p=>{const P=g.P[p];return`<tr class="${W.includes(p)?"win":""}"><td data-gnuid="${(!P.bot&&P.id)||""}">${esc(P.name)}</td>${cols.map(c=>`<td>${c[1](P,p)}</td>`).join("")}</tr>`}).join("")}</table></div>`;
 if(MODE==="local")h+=`<button class="btn" id="again">🔄 Play again</button>`;else if((MODE==="online"||MODE==="tv")&&NET.isHost)h+=`<button class="btn" id="again">🔄 Rematch (same seats)</button>`;
 return h+`<button class="btn sec" id="toMenu">Main menu</button>`+(extra||"")}

/* ---- anyone can jump in (accusations, time's up) ---- */
function jump(fn){if(MODE==="local"){if(fn(G)===false)return Promise.resolve();saveLocal();render();return Promise.resolve()}return txn(ref("g/"+NET.gid+"/st"),cur=>{if(!cur)return;const g=JSON.parse(cur.s);if(fn(g)===false)return;return{v:cur.v+1,ts:Date.now(),s:JSON.stringify(g)}})}
/* ---- a live countdown. Every .ck on the page shows it. The TV or host calls time first, a phone does if they can't ---- */
let CKI=null,CKs=-1;const mmss=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
function clk(end,up,plain){clearInterval(CKI);CKI=null;const lag=MODE==="local"||MODE==="tv"||NET.isHost?0:2500+Math.random()*1500;let sent=0;const go=()=>{const e=document.querySelectorAll(".ck");if(!e.length||!G||G.ph==="over"){clearInterval(CKI);return}const ms=end-Date.now(),s=Math.max(0,Math.ceil(ms/1000));e.forEach(x=>{x.textContent=plain?s:mmss(s);x.classList.toggle("low",s<=(plain?10:30))});if(s!==CKs&&s<=10&&s>0&&(MODE==="tv"||MODE==="local"))SFX.tap();CKs=s;if(ms<=-lag&&Date.now()-sent>3000){sent=Date.now();jump(up)}};go();CKI=setInterval(go,250)}
const clkStop=()=>{clearInterval(CKI);CKI=null};
/* ---- drawings: 2 characters per coordinate, lines split by a dot ---- */
const PAD={k:"",st:[],cur:null};const pxy=v=>Math.max(0,Math.min(999,Math.round(v*1000))).toString(36).padStart(2,"0");
function dPath(s){let d="";for(let i=0;i+3<s.length;i+=4)d+=(i?"L":"M")+parseInt(s.slice(i,i+2),36)+" "+parseInt(s.slice(i+2,i+4),36);return s.length<8?d+"l1 1":d}
const inkH=(str,c,w)=>str?str.split(".").map(s=>`<path d="${dPath(s)}" stroke="${c||"#1d1d1f"}" stroke-width="${w||13}"/>`).join(""):"";
const artH=(inner,cls,id)=>`<svg class="art0 ${cls||""}" ${id?`id="${id}"`:""} viewBox="0 0 1000 1000">${inner}</svg>`;
function padPaint(c){const g=$("padG");if(g)g.innerHTML=PAD.st.map(s=>inkH(s,c)).join("")+(PAD.cur?inkH(PAD.cur,c):"")}
function wirePad(key,o){const el=$("pad");if(!el)return;if(PAD.k!==key){PAD.k=key;PAD.st=[];PAD.cur=null}padPaint(o.c);o.ch&&o.ch();let lx=0,ly=0;const pt=e=>{const r=el.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 el.onpointerdown=e=>{e.preventDefault();if(o.one)PAD.st=[];try{el.setPointerCapture(e.pointerId)}catch(x){}const[a,b]=pt(e);lx=a;ly=b;PAD.cur=pxy(a)+pxy(b);padPaint(o.c)};
 el.onpointermove=e=>{if(!PAD.cur)return;const[a,b]=pt(e);if(Math.hypot(a-lx,b-ly)<(PAD.cur.length>600?.025:.009))return;lx=a;ly=b;PAD.cur+=pxy(a)+pxy(b);padPaint(o.c)};
 el.onpointerup=el.onpointercancel=()=>{if(!PAD.cur)return;PAD.st.push(PAD.cur);PAD.cur=null;padPaint(o.c);o.ch&&o.ch()}}
/* hold-to-peek card */
function wirePk(){const k=$("pk");if(!k)return;const on=e=>{e.preventDefault();k.classList.add("show")},of=()=>k.classList.remove("show");k.onpointerdown=on;k.onpointerup=k.onpointerleave=k.onpointercancel=of;k.oncontextmenu=e=>e.preventDefault()}
