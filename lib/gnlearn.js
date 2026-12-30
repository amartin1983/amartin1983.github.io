/* One shared copy since Dec 30, 2026 (it used to be pasted into every page). */
/* 📘 Learn to play (Game Night shared, Dec 21 2026). Lessons in our own words, shown once each per game. Per-game data in window.GNLEARN={slug,ns,start:{t,x},k:{kind:{t,x}},ex:[{id,t,x,when(g,d)}]} */
(function(){var C=window.GNLEARN;if(!C)return;var KD="gn_learn_done_"+C.slug,KO="gn_learn_"+C.slug;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function on(){var o=ls(KO);if(o==="1")return true;if(o==="0")return false;return !ls(KD)}
var st=document.createElement("style");st.textContent="#gnLrn{position:fixed;left:50%;transform:translateX(-50%);top:60px;z-index:9990;width:min(520px,calc(100vw - 20px));background:linear-gradient(180deg,#1d2a3a,#142030);border:2px solid #5aa9e6;border-radius:16px;padding:12px 14px;color:#e6f0fa;box-shadow:0 10px 30px rgba(0,0,0,.5);font:500 15px/1.42 system-ui,sans-serif;animation:gnLin .25s ease-out}@keyframes gnLin{from{opacity:0;transform:translate(-50%,-10px)}}#gnLrn .k{font:800 11px system-ui;letter-spacing:.12em;color:#8ccaf5}#gnLrn h4{margin:3px 0 5px;font:800 18px system-ui;color:#fff}#gnLrn p{margin:0 0 10px}#gnLrn .r{display:flex;gap:8px}#gnLrn button{border:0;border-radius:11px;padding:9px 14px;font:800 14px system-ui;cursor:pointer}#gnLrn .ok{background:#ffd75a;color:#3a2a00;flex:1}#gnLrn .no{background:rgba(255,255,255,.12);color:#e6f0fa}#gnLrn .mn{position:absolute;right:8px;top:6px;background:none;color:#8ccaf5;padding:4px 8px;font-size:18px}#gnLrn.min{width:auto;padding:6px 12px;cursor:pointer}#gnLrn.min h4,#gnLrn.min p,#gnLrn.min .r,#gnLrn.min .mn{display:none}@media(min-width:1100px){#gnLrn{left:auto;right:18px;transform:none;top:auto;bottom:18px;width:420px}@keyframes gnLin{from{opacity:0}}}.gnLrnTg{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(90,169,230,.12);border:1px solid rgba(90,169,230,.45);font:600 15px system-ui,sans-serif;cursor:pointer}.gnLrnTg small{display:block;opacity:.75;font-weight:500;font-size:12.5px}.gnLrnTg input{width:22px;height:22px;accent-color:#5aa9e6}";document.head.appendChild(st);
/* setup switch, next to the Start button */
function addSwitch(){var b=document.getElementById("startLocal");if(!b||document.getElementById("gnLrnSw"))return;var l=document.createElement("label");l.className="gnLrnTg";l.innerHTML='<span>📘 Learn to play<small>Short lessons the first time each part of the game comes up.</small></span><input type="checkbox" id="gnLrnSw">';b.parentNode.insertBefore(l,b);var i=l.querySelector("input");i.checked=on();i.onchange=function(){ls(KO,i.checked?"1":"0");if(i.checked){seen={};gid=null}}}
addSwitch();setInterval(addSwitch,1500);
var seen={},gid=null,box=null,cur=null,count=0,total=1+Object.keys(C.k||{}).length+(C.ex||[]).length;
function view(){try{return VIEW}catch(e){return 0}}
function pick(g,d){if(!seen.start&&C.start)return Object.assign({id:"start"},C.start);
 var ex=C.ex||[];for(var i=0;i<ex.length;i++){var e=ex[i];if(!seen[e.id]){try{if(e.when(g,d))return e}catch(x){}}}
 if(d&&C.k&&C.k[d.kind]&&!seen["k:"+d.kind])return Object.assign({id:"k:"+d.kind},C.k[d.kind]);return null}
function hide(){if(box){box.remove();box=null;cur=null}}
function show(L){if(cur&&cur.id===L.id)return;hide();cur=L;box=document.createElement("div");box.id="gnLrn";box.innerHTML='<div class="k">📘 LEARN TO PLAY · '+(count+1)+'/'+total+'</div><button class="mn" title="Shrink">–</button><h4></h4><p></p><div class="r"><button class="ok">Got it</button><button class="no">Stop lessons</button></div>';box.querySelector("h4").textContent=L.t;box.querySelector("p").textContent=L.x;
 box.querySelector(".ok").onclick=function(e){e.stopPropagation();seen[L.id]=1;count++;hide();setTimeout(tick,50)};
 box.querySelector(".no").onclick=function(e){e.stopPropagation();ls(KO,"0");hide();var s=document.getElementById("gnLrnSw");if(s)s.checked=false};
 box.querySelector(".mn").onclick=function(e){e.stopPropagation();box.classList.add("min")};box.onclick=function(){if(box.classList.contains("min"))box.classList.remove("min")};
 document.body.appendChild(box)}
function tick(){var g;try{g=G}catch(e){return}if(!g){hide();return}
 if(g.ph==="over"){ls(KD,"1");hide();return}
 var key=g.rs!=null?g.rs:(g.seed!=null?g.seed:null);if(key!==gid){if(gid!==null){seen={};count=0}gid=key}
 if(!on()){hide();return}
 var N=window[C.ns],d=null;try{d=N.dec(g)}catch(e){}
 if(d&&d.who!==view()&&d.who!==-1){return}
 var L=pick(g,d);if(L)show(L);else if(cur&&cur.id!=="start"&&!/^x/.test(cur.id))hide()}
var R=window.render;if(typeof R==="function"){window.render=function(){var r=R.apply(this,arguments);try{tick()}catch(e){}return r}}
setInterval(function(){try{tick()}catch(e){}},1200);
})();
