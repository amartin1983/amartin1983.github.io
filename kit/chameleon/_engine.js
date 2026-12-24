(function(root){"use strict";
/* The Chameleon — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={tgt:5,deck:"classic"};const TT="The Chameleon",RT=typeof window!=="undefined"?window:root;
const T=()=>RT.CM_TOPICS,all=g=>g.P.map((P,i)=>i);
const VAGUE="Popular Familiar Classic Favorite Common Everyday Nice Useful Fun Known Usual Special Memorable Normal Good Typical Seen Real".split(" ");
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),seen=cfg.seen||[];const a=T().map((t,i)=>i).filter(i=>o.deck==="mix"||T()[i].k===o.deck);g.deck=shuf(g,a.filter(i=>!seen.includes(i))).concat(shuf(g,a.filter(i=>seen.includes(i))));g.dk=0;g.dl=Math.floor(rnd(g)*g.n);g.P.forEach(P=>{P.esc=0;P.cat=0});L(g,"🦎 The Chameleon! First to "+o.tgt+" points.");round(g);return g}
function round(g){g.rn++;if(g.dk>=g.deck.length){g.dk=0;shuf(g,g.deck)}g.tp=g.deck[g.dk++];g.sec=Math.floor(rnd(g)*16);g.ch=Math.floor(rnd(g)*g.n);g.dl=(g.dl+1)%g.n;g.first=(g.dl+1)%g.n;g.res=null;g.acc=null;g.gs=null;g.P.forEach(P=>{P.c=null;P.a=null});g.ph="seen";g.bz++;g.q=all(g);g.qi=0;L(g,"🃏 Round "+g.rn+": "+T()[g.tp].n+".")}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="seen")return{who:p,kind:"seen",opts:["ok","ok2"]};if(g.ph==="clue")return{who:p,kind:"clue",opts:["c","c2"]};
 if(g.ph==="vote")return{who:p,kind:"vote",opts:all(g).filter(i=>i!==p).map(i=>"v:"+i)};if(g.ph==="guess")return{who:g.ch,kind:"guess",opts:Array.from({length:16},(_,i)=>"g:"+i)};return nxt(g)}
function done(g,win,how,quiet){g.res={win,how};const C=g.P[g.ch];if(win==="cham"){C.sc+=how==="escaped"?2:1;C.esc++}else g.P.forEach((P,i)=>{if(i!==g.ch){P.sc+=2;P.cat++}});g.hist.push({t:g.tp,s:g.sec,ch:g.ch,win,how});g.ph="rev";g.q=[];g.qi=0;
 if(!quiet)L(g,win==="cham"?"🦎 "+C.name+" was the Chameleon and got away! The word was "+T()[g.tp].w[g.sec]+".":"🎉 Caught! "+C.name+" was the Chameleon. The word was "+T()[g.tp].w[g.sec]+".")}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="seen"){if(id!=="ok")return false;g.turn++;g.qi++;if(g.qi>=g.q.length){g.ph="clue";g.q=rot(g,all(g));g.qi=0;if(!quiet)L(g,"💬 "+g.P[g.first].name+" gives the first clue.")}return true}
 if(g.ph==="clue"){if(id.slice(0,2)!=="c:")return false;const t=id.slice(2).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,26);if(!t)return false;P.c=t;g.turn++;if(!quiet)L(g,"💬 "+P.name+": "+(t==="🗣️"?"said it out loud":t),p);g.qi++;if(g.qi>=g.q.length){g.ph="vote";g.bz++;g.q=all(g);g.qi=0;if(!quiet)L(g,"🔎 Talk it over, then vote.")}return true}
 if(g.ph==="vote"){if(!d.opts.includes(id))return false;P.a=+id.slice(2);g.turn++;g.qi++;if(!quiet)L(g,"🗳️ "+P.name+" voted.",p);if(g.qi>=g.q.length){const c=g.P.map(()=>0);g.P.forEach(x=>c[x.a]++);const mx=Math.max(...c),top=c.map((x,i)=>x===mx?i:-1).filter(i=>i>=0),dv=g.P[g.dl].a;g.tie=top.length>1?1:0;g.acc=top.length===1?top[0]:top.includes(dv)?dv:top[0];if(!quiet)L(g,"👉 "+g.P[g.acc].name+" is accused"+(g.tie?" (tie, the dealer decides)":"")+".");if(g.acc===g.ch){g.ph="guess";g.q=[];g.qi=0}else done(g,"cham","escaped",quiet)}return true}
 if(g.ph==="guess"){if(!d.opts.includes(id))return false;g.turn++;g.gs=+id.slice(2);done(g,g.gs===g.sec?"cham":"team",g.gs===g.sec?"guessed":"caught",quiet);return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.P.some(P=>P.sc>=g.o.tgt))finish(g,quiet,null,TT);else round(g);return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;const pk=a=>a[Math.floor(rnd(g)*a.length)];if(d.kind==="rev")return"next";if(d.kind==="seen")return"ok";if(d.kind==="clue"){const u=g.P.map(P=>P.c);return"c:"+pk(VAGUE.filter(x=>!u.includes(x)))}
 if(d.kind==="vote"){const p=d.who;if(p!==g.ch&&rnd(g)<(lvl?.4:.2))return"v:"+g.ch;return pk(d.opts)}return rnd(g)<(lvl?.25:.12)?"g:"+g.sec:pk(d.opts)}
function coach(g){const d=dec(g),c=d.who===g.ch;const X={seen:["ok","Check your card",["Hold the card to peek, then tap when you're ready."]],clue:[null,c?"Stay vague, but not too vague":"Prove you know it, quietly",c?["Think of a word that fits several squares.","Copy the feel of the clues you've heard."]:["Too easy and the Chameleon learns the word. Too strange and you look guilty."]],vote:[null,"Who was just guessing?",["Look for the clue that fits every square on the card."]],guess:[null,"Go back over the clues",["Find the one square that fits all of them."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF};

if(typeof module!=="undefined")module.exports=API;else root.CM=API})(this);
