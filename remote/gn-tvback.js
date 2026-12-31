/* Game Night "📺 TV menu" button (Dec 14, 2026). Website only.
   A game opened from the /tv menu (duo/lobby games) remembers the TV code in this tab (sessionStorage gn_tv).
   The TV and the host phone get a small "📺 TV menu" button. Tapping it writes online/tvlink/CODE/menu;
   the TV goes back to /tv (same code + host) and every phone goes back to /remote and rejoins by itself. */
(function(){if(window.__gntvb)return;window.__gntvb=1;
  let T=null;try{T=JSON.parse(sessionStorage.getItem("gn_tv")||"null")}catch(e){}
  if(!T||!T.c||Date.now()-(T.t||0)>6*3600e3)return;
  const d=document,qx=T.q||"";
  const go=()=>{location.href=T.r==="t"?"../tv/?c="+T.c+(T.h?"&rh="+encodeURIComponent(T.h):"")+qx:"../remote/?c="+T.c+qx};
  function db(){return new Promise(res=>{const tick=()=>{const f=window.firebase;if(f&&f.apps&&f.apps.length&&f.auth&&f.auth().currentUser&&f.database)return res(f.database());setTimeout(tick,500)};tick()})}
  db().then(DB=>{const r=DB.ref("online/tvlink/"+T.c+"/menu");let base;r.on("value",s=>{const v=s.val(),t=v&&v.t||0;/* any new note means "back to the menu"; comparing notes, not clocks: a TV's clock is often off */if(base===undefined){base=t;return}if(t&&t!==base)go()})
    /* closes the room and calls everyone back in one step, so nobody is sent into the old game again */const tell=()=>DB.ref("online/tvlink/"+T.c).update({gid:null,path:null,menu:{t:Date.now()}});if(T.r==="t")window.__gnTvTell=tell;
    if(T.r==="t"||T.r==="h"){const st=d.createElement("style");st.textContent="#gnTvBack{position:fixed;left:52px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9997;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.55);color:#fff;border-radius:18px;padding:7px 12px;font:700 13px/1 system-ui,sans-serif;cursor:pointer;opacity:.75}#gnTvBack:hover{opacity:1}@media (pointer:coarse){#gnTvBack{left:40px;padding:6px 10px;font-size:12px}}";d.head.appendChild(st);
      const b=d.createElement("button");b.id="gnTvBack";b.type="button";b.textContent="📺 TV menu";b.title="Back to the TV game menu (everyone goes back)";
      b.onclick=()=>{if(!confirm("Back to the TV game menu? Everyone goes back with you."))return;try{window.GNR&&GNR.tellTV()}catch(e){}tell().then(go,go)};d.body.appendChild(b)}});
})();
