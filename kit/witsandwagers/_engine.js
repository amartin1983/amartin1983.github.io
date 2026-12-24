(function(root){"use strict";
/* Wits & Wagers — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={mode:"bet",n:7,allin:1,easy:0,off:[]};const TT="Wits & Wagers";
function pool(o){return WW_Q.map((q,i)=>i).filter(i=>!(o.off||[]).includes(WW_Q[i][0])&&(!o.easy||WW_Q[i][1]))}
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o);let p=pool(o);if(p.length<o.n)p=WW_Q.map((q,i)=>i);const seen=cfg.seen||[];
 const by={};shuf(g,p.filter(i=>!seen.includes(i))).concat(shuf(g,p.filter(i=>seen.includes(i)))).forEach(i=>(by[WW_Q[i][0]]=by[WW_Q[i][0]]||[]).push(i));const ks=shuf(g,Object.keys(by)),d=[];let k=0;while(d.length<o.n&&ks.some(c=>by[c].length)){const c=ks[k++%ks.length];if(by[c].length)d.push(by[c].shift())}
 g.deck=d;g.total=d.length;g.first=Math.floor(rnd(g)*g.n);g.P.forEach(P=>{P.b=null});L(g,"🎲 "+TT+"! "+g.total+" questions. You don't have to know the answer, just bet on who does.");ask(g);return g}
const Q=g=>WW_Q[g.deck[g.rn-1]];
function ask(g){g.rn++;g.first=(g.first+1)%g.n;g.ph="guess";g.fin=!!(g.o.allin&&g.o.mode==="bet"&&g.rn===g.total&&g.total>1);g.slots=[];g.res=null;g.bz++;g.P.forEach(P=>{P.a=null;P.b=null});g.q=rot(g,g.P.map((P,i)=>i));g.qi=0}
function toBets(g,quiet){if(g.o.mode==="party"){score(g,quiet);return}const v=[...new Set(g.P.map(P=>P.a))].sort((a,b)=>a-b),n=v.length;
 g.slots=v.map((x,k)=>{const d=Math.abs(k-(n-1)/2);return{v:x,odds:Math.min(5,n%2?2+d:2.5+d),own:g.P.map((P,i)=>P.a===x?i:-1).filter(i=>i>=0)}});g.ph="bet";g.bz++;g.q=rot(g,g.P.map((P,i)=>i));g.qi=0;if(!quiet)L(g,"🎯 Guesses are on the mat. Place your bets!")}
const odds=(g,s)=>s===-1?6:g.slots[s]?g.slots[s].odds:0;
function score(g,quiet){const a=Q(g)[3],gain=g.P.map(()=>0),pay=g.P.map(()=>0),lost=g.P.map(()=>0);let w=-1,W=[];
 if(g.o.mode==="party"){const d=g.P.map(P=>Math.abs(P.a-a)),m=Math.min(...d);W=d.map((x,i)=>Math.abs(x-m)<1e-9?i:-1).filter(i=>i>=0);W.forEach(i=>gain[i]=1)}
 else{g.slots.forEach((s,k)=>{if(s.v<=a)w=k});const m=g.fin?2:1;g.P.forEach((P,i)=>(P.b||[]).forEach(b=>{if(b.s==="x")return;if(b.s===w){const p=odds(g,w)*(1+b.c)*m;gain[i]+=p;pay[i]+=p}else{gain[i]-=b.c;lost[i]+=b.c}}));if(w>=0){W=g.slots[w].own.slice();W.forEach(i=>gain[i]+=3)}}
 g.P.forEach((P,i)=>{P.sc=Math.max(0,P.sc+gain[i]);if(W.includes(i))P.right++});g.res={w,W,gain,pay,lost};g.ph="rev";g.q=[];g.qi=0;g.hist.push({i:g.deck[g.rn-1],W:W.slice()});
 if(!quiet)L(g,"✔ The answer: "+fmt(a,Q(g)[4])+". "+(W.length?W.map(i=>g.P[i].name).join(" & ")+" had the winning guess.":"Every guess was too high!"))}
const isYr=u=>u==="yr";
function fmt(v,u){if(v==null)return"—";return isYr(u)?String(v):Number(v).toLocaleString("en-US",{maximumFractionDigits:3})+(u?(u==="%"||u==="°F"?u:" "+u):"")}
const num=(v,u)=>isYr(u)?String(v):Number(v).toLocaleString("en-US",{maximumFractionDigits:3});
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="guess")return{who:g.q[g.qi],kind:"guess",opts:["g:"+Q(g)[3],"g:0"]};if(g.ph==="bet")return{who:g.q[g.qi],kind:"bet",opts:["b:-1,0,-1,0","b:0,0,0,0"]};return nxt(g)}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="guess"){const m=/^g:(-?\d{1,12}(\.\d{1,4})?)$/.exec(id);if(!m)return false;P.a=+m[1];g.turn++;if(!quiet)L(g,P.name+" "+VB(P,"locks","lock")+" in a guess.",p);g.qi++;if(g.qi>=g.q.length)toBets(g,quiet);return true}
 if(g.ph==="bet"){const m=/^b:(-1|\d|x),(\d+),(-1|\d|x),(\d+)$/.exec(id);if(!m)return false;const b=[{s:m[1]==="x"?"x":+m[1],c:+m[2]},{s:m[3]==="x"?"x":+m[3],c:+m[4]}];if(b.some(x=>x.s!=="x"&&x.s>=g.slots.length))return false;b.forEach(x=>{if(x.s==="x")x.c=0});if(b[0].c+b[1].c>P.sc)return false;P.b=b;g.turn++;if(!quiet)L(g,P.name+" "+VB(P,"places","place")+" bets.",p);g.qi++;if(g.qi>=g.q.length)score(g,quiet);return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.rn>=g.total){finish(g,quiet,null,TT);return true}ask(g);return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";const P=g.P[d.who],q=Q(g);
 if(d.kind==="guess"){const a=q[3];if(isYr(q[4]))return"g:"+Math.round(a+(rnd(g)+rnd(g)-1)*(lvl?18:45));const f=1+(rnd(g)+rnd(g)-1)*(lvl?.45:.95);let x=a*f;x=Number.isInteger(a)?Math.max(a>0?1:0,Math.round(x)):Math.max(0,Math.round(x*10)/10);return"g:"+x}
 const n=g.slots.length,mid=(n-1)/2,pk=()=>{const r=rnd(g);if(r<.07)return-1;return Math.max(0,Math.min(n-1,Math.round(mid+(rnd(g)+rnd(g)-1)*(lvl?1.6:2.6))))};const s1=pk(),s2=pk(),bank=P.sc,c1=P.bot?Math.floor(bank*rnd(g)*(g.fin?.9:.45)):0,c2=P.bot?Math.floor((bank-c1)*rnd(g)*.3):0;return"b:"+s1+","+c1+","+s2+","+c2}
function coach(g){const d=dec(g);if(d.kind==="guess")return{best:{id:null,t:"Aim a little low",why:["The winning guess is the closest one that isn't over the answer.","Even a wild guess pays if someone believes in it."]}};
 if(d.kind==="bet"){const m=Math.floor((g.slots.length-1)/2);return{best:{id:"b:"+m+",0,"+Math.min(g.slots.length-1,m+1)+",0",t:"Bet near the middle",why:["Most guesses land close to the truth, so the middle wins most often.","Bet on whoever knows this topic. Your two free chips can never be lost."]}}}
 return{best:{id:"next",t:"Keep going",why:["Tap when everyone has seen it."]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,pool,Q,fmt,num,isYr,odds,CATS:WW_CATS};

if(typeof module!=="undefined")module.exports=API;else root.WB=API})(this);
