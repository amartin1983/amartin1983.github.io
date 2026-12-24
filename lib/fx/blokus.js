/* Blokus add-on (Dec 23, 2026): the piece just played flies from its player and snaps onto the board, big-piece and finish callouts, tile rain. */
(function(){const K=window.GNFXK;if(!K)return;let pk="",pl=null,rs=null,over=false;
const st=document.createElement("style");st.textContent=`.gxbk{position:fixed;z-index:60;pointer-events:none;filter:drop-shadow(0 14px 10px rgba(0,0,0,.45))}.gxbk i{position:absolute;box-shadow:inset 2px 2px 0 rgba(255,255,255,.45),inset -2px -2px 0 rgba(0,0,0,.22)}
@media(min-width:900px) and (max-height:599px){#table .bgrid{width:calc(100vh - 108px);max-width:100%;margin:0 auto}}
.bc.gxsnap{animation:bksnap .45s ease-out}@keyframes bksnap{0%{filter:brightness(1.9)}100%{filter:none}}`;document.head.appendChild(st);
const col=c=>["#2f6fd6","#f2c230","#e04a3a","#3aa856"][c]||"#888";
const block=i=>`<div style="width:26px;height:26px;border-radius:4px;background:${col(i%4)};box-shadow:inset 3px 3px 0 rgba(255,255,255,.45),inset -3px -3px 0 rgba(0,0,0,.22)"></div>`;
function from(g,p){const e=p===VIEW?document.getElementById("panel"):[...document.querySelectorAll("#opps>*")][g.P.map((_,i)=>i).filter(i=>i!==VIEW).indexOf(p)];const r=e&&e.getBoundingClientRect();
 if(!r||!r.width)return null;return{x:r.left+r.width/2,y:Math.max(-40,Math.min(innerHeight+40,r.top+Math.min(r.height/2,60)))}}
function fly(g,who){const box=document.querySelector("#table .bgrid");if(!box)return;const N=g.N,c=g.colors[g.last.ci],el=g.last.cells.map(a=>box.querySelector(`[data-i="${a[1]*N+a[0]}"]`)).filter(Boolean);if(!el.length)return;
 const R=el.map(e=>e.getBoundingClientRect()),x0=Math.min(...R.map(r=>r.left)),y0=Math.min(...R.map(r=>r.top)),x1=Math.max(...R.map(r=>r.right)),y1=Math.max(...R.map(r=>r.bottom));
 if(y1<0||y0>innerHeight)return;const o=from(g,who)||{x:(x0+x1)/2,y:y0-160};
 const d=document.createElement("div");d.className="gxbk";d.style.cssText=`left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${y1-y0}px`;
 d.innerHTML=R.map(r=>`<i style="left:${r.left-x0}px;top:${r.top-y0}px;width:${r.width}px;height:${r.height}px;background:${col(c)}"></i>`).join("");
 document.querySelectorAll(".gxbk").forEach(e=>e.remove());document.body.appendChild(d);el.forEach(e=>{e.style.visibility="hidden"});
 const dx=o.x-(x0+x1)/2,dy=o.y-(y0+y1)/2;
 const a=d.animate([{transform:`translate(${dx}px,${dy}px) scale(.55) rotate(-90deg)`,opacity:.3},{transform:`translate(${dx*.25}px,${dy*.25-26}px) scale(1.45) rotate(8deg)`,opacity:1,offset:.6},{transform:"translate(0,-16px) scale(1.25)",offset:.82},{transform:"none"}],{duration:620,easing:"cubic-bezier(.3,.7,.3,1)"});
 const end=()=>{d.remove();el.forEach(e=>{e.style.visibility="";e.classList.add("gxsnap")})};a.onfinish=end;a.oncancel=end;setTimeout(()=>{if(d.isConnected)end()},1200)}
function fx(){if(typeof G==="undefined"||!G||!G.P||!G.left)return;const g=G,k=g.last?g.last.ci+":"+g.last.cells.join("|"):"",left=g.left.map(a=>a.length),seed=g.log.length;
 const fresh=rs==null||seed<rs;rs=seed;if(fresh||!pl||left.some((n,i)=>n>pl[i])){rs=seed;pk=k;pl=left;over=g.ph==="over";return}
 if(k&&k!==pk&&K.on()){const ci=g.last.ci,own=g.owner[ci];fly(g,own>=0?own:VIEW);
  if(left[ci]===0){K.call("All pieces placed!",col(g.colors[ci]),650,"#table");K.sting("good")}}
 if(g.ph==="over"&&!over){K.rain(block,32)}
 pk=k;pl=left;over=g.ph==="over"}
K.hook(fx)})();
