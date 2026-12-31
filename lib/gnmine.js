/* gnmine v3 (Dec 31, 2026; v2: green and red dots, who is here): "My games". Every online game keeps one small public note, so /mygames/ and the home page can say whose turn it is and how far along it is.
     online/gnmine/g/<slug>_<gid>  {path,gid,duo,title, n:[names], u:[uid or ""], b:[1 = computer], w:[seats that owe a move], since, p:0..1, t:"text", v, over, hid, open, ts, m}
     online/gnmine/u/<uid>/<key>   when that person last sat in it
   Written only by people sitting in the game, only when something changed. It holds nothing that isn't on the table for everyone.
   Not for rooms run by the TV (cfg.tv, or a phone that came from the TV menu): those are played on the spot.
   Reads the game, never changes it. W = who owes a move, for the 28 gn-duo games. T = how far along, for every game. A new game: add a line to T (and W if it uses gn-duo). */
(function(){"use strict";var X=window,d=document;if(X.__gnmine)return;X.__gnmine=1;
var q=new URLSearchParams(location.search),seg=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean),slug=seg[seg.length-1]||"";if(/github\.io$/.test(slug))slug="";
function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
function g_(){try{return G}catch(e){return null}}
function net(){try{return NET}catch(e){return null}}
var clamp=function(x){return x!==x||x==null?null:Math.max(0,Math.min(1,x))};
/* ---------- who owes a move (gn-duo games) ---------- */
var cur=function(g){return[g.cur]},not=function(L,f){var r=[];(L||[]).forEach(function(x,i){if(f(x,i))r.push(i)});return r},ppl=function(g){return not(g.players,function(p){return!p.bot})};
var W={airlandsea:function(g){return g.phase!=="play"?[0,1]:g.stack.length?[g.stack[g.stack.length-1].who]:[g.turn]},sevenwonders:function(g){if(g.pend.length)return[g.pend[g.pend.length-1].who];if(g.phase!=="draft")return[g.turn];var a=(g.first+g.draft.grp)%2;return[[a,1-a,1-a,a][g.draft.step]]},hive:cur,azul:function(g){return g.phase==="pick"?cur(g):ppl(g)},camelup:cur,carcassonne:cur,hanabi:cur,thegame:cur,pointsalad:cur,
 cartographers:function(g){return not(g.players,function(p,i){return!g.done[i]})},
 coup:function(g){if(g.phase==="lose"&&g.loseQ.length)return[g.loseQ[0].i];if(g.phase==="exchange"&&g.ex)return[g.ex.i];if(g.phase==="show"&&g.exam)return[g.exam.t];if(g.phase==="examine"&&g.exam)return[g.exam.i];
  var p=g.pend;if(!p||!p.stage)return cur(g);var L=not(g.players,function(x){return x.inf>0}),one=L.every(function(i){return g.players[i].fac===g.players[L[0]].fac}),can=function(a,b){return!g.reform||one||g.players[a].fac!==g.players[b].fac},r=[];
  if(p.stage==="chal")r=L.filter(function(i){return i!==p.by});else if(p.stage==="block")r=p.act==="aid"?L.filter(function(i){return i!==p.by&&can(i,p.by)}):p.tgt!=null&&L.indexOf(p.tgt)>=0&&can(p.tgt,p.by)?[p.tgt]:[];else if(p.stage==="bchal")r=L.filter(function(i){return i!==p.block.by});
  r=r.filter(function(i){return!(p.passes||{})[i]});return r.length?r:cur(g)},
 flip7:function(g){return g.phase==="choose"&&g.choice?[g.choice.p]:g.phase==="turn"?cur(g):g.phase==="roundEnd"?[0]:g.runner!=null?[g.runner]:[]},
 forbiddenisland:function(g){return g.pending&&g.pending[0]?[g.pending[0].p]:cur(g)},
 justone:function(g){return g.phase==="clues"?not(g.players,function(p,i){return i!==g.guesser&&g.clues[i]==null}):g.phase==="pick"||g.phase==="guess"?[g.guesser]:ppl(g)},
 kingdomino:function(g){return[g.line?g.line[g.li].k:g.order[g.oi]]},kingoftokyo:function(g){return g.phase==="yield"?[g.tokyo]:cur(g)},lostcities:function(g){return g.phase==="play"?cur(g):ppl(g)},
 loveletter:function(g){return g.phase==="roundEnd"?[0]:cur(g)},patchwork:function(g){var a=g.players[0].pos,b=g.players[1].pos;return[g.need?g.need.p:a<b?0:b<a?1:g.last]},
 quacks:function(g){return not(g.players,function(p){return g.phase==="shop"?!p.shopDone:!p.done})},
 qwixx:function(g){return g.phase==="roll"?[g.active]:not(g.players,function(p,i){return!g.subs[i]})},
 sagrada:function(g){return g.phase==="pattern"?not(g.players,function(p){return!p.win}):[g.order[g.t]]},
 skull:function(g){return g.phase==="first"?not(g.players,function(p,i){return!g.pl[i].out&&!(g.mats[i]||[]).length}):g.phase==="result"?[0]:cur(g)},
 skyteam:function(g){return g.phase==="talk"?[0,1]:g.reroll?["P","C"].map(function(k,i){return g.reroll[k]==="pick"?i:-1}).filter(function(i){return i>=0}):[g.turn==="P"?0:1]},
 thecrew:function(g){return g.result?[0]:cur(g)},
 themind:function(g){return g.phase==="ready"?not(g.players,function(p,i){return!g.ready[i]}):g.phase==="play"?not(g.players,function(p,i){return(g.hands[i]||[]).length}):[0]},
 tickettoride:function(g){return g.phase==="setup"?not(g.players,function(p){return p.pending.length}):cur(g)},
 wavelength:function(g){var k=g.turn,T=g.mode==="teams",m=not(g.pl,function(p){return p.team===k}),ps=T?(m.length?m[g.psy[k]%m.length]:-1):g.round%g.pl.length;
  return g.phase==="card"?[ps]:g.phase==="guess"?not(g.pl,function(p,i){return i!==ps&&(!T||p.team===k)}):g.phase==="bet"?not(g.pl,function(p){return p.team!==k}):not(g.pl,function(){return 1})}};
/* ---------- how far along ---------- */
var P=function(g){return g.P||g.players||[]},mx=function(g,f){return Math.max.apply(null,P(g).map(f).concat(0))},mn=function(g,f){return Math.min.apply(null,P(g).map(f))},len=function(a){return a?a.length||0:0},s=function(n,w){return n+" "+w+(n===1?"":"s")};
function rd(r,n,w){return{p:(r-1)/n,t:(w||"Round")+" "+Math.min(Math.max(r,1),n)+" of "+n}}
function ld(v,goal,w){return{p:v/goal,t:"Leader has "+v+" of "+goal+(w?" "+w:"")}}
function lf(n,w){return{left:n,t:s(n,w)+" left"}}
var sc=function(k,o,w){return function(g){return ld(mx(g,function(p){return+p[k]||0}),+g.o[o],w||"points")}},rn=function(k,o,w){return function(g){return rd(g[k],+(g.o[o]||g[o]),w)}},r0=function(k,n,w){return function(g){return rd(g[k]+1,typeof n==="number"?n:+(g.o&&g.o[n]||g[n]),w)}};
function catanP(g,p,i){return(5-p.sets)+2*(4-p.cities)+(g.lr===i?2:0)+(g.la===i?2:0)}
function mvs(g){return{t:"Turn "+Math.max(1,g.turnNo||g.turn||(slug==="hive"?g.n:0)||1)}}
var T={
 "7wonders":function(g){return{p:((g.age-1)*6+g.turn-1)/18,t:"Age "+g.age+" of 3, turn "+g.turn}},avalon:function(g){return rd(len(g.qs)+1,5,"Quest")},
 backgammon:function(g){var o=Math.max(g.pos.off[0],g.pos.off[1]);return{p:o/15,t:"Leader has "+o+" of 15 checkers off"}},battleship:function(g){var n=mx(g,function(p){return p.sunk});return{p:n/len(g.fleet),t:n+" of "+len(g.fleet)+" ships sunk"}},
 blokus:function(g){var L=g.left.reduce(function(a,x){return a+len(x)},0),A=21*len(g.left);return{p:1-L/A,t:A-L+" of "+A+" pieces placed"}},burgundy:function(g){return{p:(g.phase*5+g.round)/25,t:"Phase "+"ABCDE"[Math.min(4,g.phase)]+", round "+Math.min(5,g.round+1)}},
 cantstop:function(g){return ld(mx(g,function(p){return len(p.won)}),g.o.cols||3,"columns")},catan:function(g){return ld(Math.max.apply(null,g.P.map(function(p,i){return catanP(g,p,i)})),g.o.vp,"points showing")},
 chameleon:sc("sc","tgt"),fakeartist:sc("sc","tgt"),herdmentality:sc("sc","goal"),smart10:sc("sc","goal"),wise:sc("sc","tgt"),dominoes:sc("sc","goal"),dreamtales:sc("score","target"),nimmt:function(g){var v=mx(g,function(p){return p.score});return{p:v/g.o.target,t:"Highest score "+v+" of "+g.o.target}},skyjo:function(g){var v=mx(g,function(p){return p.total});return{p:v/g.o.target,t:"Highest score "+v+" of "+g.o.target}},bomb:function(g){return{t:"Mission "+g.mi}},
 clever:function(g){return rd(g.round,g.rounds)},citadels:function(g){return ld(mx(g,function(p){return len(p.city)}),g.target,"districts")},cockroachpoker:function(g){return{p:mx(g,function(p){return Math.max.apply(null,p.f)})/4,t:"Biggest pile: "+mx(g,function(p){return Math.max.apply(null,p.f)})+" of 4"}},
 colt:function(g){return rd(g.round+1,len(g.rounds))},concordia:function(g){return lf(len(g.deck)+len(g.disp),"card")},connect4:function(g){return g.o.match>1?ld(mx(g,function(p){return p.wins}),g.o.match,"wins"):mvs(g)},
 deception:rn("rn","rounds"),decrypto:rn("rn","rounds"),diamant:function(g){return rd(g.round,5)},disneytrivia:function(g){return rd(g.qn+1,g.total,"Question")},lightningtrivia:function(g){return rd(g.qn+1,g.total,"Question")},dito:function(g){return rd(g.round,3)},
 dominion:function(g){return lf(g.sup.province,"Province")},everdell:function(g){return{p:g.P.reduce(function(a,p){return a+(p.passed?4:p.season)},0)/(4*g.P.length),t:"Season "+(Math.min(3,Math.min.apply(null,g.P.map(function(p){return p.passed?3:p.season})))+1)+" of 4"}},
 firsttoworst:r0("r","rounds"),fivetribes:function(g){var c=mn(g,function(p){return p.camels});return{left:c,t:"Fewest camels left: "+c}},forsale:function(g){return g.ph==="buy"?{p:.5-len(g.props)/60,t:"Buying houses"}:{p:1-len(g.checks)/60,t:"Selling houses"}},
 heat:function(g){var v=Math.max(0,mx(g,function(p){return p.pos}));return{p:v/g.goal,t:"Leader at space "+v+" of "+g.goal}},hanamikoji:function(g){return{t:"Round "+g.round}},huesandcues:function(g){return rd(g.rn,g.tot)},insider:rn("rd","rounds"),
 istanbul:function(g){return ld(mx(g,function(p){return p.ru}),g.goal,"rubies")},ito:rn("lvl","levels","Level"),jaipur:function(g){return ld(mx(g,function(p){return p.seals}),2,"seals")},kingdom:function(g){var l=mn(g,function(p){return p.left});return{p:1-l/40,t:"Fewest houses left: "+l+" of 40"}},
 lcr:function(g){return g.o.rounds>1?rd(g.round,g.o.rounds):{t:s(g.pot,"coin")+" in the pot"}},lasvegas:function(g){return rd(g.round,4)},liarsdice:function(g){var n=g.P.reduce(function(a,p){return a+p.n},0),A=g.P.length*(g.o.dice||5);return{p:(A-n)/(A-1),t:n+" of "+A+" dice left"}},
 linkee:function(g){return ld(mx(g,function(p){return p.lt}),g.o.goal,"letters")},machikoro:function(g){return ld(mx(g,function(p){return p.lm.filter(Boolean).length}),len(g.P[0].lm),"landmarks")},magicalathlete:r0("race",4,"Race"),
 mancala:function(g){var h=(len(g.b)-2)/2,v=Math.max(g.b[h],g.b[2*h+1]),w=(g.o.seeds||4)*h+1;return ld(v,w,"stones")},medium:rn("r","rounds"),monikers:r0("r","rounds"),nana:function(g){return ld(mx(g,function(p){return len(p.trios)}),3,"sets")},nothanks:function(g){return lf(len(g.deck),"card")},
 poorlyexplained:function(g){return rd(g.rn,g.total,"Card")},popcorn:function(g){return g.mode==="party"&&g.total?rd(g.mv,g.total,"Movie"):mvs(g)},witsandwagers:function(g){return rd(g.rn,g.total,"Question")},
 puertorico:function(g){var n=g.n,a=1-g.vpLeft/({3:75,4:100,5:122}[n]||65),b=1-g.colSupply/({3:55,4:75,5:95}[n]||40),c=mx(g,function(p){return len(p.city)})/12;return{p:Math.max(a,b,c),t:"Round "+g.round}},
 qwirkle:function(g){return lf(len(g.bag),"tile")},railroadink:function(g){return rd(g.round,7)},rebirth:function(g){return lf(g.P.reduce(function(a,p){return a+len(p.bag)+len(p.hand)},0),"tile")},rivercity:function(g){return g.o.len==="full"?{t:"Round "+g.rnd}:rd(g.rnd,g.o.rounds)},
 scattergories:rn("rd","rounds"),schottentotten:function(g){var c=[0,0];g.own.forEach(function(x){if(x>=0)c[x]++});return ld(Math.max(c[0],c[1]),5,"stones")},scout:function(g){return rd(g.round,g.n)},sheriff:function(g){return rd(g.round,g.rounds)},shotinthedark:r0("r","rounds","Question"),
 snakeoil:function(g){return rd(g.r,g.rounds)},soclover:function(g){return g.ph==="clue"?{p:.05,t:"Writing clues"}:rd(Math.max(1,g.r+1),g.n,"Clover")},spiceroad:function(g){return ld(mx(g,function(p){return len(p.pts)}),g.target,"point cards")},
 splendor:function(g){return ld(mx(g,function(p){return p.cards.reduce(function(a,i){return a+SPL.CD[i].p},0)+p.nobles.length*3}),g.o.target,"points")},spyfall:rn("rn","rounds"),surveysays:rn("r","rounds"),sushigo:function(g){return rd(g.round,3)},
 takenoko:function(g){return ld(mx(g,function(p){return len(p.done)}),g.target,"goals")},telestrations:function(g){return rd(g.k+1,g.st,"Page")},timeline:function(g){return ld(mx(g,function(p){return len(p.tl)}),g.o.win,"cards")},
 tokaido:function(g){var v=Math.min.apply(null,g.pos.map(function(x){return x.s}));return{p:v/53,t:"Last traveler is "+Math.round(100*v/53)+"% down the road"}},triviamurder:r0("r","rounds"),tworooms:function(g){return rd(g.r+1,len(g.R))},
 uno:function(g){return g.o.goal>0?ld(mx(g,function(p){return p.sc}),g.o.goal,"points"):{t:"Fewest cards in hand: "+mn(g,function(p){return len(p.h)})}},waterdeep:function(g){return rd(g.round,8)},werewords:rn("rn","rounds"),wingspan:function(g){return rd(g.round,4)},
 yacht:function(g){return rd(g.round,13)},zooloretto:function(g){return lf(len(g.pile),"tile")},clue:function(g){return{t:"Turn "+(g.turn+1)}},
 /* gn-duo */
 airlandsea:function(g){return ld(Math.max(g.vp[0],g.vp[1]),12,"points")},azul:function(g){return{p:(g.round-1)/5,t:"Round "+g.round+", usually about 5"}},camelup:function(g){var v=Math.max.apply(null,Object.keys(g.s).filter(function(k){return len(g.s[k])}).map(Number).concat(0));return{p:v/17,t:"Front camel at space "+Math.min(v,16)+" of 16"}},
 carcassonne:function(g){return lf(len(g.deck),"tile")},cartographers:function(g){return rd(g.season+1,4,"Season")},coup:function(g){var n=g.players.filter(function(p){return p.inf>0}).length;return{p:1-(g.players.reduce(function(a,p){return a+p.inf},0)-1)/(2*g.players.length-1),t:s(n,"player")+" still in"}},
 flip7:function(g){return ld(mx(g,function(p){return p.total}),g.target||200,"points")},forbiddenisland:function(g){var n=g.captured.filter(Boolean).length;return{p:n/4*.9,t:n+" of 4 treasures"}},hanabi:function(g){var n=Object.keys(g.stacks).reduce(function(a,k){var v=g.stacks[k];return a+(+v||len(v))},0),A=5*len(g.cols);return{p:n/A,t:n+" of "+A+" points"}},
 justone:function(g){return rd(g.ci+1,g.total,"Card")},kingdomino:function(g){return lf(len(g.deck)+(g.line?g.line.length:0),"tile")},kingoftokyo:function(g){var v=mx(g,function(p){return p.out?0:p.vp});return ld(v,20,"stars")},lostcities:function(g){return rd(g.round,g.rounds)},loveletter:function(g){return ld(Math.max.apply(null,g.tokens),g.goal,"tokens")},
 patchwork:function(g){var v=mn(g,function(p){return p.pos});return{p:v/53,t:"Last player at space "+v+" of 53"}},pointsalad:function(g){return lf(g.piles.reduce(function(a,x){return a+len(x)},0)+g.mkt.filter(function(x){return x!=null}).length,"card")},quacks:function(g){return rd(g.round+1,9)},qwixx:function(g){var n=g.locked.filter(Boolean).length;return{t:n+" of 2 colors locked"}},
 sagrada:function(g){return rd(g.round+1,10)},sevenwonders:function(g){return g.age?{p:(g.age-1)/3,t:"Age "+g.age+" of 3"}:{p:0,t:"Picking wonders"}},skull:function(g){return ld(Math.max.apply(null,g.pl.map(function(x){return x.wins})),2,"wins")},
 skyteam:function(g){return rd(g.r+1,7)},thecrew:function(g){return{t:"Mission "+g.mission}},thegame:function(g){return lf(len(g.deck)+g.hands.reduce(function(a,h){return a+len(h)},0),"card")},themind:function(g){return rd(g.level,g.max,"Level")},
 tickettoride:function(g){var v=mn(g,function(p){return p.trains});return{left:v,t:"Fewest trains left: "+v}},wavelength:function(g){return g.base?{p:1-g.left/g.base,t:s(g.left,"round")+" left"}:mvs(g)}};
/* these games hide who is what, so the list never says who it is waiting for */
var HID=/^(avalon|chameleon|insider|deception|fakeartist|spyfall|tworooms|werewords)$/;
function eng(){try{var m=String(onState).match(/(\w+)\.(?:dec|waiting)\(G\)/);return m?(0,eval)(m[1]):null}catch(e){return null}}
var E=null,E1=0;
function who(g,duo){if(duo)return W[slug]?W[slug](g):[];
 if(typeof actSeat==="function")return not(g.P,function(p,i){return actSeat(g,i)>=0});
 var Z=X.__gnsim,D,nx,o;if(Z&&Z.dec0){D=Z.dec0(g);if(D.wait)return D.wait;if(Z.isNext(D))return not(g.P,function(p){return!p.bot});if(Z.sim(g))return Z.owe(g);return[D.who]}
 if(!E1){E1=1;E=eng()}if(!E)return[];D=E.dec(g);if(D.wait)return D.wait;o=D.opts&&D.opts.length===1&&D.opts[0];nx=o&&(o==="next"||o.id==="next");return nx?not(g.P,function(p){return!p.bot}):[D.who]}
function isOver(g){return g.ph==="over"||g.phase==="over"||!!g.over||g.phase==="won"||slug==="coup"&&g.winner!=null}
X.__gnMine={who:who,T:T,W:W,HID:HID,over:isOver,sum:sum};
function people(g,duo){if(!duo)return g.P.map(function(p){return[p.name,p.id||"",p.bot?1:0]});
 return X.GNDuo.info.players.map(function(p){return[p.name,p.uid||"",p.bot?1:0]})}
function sum(g,duo){var over=isOver(g),w=[],r={},L=people(g,duo);if(!over)try{w=who(g,duo).filter(function(i){return i>=0&&i<L.length})}catch(e){X.__gnMine.err=String(e)}try{r=(T[slug]||mvs)(g)||{}}catch(e){X.__gnMine.err=String(e)}
 return{n:L.map(function(x){return String(x[0]||"Player").slice(0,20)}),u:L.map(function(x){return x[1]}),b:L.map(function(x){return x[2]}),w:w,p:over?1:clamp(r.p),left:r.left,t:over?"Finished":String(r.t||"").slice(0,60),over:over}}
function title(){var t="";try{if(X.GNDuo&&X.GNDuo.info)return X.GNDuo.info.title;t=d.title.replace(/\s*[|·—–]\s*.*$/,"").trim()}catch(e){}return t||slug}

/* ---------- green = here now, red = not ----------
   online/gnmine/on/<uid> = time: someone who plays online games has Game Night open on their screen. Cleared when the page is hidden or closed, or the phone drops off. */
var TTL=150e3;
function here(){if(!ls("gn_mine")&&!ls("gn_acct")||here.on)return;here.on=1;X.GNN_fb().then(function(f){var r=f.db.ref("online/gnmine/on/"+f.uid);var gone=0;function go(){if(d.hidden||gone)return;r.set(Date.now()).catch(function(){})}
  function arm(){try{r.onDisconnect().remove()}catch(e){}go()}arm();try{f.db.ref(".info/connected").on("value",function(s){if(s.val()===true)arm()})}catch(e){}
  setInterval(go,45e3);/* the same person on two devices: closing one leaves the other one green */var vt;r.on("value",function(s){if(s.val()===null&&!d.hidden&&!gone){clearTimeout(vt);vt=setTimeout(go,250)}});d.addEventListener("visibilitychange",function(){if(d.hidden)r.remove().catch(function(){});else arm()});addEventListener("pagehide",function(){gone=1;r.remove().catch(function(){})});addEventListener("pageshow",function(){if(gone){gone=0;arm()}})}).catch(function(){here.on=0})}
function dots(){if(d.getElementById("gnDotC"))return;var e=d.createElement("style");e.id="gnDotC";e.textContent="span.dot,.gnOn{width:13px!important;height:13px!important;min-width:13px;border-radius:50%!important;background:#22b455!important;border:2px solid #fff!important;box-sizing:border-box!important;box-shadow:0 0 0 1px rgba(0,0,0,.45)!important;display:inline-block;vertical-align:middle;flex:none}span.dot.off,.gnOn.off{background:#e02d2d!important}body.tv span.dot{width:18px!important;height:18px!important}"+
 "#gnHere{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;align-items:center;padding:calc(5px + env(safe-area-inset-top)) 58px 5px 12px;box-sizing:border-box;width:100%;background:#17130f;color:#fff6e4;font:700 14px/1.3 system-ui,-apple-system,sans-serif;position:relative;z-index:1}#gnHere span{display:inline-flex;gap:6px;align-items:center;white-space:nowrap}"+
 ".gnWho{padding:10px 14px 12px;font:700 16px/1.4 system-ui,-apple-system,sans-serif}.gnWho div{display:flex;gap:9px;align-items:center;padding:3px 0}.gnWho small{opacity:.8;font-weight:600;margin-left:auto}";d.head.appendChild(e)}
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* the people at this game's table: [{n name, on, me}] */
function table(){var N=net(),D=X.GNDuo,g,o=[];if(D&&D.gid&&D.info)return D.info.players.filter(function(p){return!p.bot&&p.uid}).map(function(p){return{n:p.name,on:p.uid===D.info.me||D.info.here(p.uid),me:p.uid===D.info.me}});
 if(!N||!N.gid||!N.cfg)return o;var is=function(u){var t=N.here&&N.here[u];return u===N.uid&&!N.tv||!!t&&(t===true||Date.now()-t<75e3)};g=g_();
 if(g&&g.P)return g.P.filter(function(p){return!p.bot&&p.id}).map(function(p){return{n:p.name,on:is(p.id),me:p.id===N.uid}});return Object.keys(N.seats||{}).map(function(u){return{n:N.seats[u].name,on:is(u),me:u===N.uid}})}
function look(){dots();
 /* the 28 gn-duo games have no dots of their own: a slim line above the game, on phones and computers, not on the TV */
 function strip(){var D=X.GNDuo,o=d.getElementById("gnHere"),A=D&&D.on&&!q.get("table")&&!q.get("tv")&&D.seat>=0?table().filter(function(p){return!p.me}):[],y=JSON.stringify(A);if(!A.length){if(o)o.remove();return}if(o&&o.__y===y)return;
  if(!o){o=d.createElement("div");o.id="gnHere";o.setAttribute("role","status");d.body.insertBefore(o,d.body.firstChild)}o.__y=y;o.innerHTML=A.map(function(p){return'<span><i class="gnOn'+(p.on?"":" off")+'"></i>'+esc(p.n)+(p.on?"":" is away")+"</span>"}).join("")}
 if(X.GNDuo)setInterval(strip,1500);
 new MutationObserver(function(){var M=d.querySelector("#gncS .p");if(!M||M.classList.contains("r")||M.querySelector(".gnWho"))return;var A=table();if(A.length<2)return;var e=d.createElement("div");e.className="gnWho";e.innerHTML=A.map(function(p){return'<div><i class="gnOn'+(p.on?"":" off")+'"></i>'+esc(p.n)+(p.me?" (you)":"")+"<small>"+(p.on?"here now":"away")+"</small></div>"}).join("");M.insertBefore(e,M.firstChild)}).observe(d.body,{childList:true})}

/* ---------- on a game page: keep the note up to date ---------- */
function game(){var F=null,note,nref=null,key="",sig="",same=0,lv=-1,seen=0,saved="",started=0;
 function F_(cb){if(F)return cb(F);X.GNN_fb().then(function(f){F=f;cb(f)}).catch(function(){})}
 function follow(k){if(key===k)return;if(nref)nref.off();key=k;note=undefined;sig="";lv=-1;F_(function(f){if(key!==k)return;nref=f.db.ref("online/gnmine/g/"+k);nref.on("value",function(s){note=s.val()})})}
 function mine(k){if(saved===k||!F)return;saved=k;F.db.ref("online/gnmine/u/"+F.uid+"/"+k).set(Date.now()).catch(function(){});try{localStorage.setItem("gn_mine","1")}catch(e){}here()}
 function put(o){o.path=slug;o.title=title();o.ts=Date.now();o.since=note&&JSON.stringify([note.w||[],note.u])===JSON.stringify([o.w,o.u])?note.since||o.ts:o.ts;
  if(o.left!=null){o.m=Math.max(o.left,note&&!note.over&&!note.open&&note.m||0);o.p=o.m?clamp(1-o.left/o.m):null}delete o.left;if(o.p==null)delete o.p;if(HID.test(slug))o.hid=1;F.db.ref("online/gnmine/g/"+key).set(o).catch(function(){})}
 function tick(now){try{if(q.get("tv")||q.get("table")||ss("gn_tv"))return;
  var N=net(),D=X.GNDuo,g=null,duo=0,gid="",v=0,room=null;
  if(D&&D.gid){duo=1;gid=D.gid;v=D.version;if(D.on){if(D.info.room||D.info.tv)return;g=D.state;if(g&&slug==="hive")g=g.G}}else if(N&&N.gid&&N.cfg){if(N.cfg.tv||N.tv)return;gid=N.gid;v=N.v||0;g=g_();if(!g)room=N}
  if(!gid){if(key&&!started&&saved===key&&F){F.db.ref("online/gnmine/u/"+F.uid+"/"+key).remove().catch(function(){});if(nref)nref.off();key=saved="";note=undefined}return}
  if(!g&&!room)return;var k=slug+"_"+gid;follow(k);if(note===undefined||!F)return;
  if(room){started=0;var S=Object.keys(N.seats||{}).map(function(u){return[u,N.seats[u]]}).sort(function(a,b){return a[1].t-b[1].t});if(!N.seats[F.uid])return;mine(k);
   var o={gid:gid,open:1,v:0,w:[],n:S.map(function(x){return String(x[1].name||"Player").slice(0,20)}),u:S.map(function(x){return x[0]}),b:S.map(function(){return 0}),t:S.length+" of "+N.cfg.max+" people here",host:N.cfg.host||""},z=JSON.stringify([o.n,o.t,o.host]);
   if(z!==sig&&S[0]&&S[0][0]===F.uid){sig=z;put(o)}return}
  started=1;if(v!==lv){lv=v;seen=0}if(now!==1&&++seen>14&&seen%40)return;
  var u=sum(g,duo),me=u.u.indexOf(F.uid);if(me<0)return;mine(k);var y=JSON.stringify([u.w,u.t,u.over,u.u,u.n]);same=y===sig?same+1:0;sig=y;
  /* whoever just moved writes at once, because they may lock the phone next; otherwise the first seat writes, and the others only if it didn't */
  var moved=note&&(note.w||[]).indexOf(me)>=0&&u.w.indexOf(me)<0;if(now!==1&&!moved&&same<2+2*Math.min(me,6))return;
  if(note&&!note.open&&JSON.stringify([note.w||[],note.t,!!note.over,note.u,note.n])===y)return;if(note&&!note.open&&!note.over&&v<note.v&&v!==1)return;
  u.gid=gid;u.v=v;if(duo)u.duo=1;if(!u.over)delete u.over;put(u);same=0}catch(e){X.__gnMine.err=String(e)}}
 /* leaving before the start takes the game off this person's list */
 d.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("#rmLeave")||g_()||!key||!F)return;var a=F.db.ref("online/gnmine/u/"+F.uid+"/"+key);saved="";a.remove().catch(function(){});if(note&&note.open&&(note.u||[]).length===1&&note.u[0]===F.uid)F.db.ref("online/gnmine/g/"+key).remove().catch(function(){})},true);
 setInterval(tick,450);d.addEventListener("visibilitychange",function(){if(d.hidden)tick(1)});addEventListener("pagehide",function(){tick(1)})}

/* ---------- read my list (home page badge and /mygames/) ---------- */
X.GNMINE={dots:dots,watch:function(cb){X.GNN_fb().then(function(f){var N={},R={},U={},O={},OR={},t=0;function go(){clearTimeout(t);t=setTimeout(function(){cb(Object.keys(U).filter(function(k){return N[k]}).map(function(k){var x=N[k];x.key=k;x.u=x.u||[];x.w=x.w||[];x.b=x.b||[];x.n=x.n||[];x.me=x.u.indexOf(f.uid);x.on=x.u.map(function(u){if(u&&u!==f.uid&&!OR[u]){OR[u]=f.db.ref("online/gnmine/on/"+u);OR[u].on("value",function(s){O[u]=s.val();go()})}return!!(u&&O[u]&&Date.now()-O[u]<TTL)});x.mine=x.me>=0&&!x.over&&!x.open&&(x.w.indexOf(x.me)>=0||x.w.length&&x.w.every(function(i){return x.b[i]}));return x}).filter(function(x){return x.me>=0&&Date.now()-x.ts<(x.over||x.open?2:30)*864e5}),f)},120)}
  f.db.ref("online/gnmine/u/"+f.uid).on("value",function(s){U=s.val()||{};Object.keys(U).sort(function(a,b){return U[b]-U[a]}).slice(0,60).forEach(function(k){if(R[k])return;R[k]=f.db.ref("online/gnmine/g/"+k);R[k].on("value",function(s){N[k]=s.val();go()})});go()})}).catch(function(){cb(null)})},
 drop:function(k){return X.GNN_fb().then(function(f){return f.db.ref("online/gnmine/u/"+f.uid+"/"+k).remove()})}};
/* alerts: a device that has them on checks its sign-up once per visit, and the app icon shows how many games are waiting (lib/gnalert.js) */
function al(n){if(ls("gn_alerts")!=="1")return;if(X.GNALERT)return X.GNALERT.badge(n);al.n=n;if(al.s)return;al.s=d.createElement("script");al.s.src="lib/gnalert.js?v=5";al.s.onload=function(){X.GNALERT.badge(al.n)};d.head.appendChild(al.s)}
function home(){if(!ls("gn_mine")&&!ls("gn_acct"))return;X.GNMINE.watch(function(L){var o=d.getElementById("gnMineB"),A=(L||[]).filter(function(x){return!x.over});if(L)al(A.filter(function(x){return x.mine}).length);if(!A.length){if(o)o.remove();return}var n=A.filter(function(x){return x.mine}).length;
  if(!o){o=d.createElement("a");o.id="gnMineB";o.href="mygames/"+(q.get("fbmock")?"?fbmock="+encodeURIComponent(q.get("fbmock")):"");o.style.cssText="display:flex;align-items:center;gap:12px;max-width:760px;box-sizing:border-box;margin:14px auto 0;padding:12px 16px;border-radius:16px;text-decoration:none;font:800 17px/1.25 system-ui,-apple-system,sans-serif;position:relative;z-index:2";var t=d.getElementById("gnTop");if(!t)return;t.parentNode.insertBefore(o,t)}
  o.style.background=n?"#1f7a3f":"#2c2620";o.style.color="#fff";o.innerHTML='<span style="font-size:26px" aria-hidden="true">🎲</span><span style="flex:1">My games<small style="display:block;font-weight:600;font-size:14px;opacity:.9">'+(n?(n===1?"1 game is":n+" games are")+" waiting on you":A.length===1?"1 game going. Waiting on others":A.length+" games going. Waiting on others")+"</small></span>"+(n?'<span style="background:#fff;color:#1f7a3f;border-radius:99px;min-width:30px;height:30px;display:grid;place-items:center;padding:0 8px;box-sizing:border-box">'+n+"</span>":'<span aria-hidden="true">›</span>')})}
if(!X.GNN_fb)return;here();if(!slug||slug==="index.html")home();else if(X.GNDuo||typeof netRematch==="function"||d.querySelector('script[src*="gn-duo.js"]')){look();game()}
})();
