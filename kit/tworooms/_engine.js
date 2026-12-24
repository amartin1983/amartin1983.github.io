(function(root){"use strict";
/* Two Rooms and a Boom — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={set:"intro",len:3,bury:0,off:["spies","coy","shy","neg","para","agent","angel","demon","clown","mime","intRiv","survVic","romjul","hotp","mi6"]};const TT="Two Rooms and a Boom",RT=typeof window!=="undefined"?window:root,WEB=typeof document!=="undefined",CD=()=>RT.TR_C;
const all=g=>g.P.map((P,i)=>i),inR=(g,r)=>all(g).filter(i=>g.P[i].rm===r),who=(g,c)=>g.P.findIndex(P=>P.c===c);
const packs=o=>o.set==="mine"?RT.TR_P.map(p=>p.k).filter(k=>!(o.off||[]).includes(k)):(RT.TR_S[o.set]||[]).slice();
/* the deck: President, Bomber, the chosen characters, then plain Red and Blue in pairs, plus a Gambler if it's odd */
function deck(g,n,pk,bury){for(;;){const d=["pres","bomb"];pk.forEach(k=>RT.TR_P.find(p=>p.k===k).ids.forEach(i=>d.push(i)));if(bury){d.push("dau","mart");if(d.includes("doc"))d.push("nurse","tink")}let r=n+(bury?1:0)-d.length;if(r<0&&pk.length){pk.pop();continue}if(r<0)return deck(g,n,pk,0);if(r%2){d.push("gamb");r--}for(let i=0;i<r/2;i++)d.push("blue","red");return d}}
function hos(n){return n>=22?[3,2,1]:n>=11?[2,1,1]:[1,1,1]}
function rounds(n,len){const h=hos(n);return len>3?[[5,h[0]],[4,h[0]],[3,h[0]],[2,h[1]],[1,h[2]]]:[[3,h[0]],[2,h[1]],[1,h[2]]]}
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),n=g.n;let pk=packs(o),bury=!!+o.bury,d=deck(g,n,pk,bury);g.pk=pk;g.bur=null;if(d.length>n){const ok=shuf(g,d.map((c,i)=>["blue","red","gamb"].includes(c)?i:-1).filter(i=>i>=0));const i=ok.length?ok[0]:d.indexOf("dau");g.bur=d.splice(i,1)[0]}
 shuf(g,d);const rm=shuf(g,all(g));g.P.forEach((P,i)=>{P.c=d[i];P.used=0;P.an=null});rm.forEach((p,i)=>g.P[p].rm=i<Math.ceil(n/2)?0:1);g.R=rounds(n,+o.len);g.r=0;g.ld=[-1,-1];g.mvd=[];g.pk2=[null,null];g.end=0;g.gam=null;g.ans={};g.ph="seen";g.bz++;g.q=all(g);g.qi=0;L(g,"💣 Two Rooms and a Boom! Everyone, check your card.");return g}
const need=(g,r)=>Math.min(g.R[g.r][1],Math.max(0,inR(g,r).length-1));
/* who the VIPs are, counting backups for a buried card */
function vip(g){const f=(a,b)=>{const i=who(g,a);return i>=0?i:b?who(g,b):-1};return{P:f("pres","dau"),B:f("bomb","mart"),D:f("doc","nurse"),E:f("eng","tink")}}
function asks(g){const v=vip(g),q=[],m=who(g,"mi6");if(v.D>=0&&v.P>=0)q.push({k:"doc",p:v.P,t:"Did you card share with the "+CD()[g.P[v.D].c].n+"?"});if(v.E>=0&&v.B>=0)q.push({k:"eng",p:v.B,t:"Did you card share with the "+CD()[g.P[v.E].c].n+"?"});if(m>=0)q.push({k:"mi6",p:m,t:"Did you card share with both the President and the Bomber?"});return q}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};const p=g.q[g.qi];if(g.ph==="seen")return{who:p,kind:"seen",opts:["ok","ok2"]};if(g.ph==="go")return{who:firstHuman(g),kind:"go",free:1,opts:["st","L"]};if(g.ph==="talk")return{who:firstHuman(g),kind:"talk",free:1,opts:["L","time"]};if(g.ph==="pick")return{who:p,kind:"pick",opts:["h","h2"]};if(g.ph==="gam")return{who:p,kind:"gam",opts:["r","b","n"]};return{who:p,kind:"ask",opts:["y","n"]}}
/* any player, any time */
function lead(g,p){if((g.ph!=="go"&&g.ph!=="talk")||!g.P[p]||g.ld[g.P[p].rm]===p)return false;g.turn++;g.ld[g.P[p].rm]=p;L(g,"👑 "+g.P[p].name+" leads Room "+(g.P[p].rm+1)+".");return true}
function start(g){if(g.ph!=="go")return false;g.turn++;g.ph="talk";g.end=Date.now()+(+g.o.tt||g.R[g.r][0]*60)*1000;g.mvd=[];g.bz++;L(g,"⏱️ Round "+(g.r+1)+". "+g.R[g.r][0]+" minute"+(g.R[g.r][0]>1?"s":"")+".");return true}
function tup(g){if(g.ph!=="talk"||(WEB&&Date.now()<g.end-300))return false;g.turn++;g.end=0;[0,1].forEach(r=>{const a=inR(g,r);if(!a.includes(g.ld[r])){g.ld[r]=a[Math.floor(rnd(g)*a.length)];L(g,"👑 Room "+(r+1)+" had no leader, so it's "+g.P[g.ld[r]].name+".")}});g.pk2=[null,null];g.ph="pick";g.bz++;g.q=g.ld.slice();g.qi=0;L(g,"⏰ Time's up! The leaders pick hostages.");return true}
function trade(g,p,t){if((g.ph!=="talk"&&g.ph!=="go")||!g.P[p]||!g.P[t]||p===t||g.P[p].c!=="hotp"||g.P[p].rm!==g.P[t].rm)return false;g.turn++;g.P[p].c=g.P[t].c;g.P[t].c="hotp";g.P[p].nw=g.turn;g.P[t].nw=g.turn;return true}
function para(g,p){if(!g.P[p]||g.P[p].used)return false;g.turn++;g.P[p].used=1;return true}
function ending(g){if(who(g,"gamb")>=0&&!g.gam){g.ph="gam";g.bz++;g.q=[who(g,"gamb")];g.qi=0;return}const a=asks(g);if(a.length&&!g.askd){g.askd=1;g.ph="ask";g.bz++;g.q=a.map(x=>x.p);g.qi=0;return}
 const v=vip(g),rm=i=>i<0?-1:g.P[i].rm,same=v.P>=0&&v.B>=0&&rm(v.P)===rm(v.B),ill=v.D>=0&&g.ans.doc===0,dud=v.E>=0&&g.ans.eng===0,dead=v.P>=0&&(ill||(same&&!dud)),w=dead?"r":"b";
 g.w=w;g.boom=same&&!dud?1:0;g.why=ill&&!g.boom?"The President never card shared with the "+CD()[g.P[v.D].c].n+", and didn't make it.":g.boom?"The Bomber was in the President's room.":same?"They shared a room, but the Bomber never card shared with the "+CD()[g.P[v.E].c].n+", so the bomb fizzled.":"The President got away from the Bomber.";
 g.P.forEach((P,i)=>{const c=P.c,t=CD()[c].t;let y=false;if(t!=="g")y=t===w;else if(c==="gamb")y=g.gam===w;else if(c==="intern")y=P.rm===rm(v.P);else if(c==="rival")y=P.rm!==rm(v.P);else if(c==="surv")y=P.rm!==rm(v.B);else if(c==="vict")y=P.rm===rm(v.B);else if(c==="romeo"||c==="juliet"){const x=who(g,c==="romeo"?"juliet":"romeo");y=x>=0&&g.P[x].rm===P.rm&&rm(v.B)===P.rm}else if(c==="mi6")y=g.ans.mi6===1;P.sc=y?1:0});
 const W=all(g).filter(i=>g.P[i].sc);g.ph="over";g.q=[];g.final={winner:W[0],winners:W,sc:g.P.map(P=>P.sc)};L(g,(g.boom?"💥 BOOM! ":"")+(w==="r"?"🔴 Red Team wins!":"🔵 Blue Team wins!")+" "+g.why)}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="seen"){if(id!=="ok")return false;g.turn++;g.qi++;if(g.qi>=g.q.length){g.ph="go";g.bz++;g.q=[];g.qi=0;L(g,"🚪 Everyone, go to your room.")}return true}
 if(g.ph==="go"||g.ph==="talk"){if(id==="st")return start(g);if(id==="time")return tup(g);const m=/^L:(\d+)$/.exec(id);if(m)return lead(g,+m[1]);const x=/^x:(\d+):(\d+)$/.exec(id);return x?trade(g,+x[1],+x[2]):false}
 if(g.ph==="pick"){const r=P.rm,a=id.slice(0,2)==="h:"?id.slice(2).split(".").filter(Boolean).map(Number):[];if(a.length!==need(g,r)||new Set(a).size!==a.length||a.some(i=>i===p||!g.P[i]||g.P[i].rm!==r))return false;g.turn++;g.pk2[r]=a;if(!quiet)L(g,"👑 "+P.name+" picked.",p);g.qi++;
  if(g.qi>=g.q.length){g.mvd=g.pk2[0].concat(g.pk2[1]);g.mvd.forEach(i=>{g.P[i].rm=1-g.P[i].rm});L(g,"🚶 "+g.mvd.map(i=>g.P[i].name+" to Room "+(g.P[i].rm+1)).join(", ")+".");if(g.r+1<g.R.length){g.r++;g.ph="go";g.bz++;g.q=[];g.qi=0}else{g.last=1;ending(g)}}return true}
 if(g.ph==="gam"){if(!d.opts.includes(id))return false;g.turn++;g.gam=id;ending(g);return true}
 if(g.ph==="ask"){if(id!=="y"&&id!=="n")return false;const k=asks(g).find(x=>x.p===p&&g.ans[x.k]==null);if(k)g.ans[k.k]=id==="y"?1:0;g.turn++;g.qi++;if(g.qi>=g.q.length)ending(g);return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;const pk=a=>a[Math.floor(rnd(g)*a.length)];if(d.kind==="seen")return"ok";if(d.kind==="go")return"st";if(d.kind==="talk"){if(WEB)return"";const f=all(g).filter(i=>g.ld[g.P[i].rm]!==i),h=who(g,"hotp");if(h>=0&&rnd(g)<.2){const o=inR(g,g.P[h].rm).filter(i=>i!==h);if(o.length)return"x:"+h+":"+pk(o)}return rnd(g)<.5?"L:"+pk(f):"time"}
 if(d.kind==="pick"){const r=g.P[d.who].rm;return"h:"+shuf(g,inR(g,r).filter(i=>i!==d.who)).slice(0,need(g,r)).join(".")}if(d.kind==="gam")return pk(["r","b"]);return rnd(g)<.75?"y":"n"}
function coach(g){const d=dec(g);const X={seen:["ok","Check your card",["Then act like nothing happened."]],go:[null,"Find a leader you trust",["The leader decides who gets sent away."]],talk:[null,"Share with someone early",["A color share is safer than a card share.","Your team has to find its VIP before the last swap."]],pick:[null,"Send someone useful",["A teammate in the other room can find out who's there."]],gam:[null,"Go with what you heard",["Who looked too relaxed?"]]};const t=X[d.kind]||[null,"Answer honestly",["It decides who wins."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,inR,need,lead,start,tup,trade,para,asks,packs};

if(typeof module!=="undefined")module.exports=API;else root.TR=API})(this);
