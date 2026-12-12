/* Game Night quick linking for online games (Dec 2026).
   - Nearby: phones on the same Wi-Fi share one public address. Its hash is the "spot" key, so a game
     someone is starting shows up as a one-tap "Join" on the other phones on that Wi-Fi.
   - Partners: everyone you've played online with is remembered on this device (all games). "Play X again"
     creates a game and sends X an invite that pops up on any game page they have open.
   Firebase paths (covered by the existing `online` rule): online/near/<spot>/<gid>, online/invite/<uid>/<gid>.
   The game passes in its Firebase db, uid and two callbacks; nothing else is shared. */
(function(){
  const FRESH=15*60*1000, LSK="gn_partners";
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const L={get(){try{return JSON.parse(localStorage.getItem(LSK))||[]}catch(e){return []}},set(v){try{localStorage.setItem(LSK,JSON.stringify(v))}catch(e){}}};
  const S={db:null,uid:null,game:"",title:"",spot:null,near:{},inv:{},mount:null,join:null,quick:null,pending:null,hosting:null,started:false,dismiss:{}};

  async function spotKey(){
    const q=new URLSearchParams(location.search).get("spot"); if(q) return q; // tests
    const urls=["https://api.ipify.org?format=json","https://ipv4.icanhazip.com"];
    for(const u of urls){
      try{const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),4000);
        const r=await fetch(u,{cache:"no-store",signal:ctl.signal});clearTimeout(tm);
        const txt=(await r.text()).trim();let ip=txt;try{ip=JSON.parse(txt).ip}catch(e){}
        if(!/^\d+\.\d+\.\d+\.\d+$/.test(ip)) continue;
        const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("gn-spot|"+ip));
        return Array.from(new Uint8Array(buf)).slice(0,9).map(b=>b.toString(16).padStart(2,"0")).join("");
      }catch(e){}
    }
    return null;
  }
  const R=p=>S.db.ref("online/"+p);

  function css(){
    if(document.getElementById("gnlink-css"))return;
    const s=document.createElement("style");s.id="gnlink-css";
    s.textContent=`.gnl{display:flex;flex-direction:column;gap:8px;margin:0 0 10px}
.gnl-card{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);text-align:left;font-size:15px}
.gnl-card.hot{background:rgba(80,200,120,.16);border-color:rgba(80,200,120,.6);animation:gnlp 1.6s ease-in-out 2}
@keyframes gnlp{50%{transform:scale(1.02)}}
.gnl-card .gnl-t{flex:1;line-height:1.25}.gnl-card small{display:block;opacity:.7;font-size:12px}
.gnl-card button{flex:none;border:0;border-radius:10px;padding:9px 14px;font:inherit;font-weight:700;background:#3fbf73;color:#06210f;cursor:pointer}
.gnl-card button.gnl-x{background:transparent;color:inherit;opacity:.6;padding:6px 8px;font-weight:400}
.gnl-row{display:flex;flex-wrap:wrap;gap:8px}
.gnl-row button{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:inherit;border-radius:999px;padding:8px 12px;font:inherit;font-size:14px;cursor:pointer}`;
    document.head.appendChild(s);
  }

  function draw(){
    const els=[...document.querySelectorAll("[data-gnlink]")];if(S.mount&&!els.includes(S.mount))els.push(S.mount);
    if(!els.length)return;
    const now=Date.now(),items=[];
    for(const gid in S.inv){const x=S.inv[gid];if(!x||now-x.t>FRESH||S.dismiss[gid])continue;
      items.push(`<div class="gnl-card hot"><span class="gnl-t">🎲 <b>${esc(x.name)}</b> wants to play ${esc(x.title)}<small>Invite from your last game together</small></span><button data-gnj="${esc(gid)}" data-gng="${esc(x.game)}">Join</button><button class="gnl-x" data-gnx="${esc(gid)}" aria-label="Dismiss">✕</button></div>`)}
    for(const gid in S.near){const x=S.near[gid];if(!x||x.uid===S.uid||now-x.t>FRESH||S.inv[gid]||S.dismiss[gid])continue;
      items.push(`<div class="gnl-card hot"><span class="gnl-t">📶 <b>${esc(x.name)}</b> is starting ${esc(x.title)}<small>On your Wi-Fi</small></span><button data-gnj="${esc(gid)}" data-gng="${esc(x.game)}">Join</button><button class="gnl-x" data-gnx="${esc(gid)}" aria-label="Dismiss">✕</button></div>`)}
    const ps=L.get().slice(0,4);
    if(S.quick&&ps.length) items.push(`<div class="gnl-row">${ps.map(p=>`<button data-gnp="${esc(p.uid)}">▶ Play ${esc(p.name)} again</button>`).join("")}</div>`);
    const html=items.length?`<div class="gnl">${items.join("")}</div>`:"";
    for(const m of els){if(m.__gnl===html)continue;m.__gnl=html;m.innerHTML=html;
    m.querySelectorAll("[data-gnj]").forEach(b=>b.onclick=()=>go(b.dataset.gnj,b.dataset.gng));
    m.querySelectorAll("[data-gnx]").forEach(b=>b.onclick=()=>{S.dismiss[b.dataset.gnx]=1;draw()});
    m.querySelectorAll("[data-gnp]").forEach(b=>b.onclick=()=>{const p=L.get().find(x=>x.uid===b.dataset.gnp);if(p){S.pending=p;S.quick()}});}
  }
  function go(gid,game){
    try{R("invite/"+S.uid+"/"+gid).remove()}catch(e){}
    if(game===S.game&&S.join) S.join(gid);
    else{const q=new URLSearchParams(location.search),keep=["fbmock","spot"].filter(k=>q.get(k)).map(k=>"&"+k+"="+encodeURIComponent(q.get(k))).join("");
      location.href="../"+encodeURIComponent(game)+"/?g="+encodeURIComponent(gid)+"&j=1"+keep}
  }

  const GN={
    /* opts: {game,title,db,uid,mount (element), join(gid), quick() -> starts a 2-player game (calls GN.created)} */
    async init(o){
      Object.assign(S,{game:o.game,title:o.title,db:o.db,uid:o.uid,mount:o.mount,join:o.join,quick:o.quick});css();draw();
      const iv=R("invite/"+S.uid);iv.on("value",s=>{S.inv=s.val()||{};draw()});
      S.spotP=spotKey();S.spot=await S.spotP;
      if(S.spot){R("near/"+S.spot).on("value",s=>{S.near=s.val()||{};draw()})}
      setInterval(draw,60000);
    },
    /* call right after a game is created (host). Advertises it nearby and sends any pending partner invite. */
    async created(gid,name,max){
      S.hosting=gid;
      if(S.spotP)S.spot=await S.spotP;
      const rec={game:S.game,title:S.title,name:name||"Someone",uid:S.uid,t:Date.now()};
      if(S.spot){const r=R("near/"+S.spot+"/"+gid);r.set(rec);try{r.onDisconnect().remove()}catch(e){}}
      if(S.pending){R("invite/"+S.pending.uid+"/"+gid).set(rec);S.pending=null}
    },
    /* call when the game starts, fills up, or the host leaves */
    stop(gid){gid=gid||S.hosting;if(!gid||gid!==S.hosting)return;if(S.spot)try{R("near/"+S.spot+"/"+gid).remove()}catch(e){};if(S.hosting===gid)S.hosting=null},
    /* call with the other human players once they're seated together: [{uid,name}] */
    remember(list){
      let ps=L.get();let ch=false;
      for(const p of list){if(!p||!p.uid||p.uid===S.uid||!p.name)continue;
        const i=ps.findIndex(x=>x.uid===p.uid);
        if(i===0&&ps[0].name===p.name)continue;
        if(i>=0)ps.splice(i,1);ps.unshift({uid:p.uid,name:p.name,t:Date.now()});ch=true}
      if(ch){L.set(ps.slice(0,6));draw()}
    },
    partners:()=>L.get(),
    redraw:draw,mountTo(el){if(el)el.setAttribute('data-gnlink','');draw()}
  };
  window.GNLink=GN;
})();
