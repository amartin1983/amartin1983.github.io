/* River City for Game Night (Dec 26, 2026): a property-trading game that plays by the rules people know from Monopoly, on our own Sacramento board.
   Rules, computer players, coach and wording. Street list, card texts, board and art are ours. */
(function(root){"use strict";
/* groups: color, building price */
var GR=[["#66309f",50],["#a2e0f8",50],["#f06ba8",100],["#ff9331",100],["#e5484d",150],["#ffe34d",150],["#2fa866",200],["#2f5fc4",200]];
var R6=[[2,10,30,90,160,250],[4,20,60,180,320,450],[6,30,90,270,400,550],[6,30,90,270,400,550],[8,40,100,300,450,600],[10,50,150,450,625,750],[10,50,150,450,625,750],[12,60,180,500,700,900],[14,70,200,550,750,950],[14,70,200,550,750,950],[16,80,220,600,800,1000],[18,90,250,700,875,1050],[18,90,250,700,875,1050],[20,100,300,750,925,1100],[22,110,330,800,975,1150],[22,110,330,800,975,1150],[24,120,360,850,1025,1200],[26,130,390,900,1100,1275],[26,130,390,900,1100,1275],[28,150,450,1000,1200,1400],[35,175,500,1100,1300,1500],[50,200,600,1400,1700,2000]];
var k=0,S=function(n,g,c){return{t:"s",n:n,g:g,c:c,r:R6[k++]}},T=function(n){return{t:"t",n:n,c:200}},U=function(n){return{t:"u",n:n,c:150}},LK={t:"luck",n:"Lucky Break"},ML={t:"mail",n:"City Mail"};
var B=[{t:"go",n:"Payday"},S("Levee Road",0,60),ML,S("Garden Highway",0,60),{t:"tax",n:"City Tax",a:200},T("Light Rail"),S("Freeport Blvd",1,100),LK,S("Franklin Blvd",1,100),S("Broadway",1,120),
{t:"jail",n:"Jail"},S("Arden Way",2,140),U("Valley Power"),S("Howe Avenue",2,140),S("Watt Avenue",2,160),T("River Taxi"),S("Folsom Blvd",3,180),ML,S("Fair Oaks Blvd",3,180),S("Alhambra Blvd",3,200),
{t:"park",n:"Free Parking"},S("R Street",4,220),LK,S("K Street",4,220),S("J Street",4,240),T("Train Depot"),S("Front Street",5,260),S("Second Street",5,260),U("River Water"),S("Firehouse Alley",5,280),
{t:"cop",n:"Go to Jail"},S("McKinley Blvd",6,300),S("M Street",6,300),ML,S("44th Street",6,320),T("Airport"),LK,S("Capitol Mall",7,350),{t:"tax",n:"Boat Tax",a:100},S("Tower Bridge",7,400)];
var GI=[[],[],[],[],[],[],[],[]],ST=[],UT=[],DE=[];B.forEach(function(q,i){q.i=i;if(q.t==="s")GI[q.g].push(i);if(q.t==="t")ST.push(i);if(q.t==="u")UT.push(i);if(q.c)DE.push(i)});
var fam=function(i){var q=B[i];return q.t==="s"?GI[q.g]:q.t==="t"?ST:UT};
var CK={luck:[
 ["The river is calm. Float on to Payday and collect $200.","to",0],["Concert on J Street tonight. Head over there.","to",24],["Sunset at the Tower Bridge. Go see it.","to",39],["Lunch in Old Town. Go to Front Street.","to",26],["Visitors are coming in. Meet them at the Train Depot.","to",25],
 ["Catch the next ride out. If somebody owns it, pay double rent.","ride",0],["You missed it! Catch the next ride. If somebody owns it, pay double rent.","ride",0],["The lights went out. Go to the next utility. If somebody owns it, pay 10 times your roll.","util",0],
 ["Wrong turn. Go back three spaces.","back",3],["Caught racing on the levee. Go straight to jail.","jail",0],["You know a good lawyer. Keep this card to get out of jail free.","free",0],
 ["You sold an old couch online. Collect $50.","get",50],["Your food truck sold out. Collect $150.","get",150],["Storm damage! Pay $25 for each house and $100 for each hotel.","fix",25,100],["Lunch is on you. Pay every player $50.","each",50],["Parking ticket. Pay $15.","pay",15]],
mail:[
 ["Float on to Payday and collect $200.","to",0],["You found a check you forgot about. Collect $200.","get",200],["Your tomatoes won at the state fair. Collect $100.","get",100],["Your great-aunt left you $100.","get",100],["Your savings account paid off. Collect $100.","get",100],["Garage sale! Collect $50.","get",50],
 ["Tax refund. Collect $20.","get",20],["You helped a neighbor move. Collect $25.","get",25],["Second place in the chili cook-off. Collect $10.","get",10],["It's your birthday! Collect $10 from every player.","each",-10],
 ["Dentist bill. Pay $100.","pay",100],["The dog ate a sock. Pay the vet $50.","pay",50],["School fundraiser. Pay $50.","pay",50],["You skipped jury duty. Go straight to jail.","jail",0],["The judge likes you. Keep this card to get out of jail free.","free",0],["New sidewalks. Pay $40 for each house and $115 for each hotel.","fix",40,115]]};
var TK=["Otter","Riverboat","Food truck","Tomato","Bicycle","Sturgeon"],TC=["#ff5a5f","#3aa0ff","#ffd23f","#5fcf5a","#b57bff","#ff9f1c"],COLORS={Red:0,Blue:1,Yellow:2,Green:3,Purple:4,Orange:5};
/* ---------- basics ---------- */
function rnd(g){var t=(g.rs=(g.rs+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
function shuffle(g,a){for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd(g)*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function L(g,t){g.log.push({t:t});if(g.log.length>160)g.log.splice(0,60)}
function E(g,e){g.ev.push(e)}
function you(P){return P.name==="You"}
function vb(P,a,b){return P.name+" "+(you(P)?a:b)}
function money(n){return(n<0?"-":"")+"$"+Math.abs(n)}
function clone(g){return JSON.parse(JSON.stringify(g))}
function alive(g){var a=[];g.P.forEach(function(P,i){if(!P.out)a.push(i)});return a}
function props(g,p){return DE.filter(function(i){return g.own[i]===p})}
function full(g,i,p){if(p==null)p=g.own[i];return p>=0&&fam(i).every(function(j){return g.own[j]===p})}
function built(g,i){return B[i].t==="s"&&GI[B[i].g].some(function(j){return g.h[j]>0})}
function hc(i){return GR[B[i].g][1]}
/* quick games go from three houses straight to a hotel */
function up(g,h){return h>=5?null:g.o.len==="quick"&&h===3?5:h+1}
function dn(g,h){return h===5&&g.o.len==="quick"?3:h-1}
function steps(g,h){return h===5?(g.o.len==="quick"?4:5):h}
function houses(g){var a=0,b=0;DE.forEach(function(i){if(g.h[i]===5)b++;else a+=g.h[i]});return{h:32-a,t:12-b}}
function rent(g,i,roll,mult){var p=g.own[i],q=B[i];if(p<0||g.m[i])return 0;if(q.t==="s"){if(g.h[i])return q.r[g.h[i]];return q.r[0]*(full(g,i)?2:1)}
 var n=fam(i).filter(function(j){return g.own[j]===p}).length;if(q.t==="t")return 25*Math.pow(2,n-1)*(mult||1);return(mult?10:n===2?10:4)*(roll||7)}
function worth(g,p){var w=g.P[p].cash;props(g,p).forEach(function(i){w+=g.m[i]?B[i].c/2:B[i].c;if(g.h[i])w+=steps(g,g.h[i])*hc(i)});return w}
/* everything that could be raised by selling up */
function raise(g,p){var w=g.P[p].cash;props(g,p).forEach(function(i){if(!g.m[i])w+=B[i].c/2;if(g.h[i])w+=steps(g,g.h[i])*hc(i)/2});return w}
function newGame(cfg){var o=Object.assign({len:"quick",rounds:12,auc:"on",park:"off"},cfg.opts||{});o.rounds=+o.rounds||12;
 var P=cfg.players.slice(0,6).map(function(p){return{name:p.name,bot:p.bot|0,coach:!!p.coach,id:p.id||null,cash:1500,pos:0,jail:0,free:0,out:false}}),n=P.length;
 var g={v:1,rs:(cfg.seed>>>0)||((Math.random()*2147483648)|0),o:o,P:P,n:n,own:[],h:[],m:[],log:[],ev:[],en:0,turn:0,rnd:1,ph:"go",dbl:0,due:[],pot:0,roll:null,no:{},pr:0,last:null};g.id=g.rs;
 for(var i=0;i<40;i++){g.own.push(-1);g.h.push(0);g.m.push(0)}
 var used={};P.forEach(function(Q){var m=/^(\w+) team$/.exec(Q.name),c=m?COLORS[m[1]]:null;if(c!=null&&!used[c]){Q.s=c;used[c]=1}});P.forEach(function(Q){if(Q.s==null)for(var j=0;j<6;j++)if(!used[j]){Q.s=j;used[j]=1;break}});
 g.dk={luck:shuffle(g,CK.luck.map(function(_,j){return j})),mail:shuffle(g,CK.mail.map(function(_,j){return j}))};
 g.cur=g.first=Math.floor(rnd(g)*n);
 if(o.len==="quick"){/* deal deeds from three piles so everyone gets cheap, middle and pricey streets */
  var each={2:8,3:6,4:5,5:4,6:4}[n],d=DE.slice().sort(function(a,b){return B[a].c-B[b].c}),pl=[shuffle(g,d.slice(0,9)),shuffle(g,d.slice(9,19)),shuffle(g,d.slice(19))],t=0;
  for(i=0;i<each;i++)for(var p=0;p<n;p++){var pile=null;for(var z=0;z<3;z++){if(pl[(t+z)%3].length){pile=pl[(t+z)%3];break}}g.own[pile.pop()]=(g.cur+p)%n;if(p===n-1)t++}
  /* nobody starts with a finished set */
  GI.concat([ST,UT]).forEach(function(G){if(G.every(function(j){return g.own[j]>=0&&g.own[j]===g.own[G[0]]})){var q=g.own[G[0]],sw=DE.filter(function(j){return g.own[j]>=0&&g.own[j]!==q&&G.indexOf(j)<0});if(sw.length){var x=sw[Math.floor(rnd(g)*sw.length)];g.own[G[0]]=g.own[x];g.own[x]=q}}});
  for(p=1;p<n;p++)P[(g.cur+p)%n].cash+=60*p;
  L(g,"Everyone is dealt "+each+" properties. Richest after "+o.rounds+" rounds wins. Whoever goes later starts with a little more cash.")}
 L(g,P[g.cur].name+(you(P[g.cur])?" go first.":" goes first."));return g}
/* ---------- what can be done ---------- */
function manage(g,p){var o=[],H=houses(g);props(g,p).forEach(function(i){var q=B[i];
  if(q.t==="s"){var G=GI[q.g];if(full(g,i)&&!G.some(function(j){return g.m[j]})){var u=up(g,g.h[i]),lo=Math.min.apply(null,G.map(function(j){return steps(g,g.h[j])}));if(u&&steps(g,g.h[i])===lo&&g.P[p].cash>=hc(i)&&(u===5?H.t>0:H.h>0))o.push("b:"+i)}
   if(g.h[i]&&steps(g,g.h[i])===Math.max.apply(null,G.map(function(j){return steps(g,g.h[j])})))o.push("s:"+i)}
  if(!g.m[i]&&!built(g,i))o.push("m:"+i);if(g.m[i]&&g.P[p].cash>=lift(i))o.push("u:"+i)});return o}
function lift(i){return Math.ceil(B[i].c*.55)}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};var p=g.cur,P=g.P[p];
 if(g.ph==="go"){var o=["roll"];if(P.jail){if(P.cash>=50)o.push("pay");if(P.free)o.push("card")}return{who:p,kind:"go",opts:o.concat(manage(g,p)),tr:true}}
 if(g.ph==="buy")return{who:p,kind:"buy",opts:(P.cash>=B[P.pos].c?["buy"]:[]).concat(["pass"],manage(g,p).filter(function(x){return x[0]==="s"||x[0]==="m"})),i:P.pos};
 if(g.ph==="auc"){var a=g.auc,w=a.in[a.at],c=g.P[w].cash;return{who:w,kind:"auc",opts:[10,50,100].filter(function(x){return a.bid+x<=c}).map(function(x){return"r:"+x}).concat(["out"]),i:a.i}}
 if(g.ph==="debt"){var d=g.due[0];return{who:d.p,kind:"debt",opts:manage(g,d.p).filter(function(x){return x[0]==="s"||x[0]==="m"}).concat(["bust"]),d:d}}
 if(g.ph==="beat"){var bt=g.bt,bw=bt.in[bt.at],bc=g.P[bw].cash-btFee(g,bt.X);return{who:bw,kind:"beat",opts:[10,50,100].filter(function(x){return bt.bid+x<=bc}).map(function(x){return"up:"+x}).concat(["skip"])}}
 if(g.ph==="pick"){var pk=g.bt;return{who:pk.s,kind:"pick",opts:btList(g).map(function(x){return"take:"+x.p}).concat(["keep"])}}
 if(g.ph==="trade")return{who:g.tr.b,kind:"trade",opts:["yes","no"],t:g.tr};
 return{who:p,kind:"end",opts:["end"].concat(manage(g,p)),tr:true}}
/* a trade on paper: a gives G and gets H, c is the cash a adds (minus means b adds it) */
function okTrade(g,t){var A=g.P[t.a],Q=g.P[t.b];if(!A||!Q||t.a===t.b||A.out||Q.out)return false;if(!t.G.length&&!t.H.length)return false;if(!t.H.length&&t.c>=0)return false;if(!t.G.length&&t.c<=0)return false;
 if(!t.G.every(function(i){return g.own[i]===t.a&&!built(g,i)})||!t.H.every(function(i){return g.own[i]===t.b&&!built(g,i)}))return false;
 var fee=function(X){return X.reduce(function(s,i){return s+(g.m[i]?Math.ceil(B[i].c*.05):0)},0)};return A.cash>=Math.max(0,t.c)+fee(t.H)&&Q.cash>=Math.max(0,-t.c)+fee(t.G)&&t.c===Math.round(t.c)}
/* ---------- doing it ---------- */
function charge(g,p,to,amt,why){if(amt>0)g.due.push({p:p,to:to,amt:amt,why:why||""})}
function give(g,p,amt){g.P[p].cash+=amt;E(g,{k:"get",p:p,n:amt})}
/* pay what is owed, in order; stops when somebody has to sell something first */
function settle(g){while(g.due.length){var d=g.due[0],P=g.P[d.p];if(P.out||d.to>=0&&g.P[d.to].out){g.due.shift();continue}if(P.cash<d.amt){g.ph="debt";return}
  P.cash-=d.amt;if(d.to>=0)g.P[d.to].cash+=d.amt;else if(g.o.park==="on")g.pot+=d.amt;E(g,{k:"pay",p:d.p,to:d.to,n:d.amt});L(g,vb(P,"pay","pays")+" "+(d.to>=0?(you(g.P[d.to])?"you":g.P[d.to].name)+" ":"")+money(d.amt)+(d.why?" "+d.why:"")+".");g.due.shift()}
 if(g.ph==="over")return;/* back to the turn */
 if(g.P[g.cur].out){nextTurn(g);return}
 if(g.bk){g.ph=g.bk;g.bk=null}else g.ph=g.dbl&&!g.P[g.cur].jail?"go":"end"}
function toJail(g){var P=g.P[g.cur];P.pos=10;P.jail=1;g.dbl=0;E(g,{k:"jail",p:g.cur});L(g,vb(P,"go","goes")+" to jail.");g.ph="end"}
function move(g,n,quiet){var p=g.cur,P=g.P[p],s=n<0?-1:1,path=[];for(var i=0;i<Math.abs(n);i++){P.pos=(P.pos+s+40)%40;path.push(P.pos)}E(g,{k:"walk",p:p,path:path});if(s>0&&path.indexOf(0)>=0){give(g,p,200);L(g,vb(P,"collect","collects")+" $200 for Payday.")}}
function goTo(g,i){move(g,(i-g.P[g.cur].pos+40)%40)}
function land(g,mult){var p=g.cur,P=g.P[p],i=P.pos,q=B[i],roll=g.roll?g.roll[0]+g.roll[1]:7;g.last={p:p,i:i};
 if(q.c){if(g.own[i]<0){g.ph="buy";E(g,{k:"land",p:p,i:i});return}
  if(g.own[i]===p||g.m[i]){E(g,{k:"land",p:p,i:i});return settle(g)}
  var r=rent(g,i,roll,mult);E(g,{k:"rent",p:p,i:i,n:r,to:g.own[i]});charge(g,p,g.own[i],r,"rent for "+q.n);return settle(g)}
 if(q.t==="tax"){E(g,{k:"land",p:p,i:i});charge(g,p,-1,q.a,"for the "+q.n);return settle(g)}
 if(q.t==="cop"){E(g,{k:"cop",p:p});return toJail(g)}
 if(q.t==="park"&&g.pot){L(g,vb(P,"pick up","picks up")+" "+money(g.pot)+" at Free Parking.");give(g,p,g.pot);g.pot=0;return settle(g)}
 if(q.t==="luck"||q.t==="mail")return draw(g,q.t);
 E(g,{k:"land",p:p,i:i});settle(g)}
function draw(g,d){var p=g.cur,P=g.P[p],n=g.dk[d].shift(),c=CK[d][n];g.dk[d].push(n);if(c[1]==="free"){g.dk[d].pop();P.free++;(P.fc=P.fc||[]).push(d)}
 g.card={d:d,n:n};E(g,{k:"card",p:p,d:d,n:n});L(g,P.name+": "+c[0]);
 switch(c[1]){case"to":goTo(g,c[2]);return land(g);case"back":move(g,-c[2]);return land(g);case"jail":return toJail(g);
 case"ride":goTo(g,ST.filter(function(i){return i>P.pos})[0]||ST[0]);return land(g,2);case"util":goTo(g,UT.filter(function(i){return i>P.pos})[0]||UT[0]);return land(g,2);
 case"get":give(g,p,c[2]);break;case"pay":charge(g,p,-1,c[2]);break;
 case"each":alive(g).forEach(function(q){if(q!==p){if(c[2]>0)charge(g,p,q,c[2]);else charge(g,q,p,-c[2])}});break;
 case"fix":{var a=0,b=0;props(g,p).forEach(function(i){if(g.h[i]===5)b++;else a+=g.h[i]});charge(g,p,-1,a*c[2]+b*c[3],"for repairs");break}}
 settle(g)}
function nextTurn(g){if(g.ph==="over")return;var A=alive(g);if(A.length<2)return over(g);g.dbl=0;g.roll=null;g.turn++;g.pr=0;g.ctr=null;g.card=null;g.last=null;
 do{g.cur=(g.cur+1)%g.n;if(g.cur===g.first)g.rnd++}while(g.P[g.cur].out);
 if(g.o.len==="quick"&&g.rnd>g.o.rounds||g.rnd>150){g.rnd=Math.min(g.rnd,g.o.len==="quick"?g.o.rounds:150);return over(g)}g.ph="go"}
function over(g){g.ph="over";g.due=[];var A=alive(g),W=g.P.map(function(P,p){return P.out?-1:worth(g,p)}),m=Math.max.apply(null,W);g.final={worth:W,winners:A.filter(function(p){return W[p]===m})};L(g,g.final.winners.map(function(p){return g.P[p].name}).join(" and ")+" won with "+money(m)+".");E(g,{k:"over"})}
function bust(g,p,to){var P=g.P[p],keep=g.o.len==="quick";props(g,p).forEach(function(i){if(g.h[i]){P.cash+=steps(g,g.h[i])*hc(i)/2;g.h[i]=0}});if(to>=0)g.P[to].cash+=P.cash;
 props(g,p).forEach(function(i){if(to>=0)g.own[i]=to;else{g.own[i]=-1;g.m[i]=0}});if(to>=0){g.P[to].free+=P.free;g.P[to].fc=(g.P[to].fc||[]).concat(P.fc||[])}else(P.fc||[]).forEach(function(d){g.dk[d].push(CK[d].findIndex(function(c){return c[1]==="free"}))});
 P.cash=0;P.free=0;P.fc=[];if(keep){/* quick games: nobody has to sit and watch */P.cash=500;P.fresh=(P.fresh||0)+1;E(g,{k:"fresh",p:p,to:to});L(g,vb(P,"can't pay, so","can't pay, so")+" everything goes to "+(to>=0?(you(g.P[to])?"you":g.P[to].name):"the bank")+". "+P.name+" "+(you(P)?"start":"starts")+" over with $500.");g.due=g.due.filter(function(d){return d.p!==p});return}
 P.out=true;P.at=g.rnd;E(g,{k:"bust",p:p,to:to});L(g,vb(P,"are","is")+" out of money"+(to>=0?". Everything goes to "+(you(g.P[to])?"you":g.P[to].name):"")+".");g.due=g.due.filter(function(d){return d.p!==p});if(alive(g).length<2)over(g)}
function aucGo(g,i){var A=alive(g),s=A.indexOf(g.cur),o=A.slice(s+1).concat(A.slice(0,s+1));g.auc={i:i,bid:0,by:-1,in:o,at:0};g.ph="auc";E(g,{k:"auc",i:i});skipPoor(g)}
function skipPoor(g){var a=g.auc;while(a.in.length&&g.P[a.in[a.at]].cash<a.bid+10&&a.by!==a.in[a.at]){a.in.splice(a.at,1);if(a.at>=a.in.length)a.at=0}aucEnd(g)}
function aucEnd(g){var a=g.auc;if(a.in.length===1&&a.by===a.in[0]||!a.in.length){g.auc=null;if(a.in.length){var w=a.by;g.P[w].cash-=a.bid;g.own[a.i]=w;E(g,{k:"sold",p:w,i:a.i,n:a.bid});L(g,vb(g.P[w],"win","wins")+" "+B[a.i].n+" for "+money(a.bid)+".")}else{E(g,{k:"unsold",i:a.i});L(g,"Nobody wanted "+B[a.i].n+".")}settle(g)}}
function parseT(g,id){var a=id.split(":"),l=function(s){return s?s.split(",").map(Number):[]};return{a:g.cur,b:+a[1],G:l(a[2]),H:l(a[3]),c:+a[4]||0}}
function act(g,id,force){var d=dec(g),p=d.who;if(p<0)return false;var P=g.P[p],a=id.split(":"),i=+a[1],n;
 if(a[0]==="t"){if(!d.tr)return false;var t=parseT(g,id);if(!okTrade(g,t))return false;g.ev=[];g.en++;g.pr++;g.ctr=null;if(P.bot&&!g.P[t.b].bot)g.lh=g.turn;t.bk=g.ph;g.tr=t;g.ph="trade";E(g,{k:"offer",p:t.a,to:t.b});L(g,vb(P,"offer","offers")+" "+(you(g.P[t.b])?"you":g.P[t.b].name)+" a trade.");/* somebody wants to buy for cash: anyone else may beat the price before the seller answers */if(!t.G.length)btOpen(g,t.b,t.H,t.a,t.c);return true}
 if(!force){if(d.opts.indexOf(id)<0)return false;g.ev=[];g.en++}
 switch(a[0]){
 case"b":n=up(g,g.h[i]);P.cash-=hc(i);g.h[i]=n;E(g,{k:"build",p:p,i:i,h:n});L(g,vb(P,"build","builds")+" a "+(n===5?"hotel":"house")+" on "+B[i].n+".");return true;
 case"s":g.h[i]=dn(g,g.h[i]);P.cash+=hc(i)/2;E(g,{k:"sell",p:p,i:i,n:hc(i)/2});L(g,vb(P,"sell","sells")+" a building on "+B[i].n+".");if(d.kind==="debt")settle(g);return true;
 case"m":g.m[i]=1;P.cash+=B[i].c/2;E(g,{k:"mort",p:p,i:i,n:B[i].c/2});L(g,vb(P,"mortgage","mortgages")+" "+B[i].n+".");if(d.kind==="debt")settle(g);return true;
 case"u":g.m[i]=0;P.cash-=lift(i);E(g,{k:"unmort",p:p,i:i});L(g,vb(P,"pay","pays")+" off "+B[i].n+".");return true;
 case"bust":{var w=g.due[0].to;g.due.shift();bust(g,p,w);if(g.ph!=="over"){g.ph="end";settle(g)}return true}
 case"pay":P.cash-=50;P.jail=0;if(g.o.park==="on")g.pot+=50;E(g,{k:"pay",p:p,to:-1,n:50});E(g,{k:"free",p:p});L(g,vb(P,"pay","pays")+" $50 to get out of jail.");return true;
 case"card":P.free--;P.jail=0;{var dd=(P.fc||[]).shift()||"luck";g.dk[dd].push(CK[dd].findIndex(function(c){return c[1]==="free"}))}E(g,{k:"free",p:p});L(g,vb(P,"use","uses")+" a card to get out of jail.");return true;
 case"roll":{var x=1+Math.floor(rnd(g)*6),y=1+Math.floor(rnd(g)*6);g.roll=[x,y];E(g,{k:"roll",p:p,d:[x,y]});
  if(P.jail){if(x===y){P.jail=0;g.dbl=0;E(g,{k:"free",p:p,d:1});L(g,vb(P,"roll","rolls")+" doubles and "+(you(P)?"get":"gets")+" out of jail.")}else if(P.jail<3){P.jail++;L(g,vb(P,"stay","stays")+" in jail.");E(g,{k:"stay",p:p});g.ph="end";return true}
   else{P.jail=0;L(g,vb(P,"have","has")+" to pay $50 and "+(you(P)?"leave":"leaves")+" jail.");E(g,{k:"free",p:p});g.dbl=0;if(P.cash<50){/* sell first, then move */g.due.push({p:p,to:-1,amt:50,why:"to leave jail"});g.bk="mv";settle(g);if(g.ph==="mv")go2(g);return true}P.cash-=50;if(g.o.park==="on")g.pot+=50;E(g,{k:"pay",p:p,to:-1,n:50})}}
  else if(x===y){g.dbl++;if(g.dbl===3){L(g,vb(P,"roll","rolls")+" three doubles in a row.");E(g,{k:"fast",p:p});toJail(g);return true}}else g.dbl=0;
  go2(g);return true}
 case"buy":P.cash-=B[P.pos].c;g.own[P.pos]=p;E(g,{k:"buy",p:p,i:P.pos,n:B[P.pos].c});L(g,vb(P,"buy","buys")+" "+B[P.pos].n+" for "+money(B[P.pos].c)+".");settle(g);return true;
 case"pass":if(g.o.auc==="on")aucGo(g,P.pos);else{L(g,vb(P,"pass","passes")+" on "+B[P.pos].n+".");settle(g)}return true;
 case"r":{var A=g.auc;A.bid+=i;A.by=p;E(g,{k:"bid",p:p,n:A.bid});A.at=(A.at+1)%A.in.length;skipPoor(g);return true}
 case"out":{var Z=g.auc;E(g,{k:"drop",p:p});Z.in.splice(Z.at,1);if(Z.at>=Z.in.length)Z.at=0;skipPoor(g);return true}
 case"up":{var bt=g.bt;bt.bid+=i;bt.top=p;bt.of[p]=bt.bid;E(g,{k:"bid",p:p,n:bt.bid});L(g,vb(P,"offer","offers")+" "+money(bt.bid)+".");bt.at=(bt.at+1)%bt.in.length;btNext(g);return true}
 case"skip":{var b2=g.bt;E(g,{k:"drop",p:p});b2.in.splice(b2.at,1);if(b2.at>=b2.in.length)b2.at=0;btNext(g);return true}
 case"take":{var b3=g.bt;g.tr={a:i,b:b3.s,G:[],H:b3.X,c:b3.of[i],bk:b3.bk};g.bt=null;g.ph="trade";return act(g,"yes",1)}
 case"keep":{var b4=g.bt;g.no[b4.by+">"+b4.s+":"+b4.X.slice().sort().join(",")]=g.turn;g.no[b4.s+">"+b4.by+":"]=g.turn;g.ph=b4.bk;g.bt=null;g.tr=null;E(g,{k:"nodeal",p:p,to:b4.by,keep:1});L(g,vb(P,"keep","keeps")+" "+b4.X.map(function(j){return B[j].n}).join(" and ")+".");return true}
 case"yes":{var q=g.tr;/* the seller asked for cash and this buyer said yes: others get a chance to beat it first */if(!force&&!q.H.length&&btOpen(g,q.a,q.G,q.b,-q.c))return true;var A1=g.P[q.a],B1=g.P[q.b];A1.cash-=q.c;B1.cash+=q.c;q.G.forEach(function(j){g.own[j]=q.b;if(g.m[j])B1.cash-=Math.ceil(B[j].c*.05)});q.H.forEach(function(j){g.own[j]=q.a;if(g.m[j])A1.cash-=Math.ceil(B[j].c*.05)});g.ph=q.bk;g.tr=null;E(g,{k:"deal",p:q.a,to:q.b,t:q});L(g,A1.name+" and "+(you(B1)?"you":B1.name)+" make a deal.");return true}
 case"no":{var r=g.tr,u=P.bot&&!g.P[r.a].bot?counter(g,r):null;g.no[key(r)]=g.turn;g.ph=r.bk;g.tr=null;g.ctr=u;E(g,{k:"nodeal",p:r.b,to:r.a,more:u?u.c-r.c:0});L(g,vb(P,"turn","turns")+" the trade down."+(u?" "+P.name+" wants "+money(u.c-r.c)+" more.":""));return true}
 case"end":nextTurn(g);return true}
 return false}
/* after the dice: walk and land. Also used when somebody had to sell first to leave jail */
function go2(g){g.ph="end";move(g,g.roll[0]+g.roll[1]);land(g)}
var act0=act;act=function(g,id,force){if(id.slice(0,2)==="x:")return many(g,id);var r=act0(g,id,force);if(r&&g.ph==="mv")go2(g);return r};
/* one small step, with no checks and nothing said */
function one(g,p,k,i){var P=g.P[p];if(k==="b"){P.cash-=hc(i);g.h[i]=up(g,g.h[i])}else if(k==="s"){P.cash+=hc(i)/2;g.h[i]=dn(g,g.h[i])}else if(k==="m"){P.cash+=B[i].c/2;g.m[i]=1}else{P.cash-=lift(i);g.m[i]=0}}
/* ---------- several properties at once ----------
   op: b a building on each, h hotels on all of them, s sell one on each, S sell every building on them, m mortgage all, u pay all off.
   Every step has to be legal on its own (building evenly, houses left in the bank). Returns the steps and what they cost
   (less than zero means money comes in), or null when it can't be done whatever the cash. */
function group(g,p,op,X){var c=clone(g),ids=[],n=0,left=X.slice(),k=op==="h"?"b":op==="S"?"s":op,j,o,i,z;c.log=[];c.ev=[];c.P[p].cash=1e7;if(!X.length||X.some(function(x,y){return g.own[x]!==p||X.indexOf(x)!==y}))return null;
 if(op==="h")left=left.filter(function(x){return B[x].t==="s"&&g.h[x]<5});if(op==="S")left=left.filter(function(x){return g.h[x]>0});if(!left.length)return null;
 while(left.length){o=manage(c,p);j=-1;for(z=0;z<left.length;z++)if(o.indexOf(k+":"+left[z])>=0&&(j<0||op==="h"&&steps(c,c.h[left[z]])<steps(c,c.h[left[j]])||op==="S"&&steps(c,c.h[left[z]])>steps(c,c.h[left[j]])))j=z;if(j<0)return null;i=left[j];
  n+=op==="u"?lift(i):op==="m"?-B[i].c/2:k==="s"?-hc(i)/2:hc(i);ids.push(k+":"+i);one(c,p,k,i);if(op==="S"?!c.h[i]:op!=="h"||c.h[i]===5)left.splice(j,1)}
 return{ids:ids,cost:n,ok:n<=g.P[p].cash,h:X.map(function(x){return c.h[x]})}}
function names(X){var a=X.map(function(i){return B[i].n});return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1]}
/* id is "x:op:1,3" */
function many(g,id){var a=id.split(":"),op=a[1],X=(a[2]||"").split(",").map(Number),d=dec(g),p=d.who;if(!(d.tr?/^[bhsSmu]$/:d.kind==="debt"||d.kind==="buy"?/^[sSm]$/:/^$/).test(op)||X.some(function(i){return!B[i]||!B[i].c}))return false;var q=group(g,p,op,X);if(!q||!q.ok)return false;
 var P=g.P[p],nm=X.length>4?X.length+" properties":names(X),hot=q.h.every(function(h){return h===5}),none=q.h.every(function(h){return h!==5});q.ids.forEach(function(s){one(g,p,s[0],+s.slice(2))});g.en++;g.ev=[{k:"many",op:op,p:p,X:X,n:q.cost,h:hot?5:none?1:0}];
 L(g,op==="b"||op==="h"?vb(P,"build","builds")+(hot?" hotels":none?" a house each":"")+" on "+nm+".":op==="u"?vb(P,"pay","pays")+" off "+nm+".":op==="m"?vb(P,"mortgage","mortgages")+" "+nm+".":vb(P,"sell","sells")+(op==="S"?" every building on ":" a building each on ")+nm+".");if(d.kind==="debt")settle(g);return true}
/* ---------- beating a cash price ----------
   When property is about to be sold for cash alone, the other players may raise the price, in turns, like an auction. The seller then picks any of the
   offers (not only the highest) or keeps the property. bt: s seller, X property, by first buyer, top/bid best so far, of everyone's last price. */
function btFee(g,X){return X.reduce(function(s,i){return s+(g.m[i]?Math.ceil(B[i].c*.05):0)},0)}
function btCan(g,p){var t=g.bt,n=t.bid+10;return g.P[p].cash-btFee(g,t.X)>=n&&(!g.P[p].bot||most(g,p)>=n)}
function btOpen(g,s,X,by,c){var o=[],i;for(i=1;i<g.n;i++){var q=(by+i)%g.n;if(q!==s&&!g.P[q].out)o.push(q)}g.bt={s:s,X:X.slice(),by:by,top:by,bid:c,of:{},in:o.concat([by]),at:0,bk:g.tr.bk};g.bt.of[by]=c;
 if(!o.some(function(q){return btCan(g,q)})){g.bt=null;return false}g.ph="beat";E(g,{k:"beat",p:by,to:s,n:c,X:X.slice()});btNext(g);return true}
function btNext(g){var t=g.bt,w=t.in[t.at];/* computers that aren't interested step aside without a fuss */t.in=t.in.filter(function(q){return q===t.top||btCan(g,q)});
 if(t.in.length<2){if(btList(g).length<2){/* nobody beat it */var f=g.tr;g.bt=null;g.ph="trade";if(!f.H.length)act(g,"yes",1);return}g.ph="pick";return}
 var k=t.in.indexOf(w);if(k<0)k=t.at%t.in.length;if(t.in[k]===t.top)k=(k+1)%t.in.length;t.at=k}
function btList(g){var t=g.bt;return Object.keys(t.of).map(function(p){return{p:+p,c:t.of[p]}}).filter(function(x){return g.P[x.p].cash-btFee(g,t.X)>=x.c}).sort(function(a,b){return b.c-a.c})}
function key(t){return t.a+">"+t.b+":"+t.H.slice().sort().join(",")}
/* ---------- computer players ---------- */
var EASY=3;/* P.bot: see botLvl in index.html */
/* what a player's cards are worth to them, sets counting for much more */
function value(g,p,own){own=own||g.own;var v=0;GI.concat([ST,UT]).forEach(function(G){var mine=G.filter(function(j){return own[j]===p});if(!mine.length)return;var base=mine.reduce(function(s,j){return s+B[j].c*(g.m[j]?.55:1)},0),s=B[G[0]].t==="s",all=mine.length===G.length,k=1;
  if(s)k=all?(alive(g).length===2?1.9:2.35):mine.length===G.length-1&&G.length>2?1.18:G.length===2?1.08:1;else if(G===ST)k=[1,1,1.25,1.5,1.8][mine.length];else k=all?1.35:.85;v+=base*k});return v}
function swap(g,t){var o=g.own.slice();t.G.forEach(function(i){o[i]=t.b});t.H.forEach(function(i){o[i]=t.a});return o}
/* how good is this one? 0 easy, 1 sharp (people and the coach count as sharp) */
function lvlOf(g,p){return g.P[p].bot===EASY?0:1}
/* a mood from -1 to 1 for each player and partner. It drifts every few rounds, so there's no magic price to memorize */
function mood(g,p,q){var x=(g.id^(p*7919+q*104729+Math.floor((g.rnd+p*2+q)/3)*15485863))>>>0;x=Math.imul(x^x>>>15,2246822519)>>>0;x=Math.imul(x^x>>>13,3266489917)>>>0;x^=x>>>16;return(x>>>0)/2147483648-1}
/* the cash a player wants to keep, and what a dollar feels like: precious when nearly broke, cheap when rolling in it */
function want(g,p){return lvlOf(g,p)?Math.max(140,safe(g,p)):170}
function feel(g,p,c){var r=want(g,p),m=function(a,b,k){return Math.max(0,Math.min(c,b)-a)*k};return m(0,r*.5,2.3)+m(r*.5,r,1.5)+m(r,900,1)+m(900,1600,.86)+m(1600,1e9,.75)}
/* left to play, 0 to 1: a set bought on the last lap never pays off */
function ahead(g){return g.o.len==="quick"?Math.max(0,Math.min(1,(g.o.rounds-g.rnd)/4)):1}
/* what a trade is worth to each side, money feelings and all */
function gains(g,t){var o=swap(g,t),k=.45+.55*ahead(g),f=function(p,d){var v=value(g,p,o)-value(g,p);if(v>0)v*=k;return v+feel(g,p,g.P[p].cash+d)-feel(g,p,g.P[p].cash)};return{a:f(t.a,-t.c),b:f(t.b,t.c)}}
function broke(g,p){return g.P[p].cash<want(g,p)*.6}
/* the least this side has to gain before it says yes */
function bar(g,t,side){var p=side==="a"?t.a:t.b,q=side==="a"?t.b:t.a,G=gains(g,t),it=side==="a"?G.b:G.a,z=lvlOf(g,p),md=mood(g,p,q),n=alive(g).length,f=z?(n===2?.85:.42):(n===2?.3:.1);
 if(z&&worth(g,q)>worth(g,p)*1.25)f*=1.25;if(broke(g,p))f*=.35;
 return Math.max(10,it*f*(1+md*(z?.2:.4)))+(z?22:55)*md}
/* really desperate, not just short: the only time a set may go for less than double */
function desperate(g,p){return g.P[p].cash<Math.max(60,want(g,p)*.35)}
/* the house rule for sets: whoever finishes a set pays at least twice the printed price for the pieces that finish it (once the price if the seller is desperate).
   Property given in return counts at its printed price. When both sides finish a set, they work it out between themselves. */
function pr(g,i){return B[i].c*(g.m[i]?.5:1)}
function ends(own,p,X){return X.filter(function(i){return fam(i).every(function(j){return own[j]===p})})}
function floorOf(g,s,q,X,R){var o=g.own.slice();X.forEach(function(i){o[i]=q});R.forEach(function(i){o[i]=s});var e=ends(o,q,X);if(!e.length||ends(o,s,R).length)return null;/* computers hold out for a bit more than double, depending on their mood */var k=desperate(g,s)?1:g.P[s].bot?2+(lvlOf(g,s)?.35:.15)*(1+mood(g,s,q)):2;
 return X.reduce(function(a,i){return a+pr(g,i)*(e.indexOf(i)>=0?k:1)},0)-R.reduce(function(a,i){return a+pr(g,i)},0)}
/* is this side being paid enough for what it gives? */
function fair(g,t,side){var A=side==="a",f=floorOf(g,A?t.a:t.b,A?t.b:t.a,A?t.G:t.H,A?t.H:t.G);return f===null||(A?-t.c:t.c)>=f}
/* the most a computer would pay for what's on sale */
function most(g,p){var t=g.bt,o=g.own.slice(),z=lvlOf(g,p),md=mood(g,p,t.s),P=g.P[p],k=.45+.55*ahead(g),c,u;t.X.forEach(function(i){o[i]=p});var v=(value(g,p,o)-value(g,p))*k*(z?.88+.07*md:.76+.2*md);
 if(z&&t.top!==p){u=g.own.slice();t.X.forEach(function(i){u[i]=t.top});if(ends(u,t.top,t.X).length)v+=(value(g,t.top,u)-value(g,t.top))*k*.2}
 var f0=feel(g,p,P.cash),top=P.cash-btFee(g,t.X)-(z?100:60);for(c=0;c+10<=top&&f0-feel(g,p,P.cash-c-10)<=v;)c+=10;
 var fl=floorOf(g,t.s,p,t.X,[]);return fl!==null&&c<fl?0:c}
function spare(g,p){return Math.min(lvlOf(g,p)?100:60,g.P[p].cash)}
function likes(g,t,side){var G=gains(g,t),p=side==="a"?t.a:t.b,c=g.P[p].cash-(side==="a"?t.c:-t.c);return(side==="a"?G.a:G.b)>=bar(g,t,side)&&c>=spare(g,p)&&fair(g,t,side)}
/* how the other side looks at an offer, in three steps: 2 keen, 1 could go either way, 0 no chance */
function warm(g,t){var G=gains(g,t),d=G.b-bar(g,t,"b");if(g.P[t.b].cash+t.c<spare(g,t.b))return 0;if(!fair(g,t,"b"))return t.c>=floorOf(g,t.b,t.a,t.H,t.G)-60?1:0;return d>60?2:d>-70?1:0}
/* "add this much and it's a deal": the counter after a no, or null */
function counter(g,t){var u,c;for(c=10;c<=900;c+=10){u={a:t.a,b:t.b,G:t.G,H:t.H,c:t.c+c};if(!okTrade(g,u))return null;if(likes(g,u,"b"))return u}return null}
var STEP=[-400,-300,-200,-150,-100,-50,0,50,100,150,200,250,300,400,500,650];
function findTrade(g,p,lvl){var best=null,bs=0,mineAll=props(g,p).filter(function(j){return!built(g,j)}),poor=broke(g,p);
 var give1=mineAll.filter(function(j){return!full(g,j)||poor}),S1=[[]].concat(give1.map(function(x){return[x]})),S2=S1.slice();give1.forEach(function(x,i){give1.slice(i+1).forEach(function(y){S2.push([x,y])})});
 alive(g).forEach(function(q){if(q===p)return;var hs=[],bots=g.P[q].bot;
  GI.concat([ST]).forEach(function(G){if(built(g,G[0]))return;var his=G.filter(function(j){return g.own[j]===q}),my=G.filter(function(j){return g.own[j]===p}).length;if(!his.length||!my||his.length===G.length)return;if(my+his.length===G.length)hs.push([his,1]);else his.forEach(function(j){hs.push([[j],0])});if(his.length>1&&my+his.length===G.length&&G===ST)his.forEach(function(j){hs.push([[j],0])})});
  if(poor)hs.push([[],0]);
  hs.forEach(function(h){var H=h[0];if((g.no[p+">"+q+":"+H.slice().sort().join(",")]||-999)>g.turn-g.n*(bots?3:5))return;
   (h[1]?S2:S1).forEach(function(S){if(!S.length&&!H.length)return;var f1=floorOf(g,q,p,H,S),f2=floorOf(g,p,q,S,H),X=STEP;/* prices that just meet the rule for sets */if(f1!==null||f2!==null){X=STEP.slice();if(f1!==null)X.push(Math.ceil(f1/10)*10,Math.ceil(f1/10)*10+50);if(f2!==null)X.push(-Math.ceil(f2/10)*10,-Math.ceil(f2/10)*10-50)}X.forEach(function(c){if(!H.length&&c>=0||!S.length&&c<=0)return;var t={a:p,b:q,G:S,H:H,c:c};if(!okTrade(g,t)||!fair(g,t,"a")||!fair(g,t,"b"))return;
     var a=likes(g,t,"a");if(!a||!likes(g,t,"b"))return;var s=gains(g,t).a-S.length*8+(h[1]?40:0);if(s>bs){bs=s;best=t}})})})});return best}
function tid(t){return"t:"+t.b+":"+t.G.join(",")+":"+t.H.join(",")+":"+t.c}
/* how much cash to keep back: more when expensive hotels are around */
function safe(g,p){var m=0,s=0;DE.forEach(function(i){if(g.own[i]>=0&&g.own[i]!==p){var r=rent(g,i);m=Math.max(m,r);s+=r}});return Math.round(Math.min(450,60+m*.28+s/40*2))}
function bot(g,lvl){var d=dec(g),p=d.who,P=g.P[p],o=d.opts;if(p<0)return null;var sf=lvl?safe(g,p):120,has=function(x){return o.indexOf(x)>=0};
 if(d.kind==="trade")return likes(g,g.tr,"b")?"yes":"no";
 if(d.kind==="beat"){var bt=g.bt,mxb=most(g,p),fl=floorOf(g,bt.s,p,bt.X,[]),gp=mxb-bt.bid,ndb=fl===null?0:fl-bt.bid;if(gp<10)return"skip";
  return ndb>50&&has("up:100")&&gp>=100?"up:100":(ndb>10||gp>=160)&&has("up:50")&&gp>=50?"up:50":has("up:10")?"up:10":"skip"}
 if(d.kind==="pick"){var bp=null,bv=-1e9;btList(g).forEach(function(x){var u={a:x.p,b:p,G:[],H:g.bt.X,c:x.c};if(!likes(g,u,"b"))return;var w=gains(g,u).b-bar(g,u,"b");if(w>bv){bv=w;bp=x.p}});return bp===null?"keep":"take:"+bp}
 if(d.kind==="buy"){var i=d.i,c=B[i].c;if(!has("buy"))return"pass";var own=g.own.slice();own[i]=p;var w=value(g,p,own)-value(g,p),bl=fam(i).some(function(j){return g.own[j]>=0&&g.own[j]!==p})&&fam(i).filter(function(j){return g.own[j]>=0&&g.own[j]!==p&&g.own[j]===g.own[fam(i).filter(function(z){return z!==i})[0]]}).length===fam(i).length-1;
  if(w>c*1.6||bl)return P.cash-c>=20||!lvl?"buy":P.cash-c>=0?"buy":"pass";return P.cash-c>=(lvl?(g.rnd<12&&g.o.len==='full'?10:Math.min(sf,g.rnd<4?60:sf)):200)?"buy":"pass"}
 if(d.kind==="auc"){var a=g.auc,ow=g.own.slice();ow[a.i]=p;var v=value(g,p,ow)-value(g,p),th=0;alive(g).forEach(function(q){if(q!==p){var z=g.own.slice();z[a.i]=q;th=Math.max(th,value(g,q,z)-value(g,q))}});var mx=Math.min(P.cash-(lvl?Math.min(60,sf):80),(lvl?v*.86+Math.max(0,th-v)*.3:B[a.i].c*.7));if(a.by===p)return"out"===o[0]?"out":"out";
  var gap=mx-a.bid;if(gap>=130&&has("r:50"))return"r:50";if(gap>=10&&has("r:10"))return"r:10";return"out"}
 if(d.kind==="debt"){var sm=o.filter(function(x){return x[0]==="m"}).map(function(x){return+x.slice(2)}),lone=sm.filter(function(j){return!full(g,j)}).sort(function(x,y){return B[x].c-B[y].c});if(raise(g,p)<g.due[0].amt)return"bust";
  var nd=g.due[0].amt-P.cash,one=lone.filter(function(j){return B[j].c/2>=nd})[0];if(one!=null)return"m:"+one;if(lone.length)return"m:"+lone[lone.length-1];var se=o.filter(function(x){return x[0]==="s"}).sort(function(x,y){return rent(g,+x.slice(2))-rent(g,+y.slice(2))});if(se.length)return se[0];if(sm.length)return"m:"+sm[0];return"bust"}
 /* go or end: deals, then building, then paying off mortgages */
 if(g.pr<1&&d.kind==="go"&&!g.dbl&&!P.jail&&g.rnd>1&&(lvl||(g.turn*7+p*3+g.id)%5<3)){var t=findTrade(g,p,lvl);if(t&&(g.P[t.b].bot||(g.lh==null?-99:g.lh)<g.turn-g.n))return tid(t)}
 var bs=o.filter(function(x){return x[0]==="b"}).map(function(x){var j=+x.slice(2),r=B[j].r;return[x,(r[up(g,g.h[j])]-r[g.h[j]]*(g.h[j]?1:2))/hc(j),hc(j)]}).filter(function(x){return P.cash-x[2]>=sf}).sort(function(x,y){return y[1]-x[1]});if(bs.length&&(lvl||rnd(g)<.3))return bs[0][0];
 if(d.kind==="end"||P.jail){}var um=o.filter(function(x){return x[0]==="u"}).map(function(x){return+x.slice(2)}).filter(function(j){return P.cash-lift(j)>=sf+(full(g,j)?0:180)}).sort(function(x,y){return full(g,y)-full(g,x)||B[y].c-B[x].c});if(um.length)return"u:"+um[0];
 if(d.kind==="end")return"end";
 if(P.jail){var risky=DE.reduce(function(s,j){return s+(g.own[j]>=0&&g.own[j]!==p&&g.h[j]>2?1:0)},0)>2;if(lvl&&risky)return"roll";if(has("card"))return"card";if(has("pay")&&P.cash>150)return"pay"}
 return"roll"}
function coach(g){var d=dec(g),id=bot(clone(g),1),a=id.split(":"),i=+a[1],t="",w=[],P=g.P[d.who];
 if(a[0]==="t"){var q=parseT(g,id);t="Offer "+g.P[q.b].name+" a trade"+(q.H.length?" for "+q.H.map(function(j){return B[j].n}).join(" and "):"");w=[ends(swap(g,q),d.who,q.H).length?"It finishes a color set for you.":q.H.length?"It fits what you're collecting.":"You could use the cash.",(q.G.length?"You'd give "+q.G.map(function(j){return B[j].n}).join(" and "):"You'd give no property")+(q.c>0?" and "+money(q.c):q.c<0?", and get "+money(-q.c)+" too":"")+"."]}
 else if(a[0]==="b"){t="Build on "+B[i].n;w=["Rent there goes from "+money(rent(g,i))+" to "+money(B[i].r[up(g,g.h[i])])+".","You'd still have "+money(P.cash-hc(i))+"."]}
 else if(a[0]==="u"){t="Pay off "+B[i].n;w=["It earns rent again."]}else if(a[0]==="m"){t="Mortgage "+B[i].n;w=["You get "+money(B[i].c/2)+", and it earns nothing until you pay it off."]}else if(a[0]==="s"){t="Sell a building on "+B[i].n;w=["You get half its price back."]}
 else if(id==="buy"){t="Buy it";w=["More property means more rent, and more to trade with."]}else if(id==="pass"){t="Pass";w=[P.cash<B[d.i].c?"You can't pay for it.":"It would leave you short if you land on a pricey street next."]}
 else if(a[0]==="r"){t="Bid "+money(g.auc.bid+i);w=["It's still worth more than that to you."]}else if(id==="out"){t="Drop out";w=["It's going for more than it's worth to you."]}
 else if(a[0]==="up"){t="Offer "+money(g.bt.bid+i);w=["It's still worth more than that to you."]}else if(id==="skip"){t="Let it go";w=["The price is already as high as it's worth to you."]}
 else if(a[0]==="take"){t="Sell to "+g.P[i].name+" for "+money(g.bt.of[i]);w=[ends(DE.length?swap(g,{a:i,b:d.who,G:[],H:g.bt.X}):[],i,g.bt.X).length?"It finishes their set, but they're paying well for it.":"It's the best mix of a good price and not helping a rival too much."]}else if(id==="keep"){t="Keep it";w=["Nobody is offering enough."]}
 else if(id==="yes"){t="Take the deal";w=["It's worth more to you than what you give up."]}else if(id==="no"){t="Say no";w=[fair(g,g.tr,"b")?"They'd gain a lot more than you.":"It finishes their set. Ask for at least twice the price."]}
 else if(id==="pay"){t="Pay $50 and leave jail";w=["There's still property to buy out there."]}else if(id==="card"){t="Use your card";w=["It gets you out for free."]}else if(id==="bust"){t="You're out of money";w=["Selling everything wouldn't cover it."]}
 else if(id==="end"){t="End your turn";w=["Nothing else is worth paying for right now."]}else{t=P.jail?"Try for doubles":"Roll the dice";w=[P.jail?"Jail is a safe spot while rents are high.":"Keep some cash for rent."]}
 return{best:{id:id,t:t,why:w}}}
function final(g){return g.final}
var API={group:group,names:names,B:B,GR:GR,GI:GI,ST:ST,UT:UT,DE:DE,CK:CK,TK:TK,TC:TC,newGame:newGame,dec:dec,act:function(g,id){return act(g,id)},bot:bot,coach:coach,final:final,clone:clone,rent:rent,full:full,props:props,worth:worth,raise:raise,manage:manage,okTrade:okTrade,parseT:parseT,tid:tid,gains:gains,likes:likes,warm:warm,counter:counter,fair:fair,floorOf:floorOf,desperate:desperate,ends:ends,swap:swap,btList:btList,most:most,feel:feel,broke:broke,mood:mood,built:built,hc:hc,up:up,steps:steps,lift:lift,fam:fam,money:money,alive:alive,houses:houses};
if(typeof module!=="undefined"&&module.exports)module.exports=API;else root.RC=API})(typeof window!=="undefined"?window:globalThis);
