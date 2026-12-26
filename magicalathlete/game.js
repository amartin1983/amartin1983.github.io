/* Magical Athlete: the four races around the race engine. Recruiting, picking, points, computer players, the coach and all the wording. (Dec 26, 2026) */
(function(root){"use strict";
var E=root.MAE||require("./engine.js"),RX=E.RX;
function rnd(g){var t=(g.rs=(g.rs+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
function shuffle(g,a){for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd(g)*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function L(g,t,p){g.log.push(p==null?{t:t}:{t:t,p:p})}
function fair(g){return g.o.powers!=="box"}
function text(g,id){return fair(g)?RX[id].tb:RX[id].t}
function newGame(cfg){var o=Object.assign({draft:"draft",order:"alt",powers:"fair"},cfg.opts||{});
 var P=cfg.players.slice(0,6).map(function(p){return{name:p.name,bot:p.bot|0,coach:!!p.coach,id:p.id||null,team:[],used:[],pts:0,stars:0,wins:0}}),n=P.length;
 var g={v:2,rs:(cfg.seed>>>0)||((Math.random()*2147483648)|0),o:o,P:P,n:n,np:n===2?2:1,log:[],turn:0,race:0,ph:"draft",pool:[],dq:[],bag:[],pq:[],picks:[],res:[],winners:[],supply:E.BRONZE,rc:null,track:trackFor(o,0)};
 g.bag=shuffle(g,E.IDS.slice());g.startP=Math.floor(rnd(g)*n);
 if(o.draft==="random"){P.forEach(function(Q){for(var k=0;k<4*g.np;k++)Q.team.push(g.bag.pop())});L(g,"Teams are dealt at random.");startPick(g)}
 else{L(g,"Recruit your team: "+4*g.np+" racers each. "+P[g.startP].name+" picks first.");dealDraft(g,0)}
 return g}
function trackFor(o,r){return o.order==="mild"?"mild":o.order==="wild"?"wild":r%2?"wild":"mild"}
/* two snake drafts; the second one starts with the next player */
function dealDraft(g,round){var n=g.n,per=n===2?8:2*n,base=[],k;g.pool=[];for(k=0;k<per;k++)g.pool.push(g.bag.pop());for(k=0;k<n;k++)base.push((g.startP+round+k)%n);var sn=base.concat(base.slice().reverse());g.dq=[];while(g.dq.length<per)g.dq=g.dq.concat(sn);g.dq=g.dq.slice(0,per);g.round=round}
/* whoever is ahead shows a racer first, so picking on one shared screen stays fair */
function startPick(g){g.ph="pick";g.rc=null;g.track=trackFor(g.o,g.race);g.picks=g.P.map(function(){return[]});var ord=g.P.map(function(_,i){return i}).sort(function(a,b){return total(g,b)-total(g,a)||((a-g.startP+g.n)%g.n)-((b-g.startP+g.n)%g.n)});g.pq=[];for(var s=0;s<g.np;s++)g.pq=g.pq.concat(ord);L(g,"Race "+(g.race+1)+" of 4 on the "+E.TRACKS[g.track].n+".")}
function total(g,p){return g.P[p].pts+g.P[p].stars}
function startRace(g){var ids=[],ow=[];for(var s=0;s<g.np;s++)for(var k=0;k<g.n;k++){var p=(g.startP+k)%g.n;ids.push(g.picks[p][s]);ow.push(p)}
 g.rc={r:g.race,seed:(rnd(g)*4294967296)|0,ids:ids,ow:ow,ans:[],track:g.track,win:g.winners.slice(),deck:g.bag.slice(),bank:g.P.map(function(_,i){return total(g,i)}),sup:g.supply,fair:fair(g)};
 g.ph="race";L(g,"And they're off: "+ids.map(function(id,i){return RX[id].n+" ("+g.P[ow[i]].name+")"}).join(", ")+".");advance(g)}
/* the race as it stands: replayed from its seed and the answers so far */
var CK="",CR=null;
function race(g){var c=g.rc;if(!c)return null;var k=c.seed+"|"+c.r+"|"+c.ids.join()+"|"+c.ans.join();if(k===CK)return CR;
 var R=new E.Race({racers:c.ids,players:c.ow,track:c.track,seed:c.seed,ans:c.ans.slice(),winners:c.win,deck:c.deck,bank:c.bank,supply:c.sup,fair:c.fair}).run();CK=k;CR=R;return R}
function advance(g){var R;for(;;){R=race(g);if(R.need&&R.need.o.length===1&&R.need.k!=="roll"){g.rc.ans.push(R.need.o[0]);continue}break}g.turn=R.evs.length;if(!R.need)endRace(g,R)}
function endRace(g,R){var G0=E.GOLD[g.race],S0=E.SILVER[g.race],gain=g.P.map(function(){return{m:0,s:0}});
 R.fins.forEach(function(r,i){gain[r.player].m+=i?S0:G0});R.racers.forEach(function(r){gain[r.player].s+=r.br});gain.forEach(function(x,p){g.P[p].pts+=x.m;g.P[p].stars+=x.s});
 g.supply=R.supply;g.bag=R.deck.slice();var w=R.racers.filter(function(r){return r.place===1})[0];if(w){g.winners.push(w.id);g.P[w.player].wins++;L(g,RX[w.id].n+" wins race "+(g.race+1)+" for "+g.P[w.player].name+".",w.player)}
 var fin=R.fins.map(function(r){return{id:r.id,p:r.player}});if(fin[1]&&fin[1].p!==(fin[0]||{}).p)L(g,RX[fin[1].id].n+" is second.",fin[1].p);if(!w)L(g,"Nobody can finish this race, so it ends here.");
 g.res.push({track:g.track,fin:fin,gain:gain});
 var out=R.racers.filter(function(r){return r.out!==null}).sort(function(a,b){return a.out-b.out})[0],back=R.racers.filter(function(r){return r.place===null}).sort(function(a,b){return a.pos-b.pos})[0];g.startP=(out||back||R.racers[0]).player;
 g.race++;if(g.race>=4){g.ph="over";var mx=Math.max.apply(null,g.P.map(function(_,p){return total(g,p)}));g.final={winners:g.P.map(function(_,p){return p}).filter(function(p){return total(g,p)===mx}),score:g.P.map(function(_,p){return total(g,p)})};L(g,g.final.winners.map(function(p){return g.P[p].name}).join(" and ")+(g.final.winners.length>1?" tie":" wins")+" with "+mx+" points.")}else g.ph="res"}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};
 if(g.ph==="draft")return{who:g.dq[0],kind:"draft",opts:g.pool.map(function(x){return"d:"+x})};
 if(g.ph==="pick"){var p=g.pq[0];return{who:p,kind:"pick",opts:g.P[p].team.filter(function(x){return g.P[p].used.indexOf(x)<0&&g.picks[p].indexOf(x)<0}).map(function(x){return"p:"+x})}}
 if(g.ph==="res"){var h=-1;g.P.forEach(function(P,i){if(h<0&&!P.bot)h=i});return{who:h<0?0:h,kind:"next",opts:["next"]}}
 var R=race(g),q=R.need;return{who:R.racers[q.s].player,kind:q.k==="roll"?"roll":"choice",opts:q.o,q:q}}
function act(g,id){var d=dec(g);if(d.opts.indexOf(id)<0)return false;var x=id.slice(2);
 if(d.kind==="draft"){g.pool=g.pool.filter(function(z){return z!==x});g.P[d.who].team.push(x);g.dq.shift();L(g,g.P[d.who].name+" recruits "+RX[x].n+".",d.who);if(!g.pool.length){if(g.round===0&&g.P[0].team.length<4*g.np)dealDraft(g,1);else startPick(g)}return true}
 if(d.kind==="pick"){g.picks[d.who].push(x);g.pq.shift();if(!g.pq.length){g.P.forEach(function(P,p){P.used=P.used.concat(g.picks[p])});startRace(g)}return true}
 if(d.kind==="next"){startPick(g);return true}
 g.rc.ans.push(id);advance(g);return true}
/* ---------- wording for every question ---------- */
function who(R,s){return RX[R.racers[s].id].n}
function ask(g){var R=race(g),q=R&&R.need;if(!q)return null;var N=who(R,q.s),T=R.racers[q.s],o=[],t="",say=function(id,x,s){o.push({id:id,t:x,s:s})};
 var opp=function(a){var s=+a.slice(1),r=R.racers[s];return[RX[r.id].n+(s===q.s?" (this racer)":""),r.pos?"space "+r.pos:"Start"]};
 if(q.k==="roll"){t=N+" is up";say("roll","Roll the die")}
 else if(q.k==="reroll"){t=N+" rolled a "+q.roll+". Roll again?";say("again","Roll again",q.p==="dice"?"Dicemonger moves 1":q.left>1?"2 rerolls left":"last one");say("keep","Keep the "+q.roll)}
 else if(q.k==="alch"){t=N+" rolled a "+q.roll+". Turn it into a "+q.v+"?";say(String(q.v),"Move "+q.v);say("keep","Keep the "+q.roll)}
 else if(q.k==="cheer"){t="Cheer for last place?";say("cheer","Cheer!",q.who.map(function(s){return who(R,s)}).join(" and ")+" +2, Cheerleader +1");say("no","Not now")}
 else if(q.k==="flip"){t="Swap places instead of rolling?";q.o.forEach(function(a){if(a==="roll")say(a,"Roll the die");else{var x=opp(a);say(a,x[0],x[1])}})}
 else if(q.k==="hypno"){t="Pull a racer to space "+T.pos+"?";q.o.forEach(function(a){if(a==="no")say(a,"Nobody");else{var x=opp(a);say(a,x[0],x[1])}})}
 else if(q.k==="genius"){t="Guess your roll. If you're right, you go again.";q.o.forEach(function(a){say(a,a)})}
 else if(q.k==="legs"){t="Jog exactly 5, or roll?";say("jog","Jog 5");say("roll","Roll the die")}
 else if(q.k==="master"){t="Who will win this race?";q.o.forEach(function(a){say(a,opp(a)[0])})}
 else if(q.k==="rocket"){t=N+" rolled a "+q.roll+". Double it?";say("double","Move "+q.roll*2+", then trip");say("keep","Move "+q.roll)}
 else if(q.k==="wheel"){t="Jump to a pair of racers?";q.o.forEach(function(a){if(a==="no")say(a,"Stay here");else{var s=+a.slice(1);say(a,R.at(s).map(function(r){return RX[r.id].n}).join(" and "),s?"space "+s:"Start")}})}
 else if(q.k==="egg"){t="What hatches?";q.o.forEach(function(a){say(a,RX[a.slice(2)].n,text(g,a.slice(2)))})}
 else if(q.k==="twin"){t="Copy which winner?";q.o.forEach(function(a){say(a,RX[a.slice(2)].n,text(g,a.slice(2)))})}
 return{q:q,t:t,o:o,s:q.s,id:T.id,p:T.player,face:/^(flip|hypno|master)$/.test(q.k),card:/^(egg|twin)$/.test(q.k)}}
/* ---------- computer players ---------- */
function worth(g,id,race){var t=E.RT[fair(g)?"fair":"box"].pts[id],tr=race==null?null:trackFor(g.o,race),k=Math.max(0,Math.min(3,g.n*g.np-3));if(race==null)return(t[k]+t[4+k])/2;return t[(tr==="wild"?4:0)+k]}
function bestPick(g,p){var left=g.P[p].team.filter(function(x){return g.P[p].used.indexOf(x)<0&&g.picks[p].indexOf(x)<0}),rs=[];for(var r=g.race;r<4;r++)for(var s=r===g.race?g.picks[p].length:0;s<g.np;s++)rs.push(r);
 /* the racer that loses least by racing now instead of later (Twin waits for a winner to copy) */
 var b=null,bv=-1e9;left.forEach(function(id){var now=worth(g,id,g.race)*(E.GOLD[g.race]+3)/7,lat=0,m=0;for(var r=g.race+1;r<4;r++){lat+=worth(g,id,r)*(E.GOLD[r]+3)/7;m++}var v=m?now-lat/m*.85:now;if(id==="twin"&&!g.winners.length)v-=5;if(v>bv){bv=v;b=id}});return b}
function bot(g,lvl){var d=dec(g);if(d.opts.length===1)return d.opts[0];
 if(d.kind==="draft"){var b=d.opts[0],bv=-1;d.opts.forEach(function(o){var v=worth(g,o.slice(2))+rnd(g)*(lvl?.35:2.5);if(v>bv){bv=v;b=o}});return b}
 if(d.kind==="pick")return lvl?"p:"+bestPick(g,d.who):d.opts[Math.floor(rnd(g)*d.opts.length)];
 if(!lvl&&rnd(g)<.35)return d.opts[Math.floor(rnd(g)*d.opts.length)];return d.q.d}
function coach(g){var d=dec(g),id,x;if(d.kind==="draft"){id=bot(clone(g),1);x=id.slice(2);return{best:{id:id,t:"Recruit "+RX[x].n,why:[text(g,x),"It's one of the strongest racers still on offer."]}}}
 if(d.kind==="pick"){id="p:"+bestPick(g,d.who);x=id.slice(2);return{best:{id:id,t:"Send in "+RX[x].n,why:[text(g,x),g.race<3?"It does as well here as it would later, so better racers can wait for the bigger prizes.":"This is the last and biggest race, so use your best one."]}}}
 if(d.kind==="next")return{best:{id:"next",t:"Go to the next race",why:["Later races pay more."]}};
 var a=ask(g),o=a.o.filter(function(y){return y.id===d.q.d})[0]||a.o[0];return{best:{id:o.id,t:o.t,why:[d.kind==="roll"?"Nothing to decide here. Watch where you land.":"It lands on the best space, counting stars, rocks and arrows."]}}}
function clone(g){return JSON.parse(JSON.stringify(g))}
root.MA={FIN:E.LEN,RX:RX,IDS:E.IDS,TRACKS:E.TRACKS,GOLD:E.GOLD,SILVER:E.SILVER,newGame:newGame,dec:dec,act:act,bot:bot,coach:coach,clone:clone,race:race,ask:ask,text:text,fair:fair,total:total,trackFor:trackFor};
if(typeof module!=="undefined")module.exports=root.MA})(typeof window!=="undefined"?window:globalThis);
