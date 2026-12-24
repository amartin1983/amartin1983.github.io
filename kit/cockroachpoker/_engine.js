(function(root){"use strict";
/* Cockroach Poker — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={};const TT="Cockroach Poker",BG=[["Cockroach","🪳","#8a5a2e"],["Bat","🦇","#5c4a86"],["Fly","🪰","#3f7f6b"],["Toad","🐸","#4f9430"],["Rat","🐀","#7f7f86"],["Scorpion","🦂","#c2651f"],["Spider","🕷️","#3c3c44"],["Stink bug","🐞","#c0392b"]];
const nm=(g,i)=>g.P[i].name,pl=t=>["Cockroaches","Bats","Flies","Toads","Rats","Scorpions","Spiders","Stink bugs"][t];
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),d=[];for(let t=0;t<8;t++)for(let k=0;k<8;k++)d.push(t);shuf(g,d);g.P.forEach(P=>{P.h=[];P.f=[0,0,0,0,0,0,0,0];P.r=0;P.l=0});d.forEach((c,i)=>g.P[i%g.n].h.push(c));g.P.forEach(P=>P.h.sort((a,b)=>a-b));g.cu=Math.floor(rnd(g)*g.n);g.ch=null;g.last=null;g.ph="give";L(g,"🪳 Cockroach Poker! "+nm(g,g.cu)+" goes first. Lie well.");return g}
const tos=g=>g.P.map((P,i)=>i).filter(i=>i!==g.ch.to&&!g.ch.seen.includes(i));
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="give")return{who:g.cu,kind:"give",opts:["g","g2"]};if(g.ph==="call")return{who:g.ch.to,kind:"call",opts:["t","f"].concat(tos(g).length?["pk"]:[])};if(g.ph==="pass")return{who:g.ch.to,kind:"pass",opts:["p","p2"]};return nxt(g)}
function lose(g,p,why,quiet){g.ls=p;g.why=why;g.ph="over";const W=g.P.map((P,i)=>i).filter(i=>i!==p);g.P.forEach((P,i)=>P.sc=i===p?0:1);g.final={winner:W[0],winners:W,sc:g.P.map(P=>P.sc)};if(!quiet)L(g,"💀 "+nm(g,p)+" loses with "+why+"!")}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="give"){const m=/^g:([0-7]):(\d+):([0-7])$/.exec(id);if(!m)return false;const c=+m[1],t=+m[2],k=P.h.indexOf(c);if(k<0||t===p||!g.P[t])return false;g.turn++;P.h.splice(k,1);g.ch={c,by:p,to:t,cl:+m[3],seen:[p]};g.last=null;g.ph="call";if(!quiet)L(g,"🤫 "+P.name+" to "+nm(g,t)+": “This is a "+BG[+m[3]][0].toLowerCase()+".”",p);return true}
 if(g.ph==="call"){if(id==="pk"){if(!tos(g).length)return false;g.turn++;g.ph="pass";if(!quiet)L(g,"👀 "+P.name+" peeks.",p);return true}if(id!=="t"&&id!=="f")return false;g.turn++;const c=g.ch,tr=c.c===c.cl,right=(id==="t")===tr,ls=right?c.by:p;g.P[ls].f[c.c]++;if(right)P.r++;if(!tr&&!right)g.P[c.by].l++;g.last={c:c.c,cl:c.cl,by:c.by,p,said:id,right:right?1:0,ls};g.ch=null;g.ph="rev";if(!quiet)L(g,"👉 "+P.name+" said “"+(id==="t"?"true":"false")+"”. It was a "+BG[c.c][0].toLowerCase()+". "+nm(g,ls)+" takes it.",p);return true}
 if(g.ph==="pass"){const m=/^p:(\d+):([0-7])$/.exec(id);if(!m||!tos(g).includes(+m[1]))return false;g.turn++;const c=g.ch;c.seen.push(p);c.by=p;c.to=+m[1];c.cl=+m[2];g.ph="call";if(!quiet)L(g,"🤫 "+P.name+" passes it to "+nm(g,c.to)+": “This is a "+BG[c.cl][0].toLowerCase()+".”",p);return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;const l=g.last.ls,Q=g.P[l];if(Q.f[g.last.c]>=4)lose(g,l,"four "+pl(g.last.c).toLowerCase(),quiet);else if(!Q.h.length)lose(g,l,"no cards left to pass",quiet);else{g.cu=l;g.ph="give"}return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";const p=d.who,P=g.P[p],pk=a=>a[Math.floor(rnd(g)*a.length)],R=()=>Math.floor(rnd(g)*8);
 if(d.kind==="give"){let c=pk(P.h);if(lvl){const b=P.h.slice().sort((x,y)=>P.f[y]-P.f[x]);if(rnd(g)<.4)c=b[0]}const o=g.P.map((x,i)=>i).filter(i=>i!==p);let t=pk(o);if(lvl){const w=o.slice().sort((x,y)=>g.P[y].f[c]-g.P[x].f[c]);if(rnd(g)<.45)t=w[0]}const cl=rnd(g)<.48?c:(x=>x===c?(c+1)%8:x)(R());return"g:"+c+":"+t+":"+cl}
 if(d.kind==="pass"){const c=g.ch.c;return"p:"+pk(tos(g))+":"+(rnd(g)<.5?c:R())}
 if(d.opts.includes("pk")&&rnd(g)<.25)return"pk";const kn=P.h.filter(x=>x===g.ch.cl).length+g.P.reduce((s,x)=>s+x.f[g.ch.cl],0);return rnd(g)<(kn>=6?.1:kn>=4?.35:.52)?"t":"f"}
function coach(g){const d=dec(g);const X={give:[null,"Mix truth and lies",["Send people the critter they already have a lot of.","If you always lie, they'll catch on."]],call:[null,"Count what you can see",["There are only 8 of each critter. If most are showing or in your hand, it's probably a lie."]],pass:[null,"You know the truth now",["Say the same thing if you want them to trust it."]]};const t=X[d.kind]||["next","Keep going",["Whoever takes the card goes next."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,BG,pl,tos};

if(typeof module!=="undefined")module.exports=API;else root.CR=API})(this);
