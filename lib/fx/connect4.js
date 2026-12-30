/* Connect 4 TV add-on (Dec 23, 2026): glossy discs with a rim, discs that drop and bounce into place,
   a sturdier frame with bolts and shine, hover preview of your disc, a glowing winning line,
   callouts (Four in a row!, Draw, match point) and a disc rain for the winner. */
(function(){const K=window.GNFXK;if(!K)return;
const css=`
html.gnt-connect4 .c4c.p0,html.gnt-connect4 .c4c.p1,.c4c.p0,.c4c.p1{box-shadow:inset 0 0 0 3px rgba(0,0,0,.18),inset 0 -5px 6px rgba(0,0,0,.3),inset 0 4px 5px rgba(255,255,255,.45),0 2px 3px rgba(0,0,0,.45)!important}
.c4c.p0{background:radial-gradient(circle at 34% 28%,#ffb3ab 0,#ff6f61 22%,#e53935 52%,#9e1b1b 100%)!important}
.c4c.p1{background:radial-gradient(circle at 34% 28%,#fffbd0 0,#ffe066 22%,#fbc02d 52%,#b37f00 100%)!important}
.c4c.p0:before,.c4c.p1:before{content:"";position:absolute;inset:18%;border-radius:50%;border:2px solid rgba(0,0,0,.14);box-shadow:inset 0 2px 0 rgba(255,255,255,.25)}
.c4c.last::after{inset:42%!important;background:rgba(255,255,255,.85)!important;box-shadow:0 0 8px #fff}
.c4g{position:relative;background-image:linear-gradient(155deg,rgba(255,255,255,.18),rgba(255,255,255,0) 40%)!important;border-radius:16px}
.c4g:before,.c4g:after{content:"";position:absolute;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#9aa7c7 60%,#4a5675);box-shadow:0 1px 2px rgba(0,0,0,.6);top:6px;left:6px}
.c4g:after{left:auto;right:6px}
.c4drop{animation:c4drop var(--dt,.45s) cubic-bezier(.45,.05,.75,.45) both}
@keyframes c4drop{0%{transform:translateY(var(--dy))}80%{transform:translateY(0)}88%{transform:translateY(-9%)}100%{transform:translateY(0)}}
.c4c.win{outline:none!important;animation:c4glow .7s ease-in-out infinite alternate!important}
@keyframes c4glow{from{filter:brightness(1);transform:scale(1)}to{filter:brightness(1.35) drop-shadow(0 0 14px #fff);transform:scale(1.08)}}
.c4ghost{position:absolute;border-radius:50%;pointer-events:none;opacity:.55;z-index:3;transition:left .12s}
.c4ghost.p0{background:radial-gradient(circle at 34% 28%,#ffb3ab,#e53935 55%,#9e1b1b)}.c4ghost.p1{background:radial-gradient(circle at 34% 28%,#fffbd0,#fbc02d 55%,#b37f00)}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const LS={};let lastKey="";
function fx(){if(typeof G==="undefined"||!G||!G.b)return;const grid=document.querySelector("#table .c4g");if(!grid)return;
 // drop animation for the newest disc
 const cells=[...grid.querySelectorAll(".c4c")],key=G.last?G.gno+":"+G.last.join(","):"";
 if(G.last&&key!==lastKey&&K.on()&&!(window.OV&&OV.own)){const W=G.W,r=G.last[0],c=G.last[1];const el=cells.find(e=>e.classList.contains("last"))||cells[r*W+c];
  if(el){const top=cells[c]?cells[c].offsetTop:0;const dy=-(el.offsetTop-top+el.offsetHeight*1.1);el.style.setProperty("--dy",dy+"px");el.style.setProperty("--dt",(0.25+0.06*(el.offsetTop-top)/Math.max(1,el.offsetHeight))+"s");el.classList.add("c4drop");setTimeout(()=>{try{K.tn(160,0,.08,"square",.05);K.tn(120,.05,.1,"triangle",.06)}catch(e){}},300)}}
 lastKey=key;
 // hover preview of my disc above the column
 const my=!(window.OV&&OV.own)&&G.ph==="play"&&(VIEW===G.cur)&&!G.P[G.cur].bot;
 if(my){const g=document.createElement("div");g.className="c4ghost p"+G.cur;grid.appendChild(g);g.style.display="none";
  grid.onmousemove=e=>{const t=e.target.closest(".c4c");if(!t){g.style.display="none";return}const i=cells.indexOf(t);const col=i%G.W;const head=cells[col];g.style.display="block";g.style.width=head.offsetWidth+"px";g.style.height=head.offsetHeight+"px";g.style.left=head.offsetLeft+"px";g.style.top=(head.offsetTop-head.offsetHeight*.95)+"px"};
  grid.onmouseleave=()=>{g.style.display="none"}}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/connects? four/.test(tx)){const p=e.p,col=p===0?"#ff6f61":"#ffd23f";K.call(`Four in a row!<small>${esc(G.P[p]?G.P[p].name:"")} ${G.P[p]&&G.P[p].name==="You"?"win":"wins"}${G.o&&G.o.match>1?" this game":""}</small>`,col,550,"#table .felt");K.sting("big");
   K.rain(i=>`<div style="width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 34% 28%,${p===0?"#ffb3ab,#e53935 55%,#9e1b1b":"#fffbd0,#fbc02d 55%,#b37f00"});box-shadow:inset 0 -4px 6px rgba(0,0,0,.3)"></div>`,34)}
  else if(/wins? the match/.test(tx)){K.call(`🏆 Match!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#ffd23f",2600,"#table .felt")}
  else if(/draw/.test(tx)&&/full/.test(tx)){K.call(`Draw!<small>The board is full</small>`,"#9ec5ff",400,"#table .felt");K.sting("whoosh")}
  else if(/^Game \d/.test(tx)&&G.gno>1){K.call(`Game ${G.gno}`,"#9ec5ff",300,"#table .felt")}
 })}
K.hook(fx)})();
