/* Magical Athlete engine v2 (Dec 26, 2026). The race rules follow the box game's 36 racers.
   The way powers resolve is adapted from github.com/visnup/magical-athlete:

   MIT License. Copyright (c) 2026 Visnu Pitiyanuvath
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the
   "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish,
   distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
   following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
   Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
   MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
   CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
   SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

   How a race is stored: a seed plus the list of answers players gave. The race is replayed from the start each time, so every phone and the TV
   work out exactly the same race and can animate it from the list of events. */
(function(root){"use strict";
var LEN=30,C2=15;
/* id, name, power (box rules), power (balanced, when different) */
var LIST=[
["alch","Alchemist","Rolled a 1 or 2? It can move 4 instead.","Rolled a 1 or 2? It can move 6 instead."],
["baba","Baba Yaga","Anyone who stops on its space trips. So does anyone it stops on."],
["banana","Banana","Any racer that passes it slips and trips.","Any racer that passes it slips and trips. Moves 1 extra."],
["blimp","Blimp","Moves 3 extra before the second corner, and 1 less after it.","Moves 3 extra before the second corner, then flies like everyone else."],
["centaur","Centaur","Every racer it passes gets kicked back 2.","Every racer it passes gets kicked back 2. Moves 1 extra."],
["cheer","Cheerleader","At the start of its turn, it can move everyone in last place 2. If it does, it moves 1 too."],
["coach","Coach","Everyone on its space moves 1 extra, the Coach too.","Everyone on its space moves 1 extra. The Coach moves 2 extra."],
["copy","Copycat","Has the power of whoever is in the lead."],
["dice","Dicemonger","Everyone may reroll once a turn. When someone else does, it moves 1.","Everyone may reroll once a turn. When someone else does, it moves 1, up to 2 times between its turns."],
["duel","Duelist","When it shares a space, both roll. The higher roll moves 2, and ties go to the Duelist.","When it shares a space, both roll. The higher roll moves 3, and ties go to the Duelist."],
["egg","Egg","Before its race, it looks at 3 new racers and hatches with one of their powers."],
["flip","Flip Flop","Instead of rolling, it can swap places with any racer.","Instead of rolling, it can swap places with any racer up to 8 spaces away."],
["genius","Genius","Guesses its roll. If it's right, it takes another turn."],
["gunk","Gunk","Everyone else moves 1 less."],
["hare","Hare","Moves 2 extra, but naps for a turn when it starts alone in the lead.","Moves 3 extra, but naps for a turn when it starts alone in the lead."],
["heckler","Heckler","When anyone ends a turn within 1 space of where they started, it moves 2."],
["baby","Huge Baby","Nobody fits on its space. They go 1 behind it instead.","Nobody fits on its space. They go 1 behind it instead. Moves 1 extra."],
["hypno","Hypnotist","At the start of its turn, it can pull any racer to its space."],
["inch","Inchworm","When someone else rolls a 1, they stay put and it moves 1.","When someone else rolls a 1, they stay put and it moves 2."],
["lackey","Lackey","When someone else rolls a 6, it moves 2 first."],
["toad","Leaptoad","Jumps over occupied spaces without counting them."],
["legs","Legs","Instead of rolling, it can jog exactly 5."],
["loser","Lovable Loser","Starts its turn alone in last place? It gets 1 point.","Starts its turn alone in last place? It gets 1 point, up to 2 a race."],
["magic","Magician","Can reroll up to 2 times, but has to use the last roll."],
["master","Mastermind","On its first turn it predicts the winner. If it's right, it comes in 2nd."],
["mouth","M.O.U.T.H.","Stops on a space with exactly one racer? It eats them. They're out."],
["party","Party Animal","At the start of its turn everyone moves 1 toward it. Moves 1 extra for each racer on its space."],
["rocket","Rocket Scientist","Can double its roll, but then it trips."],
["roman","Romantic","When anyone stops on a space with exactly one other racer, it moves 2.","When anyone stops on a space with exactly one other racer, it moves 1."],
["scooch","Scoocher","Each time another racer's power happens, it moves 1.","When another racer's power happens, it moves 1, up to 2 times between its turns."],
["sisy","Sisyphus","Starts with 4 points. Every 6 it rolls costs 1 point and sends it back to Start.","Starts with 3 points. Every 6 it rolls costs 1 point and sends it back to Start."],
["skip","Skipper","When anyone rolls a 1, it takes the next turn."],
["stick","Stickler","Everyone else needs the exact number to cross the finish line."],
["sucker","Suckerfish","When a racer leaves its space, it hitches a ride."],
["wheel","Third Wheel","At the start of its turn, it can jump to any space with exactly 2 racers.","At the start of its turn, it can jump to any space with exactly 2 racers. Moves 1 extra."],
["twin","Twin","Before its race, it takes the power of a racer that already won a race.","Before its race, it takes the power of a racer that already won. No winner yet? Moves 1 extra."]
];
var RX={},IDS=[];LIST.forEach(function(r){RX[r[0]]={id:r[0],n:r[1],t:r[2],tb:r[3]||r[2]};IDS.push(r[0])});
/* numbers for the two ways to play */
var BOX={alch:4,blimpB:-1,kick:2,run:{},coach:1,flip:99,inch:1,lackey:2,loser:99,roman:2,scooch:9999,dice:9999,duel:2,hare:2,sisy:4,twin:0},
 FAIR={alch:6,blimpB:0,kick:2,run:{centaur:1,baby:1,banana:1,wheel:1},coach:2,flip:8,inch:2,lackey:2,loser:2,roman:1,scooch:2,dice:2,duel:3,hare:3,sisy:3,twin:1};
var TRACKS={mild:{n:"Mild Mile",sp:{}},wild:{n:"Wild Wilds",sp:{1:{s:1},5:{t:1},7:{a:3},11:{a:1},13:{s:1},16:{a:-4},17:{t:1},23:{a:2},24:{a:-2},26:{t:1}}}};
var GOLD=[3,4,4,5],SILVER=[2,3,3,4],BRONZE=43;
function mul(seed){return function(){seed=(seed+0x6d2b79f5)|0;var t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function shuf(xs,rng){var a=xs.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function Over(){}
function Need(q){this.q=q}
/* ---------- worth of a space, for the computer's choices ---------- */
function landing(R,to,star){star=star==null?3:star;var at=Math.max(0,to),b=0;for(var i=0;i<3&&at<LEN;i++){var s=R.sp[at];if(s&&s.s)b+=star;if(s&&s.t)b-=3.5;if(!s||!s.a)break;at=Math.max(0,at+s.a)}return at>=LEN?LEN+10:at+b}
function settle(R,to){for(var i=0;i<3&&to<LEN&&R.sp[to]&&R.sp[to].a;i++)to=Math.max(0,to+R.sp[to].a);return to}
function rolled(R,from,star){var s=0;for(var d=1;d<7;d++)s+=landing(R,from+d,star);return s/6}
function wantsReroll(R,r,roll){if(R.has(r,"alch")&&roll<=2)return false;if(R.has(r,"sisy")&&roll===6)return true;return landing(R,r.pos+roll,15)<rolled(R,r.pos,15)}
function others(R,me,at){return R.at(at==null?me.pos:at).filter(function(q){return q!==me})}
function stoppedWith(R,m,at,tg){if(!R.stays(m,at))return null;var q=others(R,m,at);return q.length===1&&!(tg.indexOf(m)>=0&&tg.indexOf(q[0])>=0)?q[0]:null}
function duel(R,me,q){if(me.pos!==q.pos||!R.active(me)||!R.active(q))return;R.use(me,"duel",function(){var a=R.d6(),b=R.d6();R.ev({k:"duel",s:me.seat,q:q.seat,a:a,b:b});R.move(a>=b?me:q,R.T.duel)})}
function moreIf(id){return function(R,me,m){return m===me?R.T.run[id]||0:0}}
/* ---------- the 36 powers ---------- */
var PW={
alch:{base:function(R,me,roll,b){if(roll>2)return b;var v=R.T.alch;return R.ask({k:"alch",s:me.seat,roll:roll,v:v,o:[String(v),"keep"],d:landing(R,me.pos+v,15)>=landing(R,me.pos+roll,15)?String(v):"keep"})==="keep"?b:v}},
baba:{arrive:function(R,me,m,at){if(!R.stays(m,at))return;if(m===me){var qs=others(R,me);if(qs.length)return function(){R.use(me,"baba",function(){qs.forEach(function(q){R.trip(q)})})}}else if(me.pos===at)return function(){R.use(me,"baba",function(){R.trip(m)})}}},
banana:{mod:moreIf("banana"),pass:function(R,me,m,ps){if(ps.indexOf(me)>=0)return function(){R.use(me,"banana",function(){R.trip(m)})}}},
blimp:{mod:function(R,me,m,st){return m!==me?0:st<C2?3:R.T.blimpB}},
centaur:{mod:moreIf("centaur"),pass:function(R,me,m,ps){if(m!==me)return;return function(){ps.forEach(function(q){if(R.active(q))R.use(me,"centaur",function(){R.move(q,-R.T.kick)})})}}},
cheer:{turn:function(R,me){var last=R.last(),d;
  if(last.some(function(o){return o.player!==me.player&&R.powers(o).indexOf("mouth")>=0}))d="no";else if(last.indexOf(me)<0)d=landing(R,me.pos+1)>=me.pos?"cheer":"no";
  else d=landing(R,settle(R,me.pos+2)+1)+(R.sp[me.pos+2]&&R.sp[me.pos+2].s?3:0)>=me.pos?"cheer":"no";
  if(R.ask({k:"cheer",s:me.seat,o:["cheer","no"],d:d,who:last.map(function(q){return q.seat})})==="no")return;
  R.use(me,"cheer",function(){last.forEach(function(q){R.move(q,2)});R.move(me,1)})}},
coach:{mod:function(R,me,m){return m===me?R.T.coach:m.pos===me.pos?1:0}},
copy:{copies:function(R,me){var L=R.lead().filter(function(o){return o!==me});return L.length?L.reduce(function(a,b){return R.rate(b.id)>R.rate(a.id)?b:a}):null}},
dice:{onReroll:function(R,me,r){if(me!==r&&me.dc<R.T.dice){me.dc++;R.move(me,1)}}},
duel:{start:function(R,me){others(R,me).forEach(function(q){duel(R,me,q)})},arrive:function(R,me,m,at){if(!R.stays(m,at))return;var qs=m===me?others(R,me):me.pos===at?[m]:[];return function(){qs.forEach(function(q){duel(R,me,q)})}}},
egg:{before:function(R,me){var o=shuf(R.deck,R.rng).slice(0,3);if(!o.length)return;var p=R.ask({k:"egg",s:me.seat,o:o.map(function(x){return"r:"+x}),d:"r:"+R.best(o)}).slice(2);R.deck=R.deck.filter(function(x){return x!==p});R.gain(me,p)}},
flip:{main:function(R,me){var on=R.onTrack().filter(function(o){return o.pos!==me.pos&&Math.abs(o.pos-me.pos)<=R.T.flip}),roll=rolled(R,me.pos,15),b=on.filter(function(o){return landing(R,o.pos,15)>roll}).sort(function(a,c){return landing(R,c.pos,15)-landing(R,a.pos,15)})[0];
  if(!on.length)return false;var a=R.ask({k:"flip",s:me.seat,o:["roll"].concat(on.map(function(o){return"s"+o.seat})),d:b?"s"+b.seat:"roll"});if(a==="roll"){R.armed=1;return false}
  var t=R.racers[+a.slice(1)];R.use(me,"flip",function(){var x=me.pos;me.pos=t.pos;t.pos=x;R.ev({k:"swap",s:me.seat,q:t.seat,a:me.pos,b:t.pos});R.arrive(me);R.arrive(t)});return true}},
genius:{before1:function(R,me){R.use(me,"genius",function(){me.guess=+R.ask({k:"genius",s:me.seat,o:["1","2","3","4","5","6"],d:R.lead().indexOf(me)>=0?"1":"6"});R.armed=1;R.ev({k:"guess",s:me.seat,n:me.guess})})},roll:function(R,me,r,n){if(me===r&&n===me.guess){R.queue.unshift(me);R.ev({k:"right",s:me.seat})}}},
gunk:{mod:function(R,me,m){return m===me?0:-1}},
hare:{skips:function(R,me){var l=R.lead();return l.length===1&&l[0]===me},mod:function(R,me,m){return m===me?R.T.hare:0}},
heckler:{end:function(R,me,m,mv){if(mv<=1)R.use(me,"heckler",function(){R.move(me,2)})}},
baby:{mod:moreIf("baby"),blocks:function(R,me,m,p){return m!==me&&me.pos===p&&p>0&&p<LEN},arrive:function(R,me,m,at){if(m!==me||!R.stays(me,at)||at===0)return;var qs=others(R,me);if(!qs.length)return;
  return function(){R.use(me,"baby",function(){qs.forEach(function(q){q.pos=at-1;R.ev({k:"shove",s:q.seat,b:at-1})});qs.forEach(function(q){R.arrive(q,[],qs)});R.passed(me,qs)})}}},
hypno:{turn:function(R,me){var on=R.onTrack().filter(function(o){return o!==me&&o.pos!==me.pos}),b=on.filter(function(o){return o.player!==me.player&&o.pos>me.pos&&!R.powers(o).some(function(p){return p==="copy"||p==="baba"})}).sort(function(a,c){return c.pos-a.pos})[0];
  if(!on.length)return;var a=R.ask({k:"hypno",s:me.seat,o:["no"].concat(on.map(function(o){return"s"+o.seat})),d:b?"s"+b.seat:"no"});if(a!=="no")R.use(me,"hypno",function(){R.warp(R.racers[+a.slice(1)],me.pos)})}},
inch:{roll:function(R,me,r,n,sk){if(n!==1||me===r||sk)return;R.use(me,"inch",function(){R.move(me,R.T.inch)});return true}},
lackey:{roll:function(R,me,r,n,sk){if(n===6&&me!==r&&!sk)R.use(me,"lackey",function(){R.move(me,R.T.lackey)})}},
toad:{path:function(R,me,from,dist){var st=dist>0?1:-1,left=Math.abs(dist),to=from,sk=0;while(left>0){to+=st;if(to<=0)return{to:0,sk:sk};if(to>=LEN)return{to:to+(left-1)*st,sk:sk};if(others(R,me,to).length)sk++;else left--}return{to:to,sk:sk}}},
legs:{main:function(R,me){if(R.ask({k:"legs",s:me.seat,o:["jog","roll"],d:landing(R,me.pos+5)>=rolled(R,me.pos)?"jog":"roll"})==="jog")return 5;R.armed=1;return false}},
loser:{turn:function(R,me){var l=R.last();if(l.length===1&&l[0]===me&&me.dw<R.T.loser){me.dw++;R.use(me,"loser",function(){R.bronze(me,1)})}}},
magic:{rerolls:2},
master:{turn:function(R,me){if(me.turns!==1)return;R.use(me,"master",function(){var a=R.ask({k:"master",s:me.seat,o:R.racers.map(function(o){return"s"+o.seat}),d:"s"+R.racers.reduce(function(x,y){return R.first1(y.id)>R.first1(x.id)?y:x}).seat});me.pred=+a.slice(1);R.ev({k:"pred",s:me.seat,q:me.pred})})},onWin:function(R,me,w){return me.pred===w.seat}},
mouth:{arrive:function(R,me,m,at,tg){if(m!==me)return;var q=stoppedWith(R,me,at,tg);if(q)return function(){R.use(me,"mouth",function(){R.eliminate(q)})}}},
party:{turn:function(R,me){R.use(me,"party",function(){R.together(R.prio().filter(function(q){return q!==me}).map(function(q){return[q,Math.sign(me.pos-q.pos)]}))})},mod:function(R,me,m){return m===me?others(R,me).length:0}},
rocket:{base:function(R,me,roll,b){var left=LEN-(me.pos+2*roll),d=!(left>0&&left<=6)&&landing(R,me.pos+2*roll)-3.5>=landing(R,me.pos+roll);if(R.ask({k:"rocket",s:me.seat,roll:roll,o:["double","keep"],d:d?"double":"keep"})==="keep")return b;R.after.push(function(){R.trip(me)});return b*2}},
roman:{arrive:function(R,me,m,at,tg){if(stoppedWith(R,m,at,tg))return function(){R.use(me,"roman",function(){R.move(me,R.T.roman)})}}},
scooch:{power:function(R,me,o){if(o===me||me.sc>=R.T.scooch)return;me.sc++;R.use(me,"scooch",function(){R.move(me,1)})}},
sisy:{before:function(R,me){R.bronze(me,R.T.sisy)},roll:function(R,me,r,n){if(me!==r||n!==6)return;R.use(me,"sisy",function(){if(R.bank[me.player]+me.br>0)R.bronze(me,-1);R.warp(me,0)});return true}},
skip:{roll:function(R,me,r,n){if(n===1)R.use(me,"skip",function(){R.queue=[me]})}},
stick:{exact:function(R,me,m){return m!==me}},
sucker:{rides:function(R,me,to,m){return to>me.pos&&!(LEN-me.pos<=6&&R.has(m,"scooch")&&m.player!==me.player)}},
wheel:{mod:moreIf("wheel"),turn:function(R,me){var c={};R.onTrack().forEach(function(o){c[o.pos]=(c[o.pos]||0)+1});var ps=Object.keys(c).map(Number).filter(function(p){return c[p]===2&&p!==me.pos}),ah=ps.filter(function(p){return p>me.pos});if(!ps.length)return;
  var a=R.ask({k:"wheel",s:me.seat,o:["no"].concat(ps.map(function(p){return"p"+p})),d:ah.length?"p"+Math.max.apply(null,ah):"no"});if(a!=="no")R.use(me,"wheel",function(){R.warp(me,+a.slice(1))})}},
twin:{before:function(R,me){var o=R.winners.filter(function(n){return n!=="twin"});if(o.length)R.gain(me,R.ask({k:"twin",s:me.seat,o:o.map(function(x){return"r:"+x}),d:"r:"+R.best(o)}).slice(2))},mod:function(R,me,m){return m===me&&!me.cp.length?R.T.twin:0}}
};
/* ---------- one race ---------- */
function Race(o){this.sp=TRACKS[o.track].sp;this.track=o.track;this.T=o.fair?FAIR:BOX;this.fair=!!o.fair;this.rng=o.rng||mul(o.seed);this.ans=o.ans;this.ai=0;this.winners=o.winners||[];this.deck=o.deck.slice();this.bank=o.bank;this.supply=o.supply;
 this.racers=o.racers.map(function(id,s){return{id:id,seat:s,player:o.players[s],pos:0,trip:false,place:null,out:null,br:0,cp:[],turns:0,pred:null,guess:null,dw:0,sc:0,dc:0}});this.cur=this.racers[o.first||0];
 this.fins=[];this.queue=[];this.after=[];this.turns=0;this.rolls=0;this.elim=0;this.seen=new Set();this.depth=0;this.hk=new Map();this.evs=[];this.armed=0;this.dice=o.dice||[];this.loops=0;this.quiet=!!o.quiet}
var X=Race.prototype;
X.ev=function(e){if(!this.quiet)this.evs.push(e)};
/* every choice goes through here: an answer already given, or stop the race and wait for one */
X.ask=function(q){if(!this.ans)return q.d;if(this.ai<this.ans.length){var a=this.ans[this.ai++];return q.o.indexOf(a)>=0?a:q.d}throw new Need(q)};
X.rate=function(id){return rating(this,id)};
X.first1=function(id){return(RT[this.fair?"fair":"box"].first[id]||[0,0])[this.track==="wild"?1:0]};
X.best=function(a){var R=this;return a.reduce(function(x,y){return R.rate(y)>R.rate(x)?y:x})};
X.d6=function(){this.rolls++;return this.dice.length?this.dice.shift():1+Math.floor(this.rng()*6)};
X.active=function(r){return r.place===null&&r.out===null};
X.stays=function(r,at){return this.active(r)&&r.pos===at};
X.onTrack=function(){var R=this;return this.racers.filter(function(r){return R.active(r)})};
X.at=function(p){return this.onTrack().filter(function(r){return r.pos===p})};
X.lead=function(){var o=this.onTrack(),m=Math.max.apply(null,o.map(function(r){return r.pos}));return o.filter(function(r){return r.pos===m})};
X.last=function(){var o=this.onTrack(),m=Math.min.apply(null,o.map(function(r){return r.pos}));return o.filter(function(r){return r.pos===m})};
X.prio=function(){var n=this.racers.length,o=[];for(var i=0;i<n;i++){var r=this.racers[(this.cur.seat+i)%n];if(this.active(r))o.push(r)}return o};
X.powers=function(r,dp){dp=dp||0;if(!this.active(r))return[];var ps=[r.id].concat(r.cp),R=this;ps.slice().forEach(function(p){var t=dp<2&&PW[p].copies?PW[p].copies(R,r):null;if(!t)return;R.powers(t,dp+1).forEach(function(q){if(!PW[q].copies&&!PW[q].before)ps.push(q)})});return ps};
X.has=function(r,p){return this.powers(r).indexOf(p)>=0};
X.own=function(r){return this.all().filter(function(h){return h[0]===r})};
X.all=function(){var R=this;if(this.cping==null)this.cping=this.racers.some(function(r){return[r.id].concat(r.cp).some(function(p){return PW[p].copies})});var ac=0,ld=0,mx=-1;this.racers.forEach(function(r){if(!R.active(r))return;ac|=1<<r.seat;if(r.pos>mx){mx=r.pos;ld=0}if(r.pos===mx)ld|=1<<r.seat});var key=(this.cur.seat*256+ac)*256+(this.cping?ld:0),h=this.hk.get(key);
 if(!h){h=[];this.prio().forEach(function(o){R.powers(o).forEach(function(p){h.push([o,p,PW[p]])})});this.hk.set(key,h)}return h};
X.gain=function(r,p){if(r.cp.length>=2)return;r.cp.push(p);this.hk.clear();this.cping=null;this.ev({k:"gain",s:r.seat,p:p});if(PW[p].before)PW[p].before(this,r)};
X.state=function(){var R=this;return this.racers.map(function(r){return r.pos+(r.trip?"t":"")+(R.active(r)?"":"x")}).join()};
X.once=function(key,fx){key=key+":"+this.state();if(this.seen.has(key)||this.depth>200){this.loops++;return}this.seen.add(key);this.depth++;try{fx()}finally{this.seen.delete(key);this.depth--}};
X.use=function(o,p,fx){var R=this;this.once(o.seat+":"+p,function(){R.ev({k:"pow",s:o.seat,p:p});if(fx)fx();R.all().forEach(function(h){if(R.active(h[0])&&h[2].power)h[2].power(R,h[0],o)})})};
X.bronze=function(r,n){n=Math.min(n,this.supply);r.br+=n;this.supply-=n;if(n)this.ev({k:"star",s:r.seat,n:n})};
X.trip=function(r){if(!this.active(r))return;r.trip=true;this.ev({k:"trip",s:r.seat})};
X.eliminate=function(r){r.out=this.elim++;this.ev({k:"out",s:r.seat});this.solo()};
X.solo=function(){var o=this.onTrack();if(o.length===1&&this.fins.length<2)this.finish(o[0])};
X.finish=function(r){r.pos=LEN;r.place=this.fins.length+1;this.fins.push(r);this.ev({k:"fin",s:r.seat,n:r.place});if(r.place===1){var R=this,m=[r].concat(this.onTrack()).find(function(m){return[m.id].concat(m.cp).some(function(p){return PW[p].onWin&&PW[p].onWin(R,m,r)})});if(m){if(m!==r)m.place=2;this.fins.push(m);this.ev({k:"told",s:m.seat,q:r.seat})}}if(this.fins.length>=2)throw new Over();this.solo()};
X.blocker=function(r,p){var R=this;return this.all().find(function(h){return h[2].blocks&&h[2].blocks(R,h[0],r,p)})};
X.warp=function(r,p){var b=this.blocker(r,p),a=r.pos;if(b){p--;this.use(b[0],b[1])}if(p===r.pos)return;r.pos=p;this.ev({k:"warp",s:r.seat,a:a,b:p});this.arrive(r)};
X.move=function(r,d,main){this.together([[r,d]],main)};
X.together=function(ms,main){var R=this,L=[];
 ms.forEach(function(m){var r=m[0],d=m[1];if(!R.active(r)||d===0)return;var from=r.pos,pa=R.own(r).find(function(h){return h[2].path}),pt=pa?pa[2].path(R,r,from,d):{to:Math.max(0,from+d),sk:0},to=pt.to;
  if(to>LEN){var s=R.all().find(function(h){return h[2].exact&&h[2].exact(R,h[0],r)});if(s){R.ev({k:"over",s:r.seat});R.use(s[0],s[1]);return}}
  var b=to<LEN?R.blocker(r,to):null;if(b)to--;
  var ps=R.onTrack().filter(function(o){return o!==r&&(to>from?o.pos>from&&(to>=LEN||o.pos<to):o.pos<from&&o.pos>to)});
  var rd=R.all().filter(function(h){return h[2].rides&&h[0]!==r&&h[0].pos===from&&h[2].rides(R,h[0],Math.min(to,LEN),r)});
  R.ev({k:"move",s:r.seat,a:from,b:Math.min(to,LEN),r:rd.map(function(h){return h[0].seat}),j:pt.sk,m:main?1:0,g:ms.length>1?1:0});
  if(to>=LEN)R.finish(r);else{r.pos=to;rd.forEach(function(h){h[0].pos=to})}
  L.push({r:r,ps:ps,rd:rd,b:b,pa:pa,sk:pt.sk})});
 var tg=[];L.forEach(function(l){tg.push(l.r);l.rd.forEach(function(h){tg.push(h[0])})});
 L.forEach(function(l){var r=l.r;if(r.place!==null)l.rd.forEach(function(h){R.use(h[0],h[1],function(){R.finish(h[0])})});
  else{R.arrive(r,l.ps,tg);l.rd.forEach(function(h){R.use(h[0],h[1],function(){R.arrive(h[0],l.ps,tg)})})}
  if(l.b)R.use(l.b[0],l.b[1]);if(l.pa)for(var i=0;i<l.sk;i++)R.use(r,l.pa[1])})};
X.arrive=function(r,ps,tg){ps=ps||[];tg=tg||[];if(!this.active(r))return;var R=this,at=r.pos,s=this.sp[at];if(s&&s.s)this.bronze(r,1);if(s&&s.t)this.trip(r);if(s&&s.a)this.once(r.seat+":arrow",function(){R.ev({k:"arrow",s:r.seat,n:s.a});R.move(r,s.a)});
 this.all().forEach(function(h){if(!R.active(h[0]))return;[h[2].arrive&&h[2].arrive(R,h[0],r,at,tg),h[2].pass&&h[2].pass(R,h[0],r,ps)].forEach(function(f){if(f)f()})})};
X.passed=function(r,ps){var R=this;this.all().forEach(function(h){if(!R.active(h[0])||!h[2].pass)return;var f=h[2].pass(R,h[0],r,ps);if(f)f()})};
X.turn=function(r){var R=this;this.cur=r;var st=r.pos;r.turns++;r.sc=r.dc=0;this.armed=0;this.ev({k:"turn",s:r.seat});
 var sk=this.own(r).find(function(h){return h[2].skips&&h[2].skips(R,r)});this.own(r).forEach(function(h){if(R.active(r)&&h[2].turn)h[2].turn(R,r)});if(!this.active(r))return;
 if(r.trip){this.ask({k:"up",s:r.seat,o:["up"],d:"up"});r.trip=false;this.ev({k:"up",s:r.seat})}else if(sk){this.ask({k:"nap",s:r.seat,o:["nap"],d:"nap"});this.ev({k:"nap",s:r.seat});this.use(r,sk[1])}else{this.after=[];this.mainMove(r,st);this.after.forEach(function(f){f()})}
 if(!this.active(r))return;var mv=Math.abs(r.pos-st);this.all().forEach(function(h){if(R.active(h[0])&&h[2].end)h[2].end(R,h[0],r,mv)})};
X.mainMove=function(r,st){var R=this,used=[],base=null,own=this.own(r),i;
 for(i=0;i<own.length;i++){var rp=own[i][2].main&&own[i][2].main(this,r);if(rp===true)return;if(typeof rp==="number"){base=rp;used.push([r,own[i][1]]);break}}
 if(base===null){own=this.own(r);own.forEach(function(h){if(h[2].before1)h[2].before1(R,r)});if(!this.armed)this.ask({k:"roll",s:r.seat,o:["roll"],d:"roll"});this.armed=0;
  var roll=this.d6();this.ev({k:"roll",s:r.seat,n:roll});var rr=this.own(r).filter(function(h){return h[2].rerolls}),left=rr.length*2;
  for(;left>0&&this.ask({k:"reroll",s:r.seat,roll:roll,left:left,by:rr[0][0].seat,p:"magic",o:["keep","again"],d:wantsReroll(this,r,roll)?"again":"keep"})==="again";left--){roll=this.d6();this.ev({k:"roll",s:r.seat,n:roll,r:1});this.use(r,rr[0][1])}
  var gr=this.all().filter(function(h){return h[2].onReroll});
  if(gr.length&&this.ask({k:"reroll",s:r.seat,roll:roll,left:1,by:gr[0][0].seat,p:"dice",o:["keep","again"],d:wantsReroll(this,r,roll)?"again":"keep"})==="again"){roll=this.d6();this.ev({k:"roll",s:r.seat,n:roll,r:1});this.use(gr[0][0],gr[0][1],function(){gr.forEach(function(h){h[2].onReroll(R,h[0],r)})})}
  var skp=false;this.all().forEach(function(h){if(R.active(h[0])&&h[2].roll&&h[2].roll(R,h[0],r,roll,skp))skp=true});if(skp){if(this.active(r))this.ev({k:"stay",s:r.seat});return}if(!this.active(r))return;
  base=roll;this.own(r).forEach(function(h){if(!h[2].base)return;var b=h[2].base(R,r,roll,base);if(b!==base){base=b;used.push([r,h[1]])}})}
 var dist=base;this.all().forEach(function(h){var d=R.active(h[0])&&h[2].mod?h[2].mod(R,h[0],r,st)||0:0;if(d){dist+=d;used.push([h[0],h[1],d])}});
 used.forEach(function(u){if(u[2])R.ev({k:"mod",s:r.seat,q:u[0].seat,p:u[1],n:u[2]});R.use(u[0],u[1])});if(!this.active(r))return;this.ev({k:"go",s:r.seat,n:Math.max(0,dist)});this.move(r,Math.max(0,dist),true)};
X.run=function(){var R=this,seat=this.cur.seat,n=this.racers.length,boards=new Map();this.stalled=false;
 try{this.racers.forEach(function(r){if(PW[r.id].before)PW[r.id].before(R,r)});this.all().forEach(function(h){if(R.active(h[0])&&h[2].start)h[2].start(R,h[0])});
  while(this.onTrack().length&&this.fins.length<2){if(++this.turns>1000){this.stalled=true;break}var r=this.queue.shift();while(r&&!this.active(r))r=this.queue.shift();if(!r)for(var i=0;i<n;i++){var q=this.racers[(seat+i)%n];if(this.active(q)){r=q;break}}
   var bd=r.seat+"|"+this.racers.map(function(x){return[x.pos,+x.trip,x.place,x.out].join()}).join(";");if(boards.get(bd)===this.rolls){this.stalled=true;break}boards.set(bd,this.rolls);this.turn(r);seat=(r.seat+1)%n}}
 catch(e){if(e instanceof Need){this.need=e.q;return this}if(!(e instanceof Over))throw e}
 this.need=null;this.over=true;return this};
/* ---------- strengths, measured by simulation and baked in ---------- */
var RT={"box":{"first":{"alch":[0.099,0.099],"baba":[0.148,0.166],"banana":[0.114,0.089],"blimp":[0.097,0.11],"centaur":[0.077,0.078],"cheer":[0.204,0.206],"coach":[0.13,0.112],"copy":[0.268,0.261],"dice":[0.318,0.279],"duel":[0.184,0.156],"egg":[0.248,0.263],"flip":[0.331,0.362],"genius":[0.179,0.15],"gunk":[0.168,0.174],"hare":[0.223,0.188],"heckler":[0.334,0.435],"baby":[0.063,0.098],"hypno":[0.2,0.209],"inch":[0.13,0.105],"lackey":[0.237,0.172],"toad":[0.204,0.17],"legs":[0.291,0.285],"loser":[0.032,0.044],"magic":[0.172,0.176],"master":[0.039,0.045],"mouth":[0.11,0.16],"party":[0.215,0.307],"rocket":[0.209,0.262],"roman":[0.536,0.429],"scooch":[0.644,0.501],"sisy":[0.004,0.004],"skip":[0.265,0.229],"stick":[0.141,0.168],"sucker":[0.311,0.322],"wheel":[0.13,0.144],"twin":[0.138,0.225]},"pts":{"alch":[2,1.13,0.75,0.48,2.94,2.04,1.55,1.19],"baba":[2.01,1.38,0.93,0.71,3.14,2.46,1.93,1.73],"banana":[2.01,1.23,0.81,0.56,2.93,2.07,1.57,1.3],"blimp":[1.52,0.92,0.63,0.43,2.51,1.66,1.24,1],"centaur":[1.65,0.98,0.59,0.4,2.74,1.86,1.46,1.18],"cheer":[2.47,1.83,1.3,0.88,3.91,3.28,2.59,2.3],"coach":[1.96,1.31,0.89,0.58,2.79,1.96,1.43,1.13],"copy":[2.19,1.79,1.62,1.46,3.74,3.51,3.55,3.83],"dice":[2.07,1.93,1.72,1.62,4.33,4.21,4.28,4.44],"duel":[1.7,1.29,1.17,0.96,2.72,2.13,1.89,1.75],"egg":[2.65,2.17,1.86,1.72,4.18,3.82,3.72,3.74],"flip":[2.47,2.02,1.74,1.43,4.68,4.35,4.18,3.8],"genius":[1.87,1.3,0.99,0.73,2.98,2.31,1.82,1.59],"gunk":[2.28,1.56,1.12,0.82,3.55,2.76,2.19,1.75],"hare":[1.93,1.58,1.3,1.06,2.52,2.11,1.76,1.55],"heckler":[2.19,1.78,1.71,1.58,3.68,3.4,3.26,3.09],"baby":[1.53,0.84,0.51,0.4,3.12,2.15,1.7,1.39],"hypno":[2.46,1.71,1.16,0.75,4.16,3.37,2.62,2.02],"inch":[1.7,1.11,0.88,0.69,3.19,2.56,2.32,2.3],"lackey":[1.97,1.52,1.39,1.23,2.84,2.23,2.02,1.79],"toad":[1.87,1.48,1.21,1.05,3.07,2.36,2.14,1.9],"legs":[2.81,2.32,1.68,1.27,4.18,3.45,2.77,2.3],"loser":[5.64,4.06,3.14,2.36,6.89,4.88,3.76,3.03],"magic":[2.41,1.72,1.11,0.79,3.81,3.02,2.4,1.91],"master":[1.94,1.48,1.29,1.23,3.4,2.68,2.41,2.22],"mouth":[2.33,1.64,1.01,0.6,3.85,2.94,2.15,1.63],"party":[1.94,1.42,1.18,0.97,3.59,3.17,2.65,2.27],"rocket":[2.19,1.56,1.17,0.86,3.71,2.97,2.54,2.15],"roman":[2.26,2.36,2.42,2.52,3.32,3.14,3.23,3.32],"scooch":[2.5,2.55,2.77,2.94,4.83,6.07,8.05,10.23],"sisy":[2.82,2.87,2.95,2.96,3.7,3.7,3.75,3.8],"skip":[2.13,1.74,1.44,1.28,3.14,2.66,2.44,2.26],"stick":[2.42,1.77,1.19,0.86,3.69,2.83,2.26,1.84],"sucker":[2.38,2.14,1.96,1.81,3.82,4,4.36,4.71],"wheel":[1.4,1.09,0.85,0.79,2.57,2,1.85,1.69],"twin":[1.83,1.4,1.1,0.88,3.82,3.37,3.09,3.18]}},"fair":{"first":{"alch":[0.18,0.151],"baba":[0.122,0.148],"banana":[0.276,0.222],"blimp":[0.2,0.205],"centaur":[0.247,0.203],"cheer":[0.187,0.206],"coach":[0.286,0.248],"copy":[0.267,0.277],"dice":[0.241,0.213],"duel":[0.222,0.242],"egg":[0.223,0.232],"flip":[0.256,0.182],"genius":[0.171,0.161],"gunk":[0.132,0.138],"hare":[0.342,0.26],"heckler":[0.276,0.425],"baby":[0.177,0.211],"hypno":[0.174,0.21],"inch":[0.214,0.19],"lackey":[0.193,0.149],"toad":[0.182,0.153],"legs":[0.238,0.254],"loser":[0.028,0.04],"magic":[0.135,0.134],"master":[0.022,0.034],"mouth":[0.088,0.135],"party":[0.189,0.313],"rocket":[0.19,0.243],"roman":[0.276,0.22],"scooch":[0.354,0.268],"sisy":[0.002,0.002],"skip":[0.227,0.211],"stick":[0.152,0.16],"sucker":[0.288,0.302],"wheel":[0.257,0.242],"twin":[0.182,0.199]},"pts":{"alch":[2.35,1.69,1.15,0.87,3.31,2.4,1.91,1.45],"baba":[1.67,1.17,0.81,0.65,2.97,2.19,1.8,1.6],"banana":[2.71,2.1,1.58,1.22,3.48,2.71,2.2,1.79],"blimp":[2.1,1.51,1.12,0.8,3.13,2.3,1.79,1.5],"centaur":[2.42,1.77,1.39,1.05,3.36,2.56,1.96,1.62],"cheer":[2.31,1.65,1.16,0.83,3.68,3.04,2.59,2.2],"coach":[2.53,1.99,1.56,1.17,3.43,2.68,2.15,1.79],"copy":[2.11,1.68,1.51,1.41,3.38,2.95,2.8,2.83],"dice":[1.89,1.64,1.36,1.2,4.11,3.9,3.69,3.59],"duel":[1.69,1.38,1.29,1.24,2.82,2.48,2.4,2.32],"egg":[2.38,1.79,1.56,1.44,3.69,3.18,2.98,2.85],"flip":[2.28,1.83,1.48,1.2,4,3.43,3.06,2.87],"genius":[1.73,1.19,0.88,0.7,2.83,2.08,1.79,1.54],"gunk":[1.96,1.32,0.87,0.65,3.31,2.43,1.9,1.57],"hare":[2.24,1.94,1.72,1.53,2.77,2.51,2.17,2.03],"heckler":[1.89,1.5,1.45,1.38,3.44,3.24,3.19,3.11],"baby":[2.27,1.53,1.17,0.86,3.34,2.55,2.12,1.75],"hypno":[2.32,1.52,1.04,0.64,4.07,3.18,2.54,1.99],"inch":[1.75,1.33,1.23,1.12,2.75,2.29,2.04,1.82],"lackey":[1.67,1.29,1.19,1.14,2.58,2.03,1.85,1.78],"toad":[1.6,1.22,1.11,0.97,2.77,2.27,2.04,1.84],"legs":[2.62,2.1,1.45,1.07,4.03,3.24,2.64,2.18],"loser":[2.67,2.01,1.72,1.48,3.7,2.89,2.47,2.21],"magic":[2.19,1.49,0.96,0.68,3.61,2.69,2.14,1.82],"master":[1.84,1.26,1.02,0.87,3.18,2.47,2.07,1.87],"mouth":[2.14,1.37,0.83,0.51,3.67,2.7,2,1.5],"party":[1.67,1.24,1.02,0.89,3.5,2.99,2.56,2.26],"rocket":[1.96,1.37,1.07,0.82,3.57,2.86,2.37,2.07],"roman":[1.54,1.46,1.46,1.55,3.16,3.2,3.66,4.24],"scooch":[2.28,2.03,1.88,1.54,4.4,4.29,4.42,4.34],"sisy":[1.89,1.93,1.97,2.03,2.74,2.75,2.77,2.82],"skip":[1.86,1.51,1.31,1.18,2.89,2.47,2.32,2.15],"stick":[2.38,1.73,1.23,0.86,3.7,2.82,2.27,1.87],"sucker":[2.16,1.9,1.79,1.74,3.55,3.33,3.33,3.35],"wheel":[2.12,1.67,1.43,1.37,2.91,2.48,2.23,2.06],"twin":[2.06,1.56,1.17,1.01,3.56,3.01,2.67,2.54]}}};
function rating(R,id){var t=RT[R.fair?"fair":"box"].pts[id];return t?t[(R.track==="wild"?4:0)+Math.max(0,Math.min(3,R.racers.length-3))]:0}
root.MAE={Race:Race,LIST:LIST,RX:RX,IDS:IDS,TRACKS:TRACKS,GOLD:GOLD,SILVER:SILVER,BRONZE:BRONZE,LEN:LEN,mul:mul,shuf:shuf,RT:RT,PW:PW,FAIR:FAIR,BOX:BOX};
if(typeof module!=="undefined")module.exports=root.MAE})(typeof window!=="undefined"?window:globalThis);
