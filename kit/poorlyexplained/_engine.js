(function(root){"use strict";
/* Poorly Explained — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={mode:"race",n:10,ans:"type",plain:0,lvl:0,off:[]};const TT="Poorly Explained",C=PE_CARDS;
function pool(o){return C.map((c,i)=>i).filter(i=>!(o.off||[]).includes(C[i][0])&&(o.lvl===1?C[i][1]<=1:o.lvl===2?C[i][1]<=2:true))}
const clue=(g,i)=>g.o.plain&&C[i][5]?C[i][5]:C[i][2];
const letters=a=>String(a).split(/(\s+)/).map(w=>{const f=w.search(/[A-Za-z0-9À-ÿ]/);return f<0?w:w.replace(/[A-Za-z0-9À-ÿ]/g,(ch,i)=>i===f?ch:"_")}).join("");
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o);let p=pool(o);if(p.length<30)p=C.map((c,i)=>i);const seen=cfg.seen||[];const by={};shuf(g,p.filter(i=>!seen.includes(i))).concat(shuf(g,p.filter(i=>seen.includes(i)))).forEach(i=>(by[C[i][0]]=by[C[i][0]]||[]).push(i));
 g.total=o.mode==="reader"?g.n*Math.max(1,Math.round(o.n/g.n)):o.n;const ks=shuf(g,Object.keys(by)),d=[];let k=0;while(d.length<g.total&&ks.some(c=>by[c].length)){const c=ks[k++%ks.length];if(by[c].length)d.push(by[c].shift())}g.deck=d;g.total=d.length;g.first=Math.floor(rnd(g)*g.n);g.rd=g.first;L(g,"🤷 "+TT+"! "+g.total+" terrible clues.");card(g);return g}
const cur=g=>g.deck[g.rn-1];
function card(g){g.rn++;g.hint=0;g.res=null;g.by=null;g.fast=null;g.P.forEach(P=>{P.a=null;P.st=0;P.pts=0});if(g.rn>1){g.first=(g.first+1)%g.n;g.rd=(g.rd+1)%g.n}const i=cur(g);
 if(g.o.ans==="pick"){const a=C[i][3],same=[...new Set(C.filter(c=>c[0]===C[i][0]&&c[3]!==a).map(c=>c[3]))];const w=shuf(g,same).slice(0,3).map(x=>C.findIndex(c=>c[3]===x));g.opt=shuf(g,w.concat(i))}
 stage(g)}
function stage(g){g.bz++;g.ph=g.o.mode==="reader"?"buzz":"q";g.q=rot(g,g.P.map((P,i)=>i)).filter(i=>g.P[i].st===0&&!(g.o.mode==="reader"&&i===g.rd));g.qi=0;g.q.forEach(i=>g.P[i].a=null);if(!g.q.length)end(g,[],true)}
const worth=g=>3-g.hint;
function end(g,W,quiet){g.res={W};g.ph="rev";g.q=[];g.qi=0;g.P.forEach(P=>{P.sc+=P.pts;if(P.st===1)P.right++});if(g.o.mode==="reader"&&W.length)g.P[g.rd].sc+=1;g.hist.push({c:cur(g),W:W.slice()});if(!quiet)L(g,"💡 It was "+C[cur(g)][3]+"."+(W.length?"":" Nobody got it!"))}
function endStage(g,quiet){if(g.ph==="q"){const good=[],no=[];g.q.forEach(i=>{const P=g.P[i];if(P.a==="pass"||P.a==null)return;if(C[P.a][3]===C[cur(g)][3]){P.st=1;P.pts=worth(g)+(g.live&&g.fast===i?1:0);good.push(i)}else{P.st=2;no.push(i)}});if(!quiet){if(good.length)L(g,"✔ "+good.map(i=>g.P[i].name).join(", ")+" got it for "+worth(g)+"!");if(no.length)L(g,"✗ Not it: "+no.map(i=>g.P[i].name).join(", ")+".")}}
 const left=g.P.some((P,i)=>P.st===0&&!(g.o.mode==="reader"&&i===g.rd));if(left&&g.hint<2){g.hint++;stage(g);return}end(g,g.P.map((P,i)=>P.st===1?i:-1).filter(i=>i>=0),quiet)}
const judged=g=>!g.P[g.rd].bot&&!g.P[g.by].bot;
function verdict(g,okk,quiet){const p=g.by,P=g.P[p];if(okk){P.st=1;P.pts=worth(g);if(!quiet)L(g,"✔ "+P.name+" got it for "+worth(g)+"! "+g.P[g.rd].name+" gets 1 for reading.",p);end(g,[p],quiet);return}P.st=2;if(!quiet)L(g,"✗ "+P.name+" missed.",p);const rest=g.q.slice(g.qi);g.by=null;g.bz++;g.q=rest;g.qi=0;g.ph="buzz";if(!rest.length)endStage(g,quiet)}
let ALLM=null;const allM=()=>ALLM||(ALLM=C.map((c,i)=>"m:"+i));
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="q")return{who:g.q[g.qi],kind:"guess",opts:["pass"].concat(g.o.ans==="pick"?g.opt.map(i=>"m:"+i):allM())};if(g.ph==="buzz")return{who:g.q[g.qi],kind:"buzz",opts:["pass","buzz"]};
 if(g.ph==="say")return judged(g)?{who:g.rd,kind:"judge",opts:["yes","no"]}:{who:g.by,kind:"guess",opts:allM()};return nxt(g)}
function act(g,id,quiet){const d=dec(g);if(d.who<0||!d.opts.includes(id))return false;const p=d.who,P=g.P[p];g.turn++;
 if(g.ph==="q"){P.a=id==="pass"?"pass":+id.slice(2);if(P.a!=="pass"&&C[P.a][3]===C[cur(g)][3]&&g.fast==null&&!P.bot)g.fast=p;if(!quiet)L(g,P.name+(id==="pass"?" wants a hint.":" locked in an answer."),p);g.qi++;if(g.qi>=g.q.length)endStage(g,quiet);return true}
 if(g.ph==="buzz"){g.qi++;if(id==="pass"){if(g.qi>=g.q.length)endStage(g,quiet);return true}g.by=p;g.ph="say";if(!quiet)L(g,"🔔 "+P.name+" "+VB(P,"buzzes","buzz")+" in!",p);return true}
 if(g.ph==="say"){verdict(g,d.kind==="judge"?id==="yes":C[+id.slice(2)][3]===C[cur(g)][3],quiet);return true}
 if(g.rn>=g.total){finish(g,quiet,null,TT);return true}card(g);return true}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.opts.length===1)return d.opts[0];const P=g.P[d.who],late=!P.bot,i=cur(g),e=.12*(2-C[i][1]);
 const wrong=()=>{const w=d.opts.filter(x=>x!=="pass"&&C[+x.slice(2)][3]!==C[i][3]&&C[+x.slice(2)][0]===C[i][0]);return w[Math.floor(rnd(g)*w.length)]};
 if(d.kind==="guess"){if(g.ph==="say")return rnd(g)<.8?"m:"+i:wrong();if(late)return"pass";const s=(lvl?[.22,.34,.5]:[.1,.2,.34])[g.hint]+e,r=rnd(g);return r<s?"m:"+(d.opts.includes("m:"+i)?i:d.opts[1].slice(2)):r<s+.05?wrong():"pass"}
 if(d.kind==="buzz")return late?"pass":rnd(g)<(lvl?[.25,.4,.6]:[.12,.25,.4])[g.hint]+e?"buzz":"pass";return"no"}
function coach(g){const d=dec(g);if(d.kind==="guess")return{best:{id:null,t:g.hint<1?"Say it in your own words":"Take a shot",why:["Turn the clue around: who is it really talking about?","Right now it's worth "+worth(g)+". Each hint takes one point off."]}};if(d.kind==="buzz")return{best:{id:null,t:"Buzz only if you know it",why:["First buzz answers. Miss, and you're out for this card."]}};if(d.kind==="judge")return{best:{id:null,t:"Listen, then judge",why:["Close is fine if everyone knows what they meant."]}};return{best:{id:"next",t:"Keep going",why:["Tap when everyone has seen it."]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,pool,cur,clue,letters,worth,judged,CATS:PE_CATS};

if(typeof module!=="undefined")module.exports=API;else root.PX=API})(this);
