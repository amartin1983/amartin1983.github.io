/* gn fx common (Dec 23, 2026; Dec 30: pages with their own animation and sounds set OV.own: callouts wait for the piece to land, beeps stay quiet): shared helpers for per-game TV add-ons (lib/fx/<game>.js).
   Wraps the page's global render() so an add-on can decorate the table after every redraw, and
   offers a big callout banner, coin/confetti rain and a few Web Audio stings. Nothing here changes game state. */
(function(){if(window.GNFXK)return;
 const css=`.gxcall{position:fixed;left:50%;top:42%;z-index:9000;transform:translate(-50%,-50%);pointer-events:none;text-align:center;font:900 clamp(34px,7vw,120px)/1 Georgia,serif;color:#fff;
  text-shadow:0 0 22px var(--gxc,#ffd23f),0 5px 0 rgba(0,0,0,.45),0 10px 26px rgba(0,0,0,.8);-webkit-text-stroke:2px rgba(0,0,0,.25);animation:gxpop 1.9s cubic-bezier(.2,.9,.3,1.2) both;white-space:nowrap}
 .gxcall small{display:block;white-space:normal;max-width:min(80vw,900px);margin-left:auto;margin-right:auto;font:800 clamp(14px,1.8vw,30px) system-ui;color:#fff;-webkit-text-stroke:0;text-shadow:0 2px 10px #000;margin-top:10px}
 .gxcall:before{content:"";position:absolute;inset:-40% -25%;z-index:-1;background:radial-gradient(ellipse,rgba(0,0,0,.6) 25%,transparent 68%)}
 @keyframes gxpop{0%{transform:translate(-50%,-50%) scale(.2) rotate(-8deg);opacity:0}14%{transform:translate(-50%,-50%) scale(1.15) rotate(2deg);opacity:1}24%{transform:translate(-50%,-50%) scale(1) rotate(0)}78%{opacity:1}100%{transform:translate(-50%,-62%) scale(1);opacity:0}}
 .gxrain{position:fixed;top:-60px;z-index:8999;pointer-events:none;animation:gxfall linear forwards}
 @keyframes gxfall{to{transform:translateY(115vh) rotate(var(--r))}}
 html.gxsmall .gxcall{font-size:clamp(28px,9vw,64px)}`;
 const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 const on=()=>{try{return localStorage.getItem("gn_fx")!=="0"&&!(matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){return true}};
 const snd=()=>{try{return !window.S||S.sound!==false}catch(e){return true}};
 let AC=null;const own=()=>!!(window.OV&&OV.own);function tn(f,t,d,ty,v){if(own())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime+t);g.gain.linearRampToValueAtTime(v||.08,AC.currentTime+t+.01);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+t+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t);o.stop(AC.currentTime+t+d+.05)}catch(e){}}
 const K={
  hook(fn){const o=window.render;if(typeof o!=="function")return false;window.render=function(){const r=o.apply(this,arguments);try{fn()}catch(e){console.warn("gnfx",e)}return r};return true},
  on,tn,
  call(html,color,delay,at){if(!on())return;setTimeout(()=>{document.querySelectorAll(".gxcall").forEach(e=>e.remove());const c=document.createElement("div");c.className="gxcall";const el=typeof at==="string"?document.querySelector(at):at;if(el&&el.getBoundingClientRect){const r=el.getBoundingClientRect();if(r.width>0&&r.bottom>0&&r.top<innerHeight){c.style.left=(r.left+r.width/2)+"px";c.style.top=Math.max(80,Math.min(innerHeight-80,r.top+Math.min(r.height,innerHeight)*.45))+"px"}}c.style.setProperty("--gxc",color||"#ffd23f");c.innerHTML=html;document.body.appendChild(c);setTimeout(()=>c.remove(),2000)},own()?Math.max(delay||0,OV.busy()-60):delay||0)},
  sting(kind){if(!snd())return;const s={good:[[660,0,.12],[880,.1,.14],[1320,.2,.3]],bad:[[300,0,.18,"sawtooth",.06],[220,.14,.3,"sawtooth",.06]],big:[[523,0,.12],[659,.1,.12],[784,.2,.12],[1046,.3,.45]],whoosh:[[900,0,.08,"triangle",.05],[600,.05,.1,"triangle",.05],[400,.1,.14,"triangle",.05]]}[kind]||[];s.forEach(a=>tn(a[0],a[1],a[2],a[3]||"triangle",a[4]||.08))},
  rain(htmlFn,n){if(!on())return;for(let i=0;i<(n||36);i++){const d=document.createElement("div");d.className="gxrain";const hol=document.documentElement.classList.contains("gnhol");d.innerHTML=hol&&i%4===3?`<span style="font-size:${30+Math.random()*20}px">${["🎁","❄️","⭐","🎄"][i%16>>2]}</span>`:htmlFn(i);d.style.left=Math.random()*98+"vw";d.style.setProperty("--r",(Math.random()*900-450)+"deg");d.style.animationDuration=(2.4+Math.random()*2.4)+"s";d.style.animationDelay=Math.random()*1.8+"s";document.body.appendChild(d);setTimeout(()=>d.remove(),7200)}},
  newLog(st,g){if(!g||!g.log)return[];/* new lines since last time, by matching the overlap with what we saw before (works when the
   log drops old lines). No overlap = a new game. (g.rs changes on every dice roll, so it can't mark a new game.) */
   const cur=g.log.map(x=>typeof x==="string"?x:JSON.stringify(x)),prev=st.prev;st.prev=cur;if(!prev)return[];
   for(let k=Math.min(prev.length,cur.length);k>0;k--){let ok=true;for(let j=0;j<k;j++)if(prev[prev.length-k+j]!==cur[j]){ok=false;break}if(ok)return g.log.slice(k)}
   return prev.length===0?g.log.slice():[]}
 };window.GNFXK=K;

 /* seats around the table (TV view): items = [{name, body, turn, dim, cls}] */
 const SC=`.gxtv{min-height:calc(100vh - 190px);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:50%/38%!important;padding:clamp(80px,14vh,170px) clamp(140px,16vw,300px)!important;box-sizing:border-box}
 .gxtv>*:not(.gxseat):not(.gnhLights){position:relative;z-index:2}
 .gxseat{position:absolute;transform:translate(-50%,-50%);z-index:3;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 12px;border-radius:16px;background:linear-gradient(180deg,#3d2614,#1f130a);border:2px solid #b8862e;box-shadow:0 8px 20px rgba(0,0,0,.55);min-width:100px;max-width:22%}
 .gxseat .nm{font:800 clamp(12px,1.2vw,22px) system-ui;color:#fbeed0;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
 .gxseat .sb{font:800 clamp(11px,1vw,18px) system-ui;color:#ffd23f;text-align:center}
 .gxseat.turn{border-color:#ffe48a;box-shadow:0 0 0 3px rgba(255,210,63,.4),0 0 34px rgba(255,210,63,.6)}
 .gxseat.turn:after{content:"▼";position:absolute;top:-1.2em;color:#ffd23f;font-size:clamp(14px,1.4vw,28px);animation:gxbob .8s ease-in-out infinite alternate}
 @keyframes gxbob{to{top:-1.6em}}.gxseat.dim{opacity:.5;filter:grayscale(.6)}`;
 const st2=document.createElement("style");st2.textContent=SC;document.head.appendChild(st2);
 K.seats=function(felt,items){felt.classList.add("gxtv");const n=items.length;items.forEach((it,i)=>{const a=Math.PI/2+2*Math.PI*i/n,x=50+44*Math.cos(a),y=50+41*Math.sin(a);const s=document.createElement("div");
  s.className="gxseat"+(it.turn?" turn":"")+(it.dim?" dim":"")+(it.cls?" "+it.cls:"");s.style.left=Math.max(9,Math.min(91,x))+"%";s.style.top=Math.max(8,Math.min(92,y))+"%";
  s.innerHTML=`${it.top||""}<div class="nm">${it.name}</div>${it.body?`<div class="sb">${it.body}</div>`:""}`;felt.appendChild(s)})};
 K.tvTable=function(){return typeof VIEW!=="undefined"&&VIEW<0&&!own()/* redrawn games have their own table; seats added here piled up on it */};

 /* for games that keep their state inside a block (Azul, Kingdomino, Ticket to Ride, Carcassonne): poll a getter.
    newLines handles logs that drop old lines (capped length) by matching the overlap. */
 K.poll=function(get,fn,ms){let busy=0;setInterval(()=>{if(busy)return;busy=1;try{const g=get();if(g)fn(g)}catch(e){console.warn("gnfx",e)}busy=0},ms||350)};
 K.newLines=function(st,log){if(!log)return[];const cur=log.map(x=>typeof x==="string"?x:(x&&x.t)||"");const prev=st.prev;st.prev=cur.slice();if(!prev)return[];
  for(let k=Math.min(prev.length,cur.length);k>0;k--){let ok=true;for(let j=0;j<k;j++)if(prev[prev.length-k+j]!==cur[j]){ok=false;break}if(ok)return cur.slice(k)}
  return cur.length<prev.length?[]:cur};
 K.esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

 /* TV view only: shrink one side element (e.g. #opps, the player boards) evenly so it ends above the screen bottom.
    Keeps its layout width and zooms, so nothing re-wraps. Leaves #table to the page's own TV fit (gnnight.js). */
 K.fitSide=function(sel,minZ){let pend=0;const run=()=>{pend=0;if(window.__gnfitMain)return; /* gnnight.js already fits this page, side boards included (its CS table and side()); two at once made them overlap */ try{if(typeof VIEW==="undefined"||VIEW>=0||!document.querySelector(".gridtv"))return}catch(e){return}
   const el=document.querySelector(sel);if(!el)return;el.style.zoom="";el.style.width="";const r=el.getBoundingClientRect();if(!r.height)return;
   const avail=innerHeight-r.top-6;if(r.bottom<=innerHeight-4)return;const z=Math.max(minZ||.6,avail/r.height);el.style.width=Math.round(r.width)+"px";el.style.zoom=z.toFixed(3)};
  const soon=()=>{if(!pend){pend=1;requestAnimationFrame(()=>requestAnimationFrame(run))}};K.hook(soon);addEventListener("resize",soon);setInterval(soon,2500)};
})();
