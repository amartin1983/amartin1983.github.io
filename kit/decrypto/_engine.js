(function(root){"use strict";
/* Decrypto — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={rounds:8};const TT="Decrypto",RT=typeof window!=="undefined"?window:root,TN=["Red","Blue"],TE=["🔴","🔵"];
const mem=(g,t)=>g.P.map((P,i)=>i).filter(i=>i%2===t),tm=p=>p%2,enc=(g,t)=>{const m=mem(g,t);return m[(g.rn-1)%m.length]},cap=(g,t)=>{const m=mem(g,t);return m[g.rn%m.length]};
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),w=shuf(g,RT.DY_WORDS.slice());g.T=[0,1].map(t=>({w:w.slice(t*4,t*4+4),wh:0,bl:0,h:[]}));g.P.forEach(P=>P.sc=0);L(g,"📡 Decrypto! "+[0,1].map(t=>TE[t]+" "+mem(g,t).map(i=>g.P[i].name).join(", ")).join("  vs  "));round(g);return g}
function round(g){g.rn++;g.code=[0,1].map(()=>shuf(g,[1,2,3,4]).slice(0,3));g.cl=[null,null];g.t=0;g.gs={int:null,dec:null};g.res=null;g.ph="code";g.bz++;g.q=[enc(g,0),enc(g,1)];g.qi=0;L(g,"🔐 Round "+g.rn+". "+g.P[g.q[0]].name+" and "+g.P[g.q[1]].name+" write the clues.")}
function send(g,t){g.t=t;g.gs={int:null,dec:null};g.res=null;g.ph="guess";g.bz++;g.q=(g.rn>1?[cap(g,1-t)]:[]).concat(cap(g,t));g.qi=0}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="code")return{who:p,kind:"code",opts:["c","c2"]};if(g.ph==="guess")return{who:p,kind:tm(p)===g.t?"dec":"int",opts:["n","n2"]};return nxt(g)}
function endT(g){const T=g.T,won=T.map(x=>x.wh>=2),lost=T.map(x=>x.bl>=2);if(!won.some(Boolean)&&!lost.some(Boolean)&&g.rn<g.o.rounds)return null;const s=T.map(x=>x.wh-x.bl);if(won[0]&&!won[1]&&!lost[0])return 0;if(won[1]&&!won[0]&&!lost[1])return 1;if(lost[0]&&!lost[1]&&!won[0])return 1;if(lost[1]&&!lost[0]&&!won[1])return 0;return s[0]>s[1]?0:s[1]>s[0]?1:-1}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="code"){if(id.slice(0,2)!=="c:")return false;const a=id.slice(2).split("|").map(x=>x.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,30));if(a.length!==3||a.some(x=>!x))return false;g.turn++;g.cl[tm(p)]=a;if(!quiet)L(g,"📡 "+P.name+" sent the clues.",p);g.qi++;if(g.qi>=2)send(g,0);return true}
 if(g.ph==="guess"){const m=/^n:([1-4])([1-4])([1-4])$/.exec(id);if(!m||new Set([m[1],m[2],m[3]]).size<3)return false;g.turn++;g.gs[d.kind]=[+m[1],+m[2],+m[3]];if(!quiet)L(g,"🔒 "+TN[tm(p)]+" locked in.",p);g.qi++;if(g.qi>=g.q.length){const c=g.code[g.t],sm=a=>!!a&&a.every((x,i)=>x===c[i]);const i=sm(g.gs.int),k=sm(g.gs.dec);if(i)g.T[1-g.t].wh++;if(!k)g.T[g.t].bl++;g.res={i:i?1:0,d:k?1:0};g.T[g.t].h.push({c:c.slice(),w:g.cl[g.t].slice()});g.ph="rev";g.q=[];g.qi=0;
   if(!quiet)L(g,TE[g.t]+" The code was "+c.join("-")+". "+(k?"Decoded.":"Miscommunication!")+(i?" Intercepted!":""))}return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.t===0){send(g,1);return true}const w=endT(g);if(w==null){round(g);return true}g.w=w;const W=g.P.map((x,i)=>i).filter(i=>w<0||tm(i)===w);g.P.forEach((x,i)=>x.sc=W.includes(i)?1:0);g.ph="over";g.q=[];g.final={winner:W[0],winners:W,sc:g.P.map(x=>x.sc)};if(!quiet)L(g,w<0?"🤝 It's a tie!":"🏆 "+TE[w]+" "+TN[w]+" team wins!");return true}return false}
/* a computer's clue describes the spelling, so its human teammates can still work it out */
function spell(g,w,i){const a=[w.length+" letters","Ends in "+w[w.length-1].toUpperCase(),(n=>n+(n===1?" vowel":" vowels"))((w.match(/[aeiou]/g)||[]).length),"Third letter "+(w[2]||"?").toUpperCase()];return a[(g.rn+i)%4]}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";const t=tm(d.who);if(d.kind==="code")return"c:"+g.code[t].map((k,i)=>spell(g,g.T[t].w[k-1],i)).join("|");const pr=d.kind==="dec"?(lvl?.9:.8):(lvl?.2:.12)+.05*g.rn;const c=rnd(g)<pr?g.code[g.t]:shuf(g,[1,2,3,4]).slice(0,3);return"n:"+c.join("")}
function coach(g){const d=dec(g);const X={code:[null,"Same word, new angle",["Your team knows the word, so be indirect.","Don't reuse an idea: the other team keeps notes."]],dec:[null,"Say your reasoning quietly",["Start with the clue you're surest about. The other two get easier."]],int:[null,"Read down each column",["Look at what their old clues for a number have in common."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,TN,TE,mem,tm,enc,cap};

if(typeof module!=="undefined")module.exports=API;else root.DY=API})(this);
