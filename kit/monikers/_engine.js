(function(root){"use strict";
/* Monikers — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={cards:30,secs:60,rounds:3};const TT="Monikers",RT=typeof window!=="undefined"?window:root,WEB=typeof document!=="undefined",TN=["Orange","Blue"],TE=["🟠","🔵"];
const RU=[["Say anything","Any words at all. Just not the name, or part of it."],["Just one word","One word is your whole clue. You can repeat it."],["Charades","No words. Act it out! Sound effects are fine."],["Freeze frame","Strike one pose. No moving, no sounds."]];
const tm=p=>p%2,mem=(g,t)=>g.P.map((P,i)=>i).filter(i=>i%2===t),nm=(g,i)=>g.P[i].name;
function giver(g){const m=mem(g,g.t),h=m.filter(i=>!g.P[i].bot),u=h.length?h:m;return u[g.gv[g.t]%u.length]}
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),seen=cfg.seen||[],D=RT.MK_CARDS.map((x,i)=>i);g.all=shuf(g,D.filter(i=>!seen.includes(i))).concat(shuf(g,D.filter(i=>seen.includes(i)))).slice(0,o.cards);g.dk=shuf(g,g.all.slice());g.r=0;g.t=0;g.gv=[0,0];g.S=[0,0];g.R=[0,1,2,3].map(()=>[0,0]);g.cur=null;g.got=[];g.left=0;g.end=0;g.pt=g.P.map(()=>0);g.ph="intro";L(g,"🎭 Monikers! "+[0,1].map(t=>TE[t]+" "+mem(g,t).map(i=>nm(g,i)).join(", ")).join("  vs  "));return g}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="ready")return{who:giver(g),kind:"ready",opts:["go","go2"]};if(g.ph==="turn")return{who:g.gi,kind:"turn",opts:["got","skip"]};return nxt(g)}
function endTurn(g,quiet){if(g.cur!=null){g.dk.unshift(g.cur);shuf(g,g.dk)}g.cur=null;g.end=0;g.left=0;if(!quiet)L(g,"⏰ "+TE[g.t]+" "+nm(g,g.gi)+": "+g.got.length+" card"+(g.got.length===1?"":"s")+".");g.lt={p:g.gi,t:g.t,n:g.got.length,c:g.got.slice()};g.gv[g.t]++;g.t=1-g.t;g.ph="ready"}
function tup(g){if(g.ph!=="turn"||(WEB&&Date.now()<g.end-300))return false;g.turn++;endTurn(g);return true}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="ready"){if(id!=="go")return false;g.turn++;g.gi=p;g.got=[];g.end=Date.now()+(g.left||g.o.secs)*1000;g.left=0;g.cur=g.dk.pop();g.ph="turn";if(!quiet)L(g,"🎬 "+TE[g.t]+" "+P.name+" is giving clues.",p);return true}
 if(g.ph==="turn"){if(id==="time")return tup(g);if(id==="auto"&&P.bot){g.turn++;const k=Math.floor(rnd(g)*4);for(let i=0;i<k&&g.ph==="turn";i++)act(g,"got:"+g.cur,quiet);if(g.ph==="turn")endTurn(g,quiet);return true}
  const m=/^(got|skip):(\d+)$/.exec(id);if(!m||+m[2]!==g.cur)return false;if(m[1]==="skip"){if(!g.dk.length)return false;g.turn++;g.dk.unshift(g.cur);g.cur=g.dk.pop();return true}
  g.turn++;hit(g);if(g.dk.length){g.cur=g.dk.pop();return true}g.left=Math.max(5,Math.round((g.end-Date.now())/1000));if(g.left>g.o.secs)g.left=g.o.secs;g.end=0;g.cur=null;g.lt={p,t:g.t,n:g.got.length,c:g.got.slice()};g.r++;if(!quiet)L(g,"🎉 Round "+g.r+" is over! 🟠 "+g.S[0]+" · 🔵 "+g.S[1]);g.ph="rev";return true}
 if((g.ph==="rev"||g.ph==="intro")&&id==="next"){g.turn++;if(g.r>=g.o.rounds){g.w=g.S[0]>g.S[1]?0:g.S[1]>g.S[0]?1:-1;const W=g.P.map((x,i)=>i).filter(i=>g.w<0||tm(i)===g.w);g.P.forEach((x,i)=>x.sc=g.pt[i]);g.ph="over";g.final={winner:W[0],winners:W,sc:g.pt.slice()};if(!quiet)L(g,g.w<0?"🤝 It's a tie!":"🏆 "+TE[g.w]+" "+TN[g.w]+" team wins!");return true}if(g.ph==="rev")g.dk=shuf(g,g.all.slice());g.ph="ready";return true}return false}
function hit(g){g.S[g.t]++;g.R[g.r][g.t]++;g.pt[g.gi]++;g.got.push(g.cur)}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";if(d.kind==="ready")return"go";if(g.P[d.who].bot)return"auto";if(WEB)return"";const r=rnd(g);return r<.12?"time":r<.3&&g.dk.length?"skip:"+g.cur:"got:"+g.cur}
function coach(g){const d=dec(g);const X={ready:[null,"Take a breath",["The clock starts when you tap."]],turn:[null,g.r===0?"Say what they do, fast":g.r===1?"Use a word from round 1":"Use the pose everyone remembers",["Stuck? Skip. The card comes back later."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone is ready."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,tup,giver,tm,mem,TN,TE,RU};

if(typeof module!=="undefined")module.exports=API;else root.MK=API})(this);
