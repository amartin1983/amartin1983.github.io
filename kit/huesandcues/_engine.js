(function(root){"use strict";
/* Hues and Cues — everyone's phone + TV version (Dec 24, 2026). Our own code. */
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
const DEF={turns:1,sim:0,kids:0};const TT="Hues and Cues";
const dim=g=>g.o.kids?[8,15]:[16,30];
const NOUNS=[["Chile Pepper","Fire Truck","Salsa Roja","Valentine"],["Tangerine","Pumpkin Spice","Cheese Puff","Desert Sunset"],["Banana Pudding","Mustard","Lemon Drop","Elote"],["Avocado","Pickle Jar","Tennis Ball","Nopal"],["Lucky Clover","Salsa Verde","Golf Course","Agua de Limón"],["Mint Chip","Jade Garden","Pool Noodle","Sea Glass"],["Lake Tahoe","Ice Pop","Mermaid Tail","Glacier"],["Swimming Pool","Robin's Egg","Raindrop","Denim Jacket"],["Blueberry","Ocean Floor","Blue Raspberry","Galaxy"],["Grape Soda","Eggplant","Lavender Field","Royal Robe"],["Bubblegum","Piñata","Dragon Fruit","Flamingo"],["Watermelon","Raspberry","Fresa Agua Fresca","Concha"]];
const sec=(g,c)=>Math.floor((((c*(360/dim(g)[1])+355)%360+15)%360)/30)%12;
function pname(g,t){const f=t.r/(dim(g)[0]-1),l=NOUNS[sec(g,t.c)],pre=f<.12?"Whisper of":f<.3?"Pale":f<.45?"Soft":f<.6?"Bright":f<.75?"Bold":f<.9?"Deep":"Midnight";return pre+" "+l[(t.r*3+t.c)%4]}
const dist=(a,b)=>Math.max(Math.abs(a.r-b.r),Math.abs(a.c-b.c)),pf=d=>d===0?3:d===1?2:d===2?1:0;
function deal(g){const [R,C]=dim(g),q=C/4;g.cd=[0,1,2,3].map(i=>({r:Math.floor(rnd(g)*R),c:Math.floor(q*i)+Math.floor(rnd(g)*(Math.floor(q*(i+1))-Math.floor(q*i)))}));g.pk=null}
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o);g.cg=Math.floor(rnd(g)*g.n)-1;g.tot=g.n*o.turns;g.P.forEach(P=>{P.ex=0;P.cu=0;P.zz=0});L(g,"🎨 Hues and Cues! Everyone gives clues "+(o.turns>1?o.turns+" times.":"once."));round(g);return g}
function round(g){g.rn++;g.cg=(g.cg+1)%g.n;deal(g);g.c1="";g.c2="";g.cn=[];g.res=null;g.ph="cue";g.q=[];g.qi=0;L(g,"🤫 "+g.P[g.cg].name+" is the Cue Giver.")}
const ord=g=>Array.from({length:g.n-1},(_,k)=>(g.cg+1+k)%g.n);
function place(g,k){g.k=k;g.ph=g.o.sim?"all":"place";g.bz++;g.q=k===1?ord(g):ord(g).reverse();g.qi=0}
const taken=(g,r,c)=>!g.o.sim&&g.cn.some(x=>x.r===r&&x.c===c);
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="cue")return{who:g.cg,kind:"cue",opts:["k","new"]};if(g.ph==="cue2")return{who:g.cg,kind:"cue2",opts:["c","c2"]};if(g.ph==="place"||g.ph==="all")return{who:g.q[g.qi],kind:"place",opts:["p","p2"]};return nxt(g)}
const cl=t=>String(t||"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,30);
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);const[R,C]=dim(g);
 if(g.ph==="cue"){if(id==="new"){g.turn++;deal(g);return true}const m=/^k:([0-3]):(.+)$/.exec(id),t=m&&cl(m[2]);if(!t)return false;g.turn++;g.pk=+m[1];g.c1=t;if(!quiet)L(g,"💬 "+P.name+": "+(t==="🗣️"?"gave a clue out loud":t),p);place(g,1);return true}
 if(g.ph==="cue2"){const t=id.slice(0,2)==="c:"&&cl(id.slice(2));if(!t)return false;g.turn++;g.c2=t;if(!quiet)L(g,"💬 "+P.name+": "+(t==="🗣️"?"gave a clue out loud":t),p);place(g,2);return true}
 if(d.kind==="place"){const m=/^p:(\d+):(\d+)$/.exec(id);if(!m)return false;const r=+m[1],c=+m[2];if(r>=R||c>=C||taken(g,r,c))return false;g.turn++;g.cn.push({p,r,c,k:g.k});if(!quiet)L(g,"📍 "+P.name+" placed a cone.",p);g.qi++;if(g.qi>=g.q.length){g.q=[];g.qi=0;if(g.k===1)g.ph="cue2";else score(g,quiet)}return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.rn>=g.tot)finish(g,quiet,null,TT);else round(g);return true}return false}
function score(g,quiet){const t=g.cd[g.pk],gain=g.P.map(()=>0);let cu=0;g.cn.forEach(x=>{const e=dist(x,t),s=pf(e);x.s=s;gain[x.p]+=s;if(s===3)g.P[x.p].ex++;if(!s)g.P[x.p].zz++;if(e<=1)cu++});gain[g.cg]+=cu;g.P[g.cg].cu+=cu;g.P.forEach((P,i)=>P.sc+=gain[i]);g.res={t,gain,cu,nm:pname(g,t)};g.hist.push({cg:g.cg,t,c1:g.c1,c2:g.c2,cu,nm:g.res.nm});g.ph="rev";if(!quiet)L(g,"🎯 It was "+"ABCDEFGHIJKLMNOP"[t.r]+(t.c+1)+". "+g.P[g.cg].name+" got "+cu+" for the clues.")}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";if(d.kind==="cue"){const i=Math.floor(rnd(g)*4),w=pname(g,g.cd[i]).split(" ");return"k:"+i+":"+w[w.length-1]}if(d.kind==="cue2"){const w=pname(g,g.cd[g.pk]).split(" ");return"c:"+w[0]+" "+w[w.length-1]}
 const[R,C]=dim(g),t=g.cd[g.pk],s=(g.k===1?(lvl?7:9):(lvl?3:5))*(g.o.kids?.5:1);for(let k=0;k<400;k++){const r=Math.round(t.r+(rnd(g)+rnd(g)-1)*s),c=Math.round(t.c+(rnd(g)+rnd(g)-1)*s);if(r>=0&&c>=0&&r<R&&c<C&&!taken(g,r,c))return"p:"+r+":"+c}for(let r=0;r<R;r++)for(let c=0;c<C;c++)if(!taken(g,r,c))return"p:"+r+":"+c}
function coach(g){const d=dec(g);const X={cue:[null,"Think of a thing, not a color",["Pick something everybody pictures in the same shade.","You score for every cone in the 3 by 3 frame."]],cue2:[null,"Correct them",["Look where the cones went. Say lighter, darker, or a better example."]],place:[null,g.k===2?"Use the second clue":"Get close first",["Being one square off is still worth 2.","Cones already down show how others heard the clue."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,dim,pname,dist,pf,taken};

if(typeof module!=="undefined")module.exports=API;else root.HC=API})(this);
