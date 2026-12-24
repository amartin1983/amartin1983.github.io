(function(root){"use strict";
/* Werewords — everyone's phone + TV version (Dec 24, 2026). Our own code. */
function rnd(g){let t=(g.rs=(g.rs+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
const VB=(P,a,b)=>P.name==="You"?b:a;
function L(g,t,p){g.log.push(p==null?{t}:{t,p});if(g.log.length>120)g.log.splice(0,40)}
function shuf(g,a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(g)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function base(cfg,o){const n=cfg.players.length;return{v:1,rs:(cfg.seed>>>0)||((Math.random()*2**31)|0),o,P:cfg.players.map(p=>({name:p.name,bot:p.bot|0,coach:!!p.coach,id:p.id||null,sc:0,right:0,a:null})),n,live:cfg.live?1:0,ph:"",q:[],qi:0,bz:0,log:[],turn:0,res:null,hist:[],first:0,rn:0}}
function rot(g,a){const f=((g.first%g.n)+g.n)%g.n;return a.slice().sort((x,y)=>((x-f+g.n)%g.n)-((y-f+g.n)%g.n))}
function firstHuman(g){const h=g.P.findIndex(P=>!P.bot);return h<0?0:h}
function best(g){const mx=Math.max(...g.P.map(P=>P.sc));return g.P.map((P,i)=>P.sc===mx?i:-1).filter(i=>i>=0)}
function finish(g,quiet,W,T){W=W||best(g);g.ph="over";g.final={winner:W[0],winners:W,sc:g.P.map(P=>P.sc)};if(!quiet)L(g,"🏁 "+W.map(i=>g.P[i].name).join(" & ")+" "+(W.length>1?"win":VB(g.P[W[0]],"wins","win"))+" "+T+"!")}
const clone=g=>JSON.parse(JSON.stringify(g));
const nxt=g=>({who:firstHuman(g),kind:"rev",opts:["next"]});
const DEF={rounds:3,secs:240,seer:1,wolf2:1};const TT="Werewords",RT=typeof window!=="undefined"?window:root,WEB=typeof document!=="undefined";
const all=g=>g.P.map((P,i)=>i),nm=(g,i)=>g.P[i].name,wolves=g=>all(g).filter(i=>g.P[i].role==="w");
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o);g.words=shuf(g,RT.WW_WORDS.slice()).slice(0,60);g.wk=0;g.mayor=Math.floor(rnd(g)*g.n)-1;g.P.forEach(P=>P.w=0);L(g,"🌙 Werewords! "+o.rounds+" round"+(o.rounds>1?"s":"")+".");round(g);return g}
function round(g){g.rn++;for(let k=0;k<g.n;k++){g.mayor=(g.mayor+1)%g.n;if(!g.P[g.mayor].bot)break}const w=g.o.wolf2&&g.n>=7?2:1,r=["w"];if(w>1)r.push("w");if(g.o.seer)r.push("s");while(r.length<g.n)r.push("v");shuf(g,r);g.P.forEach((P,i)=>{P.role=r[i];P.a=null;P.t=[]});g.ch=g.words.slice(g.wk,g.wk+3);g.wk=(g.wk+3)%57;g.word=null;g.lf={yn:36,maybe:10,close:1,off:1};g.lg=[];g.res=null;g.end=0;g.gs=null;g.why="";g.ph="pick";g.q=[];g.qi=0;L(g,"🎩 Round "+g.rn+". "+nm(g,g.mayor)+" is the Mayor.")}
const TK={yes:["👍","Yes"],no:["👎","No"],maybe:["🤷","Maybe"],close:["🔥","So close"],off:["🧊","Way off"]},pool=t=>t==="yes"||t==="no"?"yn":t;
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="pick")return{who:g.mayor,kind:"pick",opts:["w:0","w:1","w:2"]};if(g.ph==="seen")return{who:p,kind:"seen",opts:["ok","ok2"]};if(g.ph==="ask")return{who:g.mayor,kind:"ask",opts:["t","u"]};if(g.ph==="hunt")return{who:wolves(g)[0],kind:"hunt",opts:all(g).filter(i=>g.P[i].role!=="w").map(i=>"x:"+i)};if(g.ph==="vote")return{who:p,kind:"vote",opts:all(g).filter(i=>i!==p).map(i=>"v:"+i)};return nxt(g)}
function toVote(g,why){g.why=why;g.end=0;g.ph="vote";g.bz++;g.q=all(g);g.qi=0;g.P.forEach(P=>P.a=null)}
function endR(g,win,why,quiet){g.res={win,why};g.gain=g.P.map(P=>(P.role==="w")===(win==="w")?1:0);g.P.forEach((P,i)=>{P.sc+=g.gain[i]});g.hist.push({w:g.word,win,why,wv:wolves(g)});g.ph="rev";g.q=[];g.qi=0;if(!quiet)L(g,(win==="w"?"🐺 ":"🏡 ")+why)}
function tup(g){if(g.ph!=="ask"||(WEB&&Date.now()<g.end-300))return false;g.turn++;toVote(g,"Time's up! Nobody guessed the word.");L(g,"⏰ "+g.why);return true}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="pick"){if(!d.opts.includes(id))return false;g.turn++;g.word=g.ch[+id[2]];g.ph="seen";g.bz++;g.q=all(g);g.qi=0;if(!quiet)L(g,"🌙 The word is chosen. Everyone, look at your card.");return true}
 if(g.ph==="seen"){if(id!=="ok")return false;g.turn++;g.qi++;if(g.qi>=g.q.length){g.ph="ask";g.end=Date.now()+g.o.secs*1000;g.q=[];g.qi=0;if(!quiet)L(g,"☀️ Ask the Mayor yes-or-no questions!")}return true}
 if(g.ph==="ask"){if(id==="time")return tup(g);if(id==="win"){g.turn++;g.end=0;if(!quiet)L(g,"✅ Correct! The word was “"+g.word+"”.");if(g.o.seer)g.ph="hunt";else endR(g,"v","The village guessed the word!",quiet);return true}
  if(id==="undo"){const x=g.lg.pop();if(!x)return false;g.turn++;g.lf[pool(x.t)]++;g.P[x.p].t.pop();return true}const m=/^t:(\d+):(yes|no|maybe|close|off)$/.exec(id);if(!m||+m[1]===g.mayor||!g.P[+m[1]]||g.lf[pool(m[2])]<=0)return false;g.turn++;g.lf[pool(m[2])]--;g.P[+m[1]].t.push(m[2]);g.lg.push({p:+m[1],t:m[2]});if(g.lf.yn<=0){toVote(g,"Out of Yes and No tokens!");if(!quiet)L(g,"🪙 "+g.why)}return true}
 if(g.ph==="hunt"){if(!d.opts.includes(id))return false;g.turn++;const t=+id.slice(2);g.gs=t;if(g.P[t].role==="s")endR(g,"w","The Werewolves found the Seer: "+nm(g,t)+"!",quiet);else endR(g,"v",nm(g,t)+" wasn't the Seer. The village wins!",quiet);return true}
 if(g.ph==="vote"){if(!d.opts.includes(id))return false;g.turn++;P.a=+id.slice(2);g.qi++;if(g.qi>=g.q.length){const c=g.P.map(()=>0);g.P.forEach(x=>c[x.a]++);const mx=Math.max(...c),top=c.map((x,i)=>x===mx?i:-1).filter(i=>i>=0),hit=top.filter(i=>g.P[i].role==="w");g.top=top;if(hit.length)endR(g,"v","You caught a Werewolf: "+hit.map(i=>nm(g,i)).join(" and ")+"!",quiet);else endR(g,"w",top.map(i=>nm(g,i)).join(" and ")+(top.length>1?" aren't Werewolves":" isn't a Werewolf")+". The Werewolves win!",quiet)}return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.rn>=g.o.rounds)finish(g,quiet,null,TT);else round(g);return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;const pk=a=>a[Math.floor(rnd(g)*a.length)];if(d.kind==="rev")return"next";if(d.kind==="seen")return"ok";if(d.kind==="ask"){if(WEB)return"";const r=rnd(g);if(r<.05)return"win";if(r<.07)return"time";const t=["yes","no","maybe","close","off"].filter(x=>g.lf[pool(x)]>0);return"t:"+pk(all(g).filter(i=>i!==g.mayor))+":"+pk(t)}
 if(d.kind==="vote"&&g.P[d.who].role!=="w"&&rnd(g)<.35){const w=wolves(g)[0];return"v:"+w}return pk(d.opts)}
function coach(g){const d=dec(g);const X={pick:[null,"Pick something everyone knows",["Four minutes goes fast."]],seen:["ok","Learn your role",["Hold the card to peek."]],ask:[null,"Answer the exact question",["Use Maybe when it's truly a bit of both."]],hunt:[null,"Who got there too fast?",["The Seer knew the word all along."]],vote:[null,"Who led you the wrong way?",["Werewolves know the word, and steer away from it."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,tup,wolves,TK,pool};

if(typeof module!=="undefined")module.exports=API;else root.WW=API})(this);
