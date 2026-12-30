/* Liar's Dice TV add-on (Dec 23, 2026): ivory dice with real pips, leather cups that shake at each new roll,
   the current bid shown big in the middle of the table on the TV, players around the felt with their cups,
   callouts (LIAR!, SPOT ON!, out of dice, winner) with a slow reveal, and a dice rain for the winner. */
(function(){const K=window.GNFXK;if(!K)return;
const css=`
.die{background:radial-gradient(circle at 30% 22%,#fffef8,#f3e9d2 55%,#d9c59b)!important;border:1px solid rgba(120,90,40,.45)!important}
.die i{background:radial-gradient(circle at 38% 32%,#5a3a1c,#120803 70%)!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.6),0 1px 0 rgba(255,255,255,.8)}
.die.one{background:radial-gradient(circle at 30% 22%,#fff6cc,#ffe08a 55%,#d9b04a)!important}
.die.one i{background:radial-gradient(circle at 38% 32%,#c0392b,#5a0d07 70%)!important}
.cup svg{filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}
.ldshake .cup svg,.ldshake .ldcup{animation:ldshake .14s linear 6}
@keyframes ldshake{0%{transform:rotate(-9deg) translateY(0)}50%{transform:rotate(9deg) translateY(-4px)}100%{transform:rotate(-9deg)}}
.ldtv{min-height:calc(100vh - 190px);position:relative;border-radius:50%/38%!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 30px!important}
.ldtv>*{position:relative;z-index:2}
.ldtv.ldbidph .bidbox,.ldtv.ldbidph .cups{display:none!important}
.ldbid{z-index:2;text-align:center;margin:0 0 10px}
.ldbid .q{font:900 clamp(40px,6vw,120px)/1 Georgia,serif;color:#fff8e0;text-shadow:0 4px 0 rgba(0,0,0,.4),0 0 26px rgba(255,220,140,.35);display:inline-flex;align-items:center;gap:.25em}
.ldbid .q .die{width:1em!important;height:1em!important;padding:.1em!important;border-radius:18%!important}.ldbid .q .die i{width:.17em!important;height:.17em!important}
.ldbid .by{font:800 clamp(14px,1.5vw,28px) system-ui;color:#ffe9b8;margin-top:8px}
.ldbid.pop .q{animation:ldpop .5s cubic-bezier(.2,.9,.3,1.3)}@keyframes ldpop{0%{transform:scale(1.5);opacity:.2}100%{transform:none;opacity:1}}
.ldseat{position:absolute;transform:translate(-50%,-50%);z-index:3;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 14px;border-radius:16px;background:linear-gradient(180deg,#3d2614,#1f130a);border:2px solid #b8862e;box-shadow:0 8px 20px rgba(0,0,0,.55);min-width:110px}
.ldseat .nm{font:800 clamp(13px,1.3vw,24px) system-ui;color:#fbeed0;white-space:nowrap;max-width:14vw;overflow:hidden;text-overflow:ellipsis}
.ldseat .ct{font:900 clamp(12px,1.2vw,22px) system-ui;color:#ffd23f}
.ldseat .pips{display:flex;gap:3px}.ldseat .pips b{width:clamp(9px,.8vw,15px);height:clamp(9px,.8vw,15px);border-radius:3px;background:#fffaf0;box-shadow:0 1px 0 #9c7d4a}
.ldseat.out{opacity:.45;filter:grayscale(.8)}
.ldseat.turn{border-color:#ffe48a;box-shadow:0 0 0 3px rgba(255,210,63,.4),0 0 34px rgba(255,210,63,.6)}
.ldseat.turn:after{content:"▼";position:absolute;top:-1.2em;color:#ffd23f;font-size:clamp(14px,1.4vw,28px);animation:ldbob .8s ease-in-out infinite alternate}
@keyframes ldbob{to{top:-1.6em}}
.ldseat.bidder{border-color:#9ec5ff}
.ldcup{width:clamp(40px,3.6vw,70px);height:clamp(38px,3.3vw,64px)}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const CUP=`<svg class="ldcup" viewBox="0 0 60 56"><defs><linearGradient id="ldl" x1="0" x2="1"><stop offset="0" stop-color="#3a1f0c"/><stop offset=".45" stop-color="#8a5226"/><stop offset="1" stop-color="#2a1406"/></linearGradient></defs><path d="M10 4 H50 L44 52 H16Z" fill="url(#ldl)" stroke="#1a0b03" stroke-width="2"/><rect x="8" y="2" width="44" height="7" rx="3" fill="#b8862e" stroke="#5a3a0a"/><path d="M14 20 H46 M15 34 H45" stroke="#d9a53a" stroke-width="2" opacity=".7"/><ellipse cx="30" cy="52" rx="15" ry="3" fill="#000" opacity=".35"/></svg>`;
const LS={};let lastBid="",lastRound=-1;
function face(f){const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[f]||[];return`<span class="die${f===1?" one":""}">${Array.from({length:9},(_,i)=>P.includes(i+1)?"<i></i>":"<span></span>").join("")}</span>`}
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");if(!felt)return;const tv=VIEW<0&&!(window.OV&&OV.own);
 if(G.round!==lastRound&&lastRound!==-1&&K.on()&&!(window.OV&&OV.own)){felt.classList.add("ldshake");setTimeout(()=>felt.classList.remove("ldshake"),900);for(let k=0;k<10;k++)K.tn(220+Math.random()*500,k*.05,.04,"square",.04)}lastRound=G.round;
 if(tv&&G.ph!=="over"){felt.classList.add("ldtv");felt.classList.toggle("ldbidph",G.ph==="bid");
  const b=G.bid,key=b?b.q+":"+b.f+":"+b.p:"";const box=document.createElement("div");box.className="ldbid"+(key&&key!==lastBid&&K.on()?" pop":"");
  box.innerHTML=b?`<div class="q">${b.q} × ${face(b.f)}</div><div class="by">${esc(G.P[b.p].name)} ${G.P[b.p].name==="You"?"bid":"bids"} · ${LD_total()} dice on the table</div>`:`<div class="q" style="font-size:clamp(28px,3.6vw,70px)">Shake your cups!</div><div class="by">${esc(G.P[G.cur].name)} bids first</div>`;
  felt.insertBefore(box,felt.firstChild);lastBid=key;
  const n=G.P.length;G.P.forEach((P,i)=>{const a=Math.PI/2+2*Math.PI*i/n,x=50+43*Math.cos(a),y=50+40*Math.sin(a);const s=document.createElement("div");
   s.className="ldseat"+(P.n<=0?" out":"")+(i===G.cur&&G.ph==="bid"?" turn":"")+(b&&b.p===i?" bidder":"");s.style.left=Math.max(10,Math.min(90,x))+"%";s.style.top=Math.max(9,Math.min(91,y))+"%";
   s.innerHTML=`${CUP}<div class="nm">${esc(P.name)}</div><div class="pips">${Array.from({length:Math.max(0,P.n)},()=>"<b></b>").join("")}</div><div class="ct">${P.n>0?P.n+(P.n===1?" die":" dice"):"out"}</div>`;felt.appendChild(s)})}
 else felt.classList.remove("ldtv");
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";const nm=G.P[e.p]?esc(G.P[e.p].name):"";
  if((window.OV&&OV.own)&&/“(Liar|Spot on)!”/.test(tx)){/* the table itself shows the call and the reveal */}
  else if(/“Liar!”/.test(tx)){const rest=tx.split("” ")[1]||"";K.call(`🤥 LIAR!<small>${nm} calls it</small>`,"#ff5a4f",150,"#table .felt");K.sting("bad");setTimeout(()=>K.call(`🎲 Reveal<small>${esc(rest)}</small>`,"#ffe9b8",0,"#table .felt"),2100)}
  else if(/“Spot on!”/.test(tx)){const rest=tx.split("” ")[1]||"";K.call(`🎯 SPOT ON!<small>${nm} calls it exactly</small>`,"#ffd23f",150,"#table .felt");K.sting("good");setTimeout(()=>K.call(`🎲 Reveal<small>${esc(rest)}</small>`,"#ffe9b8",0,"#table .felt"),2100)}
  else if(/out of dice/.test(tx)){setTimeout(()=>{K.call(`💀 Out!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#9aa7c7",0,"#table .felt");K.sting("bad")},4300)}
  else if(/last one with dice/.test(tx)){setTimeout(()=>{K.call(`🏆 ${esc(tx.replace(/^\W+/,"").split(" is the")[0].split(" are the")[0])}!<small>Last one with dice</small>`,"#ffd23f",0,"#table .felt");K.sting("big");K.rain(i=>face(1+i%6).replace('class="die','style="width:44px;height:44px;display:inline-grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:5px;box-sizing:border-box;border-radius:9px" class="die'),36)},4400)}
 })}
function LD_total(){return G.P.reduce((a,P)=>a+Math.max(0,P.n),0)}
K.hook(fx)})();
