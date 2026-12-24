/* Little kids celebrations (Dec 23, 2026): bigger, bouncier moments for the 16 Little kids games.
   - whose turn: the player's animal pops up big in the middle for a moment
   - good moves: a burst of stars where the child tapped
   - a win: fireworks, an animal parade bouncing across the screen and a happy fanfare
   Wraps the kit's K.turn / K.sfx / K.end. Follows the kit's 🔇 button; off with reduced motion or gn_fx = "0". */
(function(){const KIT=(typeof K!=="undefined"&&K&&K.end&&K.turn)?K:null;if(!KIT||window.__gnkids)return;window.__gnkids=1;
 const on=()=>{try{return localStorage.getItem("gn_fx")!=="0"&&!matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return true}};
 const css=`.kxturn{position:fixed;left:50%;top:46%;z-index:9000;width:min(38vmin,260px);height:min(38vmin,260px);margin:calc(min(38vmin,260px)/-2) 0 0 calc(min(38vmin,260px)/-2);border-radius:50%;
  display:flex;align-items:center;justify-content:center;font-size:min(22vmin,150px);background:radial-gradient(circle,#fff 0 55%,var(--c,#ffd54f) 56% 100%);box-shadow:0 0 0 10px rgba(255,255,255,.6),0 20px 50px rgba(0,0,0,.25);pointer-events:none;animation:kxpop 1.1s cubic-bezier(.2,1.4,.4,1) forwards}
 @keyframes kxpop{0%{transform:scale(.1) rotate(-20deg);opacity:0}25%{transform:scale(1.08) rotate(4deg);opacity:1}40%{transform:scale(1) rotate(0)}75%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.7) translateY(-40px)}}
 .kxstar{position:fixed;z-index:9001;pointer-events:none;font-size:28px;animation:kxstar .9s ease-out forwards}
 @keyframes kxstar{0%{transform:translate(-50%,-50%) scale(.3);opacity:1}100%{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.2) rotate(180deg);opacity:0}}
 .kxpar{position:fixed;bottom:4vh;left:-15vw;z-index:9002;font-size:min(14vmin,90px);pointer-events:none;animation:kxwalk 5.5s linear forwards}
 .kxpar span{display:inline-block;animation:kxhop .45s ease-in-out infinite alternate}
 @keyframes kxwalk{to{left:110vw}}@keyframes kxhop{from{transform:translateY(0) rotate(-6deg)}to{transform:translateY(-34%) rotate(6deg)}}
 .kxfw{position:fixed;z-index:9001;width:6px;height:6px;border-radius:50%;pointer-events:none;animation:kxfw 1.1s cubic-bezier(.1,.7,.3,1) forwards}
 @keyframes kxfw{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--x),var(--y));opacity:0}}`;
 const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 let AC=null;const muted=()=>{try{return localStorage.getItem("kids_mute")==="1"}catch(e){return false}};
 function tn(f,t,d,v){if(muted())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime+t);g.gain.linearRampToValueAtTime(v||.08,AC.currentTime+t+.01);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+t+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t);o.stop(AC.currentTime+t+d+.05)}catch(e){}}
 let lx=innerWidth/2,ly=innerHeight/2;addEventListener("pointerdown",e=>{lx=e.clientX;ly=e.clientY},true);
 function stars(x,y,n){if(!on())return;for(let i=0;i<(n||9);i++){const s=document.createElement("div");s.className="kxstar";s.textContent=["⭐","✨","🌟"][i%3];const a=Math.random()*Math.PI*2,r=60+Math.random()*90;s.style.left=x+"px";s.style.top=y+"px";s.style.setProperty("--x",Math.cos(a)*r+"px");s.style.setProperty("--y",Math.sin(a)*r+"px");document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}
 function firework(x,y){const cols=["#ff5252","#ffd740","#69f0ae","#40c4ff","#e040fb","#ff9100"];for(let i=0;i<28;i++){const p=document.createElement("div");p.className="kxfw";p.style.left=x+"px";p.style.top=y+"px";p.style.background=cols[i%6];p.style.boxShadow="0 0 8px "+cols[i%6];const a=i/28*Math.PI*2,r=90+Math.random()*80;p.style.setProperty("--x",Math.cos(a)*r+"px");p.style.setProperty("--y",Math.sin(a)*r+"px");document.body.appendChild(p);setTimeout(()=>p.remove(),1200)}tn(180,0,.3,.06);tn(900+Math.random()*400,.05,.25,.05)}

 /* ---- voices ---- */
 const AVE=["🐰","🐻","🐼","🐸","🐯","🐵","🦄","🐶","🐱","🐧"];const base=(document.currentScript&&document.currentScript.src||"").replace(/lib\/fx\/kids\.js.*$/,"art/voice/kids/");
 const vOn=()=>{try{return localStorage.getItem("gn_kidsvoice")!=="0"}catch(e){return true}};
 let cur=null,lastCheer=0;const cache={};
 function say(name,delay){if(muted()||!vOn()||!base)return;setTimeout(()=>{try{if(cur&&!cur.ended&&!cur.paused&&name.indexOf("turn")===0)return;const a=cache[name]||(cache[name]=new Audio(base+name+".mp3"));a.currentTime=0;a.volume=1;if(cur&&cur!==a)cur.pause();cur=a;const p=a.play();p&&p.catch(()=>{})}catch(e){}},delay||0)}
 function vbtn(){const snd=document.getElementById("kSnd");if(!snd||document.getElementById("kxVoice"))return;const b=document.createElement("button");b.id="kxVoice";b.className=snd.className;b.title="Voice";const lab=()=>b.textContent=vOn()?"🗣️":"🤐";lab();
  b.onclick=()=>{try{localStorage.setItem("gn_kidsvoice",vOn()?"0":"1")}catch(e){}lab();if(vOn())say("yay")};snd.after(b)}
 new MutationObserver(vbtn).observe(document.body,{childList:true,subtree:true});vbtn();
 let lastP=null;const oTurn=KIT.turn;KIT.turn=function(p,extra){const r=oTurn.apply(this,arguments);try{if(p&&p!==lastP&&on()){lastP=p;document.querySelectorAll(".kxturn").forEach(e=>e.remove());const d=document.createElement("div");d.className="kxturn";d.style.setProperty("--c",p.c||"#ffd54f");d.textContent=p.e||"⭐";document.body.appendChild(d);setTimeout(()=>d.remove(),1200);tn(660,0,.1,.05);tn(990,.08,.14,.05)}if(p&&p!==window.__kxlastSay){window.__kxlastSay=p;const k=AVE.indexOf(p.e);if(k>=0&&!p.bot&&Date.now()-(window.__kxlastT||0)>5000){window.__kxlastT=Date.now();say("turn"+k,150)}}}catch(e){}return r};
 const oSfx=KIT.sfx;KIT.sfx=function(k){const r=oSfx.apply(this,arguments);try{if(k==="good"){stars(lx,ly,8);const n=Date.now();if(n-lastCheer>6000&&Math.random()<.4){lastCheer=n;say(["great","woohoo","nice","yay"][Math.random()*4|0],250)}}}catch(e){}return r};
 const oEnd=KIT.end;KIT.end=function(o){lastP=null;window.__kxlastSay=null;const r=oEnd.apply(this,arguments);try{const w=o&&o.winner,k=w?AVE.indexOf(w.e):-1;say(k>=0?"win"+k:o&&o.win!==false?"allwin":"uhoh",500)}catch(e){}try{if(o&&o.win!==false&&on()){
   [0,500,1000,1600,2300].forEach((t,i)=>setTimeout(()=>firework(innerWidth*(.2+.6*Math.random()),innerHeight*(.18+.3*Math.random())),t));
   [523,659,784,1046,784,1046].forEach((f,i)=>tn(f,.15*i,.22,.08));
   const ps=(KIT.players&&typeof KIT.players==="function"?[]:[]);const animals=(o.players||[]).map(p=>p.e).filter(Boolean);const crew=(animals.length?animals:["🐶","🐱","🐰","🐻"]).concat(["🎈","⭐"]);
   const par=document.createElement("div");par.className="kxpar";par.innerHTML=crew.map((e,i)=>`<span style="animation-delay:${i*.12}s">${e}</span>`).join(" ");document.body.appendChild(par);setTimeout(()=>par.remove(),6000)}}catch(e){}return r};
})();
