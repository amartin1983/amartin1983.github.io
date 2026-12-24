(function(root){"use strict";
/* Avalon — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={roles:"rec",lady:"rec"};const TT="Avalon";
const EV={5:2,6:2,7:3,8:3,9:3,10:4},SZ={5:[2,3,2,3,3],6:[2,3,4,3,4],7:[2,3,3,4,4],8:[3,4,4,5,5],9:[3,4,4,5,5],10:[3,4,4,5,5]};
const REC={5:["merlin","percival","morgana"],6:["merlin","percival","morgana"],7:["merlin","percival","morgana","mordred"],8:["merlin","percival","morgana","mordred"],9:["merlin","percival","morgana","mordred"],10:["merlin","percival","morgana","mordred","oberon"]};
const BAD=["assassin","morgana","mordred","oberon","minion"];
const R={merlin:["Merlin","🧙"],percival:["Percival","🛡️"],servant:["Loyal Servant of Arthur","⚔️"],assassin:["Assassin","🗡️"],morgana:["Morgana","🔮"],mordred:["Mordred","🐉"],oberon:["Oberon","🌑"],minion:["Minion of Mordred","💀"]};
const evil=(g,i)=>BAD.includes(g.P[i].role),has=(g,r)=>g.P.some(P=>P.role===r),all=g=>g.P.map((P,i)=>i);
const size=g=>SZ[g.n][g.rnd],need=(g,r)=>g.n>=7&&(r==null?g.rnd:r)===3?2:1;
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),n=g.n,sp=o.roles==="none"?[]:o.roles==="basic"?["merlin"]:REC[n];
 const gd=[],bd=[];if(sp.includes("merlin")){gd.push("merlin");bd.push("assassin")}if(sp.includes("percival"))gd.push("percival");["morgana","mordred","oberon"].forEach(r=>{if(sp.includes(r)&&bd.length<EV[n])bd.push(r)});while(bd.length<EV[n])bd.push("minion");while(gd.length<n-EV[n])gd.push("servant");
 const rs=shuf(g,gd.concat(bd));g.P.forEach((P,i)=>{P.role=rs[i];P.seen=0});g.lead=Math.floor(rnd(g)*n);g.rnd=0;g.track=0;g.qs=[];g.team=[];g.lady=(o.lady==="on"||(o.lady==="rec"&&n>=8))?{h:(g.lead-1+n)%n,used:[(g.lead-1+n)%n],pick:null}:null;
 g.ph="seen";g.bz=1;g.q=all(g);g.qi=0;L(g,"⚜️ Avalon. "+n+" players, "+EV[n]+" of them evil. Look at your secret role.");return g}
function propose(g,quiet){g.ph="propose";g.team=[];g.q=[];g.qi=0;g.P.forEach(P=>{P.a=null});if(!quiet)L(g,"👑 "+g.P[g.lead].name+" leads. Pick "+size(g)+" knights."+(need(g)>1?" This quest needs two Fails to fail.":""))}
const nx=g=>{g.lead=(g.lead+1)%g.n};
function endG(g,w,why,quiet){g.ph="over";g.win=w;g.why=why;const W=all(g).filter(i=>evil(g,i)===(w==="evil"));g.P.forEach((P,i)=>{P.sc=W.includes(i)?1:0});g.q=[];g.final={winner:W[0],winners:W,sc:g.P.map(P=>P.sc)};if(!quiet)L(g,(w==="good"?"🏆 ":"💀 ")+why)}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const h=g.q[g.qi];if(g.ph==="seen")return{who:h,kind:"seen",opts:["ok","ok2"]};if(g.ph==="propose")return{who:g.lead,kind:"propose",opts:["t","t2"]};if(g.ph==="vote")return{who:h,kind:"vote",opts:["v:1","v:0"]};
 if(g.ph==="quest")return{who:h,kind:"quest",opts:evil(g,h)?["c:S","c:F"]:["c:S","c:S2"]};if(g.ph==="lady")return g.lady.pick==null?{who:g.lady.h,kind:"lady",opts:all(g).filter(i=>!g.lady.used.includes(i)).map(i=>"l:"+i).concat("")}:{who:g.lady.h,kind:"ladyok",opts:["ok","ok2"]};
 if(g.ph==="stab")return{who:g.P.findIndex(P=>P.role==="assassin"),kind:"stab",opts:all(g).filter(i=>!evil(g,i)).map(i=>"x:"+i)};return nxt(g)}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="seen"){if(id!=="ok")return false;g.turn++;P.seen=1;g.qi++;if(g.qi>=g.q.length)propose(g,quiet);return true}
 if(g.ph==="propose"){const m=/^t:([\d,]+)$/.exec(id);if(!m)return false;const t=[...new Set(m[1].split(",").map(Number))];if(t.length!==size(g)||t.some(i=>!(i>=0&&i<g.n)))return false;g.turn++;g.team=t.sort((a,b)=>a-b);g.ph="vote";g.bz++;g.q=all(g);g.qi=0;if(!quiet)L(g,"🛡️ "+P.name+" picks "+g.team.map(i=>g.P[i].name).join(", ")+". Vote!",p);return true}
 if(g.ph==="vote"){if(id!=="v:1"&&id!=="v:0")return false;g.turn++;P.a=+id[2];g.qi++;if(g.qi>=g.q.length){const y=g.P.filter(P=>P.a===1).length;g.ok=y>g.n/2?1:0;g.hist.push({r:g.rnd,l:g.lead,t:g.team.slice(),v:g.P.map(P=>P.a),ok:g.ok});g.track=g.ok?0:g.track+1;g.ph="votes";g.q=[];g.qi=0;if(!quiet)L(g,g.ok?"✔ Approved, "+y+" to "+(g.n-y)+".":"✗ Rejected, "+(g.n-y)+" to "+y+".")}return true}
 if(g.ph==="votes"){if(id!=="next")return false;g.turn++;if(g.ok){g.ph="quest";g.bz++;g.q=g.team.slice();g.qi=0;g.P.forEach(P=>P.c=null)}else if(g.track>=5)endG(g,"evil","Five teams in a row were rejected. Evil wins!",quiet);else{nx(g);propose(g,quiet)}return true}
 if(g.ph==="quest"){if(id!=="c:S"&&!(id==="c:F"&&evil(g,p)))return false;g.turn++;P.c=id[2];g.qi++;if(g.qi>=g.q.length){const f=g.team.filter(i=>g.P[i].c==="F").length,okk=f<need(g);g.qs.push({ok:okk?1:0,f,t:g.team.slice(),by:g.team.map(i=>g.P[i].c),cards:shuf(g,g.team.map(i=>g.P[i].c))});g.ph="qrev";g.q=[];g.qi=0;if(!quiet)L(g,okk?"🏆 The quest succeeds!"+(f?" Even with "+f+" Fail.":""):"💀 The quest fails, with "+f+" Fail"+(f>1?"s":"")+".")}return true}
 if(g.ph==="qrev"){if(id!=="next")return false;g.turn++;const w=g.qs.filter(x=>x.ok).length,l=g.qs.length-w;if(l>=3)endG(g,"evil","Three quests failed. Evil wins!",quiet);else if(w>=3){if(has(g,"merlin")){g.ph="stab";if(!quiet)L(g,"🗡️ Good won three quests. Evil, reveal yourselves! Assassin, who is Merlin?")}else endG(g,"good","Three quests succeeded. Good wins!",quiet)}
  else{g.rnd++;if(g.lady&&g.qs.length>=2&&g.lady.used.length<g.n){g.ph="lady";g.lady.pick=null}else{nx(g);propose(g,quiet)}}return true}
 if(g.ph==="lady"){if(g.lady.pick==null){const m=/^l:(\d+)$/.exec(id);if(!m||g.lady.used.includes(+m[1])||+m[1]>=g.n)return false;g.turn++;g.lady.pick=+m[1];if(!quiet)L(g,"🌊 "+P.name+" checks "+g.P[+m[1]].name+" with the Lady of the Lake.",p);return true}if(id!=="ok")return false;g.turn++;g.lady.h=g.lady.pick;g.lady.used.push(g.lady.pick);g.lady.pick=null;nx(g);propose(g,quiet);return true}
 if(g.ph==="stab"){if(!d.opts.includes(id))return false;g.turn++;const t=+id.slice(2);g.kill=t;if(g.P[t].role==="merlin")endG(g,"evil","The Assassin found Merlin! It was "+g.P[t].name+". Evil steals the win!",quiet);else endG(g,"good",g.P[t].name+" was not Merlin. Good wins!",quiet);return true}return false}
/* what each role is told */
const nms=(g,a)=>a.map(i=>g.P[i].name).sort().join(" and ");
function knows(g,i){const r=g.P[i].role,o=f=>all(g).filter(j=>j!==i&&f(g.P[j].role)),L=[];
 if(r==="merlin"){const e=o(x=>BAD.includes(x)&&x!=="mordred");L.push("👁️ Evil: "+(e.length?e.map(j=>g.P[j].name).sort().join(", "):"nobody you can see"));if(has(g,"mordred"))L.push("🫥 Mordred is hiding from you.")}
 else if(r==="percival"){const m=o(x=>x==="merlin"||x==="morgana");L.push(m.length===2?"✨ Merlin is "+nms(g,m).replace(" and "," or ")+".":m.length?"✨ Merlin is "+nms(g,m)+".":"There's no Merlin this game.")}
 else if(BAD.includes(r)&&r!=="oberon"){const e=o(x=>BAD.includes(x)&&x!=="oberon");L.push("🤝 Your fellow evil: "+(e.length?nms(g,e):"none"));if(has(g,"oberon"))L.push("🌑 Oberon is evil too, but hidden from you.")}
 else if(r==="oberon")L.push("🌑 You work alone. Nobody evil knows you.");else L.push("🔎 You know nothing. Trust carefully.");return L}
const DESC={merlin:"You're good and you can see evil. Hint, but stay hidden: the Assassin gets one guess at you.",percival:"You're good. Protect Merlin, even by drawing suspicion your way.",servant:"You're good. Watch the votes and the quests to find evil.",assassin:"You're evil. If good wins three quests, you get one guess at Merlin.",morgana:"You're evil. To Percival you look exactly like Merlin.",mordred:"You're evil, and Merlin can't see you.",oberon:"You're evil, but on your own.",minion:"You're evil. Get onto teams and make quests fail without getting caught."};
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";const p=d.who,ev=evil(g,p),r=g.P[p].role;const sus=i=>g.qs.reduce((s,q)=>s+(!q.ok&&q.t.includes(i)?2/q.t.length:0),0)+(ev||!evil(g,i)?0:(r==="merlin"&&g.P[i].role!=="mordred")?1.1:lvl?.62:.3);
 if(d.kind==="seen"||d.kind==="ladyok")return"ok";
 if(d.kind==="propose"){const a=shuf(g,all(g)).sort((x,y)=>ev?0:sus(x)-sus(y));const t=[p];if(ev&&need(g)>1){const e=a.find(i=>i!==p&&evil(g,i));if(e!=null)t.push(e)}a.forEach(i=>{if(t.length<size(g)&&!t.includes(i)&&!(ev&&evil(g,i)&&need(g)<2))t.push(i)});a.forEach(i=>{if(t.length<size(g)&&!t.includes(i))t.push(i)});return"t:"+t.join(",")}
 if(d.kind==="vote"){if(g.track>=4)return ev?"v:0":"v:1";if(p===g.lead)return"v:1";if(ev)return g.team.some(i=>evil(g,i))?"v:1":rnd(g)<.35?"v:1":"v:0";const s=g.team.reduce((x,i)=>x+sus(i),0);return rnd(g)<Math.max(.05,.86-s*.62)?"v:1":"v:0"}
 if(d.kind==="quest"){if(!ev||!g.P[p].bot)return"c:S";const l=g.qs.filter(x=>!x.ok).length,w=g.qs.length-l;return l===2||w===2||rnd(g)<(g.rnd===0?.45:.8)?"c:F":"c:S"}
 if(d.kind==="lady"||d.kind==="stab"){const o=d.opts.filter(Boolean);return o[Math.floor(rnd(g)*o.length)]}return d.opts[0]}
function coach(g){const d=dec(g);const T={seen:["ok","Learn your role",["Hold the card to peek. Keep your face straight."]],propose:[null,"Put yourself on the team",["You know you can trust you.","Leave off anyone who was on a failed quest."]],vote:[null,"When unsure, vote no early",["Rejecting costs little until the fifth try. Votes also show who trusts whom."]],quest:[null,"Good always plays Success",["Only evil can play Fail."]],lady:[null,"Check someone you can't read",["You'll learn their side. You can say anything about it afterward."]],ladyok:["ok","Remember it",["You may tell the truth or lie."]],stab:[null,"Who knew too much?",["Think about who avoided evil teams without a good reason."]]};const t=T[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,R,DESC,knows,evil,size,need,SZ,EV};

if(typeof module!=="undefined")module.exports=API;else root.AV=API})(this);
