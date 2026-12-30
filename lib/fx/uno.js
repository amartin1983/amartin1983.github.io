/* Uno TV add-on (Dec 23, 2026): a real table on the TV — players around a felt ring with fanned card backs,
   a spinning direction ring in the current color around the discard pile, Uno-style card faces,
   callouts (UNO!, Skip!, Reverse!, +2/+4, Wild color, winner) and a card rain on the win. */
(function(){const K=window.GNFXK;if(!K)return;
const UC=["#e53935","#fbc02d","#43a047","#1e88e5"],UN=["Red","Yellow","Green","Blue"];
const css=`
.uc{border-width:4px!important;border-radius:11px!important;box-shadow:inset 0 0 0 2px rgba(0,0,0,.08),0 3px 0 rgba(0,0,0,.35),0 8px 16px rgba(0,0,0,.4)!important;overflow:hidden}
.uc.c0,.uc.c1,.uc.c2,.uc.c3{background-image:radial-gradient(circle at 30% 18%,rgba(255,255,255,.35),rgba(255,255,255,0) 45%)!important}
.uc:not(.back):before{inset:10% 8%!important;background:#fff!important;opacity:.96;transform:rotate(-28deg) scaleY(1.05)!important;box-shadow:inset 0 0 0 2px rgba(0,0,0,.06)}
.uc.c0>span{color:#e53935}.uc.c1>span{color:#e0a800}.uc.c2>span{color:#2e8b36}.uc.c3>span{color:#1565c0}
.uc:not(.back)>span{text-shadow:2px 2px 0 rgba(0,0,0,.85),-1px -1px 0 rgba(0,0,0,.6)!important;font-style:italic;transform:scale(1.05)}
.uc.c4:before{background:#111!important}.uc.c4>span{color:#fff}
.uc small{color:#111;text-shadow:none;letter-spacing:.04em}.uc.c4 small{color:#fff}
.uc.back{background:radial-gradient(circle at 50% 50%,#2a2a36,#0d0d14)!important}
.uc.back:before{content:"";position:absolute;inset:12% 10%!important;border-radius:50%;background:#e53935!important;transform:rotate(-28deg)!important;opacity:1!important}
.uc.back>span{color:#ffd23f!important;font:900 15px Georgia,serif!important;text-shadow:2px 2px 0 #000!important;transform:rotate(-24deg)!important;font-style:italic}
.uxf{position:relative}
.uxf .utop,.uxf .uhand{position:relative;z-index:2}
.uxring{position:absolute;left:50%;top:50%;width:var(--rs,260px);height:var(--rs,260px);margin:calc(var(--rs,260px)/-2) 0 0 calc(var(--rs,260px)/-2);border-radius:50%;pointer-events:none;z-index:1;
 background:radial-gradient(circle,color-mix(in srgb,var(--uc) 45%,transparent) 0 30%,transparent 62%);}
.uxring:before{content:"";position:absolute;inset:6%;border-radius:50%;border:5px dashed color-mix(in srgb,var(--uc) 80%,#fff);opacity:.55;animation:uxspin 9s linear infinite}
.uxring.ccw:before{animation-direction:reverse}
.uxring i{position:absolute;inset:6%;animation:uxspin 9s linear infinite}.uxring.ccw i{animation-direction:reverse}
.uxring i:before,.uxring i:after{content:"➤";position:absolute;left:50%;top:-14px;margin-left:-12px;font-size:24px;color:color-mix(in srgb,var(--uc) 70%,#fff);text-shadow:0 0 10px var(--uc)}
.uxring i:after{top:auto;bottom:-14px;transform:rotate(180deg)}.uxring.ccw i:before{transform:scaleX(-1)}.uxring.ccw i:after{transform:rotate(180deg) scaleX(-1)}
@keyframes uxspin{to{transform:rotate(360deg)}}
.uxpop{animation:uxpop .5s cubic-bezier(.2,.9,.3,1.3)}@keyframes uxpop{0%{transform:translateY(-70px) rotate(-25deg) scale(1.3);opacity:.3}100%{transform:none;opacity:1}}
.uxtv{min-height:calc(100vh - 190px);display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:50%/38%!important;padding:40px!important}
.uxtv .utop{transform:scale(1.5)}
.uxseat{position:absolute;transform:translate(-50%,-50%);z-index:3;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 14px 8px;border-radius:16px;background:linear-gradient(180deg,#3d2614,#1f130a);border:2px solid #b8862e;box-shadow:0 8px 20px rgba(0,0,0,.55);min-width:110px}
.uxseat .nm{font:800 clamp(13px,1.3vw,24px) system-ui;color:#fbeed0;white-space:nowrap;max-width:14vw;overflow:hidden;text-overflow:ellipsis}
.uxseat .fan{position:relative;height:clamp(38px,3.6vw,64px);width:clamp(60px,6vw,120px)}
.uxseat .fan b{position:absolute;left:50%;bottom:0;width:clamp(24px,2.2vw,40px);height:clamp(36px,3.3vw,60px);margin-left:calc(clamp(24px,2.2vw,40px)/-2);border-radius:5px;border:2px solid #fff;background:radial-gradient(circle,#e53935 0 32%,#16161e 34%);transform-origin:50% 120%;box-shadow:0 2px 4px rgba(0,0,0,.5)}
.uxseat .ct{font:900 clamp(12px,1.2vw,22px) system-ui;color:#ffd23f}
.uxseat.turn{border-color:#ffe48a;box-shadow:0 0 0 3px rgba(255,210,63,.4),0 0 34px rgba(255,210,63,.6),0 8px 20px rgba(0,0,0,.55)}
.uxseat.turn:after{content:"▼";position:absolute;top:-1.2em;color:#ffd23f;font-size:clamp(14px,1.4vw,28px);animation:uxbob .8s ease-in-out infinite alternate;text-shadow:0 0 10px #ffd23f}
@keyframes uxbob{to{top:-1.6em}}
.uxseat.uno{animation:uxuno .6s ease-in-out infinite alternate}.uxseat.uno .ct{color:#ff5a4f}
@keyframes uxuno{to{box-shadow:0 0 0 4px rgba(229,57,53,.6),0 0 40px rgba(229,57,53,.8)}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const LS={},seen={top:null};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;const felt=document.querySelector("#table .felt");if(!felt)return;felt.classList.add("uxf");
 const tv=VIEW<0&&!(window.OV&&OV.own);felt.classList.toggle("uxtv",tv);
 const utop=felt.querySelector(".utop");if(!utop)return;
 // direction ring in the current color
 const ring=document.createElement("div");ring.className="uxring"+(G.dir<0?" ccw":"");ring.style.setProperty("--uc",UC[G.col]||"#fff");ring.style.setProperty("--rs",tv?"min(46vh,520px)":(innerWidth<600?"170px":"210px"));ring.innerHTML="<i></i>";
 felt.insertBefore(ring,felt.firstChild);
 if(!tv){ring.style.top=(utop.offsetTop+utop.offsetHeight/2)+"px"}
 // pop the discard when it changes
 const t=G.disc&&G.disc[G.disc.length-1],key=t?t.join(",")+":"+G.disc.length:"";const big=utop.querySelectorAll(".uc.big")[1];
 if(big&&seen.top!==null&&seen.top!==key&&K.on())big.classList.add("uxpop");seen.top=key;
 // seats around the table on the TV
 if(tv&&G.ph!=="over"){const n=G.P.length;G.P.forEach((P,i)=>{const a=Math.PI/2+2*Math.PI*i/n,x=50+43*Math.cos(a),y=50+40*Math.sin(a);const k=P.h.length,s=document.createElement("div");
   s.className="uxseat"+(i===G.cur&&G.ph==="play"?" turn":"")+(k===1?" uno":"");s.style.left=Math.max(10,Math.min(90,x))+"%";s.style.top=Math.max(9,Math.min(91,y))+"%";
   const m=Math.min(k,9);s.innerHTML=`<div class="fan">${Array.from({length:m},(_,j)=>`<b style="transform:rotate(${(j-(m-1)/2)*9}deg)"></b>`).join("")}</div><div class="nm">${esc(P.name)}</div><div class="ct">${k===1?"UNO!":k+" cards"}</div>`;felt.appendChild(s)})}
 // callouts from the newest log lines
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if(/goes out|go out|wins with|win with/.test(tx)){const nm=tx.replace(/^\W+/,"").split(/ goes| go out| wins| win /)[0];K.call(`🏆 ${esc(nm)}!<small>${/points/.test(tx)?esc(tx.replace(/^\W+/,"")):"goes out and wins"}</small>`,"#ffd23f",300,"#table .felt");K.sting("big");K.rain(i=>`<span class="uc c${i%5}" style="width:44px;height:64px;font-size:20px"><span>${i%5===4?"★":(i%10)}</span></span>`,40)}
  else if(/UNO!/.test(tx)){K.call(`UNO!<small>${esc(tx.split(" play")[0])} has one card left</small>`,"#e53935",200,"#table .felt");K.sting("good")}
  else if((m=tx.match(/draws? (\d) and (?:is|are) skipped/))){K.call(`+${m[1]}!<small>${esc(tx.split(" draw")[0])} draws ${m[1]} and is skipped</small>`,"#ff5a4f",200,"#table .felt");K.sting("bad")}
  else if(/Direction reversed/.test(tx)){K.call(`⇄ Reverse!`,"#7ec8ff",200,"#table .felt");K.sting("whoosh")}
  else if(/skipped/.test(tx)){K.call(`⊘ Skip!<small>${esc(tx.split(" is skipped")[0].split(" are skipped")[0])} loses a turn</small>`,"#ffb347",200,"#table .felt");K.sting("whoosh")}
  else if((m=tx.match(/→ (Red|Yellow|Green|Blue)/))){K.call(`<span style="color:${UC[UN.indexOf(m[1])]}">Wild: ${m[1]}!</span>`,UC[UN.indexOf(m[1])],200,"#table .felt");K.sting("good")}
 })}
K.hook(fx)})();
