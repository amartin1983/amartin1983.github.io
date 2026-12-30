/* One shared copy since Dec 30, 2026 (it used to be pasted into every page). */
/* Little kids kit v1: start screen with animal seats, top bar, turn banner, dice, sounds, confetti, stickers (Dec 15) */
const K=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const AV=[{e:'🐰',c:'#f06292'},{e:'🐻',c:'#a1887f'},{e:'🐼',c:'#78909c'},{e:'🐸',c:'#66bb6a'},{e:'🐯',c:'#ffa726'},{e:'🐵',c:'#8d6e63'},{e:'🦄',c:'#ba68c8'},{e:'🐶',c:'#d4a373'},{e:'🐱',c:'#ffb74d'},{e:'🐧',c:'#4fc3f7'}];
let C=null,S=null,muted=false,ac=null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function load(){try{return JSON.parse(localStorage.getItem('kids_'+C.id))||{}}catch(e){return{}}}
function save(){try{localStorage.setItem('kids_'+C.id,JSON.stringify(S))}catch(e){}}
try{muted=localStorage.getItem('kids_mute')==='1'}catch(e){}
/* ---- sound: little synth blips, no files ---- */
function tone(f,d,t='sine',v=.18,delay=0){if(muted)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+delay;o.type=t;o.frequency.setValueAtTime(f,s);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.02)}catch(e){}}
const SFX={tap:()=>tone(660,.08,'triangle',.12),pop:()=>{tone(520,.07,'square',.06);tone(880,.09,'triangle',.12,.05)},
 good:()=>[523,659,784].forEach((f,i)=>tone(f,.18,'triangle',.16,i*.09)),
 bad:()=>[392,330].forEach((f,i)=>tone(f,.22,'sawtooth',.07,i*.14)),
 roll:()=>{for(let i=0;i<6;i++)tone(200+rnd(300),.04,'square',.05,i*.06)},
 flip:()=>tone(900,.05,'triangle',.1),
 win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.18,i*.12)),
 lose:()=>[440,392,349,294].forEach((f,i)=>tone(f,.28,'triangle',.12,i*.18)),
 step:()=>tone(440+rnd(80),.05,'sine',.12)};
try{window.__gnG=()=>G}catch(e){}try{window.SFX=SFX;window.__gnq=()=>!!(muted)}catch(e){} /* lets gnfx.js give these sounds richer versions */
function sfx(n){SFX[n]&&SFX[n]()}
/* ---- confetti ---- */
function confetti(n=90){const box=document.createElement('div');box.className='kconf';document.body.appendChild(box);
 const cols=['#ff5252','#ffd740','#69f0ae','#40c4ff','#e040fb','#ff9100'];
 for(let i=0;i<n;i++){const p=document.createElement('i');p.style.left=rnd(100)+'%';p.style.background=cols[i%6];p.style.animationDelay=(Math.random()*.6)+'s';p.style.animationDuration=(1.6+Math.random()*1.4)+'s';p.style.transform=`rotate(${rnd(360)}deg)`;box.appendChild(p)}
 setTimeout(()=>box.remove(),3600)}
/* ---- start screen ---- */
function seatsDefault(){const n=Math.max(C.min,Math.min(C.max,C.defSeats||2));return Array.from({length:n},(_,i)=>({a:i,bot:i>0&&!!C.defBot}))}
function renderStart(){
 const st=S.setup||(S.setup={seats:seatsDefault(),opts:{}});
 st.seats=st.seats.slice(0,C.max);while(st.seats.length<C.min)st.seats.push({a:st.seats.length,bot:true});
 (C.opts||[]).forEach(o=>{if(!o.choices.some(c=>c.v===st.opts[o.k]))st.opts[o.k]=o.def});
 const stars=S.stars||0;
 $('#kStart').innerHTML=`${/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname)?'<a class="khome" href="../">🏠 Game Night</a>':''}<div class="kwrap">
  <h1 class="title ktitle">${C.title}</h1>
  <div class="ksub">${C.tag||''}</div>
  <div class="kbox"><div class="klab">${C.coop?'🤝':'🏁'} <span class="kq">Who's playing?</span></div>
   <div class="kseats">${st.seats.map((s,i)=>{const a=AV[s.a];return `<div class="kseat"><button class="kav" data-av="${i}" style="--c:${a.c}" aria-label="Change animal">${a.e}</button>
     ${i===0&&!C.firstCanBot?`<div class="kwho">🧒</div>`:`<button class="kwho kbtog${s.bot?' on':''}" data-bot="${i}" aria-label="Person or computer">${s.bot?'🤖':'🧒'}</button>`}</div>`}).join('')}
    <div class="kpm">${st.seats.length<C.max?`<button class="kround" id="kAdd" aria-label="Add a player">➕</button>`:''}${st.seats.length>C.min?`<button class="kround" id="kDel" aria-label="Remove a player">➖</button>`:''}</div></div>
   <div class="khint">Tap an animal to change it · 🧒 person / 🤖 friendly computer</div></div>
  ${(C.opts||[]).map(o=>`<div class="kbox"><div class="klab">${o.icon} <span class="kq">${o.label}</span></div><div class="kchips">${o.choices.map(c=>`<button class="kchip${st.opts[o.k]===c.v?' on':''}" data-o="${o.k}" data-v="${c.v}">${c.l}</button>`).join('')}</div></div>`).join('')}
  <button class="kplay" id="kGo">▶</button>
  <div class="krow"><button class="ksmall" id="kRules">📜 How to play</button><span class="kstars" title="Stickers">⭐ ${stars}</span><button class="ksmall" id="kSnd">${muted?'🔇':'🔊'}</button></div>
  </div>`;
 $$('[data-av]').forEach(b=>b.onclick=()=>{const s=st.seats[+b.dataset.av];const used=st.seats.map(x=>x.a);let a=s.a;do{a=(a+1)%AV.length}while(used.includes(a)&&a!==s.a);s.a=a;sfx('pop');save();renderStart()});
 $$('[data-bot]').forEach(b=>b.onclick=()=>{const s=st.seats[+b.dataset.bot];s.bot=!s.bot;sfx('tap');save();renderStart()});
 const add=$('#kAdd');if(add)add.onclick=()=>{const used=st.seats.map(x=>x.a);let a=0;while(used.includes(a))a++;st.seats.push({a,bot:true});sfx('pop');save();renderStart()};
 const del=$('#kDel');if(del)del.onclick=()=>{st.seats.pop();sfx('tap');save();renderStart()};
 $$('[data-o]').forEach(b=>b.onclick=()=>{const o=(C.opts||[]).find(x=>x.k===b.dataset.o);const v=o.choices.find(c=>String(c.v)===b.dataset.v).v;st.opts[o.k]=v;sfx('tap');save();renderStart()});
 $('#kGo').onclick=()=>{sfx('good');begin()};
 $('#kRules').onclick=rules;
 $('#kSnd').onclick=()=>{muted=!muted;try{localStorage.setItem('kids_mute',muted?'1':'0')}catch(e){}renderStart()};
}
function players(){return S.setup.seats.map((s,i)=>({i,e:AV[s.a].e,c:AV[s.a].c,bot:i===0&&!C.firstCanBot?false:!!s.bot}))}
function begin(){K.gen++;$('#kStart').hidden=true;$('#kGame').hidden=false;$('#kEnd').hidden=true;window.scrollTo(0,0);
 C.start(players(),Object.assign({},S.setup.opts))}
function menu(){K.gen++;$('#kGame').hidden=true;$('#kEnd').hidden=true;$('#kStart').hidden=false;renderStart();window.scrollTo(0,0)}
/* ---- game chrome ---- */
function rules(){const d=$('#kSheet');d.innerHTML=`<div class="kshin"><button class="kx" id="kShX">✕</button><h2>📜 ${C.title}</h2><div class="krules">${C.rules}</div><p class="knote">For grown-ups: read it once, then let the pictures do the talking.</p></div>`;d.hidden=false;$('#kShX').onclick=()=>d.hidden=true;d.onclick=e=>{if(e.target===d)d.hidden=true}}
function bar(){$('#kBar').innerHTML=`<button class="kround" id="kHome" aria-label="Menu">✕</button><div class="kturn" id="kTurn"></div><button class="kround" id="kR2" aria-label="Rules">📜</button><button class="kround" id="kS2" aria-label="Sound">${muted?'🔇':'🔊'}</button>`;
 $('#kHome').onclick=menu;$('#kR2').onclick=rules;$('#kS2').onclick=()=>{muted=!muted;try{localStorage.setItem('kids_mute',muted?'1':'0')}catch(e){}$('#kS2').textContent=muted?'🔇':'🔊'}}
function turn(p,extra=''){const t=$('#kTurn');if(!t)return;t.innerHTML=p?`<span class="kta" style="--c:${p.c}">${p.e}</span>${p.bot?'<span class="ktb">🤖</span>':''}${extra}`:extra;t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump')}
function end(o){/* o:{win:bool, winner:player|null, players[], big:'🎉', coop} */
 const e=$('#kEnd');const happy=o.win!==false;if(happy){S.stars=(S.stars||0)+1;save();confetti();sfx('win')}else sfx('lose');
 e.innerHTML=`<div class="kendin"><div class="kbig">${o.big||(happy?'🎉':'🙈')}</div>
  ${o.winner?`<div class="kwin" style="--c:${o.winner.c}">${o.winner.e}<span>🏆</span></div>`:''}
  ${o.rank?`<div class="krank">${o.rank.map((r,i)=>`<span style="--c:${r.p.c}">${['🥇','🥈','🥉'][i]||''}${r.p.e}<b>${r.s??''}</b></span>`).join('')}</div>`:''}
  ${happy?`<div class="ksticker">⭐ +1</div>`:'<div class="kagain">Try again!</div>'}
  <div class="krow"><button class="kplay ksm" id="kAgain">🔁</button><button class="kplay ksm kalt" id="kMenu">🏠</button></div></div>`;
 e.hidden=false;$('#kAgain').onclick=()=>{sfx('good');begin()};$('#kMenu').onclick=menu}
/* ---- spinner: slices [{bg,html}] clockwise from the top; pointer at the top ---- */
function spinner(slices){const n=slices.length,a=360/n;const grad=slices.map((s,i)=>`${s.bg} ${i*a}deg ${(i+1)*a}deg`).join(',');
 return `<div class="kspin"><div class="kwheel" style="background:conic-gradient(${grad})">${slices.map((s,i)=>`<div class="kslice" style="transform:rotate(${(i+.5)*a}deg)"><span style="transform:rotate(${-(i+.5)*a}deg)">${s.html}</span></div>`).join('')}</div><div class="kptr"></div><div class="khub"></div></div>`}
async function spin(el,n,i){const w=el.querySelector('.kwheel');const a=360/n;const base=+(w.dataset.rot||0);let F=Math.ceil((base+1260)/360)*360-(i+.5)*a+(Math.random()-.5)*a*.5;w.dataset.rot=F;sfx('roll');
 w.style.transition='transform 1.6s cubic-bezier(.15,.7,.2,1)';w.style.transform=`rotate(${F}deg)`;await sleep(1650);sfx('pop');return i}
/* hand-over screen for hidden hands: only when 2+ people share the device */
async function pass(p,P){if(p.bot||P.filter(x=>!x.bot).length<2)return;const d=document.createElement('div');d.className='kpass';d.innerHTML=`<div class="kta kpassa" style="--c:${p.c}">${p.e}</div><div class="kpassh">👀🙈</div><button class="kplay ksm">👆</button>`;document.body.appendChild(d);sfx('pop');await new Promise(r=>d.querySelector('button').onclick=r);d.remove();sfx('tap')}
/* ---- dice ---- */
async function roll(el,faces,result,ms=900){/* faces: array of html; result: index */
 el.classList.add('krolling');sfx('roll');const t0=Date.now();let i=0;
 while(Date.now()-t0<ms){el.innerHTML=faces[i++%faces.length];await sleep(80)}
 el.classList.remove('krolling');el.innerHTML=faces[result];el.classList.add('kland');setTimeout(()=>el.classList.remove('kland'),400);return result}
function float(html,x,y){const f=document.createElement('div');f.className='kfloat';f.innerHTML=html;f.style.left=x+'px';f.style.top=y+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1100)}
function center(el){if(!el)return{x:innerWidth/2,y:innerHeight/2};const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}
/* fly a clone of an element (or html) from one element to another */
async function fly(html,from,to,ms=450){const a=center(from),b=center(to);const f=document.createElement('div');f.className='kfly';f.innerHTML=html;f.style.left=a.x+'px';f.style.top=a.y+'px';document.body.appendChild(f);
 f.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px)) scale(.9)`}],{duration:ms,easing:'cubic-bezier(.5,0,.3,1)'});await sleep(ms);f.remove()}
/* wait for the player to tap one of the given elements (resolves with the element); bots pick after a pause */
function pick(els,bot,choose){return new Promise(res=>{const g=K.gen;els=els.filter(Boolean);if(!els.length)return res(null);
 if(bot){els.forEach(e=>e.classList.add('kglow'));setTimeout(()=>{els.forEach(e=>e.classList.remove('kglow'));if(g!==K.gen)return;const e=choose?choose(els):els[rnd(els.length)];res(e)},K.botMs);return}
 els.forEach(e=>{e.classList.add('kglow');e.onclick=()=>{if(g!==K.gen)return;els.forEach(x=>{x.classList.remove('kglow');x.onclick=null});sfx('tap');res(e)}})})}
function tapWait(el,bot){return pick([el],bot)}
function init(cfg){C=cfg;S=load();document.documentElement.style.setProperty('--bg',cfg.theme?.bg||'#fff6e8');document.documentElement.style.setProperty('--ac',cfg.theme?.ac||'#ff7043');document.documentElement.style.setProperty('--ac2',cfg.theme?.ac2||'#ffd54f');
 document.body.insertAdjacentHTML('afterbegin',`<div id="kStart"></div><div id="kGame" hidden><div id="kBar"></div><div id="kBoard"></div></div><div id="kEnd" class="kend" hidden></div><div id="kSheet" class="ksheet" hidden></div>`);
 bar();renderStart()}
return {init,spinner,spin,pass,players,turn,end,roll,sfx,confetti,sleep,rnd,shuffle,pick,tapWait,fly,float,center,menu,AV,gen:0,botMs:900,get board(){return $('#kBoard')},$:$,$$:$$,get muted(){return muted}};
})();
