/* Clue for Game Night (Dec 26, 2026): rules, computer detectives, coach and wording. Suspects, mansion map and art are our own. */
(function(root){"use strict";
var S=[["Madame Fox","#ff5a5f"],["Captain Walrus","#3aa0ff"],["Countess Canary","#ffd23f"],["Lord Croak","#5fcf5a"],["Doctor Hoot","#b57bff"],["Chef Tabby","#ff9f1c"]];
var Wp=["Candlestick","Dagger","Lead pipe","Revolver","Rope","Wrench"];
/* rooms: name, [x, y, w, h] on a 30 x 19 floor, door squares just outside */
var RM=[["Kitchen",[0,0,8,4],[[6,4]]],["Ballroom",[10,0,10,4],[[9,2],[12,4],[17,4],[20,2]]],["Conservatory",[22,0,8,4],[[23,4]]],["Dining room",[0,7,8,5],[[8,9],[6,6]]],["Billiard room",[22,5,8,4],[[21,7],[27,9]]],["Library",[22,10,8,4],[[21,12],[24,9]]],["Lounge",[0,15,8,4],[[6,14]]],["Hall",[10,15,10,4],[[14,14],[15,14],[20,16]]],["Study",[22,15,8,4],[[23,14]]]];
var MID=[11,7,8,5],GW=30,GH=19,PASS={0:8,8:0,2:6,6:2},START=[[9,1],[20,1],[29,4],[20,18],[9,18],[0,5]];
var CARDS=[],i;for(i=0;i<6;i++)CARDS.push("s"+i);for(i=0;i<6;i++)CARDS.push("w"+i);for(i=0;i<9;i++)CARDS.push("r"+i);
function nm(c){var k=+c.slice(1);return c[0]==="s"?S[k][0]:c[0]==="w"?Wp[k]:RM[k][0]}
function the(c){return c[0]==="s"?nm(c):"the "+nm(c).toLowerCase()}
/* ---------- the floor ---------- */
var FREE={};(function(){function inn(b,x,y){return x>=b[0]&&x<b[0]+b[2]&&y>=b[1]&&y<b[1]+b[3]}for(var y=0;y<GH;y++)for(var x=0;x<GW;x++)if(!inn(MID,x,y)&&!RM.some(function(r){return inn(r[1],x,y)}))FREE[x+","+y]=1})();
/* steps from a square or a room to every room; the last step is the one through the door. You may walk past people, but not stop on one */
function routes(g,p){var P=g.P[p],from={},q=[],out={};
 function put(x,y,pr,d){var k=x+","+y;if(!FREE[k]||from[k])return;from[k]={p:pr,d:d,x:x,y:y};q.push(k)}
 if(P.at.r!=null)RM[P.at.r][2].forEach(function(c){put(c[0],c[1],null,1)});else{from[P.at.x+","+P.at.y]={p:null,d:0,x:P.at.x,y:P.at.y};q.push(P.at.x+","+P.at.y)}
 for(var i=0;i<q.length;i++){var c=from[q[i]];put(c.x+1,c.y,q[i],c.d+1);put(c.x-1,c.y,q[i],c.d+1);put(c.x,c.y+1,q[i],c.d+1);put(c.x,c.y-1,q[i],c.d+1)}
 RM.forEach(function(r,ri){if(P.at.r===ri)return;var b=null;r[2].forEach(function(c){var f=from[c[0]+","+c[1]];if(f&&(!b||f.d<b.d))b=f});if(!b)return;var path=[],k=b;while(k){if(k.d>0)path.unshift([k.x,k.y]);k=k.p?from[k.p]:null}out[ri]={d:b.d+1,path:path}});return out}
function rnd(g){var t=(g.rs=(g.rs+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
function shuffle(g,a){for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd(g)*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function L(g,t){g.log.push({t:t})}
function E(g,e){g.ev.push(e)}
var COLORS={Red:0,Blue:1,Yellow:2,Green:3,Purple:4,Orange:5};
function newGame(cfg){var o=Object.assign({dice:2,stay:"called",note:"seen",auto:0},cfg.opts||{});o.dice=+o.dice;
 var P=cfg.players.slice(0,6).map(function(p){return{name:p.name,bot:p.bot|0,coach:!!p.coach,id:p.id||null,hand:[],seen:{},out:false,called:false,pk:[]}}),n=P.length;
 var g={v:1,rs:(cfg.seed>>>0)||((Math.random()*2147483648)|0),o:o,P:P,n:n,log:[],turn:0,sug:[],ev:[],en:0,ph:"go",roll:null,wp:{},rc:{},res:null};g.id=g.rs;
 /* color teams play the suspect in their color */
 var used={};P.forEach(function(Q){var m=/^(\w+) team$/.exec(Q.name),c=m?COLORS[m[1]]:null;if(c!=null&&!used[c]){Q.s=c;used[c]=1}});P.forEach(function(Q){if(Q.s==null){for(var k=0;k<6;k++)if(!used[k]){Q.s=k;used[k]=1;break}}Q.at={x:START[Q.s][0],y:START[Q.s][1]}});
 var a=shuffle(g,CARDS.slice(0,6)),b=shuffle(g,CARDS.slice(6,12)),c=shuffle(g,CARDS.slice(12));g.env=[a.pop(),b.pop(),c.pop()];var deck=shuffle(g,a.concat(b,c));
 if(n===2)shuffle(g,[0,1,2,3,4,5,6,7,8]).slice(0,4).forEach(function(r){g.rc[r]=deck.pop()});
 g.cur=Math.floor(rnd(g)*n);for(var i=0;deck.length;i++)P[(g.cur+i)%n].hand.push(deck.pop());P.forEach(function(Q){Q.hand.sort(function(x,y){return CARDS.indexOf(x)-CARDS.indexOf(y)})});
 var rs=shuffle(g,[0,1,2,3,4,5,6,7,8]);for(i=0;i<6;i++)g.wp[i]=rs[i];
 for(i=0;i<6;i++)if(!used[i])g.np=(g.np||[]).concat([{s:i,at:{x:START[i][0],y:START[i][1]}}]);
 L(g,"Three cards go in the case file. The rest are dealt out."+(n===2?" With two players, four cards are hidden in rooms.":""));L(g,P[g.cur].name+" goes first.");return g}
function active(g){return g.P.filter(function(P){return !P.out}).length}
function next(g){g.ph="go";g.roll=null;g.last=null;g.turn++;for(var k=0;k<g.n;k++){g.cur=(g.cur+1)%g.n;if(!g.P[g.cur].out)break}}
function go1(g,P){var o=["roll"];if(P.at.r!=null&&PASS[P.at.r]!=null)o.push("pass");if(P.at.r!=null&&(P.called||g.o.stay==="any"))o.push("stay");return o}
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};var P=g.P[g.cur];
 if(g.ph==="go")return{who:g.cur,kind:"go",opts:go1(g,P),acc:true};
 if(g.ph==="move"){var R=routes(g,g.cur),o=Object.keys(R).map(function(r){return"m:"+r});return{who:g.cur,kind:"move",opts:o.length?o:["m:x"],R:R}}
 if(g.ph==="ask"){var a=[];for(var i=0;i<6;i++)for(var j=0;j<6;j++)a.push("s:"+i+":"+j);return{who:g.cur,kind:"ask",opts:a}}
 if(g.ph==="show")return{who:g.show.p,kind:"show",opts:g.show.c.map(function(c){return"c:"+c})};
 return{who:g.cur,kind:"after",opts:["end"],acc:true}}
function enter(g,p,r){var P=g.P[p];P.at={r:r};E(g,{k:"enter",p:p,r:r});if(g.rc[r]&&!P.seen[g.rc[r]]){P.seen[g.rc[r]]="r";P.pk.push(g.rc[r]);E(g,{k:"peek",p:p,r:r});L(g,P.name+" finds a hidden card in "+the("r"+r)+".")}g.ph="ask"}
function act(g,id){var d=dec(g),p=d.who,P=g.P[p];if(p<0)return false;var a=id.split(":"),acc=a[0]==="a"&&a.length===4&&d.acc;if(!acc&&d.opts.indexOf(id)<0)return false;g.ev=[];g.en++;
 if(acc)return accuse(g,p,"s"+a[1],"w"+a[2],"r"+a[3]);
 if(d.kind==="go"){P.called=false;
  if(id==="stay"){L(g,P.name+" stays in "+the("r"+P.at.r)+".");g.ph="ask";return true}
  if(id==="pass"){var to=PASS[P.at.r];L(g,P.name+" takes the secret passage to "+the("r"+to)+".");E(g,{k:"passage",p:p,a:P.at.r,r:to});enter(g,p,to);return true}
  g.roll=[1+Math.floor(rnd(g)*6)];if(g.o.dice===2)g.roll.push(1+Math.floor(rnd(g)*6));E(g,{k:"roll",p:p,d:g.roll.slice()});L(g,P.name+" rolls "+g.roll.reduce(function(x,y){return x+y},0)+".");g.ph="move";return true}
 if(d.kind==="move"){if(id==="m:x"){L(g,P.name+" can't move.");next(g);return true}var r=+a[1],R=d.R[r],n=g.roll.reduce(function(x,y){return x+y},0);
  if(R.d<=n){E(g,{k:"walk",p:p,path:R.path});L(g,P.name+" goes into "+the("r"+r)+".");enter(g,p,r)}else{var path=R.path.slice(0,n),full=function(e){return g.P.some(function(Q,i){return i!==p&&Q.at.x===e[0]&&Q.at.y===e[1]})};while(path.length&&full(path[path.length-1]))path.pop();var e=path[path.length-1];if(e){E(g,{k:"walk",p:p,path:path});P.at={x:e[0],y:e[1]}}L(g,P.name+" heads for "+the("r"+r)+".");next(g)}return true}
 if(d.kind==="ask"){var s=+a[1],w=+a[2],rm=P.at.r,Q=[{s:s,w:w}],i,q;g.wp[w]=rm;E(g,{k:"sug",p:p,s:s,w:w,r:rm});L(g,P.name+" asks: "+S[s][0]+", with the "+Wp[w].toLowerCase()+", in "+the("r"+rm)+"?");
  g.P.forEach(function(X){if(X.s===s&&X!==P&&X.at.r!==rm){X.at={r:rm};X.called=true;E(g,{k:"call",s:s,r:rm})}});(g.np||[]).forEach(function(X){if(X.s===s){X.at={r:rm};E(g,{k:"call",s:s,r:rm})}});
  var c=["s"+s,"w"+w,"r"+rm],rec={by:p,c:c,no:[],q:null,card:null};g.sug.push(rec);
  for(i=1;i<g.n;i++){q=(p+i)%g.n;var m=g.P[q].hand.filter(function(x){return c.indexOf(x)>=0});if(!m.length){rec.no.push(q);E(g,{k:"no",p:q});L(g,g.P[q].name+" can't show anything.");continue}
   if(m.length>1&&!g.P[q].bot&&!g.o.auto){g.ph="show";g.show={p:q,c:m};return true}
   showCard(g,q,m.length>1?pickShow(g,q,p,m):m[0]);return true}
  E(g,{k:"none"});L(g,"Nobody can show a card!");g.ph="after";return true}
 if(d.kind==="show"){showCard(g,p,a[1]);return true}
 next(g);return true}
function showCard(g,q,card){var rec=g.sug[g.sug.length-1];rec.q=q;rec.card=card;g.P[rec.by].seen[card]=q;(g.shown=g.shown||[]).push([q,rec.by,card]);E(g,{k:"card",p:q,to:rec.by});L(g,g.P[q].name+" shows "+g.P[rec.by].name+" a card.");g.show=null;g.ph="after"}
/* show a card this player has already seen, or one already out in the open; otherwise the least telling */
function pickShow(g,q,to,m){var sh=g.shown||[],a=m.filter(function(c){return sh.some(function(x){return x[0]===q&&x[1]===to&&x[2]===c})});if(a.length)return a[0];a=m.filter(function(c){return sh.some(function(x){return x[0]===q&&x[2]===c})});if(a.length)return a[0];return m[Math.floor(rnd(g)*m.length)]}
function accuse(g,p,s,w,r){var P=g.P[p],ok=s===g.env[0]&&w===g.env[1]&&r===g.env[2];E(g,{k:"acc",p:p,c:[s,w,r],ok:ok});L(g,P.name+" accuses "+nm(s)+", with "+the(w)+", in "+the(r)+".");
 if(ok){over(g,[p]);L(g,"That's it! "+P.name+" solves the case.");return true}
 P.out=true;P.wrong=[s,w,r];L(g,"Wrong! "+P.name+" is off the case, but still shows cards.");var A=active(g);if(A===0||A===1&&g.n>1){var l=g.P.findIndex(function(x){return !x.out});over(g,l<0?[]:[l]);if(l>=0)L(g,g.P[l].name+" is the last detective on the case and wins.");return true}
 next(g);return true}
function over(g,w){g.ph="over";g.final={winners:w,env:g.env.slice()}}
/* ---------- working it out ---------- */
/* K[card][owner]: 1 has it, 0 doesn't, undefined unknown. Owners: players 0..n-1, then the case file, then hidden room cards (2 players). */
function know(g,p,lv){var n=g.n,env=n,tab=n+1,own=[],K={},ch=true,bad=false,size={};for(var i=0;i<n;i++){own.push(i);size[i]=g.P[i].hand.length}own.push(env);size[env]=3;if(n===2){own.push(tab);size[tab]=4}
 CARDS.forEach(function(c){K[c]={}});function set(c,o,v){if(K[c][o]===undefined){K[c][o]=v;ch=true}else if(K[c][o]!==v)bad=true}
 var me=g.P[p];CARDS.forEach(function(c){set(c,p,me.hand.indexOf(c)>=0?1:0)});Object.keys(me.seen).forEach(function(c){set(c,me.seen[c]==="r"?tab:me.seen[c],1)});
 var cl=[];g.sug.forEach(function(s){s.no.forEach(function(q){s.c.forEach(function(c){set(c,q,0)})});if(s.q!=null&&s.by!==p&&s.q!==p)cl.push([s.q,s.c])});if(lv<1)cl=[];
 while(ch){ch=false;CARDS.forEach(function(c){var y=own.filter(function(o){return K[c][o]===1}),u=own.filter(function(o){return K[c][o]===undefined});if(y.length)u.forEach(function(o){set(c,o,0)});else if(u.length===1)set(c,u[0],1)});
  [[0,6],[6,12],[12,21]].forEach(function(R){var cs=CARDS.slice(R[0],R[1]),y=cs.filter(function(c){return K[c][env]===1}),u=cs.filter(function(c){return K[c][env]===undefined});if(y.length)u.forEach(function(c){set(c,env,0)});else if(u.length===1)set(u[0],env,1)});
  own.forEach(function(o){if(lv<1&&o<n)return;var y=CARDS.filter(function(c){return K[c][o]===1}).length,u=CARDS.filter(function(c){return K[c][o]===undefined});if(!u.length)return;if(y===size[o])u.forEach(function(c){set(c,o,0)});else if(y+u.length===size[o])u.forEach(function(c){set(c,o,1)})});
   if(lv>0)cl.forEach(function(x){var q=x[0];if(x[1].some(function(c){return K[c][q]===1}))return;var u=x[1].filter(function(c){return K[c][q]===undefined});if(u.length===1)set(u[0],q,1)})}
 K.env=env;K.tab=tab;K.bad=bad;var F=[[0,6],[6,12],[12,21]].map(function(R){return CARDS.slice(R[0],R[1]).filter(function(c){return K[c][env]!==0})});K.left=F;K.solved=F.every(function(f){return f.length===1})?F.map(function(f){return f[0]}):null;return K}
/* ---------- computer detectives and the coach ---------- */
function pick(g,a){return a[Math.floor(rnd(g)*a.length)]}
function think(g,lv){var d=dec(g),p=d.who,P=g.P[p],K=know(g,p,lv);if(d.acc&&K.solved&&(lv||rnd(g)<.75))return{id:"a:"+K.solved.map(function(c){return c.slice(1)}).join(":"),k:"acc",K:K};
 /* is there still something to learn by asking? */
 var opn=function(c){for(var q=0;q<g.n;q++)if(q!==p&&K[c][q]===undefined)return true;return false},use=[0,1].some(function(i){return K.left[i].length>1&&K.left[i].some(opn)});
 var rv=function(r){var c="r"+r;if(g.rc[r]&&!P.seen[g.rc[r]])return 4;if(!use&&!(K.left[2].length>1&&opn(c)))return .02;if(K.left[2].length===1)return K[c][K.env]===1||P.hand.indexOf(c)>=0?3:.6;return K.left[2].indexOf(c)>=0?3:P.hand.indexOf(c)>=0?1:.4};
 if(d.kind==="go"){var st=d.opts.indexOf("stay")>=0,la=g.sug.filter(function(x){return x.by===p}).pop(),again=st&&!P.called&&la&&la.c[2]==="r"+P.at.r;/* asked here last turn: usually move on */
  if(st&&rv(P.at.r)>=3&&(!again||rnd(g)<.25))return{id:"stay",K:K};if(d.opts.indexOf("pass")>=0&&rv(PASS[P.at.r])>=3)return{id:"pass",K:K};if(st&&!again&&rv(P.at.r)>=1&&rnd(g)<.4)return{id:"stay",K:K};return{id:"roll",K:K}}
 if(d.kind==="move"){if(d.opts[0]==="m:x")return{id:"m:x",K:K};var n=g.roll.reduce(function(x,y){return x+y},0),b=null,bv=-1e9;Object.keys(d.R).forEach(function(r){var q=d.R[r],late=Math.max(0,Math.ceil((q.d-n)/(g.o.dice===2?7:3.5))),v=rv(+r)*(q.d<=n?1:Math.pow(.55,late))+(q.d<=n?.5:0)+rnd(g)*.12+(lv?0:rnd(g)*1.2);if(v>bv){bv=v;b=r}});return{id:"m:"+b,K:K}}
 if(d.kind==="ask"){var ch=function(ci,pre){var left=K.left[ci],all=CARDS.slice(ci*6,ci*6+6),mine=all.filter(function(c){return P.hand.indexOf(c)>=0});
   if(left.length>1){if(!lv)return pick(g,rnd(g)<.8?left:all);/* the card most detectives could still be holding */var bs=null,bq=-1;left.forEach(function(c){var u=0;for(var q=0;q<g.n;q++)if(q!==p&&K[c][q]===undefined)u++;u+=rnd(g)*.9;if(u>bq){bq=u;bs=c}});return bs}
   return lv&&mine.length?pick(g,mine):left[0]};var s=ch(0),w=ch(1);return{id:"s:"+s.slice(1)+":"+w.slice(1),K:K}}
 if(d.kind==="show")return{id:"c:"+pickShow(g,p,g.cur,g.show.c),K:K};
 return{id:"end",K:K}}
function bot(g,lv){return think(g,lv?1:0).id}
function clone(g){return JSON.parse(JSON.stringify(g))}
function coach(g){var d=dec(g),h=clone(g),t=think(h,1),K=t.K,a=t.id.split(":"),x="",y=[];
 if(a[0]==="a"){x="Solve it: "+nm("s"+a[1])+", "+Wp[a[2]].toLowerCase()+", "+RM[a[3]][0].toLowerCase();y=["Everything else has been ruled out."]}
 else if(t.id==="roll"){x="Roll the dice";y=["Head for a room you haven't ruled out."]}else if(t.id==="pass"){x="Take the secret passage";y=["It goes to "+the("r"+PASS[g.P[g.cur].at.r])+" without rolling."]}else if(t.id==="stay"){x="Stay and ask here";y=["You're already in a useful room."]}
 else if(a[0]==="m"){x=t.id==="m:x"?"Wait here":"Go for "+the("r"+a[1]);y=[K.left[2].indexOf("r"+a[1])>=0?"This room could still be the one.":"It's close, and you can test suspects and weapons there."]}
 else if(a[0]==="s"){x="Ask about "+nm("s"+a[1])+" and the "+Wp[a[2]].toLowerCase();y=[K.left[0].length>1?nm("s"+a[1])+" is still a mystery.":"You already know who did it, so this hides what you know.",K.left[1].length>1?"So is the "+Wp[a[2]].toLowerCase()+".":"You already know the weapon."]}
 else if(a[0]==="c"){x="Show "+nm(a[1]);y=["It gives away the least."]}else{x="End your turn";y=["Still "+K.left[0].length+" suspects, "+K.left[1].length+" weapons and "+K.left[2].length+" rooms to go."]}
 return{best:{id:t.id,t:x,why:y}}}
root.CL={S:S,W:Wp,RM:RM,MID:MID,GW:GW,GH:GH,FREE:FREE,PASS:PASS,START:START,CARDS:CARDS,nm:nm,the:the,newGame:newGame,dec:dec,act:act,bot:bot,coach:coach,clone:clone,know:know,routes:routes};
if(typeof module!=="undefined")module.exports=root.CL})(typeof window!=="undefined"?window:globalThis);
