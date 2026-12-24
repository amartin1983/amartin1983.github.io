(function(root){"use strict";
/* A Fake Artist — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={tgt:5,laps:2};const TT="A Fake Artist",RT=typeof window!=="undefined"?window:root;
const all=g=>g.P.map((P,i)=>i),nm=(g,i)=>g.P[i].name,nrm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/^(a|an|the) /,"").replace(/[^a-z0-9]/g,"").replace(/s$/,"");
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o);g.used=[];g.P.forEach(P=>{P.f=0;P.c=0});L(g,"🎨 A Fake Artist! First to "+o.tgt+" points.");round(g);return g}
function round(g){g.rn++;const T=[];for(const c in RT.FA_CATS)RT.FA_CATS[c].forEach(w=>{if(!g.used.includes(w))T.push([c,w])});const t=T[Math.floor(rnd(g)*T.length)];g.cat=t[0];g.word=t[1];g.used.push(t[1]);if(g.used.length>120)g.used.splice(0,60);g.fk=Math.floor(rnd(g)*g.n);g.first=Math.floor(rnd(g)*g.n);g.ink=[];g.res=null;g.gs=null;g.acc=null;g.P.forEach(P=>P.a=null);g.ph="seen";g.bz++;g.q=all(g);g.qi=0;L(g,"🖼️ Painting "+g.rn+". Category: "+g.cat+".")}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="seen")return{who:p,kind:"seen",opts:["ok","ok2"]};if(g.ph==="draw")return{who:p,kind:"draw",opts:["s","s2"]};if(g.ph==="vote")return{who:p,kind:"vote",opts:all(g).filter(i=>i!==p).map(i=>"v:"+i)};if(g.ph==="guess")return{who:g.fk,kind:"guess",opts:["g","g2"]};return nxt(g)}
function endR(g,win,how,quiet){g.res={win,how};g.gain=g.P.map((P,i)=>win==="fake"?(i===g.fk?2:0):(i===g.fk?0:1));g.P.forEach((P,i)=>P.sc+=g.gain[i]);if(win==="fake")g.P[g.fk].f++;else g.P.forEach((P,i)=>{if(i!==g.fk)P.c++});g.hist.push({w:g.word,c:g.cat,f:g.fk,win});g.ph="rev";g.q=[];g.qi=0;if(!quiet)L(g,(win==="fake"?"🎭 The fake wins! ":"🎨 The real artists win! ")+nm(g,g.fk)+" was the fake. It was: "+g.word+".")}
/* any real artist can say the guess was close enough */
function allow(g){if(g.ph!=="rev"||g.res.how!=="caught")return false;g.turn++;g.P.forEach((P,i)=>{P.sc-=g.gain[i];if(i!==g.fk)P.c--});g.hist.pop();endR(g,"fake","allowed");return true}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="seen"){if(id!=="ok")return false;g.turn++;g.qi++;if(g.qi>=g.q.length){const o=rot(g,all(g));g.q=[];for(let k=0;k<g.o.laps;k++)g.q=g.q.concat(o);g.qi=0;g.ph="draw";if(!quiet)L(g,"🖌️ "+nm(g,g.first)+" draws the first line.")}return true}
 if(g.ph==="draw"){const s=id.slice(2);if(id.slice(0,2)!=="s:"||!/^[0-9a-z]+$/.test(s)||s.length<8||s.length>1200||s.length%4)return false;g.turn++;g.ink.push({p,s});if(!quiet)L(g,"🖌️ "+P.name+" drew a line.",p);g.qi++;if(g.qi>=g.q.length){g.ph="vote";g.bz++;g.q=all(g);g.qi=0;if(!quiet)L(g,"🔎 Who's the fake? Talk, then vote.")}return true}
 if(g.ph==="vote"){if(!d.opts.includes(id))return false;g.turn++;P.a=+id.slice(2);g.qi++;if(g.qi>=g.q.length){const c=g.P.map(()=>0);g.P.forEach(x=>c[x.a]++);const mx=Math.max(...c),top=c.map((x,i)=>x===mx?i:-1).filter(i=>i>=0);g.acc=top.length===1?top[0]:-1;if(g.acc===g.fk){g.ph="guess";g.q=[];g.qi=0;if(!quiet)L(g,"🎯 "+nm(g,g.fk)+" was caught, and gets one guess.")}else endR(g,"fake","escaped",quiet)}return true}
 if(g.ph==="guess"){if(id.slice(0,2)!=="g:")return false;const t=id.slice(2).replace(/[\u0000-\u001f<>]/g," ").trim().slice(0,30);if(!t)return false;g.turn++;g.gs=t;const k=nrm(t)===nrm(g.word);endR(g,k?"fake":"team",k?"guessed":"caught",quiet);return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.P.some(P=>P.sc>=g.o.tgt))finish(g,quiet,null,TT);else round(g);return true}return false}
const pr=v=>Math.max(0,Math.min(999,Math.round(v))).toString(36).padStart(2,"0");
function wiggle(g){let x=200+rnd(g)*600,y=200+rnd(g)*600,a=rnd(g)*6.28,s="";const w=(rnd(g)-.5)*.5;for(let i=0;i<14;i++){s+=pr(x)+pr(y);a+=w;x+=Math.cos(a)*26;y+=Math.sin(a)*26}return s}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;const pk=a=>a[Math.floor(rnd(g)*a.length)];if(d.kind==="rev")return"next";if(d.kind==="seen")return"ok";if(d.kind==="draw")return"s:"+wiggle(g);if(d.kind==="vote")return d.who!==g.fk&&rnd(g)<(lvl?.45:.25)?"v:"+g.fk:pk(d.opts);return"g:"+(rnd(g)<.25?g.word:pk(RT.FA_CATS[g.cat]))}
function coach(g){const d=dec(g);const X={seen:["ok","Check your card",["Hold the card to peek."]],draw:[null,d.who===g.fk?"Echo a shape that's already there":"Prove you know, but keep it vague",["Too clear and the fake learns the title."]],vote:[null,"Whose line helped nobody?",["The fake usually adds to something safe."]],guess:[null,"Look at the whole picture",["Think of things in the category with that outline."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,allow};

if(typeof module!=="undefined")module.exports=API;else root.FA=API})(this);
