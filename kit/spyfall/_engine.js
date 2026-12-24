(function(root){"use strict";
/* Spyfall — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={rounds:3,secs:480,locs:30,spies:1};const TT="Spyfall",RT=typeof window!=="undefined"?window:root,LO=()=>RT.SP_LOCS,WEB=typeof document!=="undefined";
const all=g=>g.P.map((P,i)=>i),nm=(g,i)=>g.P[i].name,spy=(g,i)=>g.sp.includes(i);
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),n=Math.min(+o.locs||30,LO().length);g.pool=shuf(g,LO().map((x,i)=>i)).slice(0,n).sort((a,b)=>LO()[a][1].localeCompare(LO()[b][1]));g.used=[];g.P.forEach(P=>{P.w=0});L(g,"🕵️ Spyfall! "+o.rounds+" round"+(o.rounds>1?"s":"")+".");round(g);return g}
function round(g){g.rn++;let c=g.pool.filter(i=>!g.used.includes(i));if(!c.length){g.used=[];c=g.pool}g.loc=c[Math.floor(rnd(g)*c.length)];g.used.push(g.loc);const r=shuf(g,LO()[g.loc][2].slice());g.sp=shuf(g,all(g)).slice(0,g.o.spies>1&&g.n>=7?2:1);g.P.forEach((P,i)=>{P.role=r[i%r.length];P.ac=0;P.a=null});g.fs=Math.floor(rnd(g)*g.n);g.acc=null;g.res=null;g.end=0;g.left=0;g.ph="seen";g.bz++;g.q=all(g);g.qi=0;L(g,"📍 Round "+g.rn+". Everyone, check your card.")}
function start(g,s){g.ph="ask";g.end=Date.now()+s*1000;g.left=0;g.q=[];g.qi=0}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="seen")return{who:p,kind:"seen",opts:["ok","ok2"]};if(g.ph==="ask")return{who:firstHuman(g),kind:"ask",free:1,opts:["a","g"]};if(g.ph==="acc")return{who:p,kind:"acc",opts:["y","n"]};if(g.ph==="fin")return{who:p,kind:"fin",opts:all(g).filter(i=>i!==p).map(i=>"v:"+i)};return nxt(g)}
function endR(g,win,how,t,by,quiet){g.res={win,how,t:t==null?-1:t,by:by==null?-1:by,gs:g.gs==null?-1:g.gs};g.gain=g.P.map(()=>0);if(win==="spy")g.sp.forEach(i=>g.gain[i]=how==="time"?2:4);else g.P.forEach((P,i)=>{if(!spy(g,i))g.gain[i]=1+(i===by?1:0)});g.P.forEach((P,i)=>{P.sc+=g.gain[i];if(g.gain[i])P.w++});g.hist.push({l:g.loc,sp:g.sp.slice(),win,how});g.ph="rev";g.q=[];g.qi=0;g.gs=null;
 if(!quiet)L(g,(win==="spy"?"🕵️ The spy wins! ":"🎉 The team wins! ")+g.sp.map(i=>nm(g,i)).join(" and ")+(g.sp.length>1?" were the spies":" was the spy")+". It was the "+LO()[g.loc][1]+".")}
/* anyone, any time, while the clock runs */
function accuse(g,p,t){if(g.ph!=="ask"||g.P[p].ac||p===t||!g.P[t]||!g.P[p])return false;g.turn++;g.P[p].ac=1;g.left=Math.max(5,Math.round((g.end-Date.now())/1000));g.end=0;g.acc={by:p,t};g.ph="acc";g.bz++;g.P.forEach(P=>P.a=null);g.q=all(g).filter(i=>i!==p&&i!==t);g.qi=0;L(g,"👉 "+nm(g,p)+" accuses "+nm(g,t)+"!");return true}
function guess(g,p,l){if(g.ph!=="ask"||!spy(g,p)||!g.pool.includes(l))return false;g.turn++;g.gs=l;L(g,"🕵️ "+nm(g,p)+" is the spy, and guesses: "+LO()[l][1]+".");endR(g,l===g.loc?"spy":"team",l===g.loc?"guess":"miss",null,null);return true}
function tup(g){if(g.ph!=="ask"||(WEB&&Date.now()<g.end-300))return false;g.turn++;g.end=0;g.ph="fin";g.bz++;g.P.forEach(P=>P.a=null);g.q=all(g);g.qi=0;L(g,"⏰ Time's up! Everyone votes for the spy.");return true}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="seen"){if(id!=="ok")return false;g.turn++;g.qi++;if(g.qi>=g.q.length){start(g,g.o.secs);if(!quiet)L(g,"❓ "+nm(g,g.fs)+" asks the first question.")}return true}
 if(g.ph==="ask"){if(id==="time")return tup(g);const m=/^a:(\d+):(\d+)$/.exec(id);if(m)return accuse(g,+m[1],+m[2]);const k=/^g:(\d+):(\d+)$/.exec(id);return k?guess(g,+k[1],+k[2]):false}
 if(g.ph==="acc"){if(id!=="y"&&id!=="n")return false;g.turn++;P.a=id;g.qi++;if(id==="n"){if(!quiet)L(g,"✋ "+P.name+" disagrees. The clock starts again.",p);g.acc=null;start(g,g.left);return true}if(g.qi>=g.q.length){const a=g.acc;endR(g,spy(g,a.t)?"team":"spy","acc",a.t,a.by,quiet)}return true}
 if(g.ph==="fin"){if(!d.opts.includes(id))return false;g.turn++;P.a=+id.slice(2);g.qi++;if(g.qi>=g.q.length){const c=g.P.map(()=>0);g.P.forEach(x=>c[x.a]++);const mx=Math.max(...c),top=c.map((x,i)=>x===mx?i:-1).filter(i=>i>=0);if(top.length>1)endR(g,"spy","time",null,null,quiet);else endR(g,spy(g,top[0])?"team":"spy",spy(g,top[0])?"fin":"acc",top[0],null,quiet)}return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.rn>=g.o.rounds)finish(g,quiet,null,TT);else round(g);return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;const pk=a=>a[Math.floor(rnd(g)*a.length)],p=d.who;if(d.kind==="rev")return"next";if(d.kind==="seen")return"ok";
 if(d.kind==="ask"){if(WEB)return"";const r=rnd(g);if(r<.2)return"g:"+g.sp[0]+":"+pk(g.pool);const a=all(g).filter(i=>!g.P[i].ac);if(!a.length||r<.35)return"time";const b=pk(a);return"a:"+b+":"+pk(all(g).filter(i=>i!==b))}
 if(d.kind==="acc")return spy(g,p)?(spy(g,g.acc.t)?"n":"y"):rnd(g)<(spy(g,g.acc.t)?.8:.5)?"y":"n";if(!spy(g,p)&&rnd(g)<.35)return"v:"+g.sp[0];return pk(d.opts)}
function coach(g){const d=dec(g);const X={seen:["ok","Check your card",["Hold the card to peek. Keep a straight face."]],ask:[null,"Ask something only an insider would get",["Too obvious and the spy learns the place."]],acc:[null,"Only say yes if you're sure",["If you're wrong, the spy scores 4."]],fin:[null,"Who dodged the questions?",["Think about the vaguest answers."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,accuse,guess,tup,spy};

if(typeof module!=="undefined")module.exports=API;else root.SP=API})(this);
