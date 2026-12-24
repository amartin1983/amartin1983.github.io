(function(root){"use strict";
/* Telestrations — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={len:8};const TT="Telestrations",RT=typeof window!=="undefined"?window:root;
const all=g=>g.P.map((P,i)=>i),nm=(g,i)=>g.P[i].name;
/* an even number of pages, so every book ends on a guess. With an odd number of players, nobody draws their own word. */
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),n=g.n,w=shuf(g,RT.TS_WORDS.slice());g.off=n%2;g.st=Math.min(n-g.off,+o.len||8);if(g.st%2)g.st--;if(g.st<2)g.st=2;if(g.st<n)g.off=1;g.B=g.P.map((P,i)=>({o:i,w:w[i],p:[]}));g.sp=w.slice(n,n*2+6);g.k=0;g.P.forEach(P=>{P.x=null;P.sw=0;P.a=null});L(g,"📒 Telestrations! "+g.st+" pages in every book.");step(g);return g}
const bk=(g,p)=>(((p-g.k-g.off)%g.n)+g.n)%g.n,isD=g=>g.k%2===0;
const prev=(g,p)=>{const b=g.B[bk(g,p)];return b.p.length?b.p[b.p.length-1]:{t:"w",v:b.w,by:b.o}};
function step(g){g.ph=isD(g)?"draw":"write";g.bz++;g.q=all(g);g.qi=0;g.P.forEach(P=>P.x=null)}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="draw")return{who:p,kind:"draw",opts:["d","sw"]};if(g.ph==="write")return{who:p,kind:"write",opts:["w","w2"]};if(g.ph==="fav")return{who:p,kind:"fav",opts:all(g).filter(i=>i!==p).map(i=>"v:"+i)};return nxt(g)}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="draw"||g.ph==="write"){if(id==="sw"){if(g.k||P.sw||!g.sp.length)return false;g.turn++;P.sw=1;g.B[bk(g,p)].w=g.sp.pop();return true}
  if(g.ph==="draw"){const s=id.slice(2);if(id.slice(0,2)!=="d:"||!/^[0-9a-z]+(\.[0-9a-z]+)*$/.test(s)||s.length>6000)return false;P.x={t:"d",v:s,by:p}}else{const t=id.slice(0,2)==="w:"?id.slice(2).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,40):"";if(!t)return false;P.x={t:"w",v:t,by:p}}
  g.turn++;if(!quiet)L(g,(g.ph==="draw"?"🖍️ ":"✏️ ")+P.name+" is done.",p);g.qi++;if(g.qi>=g.q.length){all(g).forEach(i=>g.B[bk(g,i)].p.push(g.P[i].x));g.P.forEach(x=>x.x=null);g.k++;if(g.k>=g.st){g.ph="show";g.rb=0;g.pg=0;g.q=[];g.qi=0;if(!quiet)L(g,"📖 Time to open the books!")}else step(g)}return true}
 if(g.ph==="show"&&id==="next"){g.turn++;const b=g.B[g.rb];if(g.pg<b.p.length)g.pg++;else if(g.rb<g.n-1){g.rb++;g.pg=0}else{g.ph="fav";g.bz++;g.q=all(g);g.qi=0;if(!quiet)L(g,"⭐ Vote for the funniest book!")}return true}
 if(g.ph==="fav"){if(!d.opts.includes(id))return false;g.turn++;P.a=+id.slice(2);g.qi++;if(g.qi>=g.q.length){g.P.forEach(x=>g.P[x.a].sc++);finish(g,quiet,null,TT)}return true}return false}
const pr=v=>Math.max(0,Math.min(999,Math.round(v))).toString(36).padStart(2,"0");
function doodle(g){const a=[];for(let k=0;k<4;k++){let x=250+rnd(g)*500,y=250+rnd(g)*500,s="";const r=40+rnd(g)*150,n=12+Math.floor(rnd(g)*8),f=1+Math.floor(rnd(g)*3);for(let i=0;i<=n;i++)s+=pr(x+Math.cos(i/n*6.28)*r)+pr(y+Math.sin(i/n*6.28*f)*r);a.push(s)}return a.join(".")}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;const pk=a=>a[Math.floor(rnd(g)*a.length)];if(d.kind==="draw")return"d:"+doodle(g);if(d.kind==="write")return"w:"+pk(RT.TS_WORDS);if(d.kind==="fav")return pk(d.opts);return"next"}
function coach(g){const d=dec(g);const X={draw:[null,"Draw the biggest clue first",["No letters or numbers!"]],write:[null,"Trust your first idea",["Someone has to draw what you write next."]],fav:[null,"Which one went the most wrong?",["You can't pick your own book."]]};const t=X[d.kind]||["next","Turn the page",["Read it out loud!"]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,bk,prev,isD};

if(typeof module!=="undefined")module.exports=API;else root.TS=API})(this);
