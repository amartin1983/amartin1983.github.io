/* gnseats v3 (Dec 24, 2026; v3: the 👑 host and waiting for dropped phones): the 👥 Players panel for every online / TV + phones game that uses the shared room code.
   - TV or host: swap someone in, let the computer play, or remove a player. Any player: hand over the phone, or say they're done.
   - People who scan mid-game: take over a computer player, join on the spot (games in ADD), or play from the next round (Rematch seats them).
   - Team games (TEAM): pick your team in the waiting room.
   - 👑 Host: Angel's phone becomes the host of any online or TV game he sits in. The host can hand it to someone; Angel can always take it back.
     TV rooms: the TV keeps running the game (cfg/host) and the people-host is g/<gid>/boss. Online rooms: cfg/host itself moves.
   - Dropped phones: the game waits. Only the host (or the TV's Players panel) brings in the computer; the person gets the seat back when they return.
   Loaded by gnnight.js. Uses the page's own G, NET, ref(), stEdit(), netRematch(). */
(function(){"use strict";try{
 var W=window,d=document;if(W.__gnseats)return;
 var SEG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";
 /* tested by adding computer players at random moments, 240 games each; the value lists phases to wait out */
 var ADD={triviamurder:[],shotinthedark:[],popcorn:[],lightningtrivia:[],disneytrivia:[],smart10:[],linkee:[],timeline:[],witsandwagers:[],wise:["vote"],poorlyexplained:[],herdmentality:[],huesandcues:[],surveysays:[],firsttoworst:[],scattergories:[],boggle:[],snakeoil:[],lcr:[],loteria:[],liarsdice:[],monikers:[],decrypto:[]};
 var TEAM={monikers:["🟠 Orange","🔵 Blue"],decrypto:["🔴 Red","🔵 Blue"],surveysays:["🔴 Red","🔵 Blue"]}[SEG]||null;
 var $=function(i){return d.getElementById(i)},E=null,watch={},sub=null,cur=null,want=false,rem=false,view=null,onlyWatch=false;
 function ok(){try{return typeof netRematch==="function"&&typeof stEdit==="function"&&!!NET}catch(e){return false}}
 function on(){try{return !!(NET.on&&NET.gid&&NET.db)}catch(e){return false}}
 function game(){try{return on()&&G&&(MODE==="online"||MODE==="tv")?G:null}catch(e){return null}}
 function LG(k){try{return localStorage.getItem(k)}catch(e){return null}} function LSs(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
 function wide(){return innerWidth>=900&&innerWidth>innerHeight*1.3}
 function myName(){try{var m=W.GNN&&GNN.me&&GNN.me();return String(m&&m.name||"").trim().slice(0,16)}catch(e){return""}}
 function boss(){try{return !!NET.isHost}catch(e){return false}}
 function uniq(n,L){var b=n,i=2,has=function(x){return L.some(function(p){return String(p).toLowerCase()===x.toLowerCase()})};while(has(n))n=b.slice(0,14)+" "+i++;return n}
 function maxP(){try{var o=[].map.call($("gMax").options,function(x){return +x.value||+x.textContent||0});var m=o.length?Math.max.apply(0,o):0;return m>0?m:NET.cfg&&NET.cfg.max||8}catch(e){return NET.cfg&&NET.cfg.max||8}}
 function minP(){try{return +($("rmStart").onclick.toString().match(/ss\.length\+bots<(\d+)/)||[])[1]||2}catch(e){return 2}}
 function isOut(){return on()&&LG("gn_out_"+NET.gid)==="1"}
 function waiting(){return Object.keys(watch).filter(function(u){var w=watch[u];return w&&w.name&&!w.no&&isHere(u)&&!(G&&G.P.some(function(P){return P.id===u}))}).map(function(u){return{uid:u,name:String(watch[u].name).slice(0,16)}})}
 function isBot(P){return P.bot===1||P.bot===3}
 function canAdd(g){return !!ADD[SEG]&&!!E&&g&&g.ph!=="over"&&g.P.length<maxP()}

 /* ---- 👑 the host ---- */
 var bossU=null,bossOK=false,bsub=null,raw=false;
 try{raw=!!NET.isHost;Object.defineProperty(NET,"isHost",{configurable:true,enumerable:true,get:function(){return raw||!!(bossU&&!NET.tv&&bossU===NET.uid&&NET.cfg&&NET.cfg.tv)},set:function(v){raw=!!v}})}catch(e){}
 function angel(){var s=NET.seats&&NET.seats[NET.uid];return /^angel\b/i.test(myName()||s&&s.name||"")}
 function hostU(){return NET.cfg?NET.cfg.tv?bossU:NET.cfg.host:null}
 function hostN(){var u=hostU();if(!u)return"";var P=G&&G.P.filter(function(x){return x.id===u})[0],s=NET.seats&&NET.seats[u];return P&&P.name||s&&s.name||""}
 function seated(){return NET.me>=0&&!!G||!!(NET.seats&&NET.seats[NET.uid])}
 function setHost(u){if(!NET.cfg)return Promise.resolve();if(NET.cfg.tv)return ref("g/"+NET.gid+"/boss").set(u||null);if(!u)return Promise.resolve();ref("lobby/"+NET.gid+"/host").set(u);return ref("g/"+NET.gid+"/cfg/host").set(u)}
 function redraw(){try{if(G)render();else if(typeof drawRoom==="function")drawRoom()}catch(e){}}
 function claim(){if(NET.tv||!NET.cfg||!angel()||!seated()||NET.cfg.tv&&!bossOK||isOut())return;var k="gn_hc_"+NET.gid;if(LG(k))return;LSs(k,"1");if(hostU()===NET.uid)return;setHost(NET.uid).then(function(){say("👑 You're the host.")}).catch(function(){LSs(k,null)})}
 function roomHost(){var R=$("rmSeats");if(!R||!on()||G)return;css();var u=hostU(),me=NET.uid,mine=u===me||NET.tv||raw&&!NET.cfg.tv;
  [].forEach.call(R.querySelectorAll("[data-gnuid]"),function(r){var x=r.getAttribute("data-gnuid"),b=r.querySelector("b");if(x===u&&b&&NET.cfg.tv){var t=d.createElement("span");t.className="small muted";t.textContent="👑 host";b.parentNode.insertBefore(t,b.nextSibling)}
   if(mine&&x!==u){var c=d.createElement("button");c.type="button";c.className="gnTm";c.textContent="👑 Make host";c.onclick=function(){setHost(x)};r.insertBefore(c,r.querySelector("[data-kick]"))}});
  if(!mine&&angel()&&seated()){var h=d.createElement("button");h.type="button";h.className="btn sec";h.textContent="👑 Take over as host"+(hostN()?" from "+hostN():"");h.onclick=function(){setHost(me)};R.appendChild(h)}}
 /* ---- dropped phones: wait for them ---- */
 var gone0={},quiet={},abusy=false;
 function blocks(g){var Z=W.__gnsim,o=[];try{if(Z&&Z.dec0){var dd=Z.dec0(g);if(Z.isNext(dd))return o;o=Z.sim(g)?Z.owe(g):[dd.who]}else if(E){o=[E.dec(g).who]}}catch(x){}
  return o.filter(function(i){var P=g.P[i];return i>=0&&P&&P.id&&!P.bot&&!isHere(P.id)})}
 function awayBar(g){var b=$("gnAw"),now=Date.now(),L=g&&g.ph!=="over"&&(NET.tv||boss())?blocks(g):[],keep={};
  L.forEach(function(i){var u=g.P[i].id;keep[u]=gone0[u]||now});gone0=keep;Object.keys(quiet).forEach(function(u){if(isHere(u))delete quiet[u]});
  L=L.filter(function(i){var u=g.P[i].id;return i!==NET.me&&now-gone0[u]>5000&&(NET.tv||!quiet[u])});
  if(!L.length||$("gnPl")){if(b)b.remove();return}css();var P=g.P[L[0]],n=esc(P.name),hn=esc(hostN()),k=P.id+NET.tv+hn+L.length;if(!b){b=d.createElement("div");b.id="gnAw";d.body.appendChild(b)}if(b.__k===k)return;b.__k=k;b.className=NET.tv?"tv":"";
  if(NET.tv){b.innerHTML="📵 "+n+"'s phone dropped. Waiting for "+n+"…<small>"+(hn?"👑 "+hn+" can":"👥 Players can")+" let the computer play instead</small>";return}
  b.innerHTML="<b>📵 "+n+"'s phone dropped. The game is waiting.</b><div><button type='button' class='go'>🤖 Computer plays for "+n+"</button><button type='button'>⏳ Keep waiting</button></div>";
  var B=b.querySelectorAll("button");B[0].onclick=function(){var i=G.P.findIndex(function(x){return x.id===P.id});b.remove();if(i>=0)setAuto(i,1)};B[1].onclick=function(){quiet[P.id]=1;b.remove()}}
 function comeBack(g){if(abusy||!g||g.ph==="over"||!(NET.tv||raw))return;var i=g.P.findIndex(function(P){return P.bot===2&&P.aw&&P.id&&isHere(P.id)});if(i<0)return;abusy=true;var n=g.P[i].name;Promise.resolve(setAuto(i,0)).then(function(){abusy=false;say("👋 "+esc(n)+" is back!")},function(){abusy=false})}

 /* ---- changes to the shared game (each one is a checked transaction) ---- */
 function seat(uid,name){return ref("g/"+NET.gid+"/seats/"+uid).set({name:name,t:Date.now()})}
 function passHost(old){try{if(old&&bossU===old&&NET.cfg&&NET.cfg.tv)setHost(null);if(old&&NET.cfg&&NET.cfg.host===old){var P=G.P.filter(function(x){return x.id&&x.id!==old&&!x.bot&&isHere(x.id)})[0];if(P){ref("g/"+NET.gid+"/cfg/host").set(P.id);ref("lobby/"+NET.gid+"/host").set(P.id)}}}catch(e){}}
 async function swapIn(i,uid,name){var old=G.P[i].id,nm=name,okk=await stEdit(function(g){var P=g.P[i];if(!P||P.id!==old||g.P.some(function(x){return x.id===uid}))return false;
   nm=uniq(name,g.P.filter(function(x,k){return k!==i}).map(function(x){return x.name}));if(old&&!isBot(P))g.gnOut=(g.gnOut||[]).filter(function(u){return u!==uid}).concat([old]);else g.gnOut=(g.gnOut||[]).filter(function(u){return u!==uid});P.id=uid;P.name=nm;P.bot=0;P.coach=false;delete P.gx});
  if(okk){passHost(old);if(old)ref("g/"+NET.gid+"/seats/"+old).remove();seat(uid,nm)}return okk}
 async function removeP(i){var old=G.P[i].id;var okk=await stEdit(function(g){var P=g.P[i];if(!P||P.id!==old)return false;if(old)g.gnOut=(g.gnOut||[]).concat([old]);P.id=null;P.bot=1;P.gx=canCut(g)?2:1;try{cut(g)}catch(e){P.gx=1}});if(okk){passHost(old);if(old)ref("g/"+NET.gid+"/seats/"+old).remove()}return okk}
 async function rename(i,n){var me=G.P[i].id,nm=n;var okk=await stEdit(function(g){var P=g.P[i];if(!P||P.id!==me)return false;nm=uniq(n,g.P.filter(function(x,k){return k!==i}).map(function(x){return x.name}));P.name=nm});if(okk&&me)ref("g/"+NET.gid+"/seats/"+me+"/name").set(nm);return okk}
 /* taking someone out for good: at a clean moment (nobody has answered yet) their seat is cut out and everyone behind moves up.
    ok(g,x) = clean moment; i = fields that hold one player; l = lists of players; f = the rest. Every spec was played out by computers. */
 function q0(ph,k){return function(g){return g.ph===ph&&g.qi===0&&(!k||!g[k])}}
 var CUT={
  triviamurder:{ok:function(g,x){return g.ph==="q"&&g.qi===0&&g.P.some(function(P,i){return i!==x&&P.alive})},i:["first"],l:["q"]},
  shotinthedark:{ok:function(g){return g.ph==="guess"&&g.done===0},i:["first","cur"]},
  popcorn:{ok:q0("q","stage"),i:["first"],l:["q"]},
  lightningtrivia:{ok:function(g){return g.ph==="intro"||g.ph==="q"&&g.qi===0},i:["first"],l:["q"]},
  disneytrivia:{ok:function(g){return g.ph==="intro"||g.ph==="q"&&g.qi===0},i:["first"],l:["q"]},
  smart10:{ok:function(g){return g.ph==="play"&&g.ans.every(function(a){return a===null})&&g.P.every(function(P){return P.st==="in"})},i:["first","cur"]},
  linkee:{ok:function(g){return g.ph==="play"&&g.qi===0&&g.q.length>1&&g.s===1},i:["first"],l:["q"]},
  timeline:{ok:function(g){return g.ph==="place"&&!g.pend},i:["cur"]},
  witsandwagers:{ok:q0("guess"),i:["first"],l:["q"]},
  wise:{ok:function(g){return g.ph==="pick"},i:["first","rd"]},
  poorlyexplained:{ok:q0("q","hint"),i:["first","rd"],l:["q"]},
  herdmentality:{ok:q0("pick"),i:["first"],l:["qq"],f:function(g,x){g.cow=g.cow===x?-1:g.cow>x?g.cow-1:g.cow}},
  huesandcues:{ok:function(g){return g.ph==="cue"},i:["first","cg"]},
  firsttoworst:{ok:function(g){return g.ph==="rank"&&!g.rank},i:["ranker"]},
  scattergories:{ok:function(g,x){return g.ph==="find"&&g.P.some(function(P,i){return i!==x&&!P.done})}},
  boggle:{ok:function(g,x){return g.ph==="find"&&g.P.some(function(P,i){return i!==x&&!P.done})}},
  snakeoil:{ok:function(g,x){return g.ph==="sell"&&g.qi===0&&g.buyer!==x},i:["buyer"],l:["q"]},
  lcr:{ok:function(g,x){return g.ph==="roll"&&g.P.filter(function(P,i){return i!==x&&P.c>0}).length>1},i:["cur"],f:function(g,x,P){g.pot+=P.c;g.rw=-1;for(var k=0;k<g.P.length&&!(g.P[g.cur].c>0);k++)g.cur=(g.cur+1)%g.P.length;(g.hist||[]).forEach(function(h){if(Array.isArray(h))h.splice(x,1)})}},
  liarsdice:{ok:function(g,x){return g.ph==="bid"&&!g.bid&&g.P.filter(function(P,i){return i!==x&&P.n>0}).length>1},i:["cur"],f:function(g){for(var k=0;k<g.P.length&&!(g.P[g.cur].n>0);k++)g.cur=(g.cur+1)%g.P.length;g.hist=[]}}};
 function canCut(g){return !!CUT[SEG]&&g&&g.P.length>minP()}
 function cut(g){var C=CUT[SEG],x=g.P.findIndex(function(P){return P.gx===2});if(!C||x<0||g.P.length<=minP()||g.ph==="over"||!C.ok(g,x))return false;
  var n=g.P.length,P=g.P[x],mp=function(v){return v>x?v-1:v};
  for(var k in g)if(k!=="P"&&Array.isArray(g[k])&&(C.l||[]).indexOf(k)<0&&k==="pt"&&g[k].length===n)g[k].splice(x,1);
  g.P.splice(x,1);if(g.n===n)g.n=n-1;
  (C.i||[]).forEach(function(k){if(typeof g[k]==="number")g[k]=g[k]===x?x%(n-1):mp(g[k])});
  (C.l||[]).forEach(function(k){if(Array.isArray(g[k]))g[k]=g[k].filter(function(v){return v!==x}).map(mp)});
  if("last" in g&&g.last&&typeof g.last==="object")g.last=null;
  (g.hist||[]).forEach(function(h){if(h&&Array.isArray(h.W))h.W=h.W.filter(function(v){return v!==x}).map(mp);["rd","cg","ranker"].forEach(function(k){if(h&&typeof h[k]==="number")h[k]=h[k]===x?-1:mp(h[k])})});
  if(C.f)C.f(g,x,P);if((g.gnGone=g.gnGone||[]).indexOf(P.name)<0)g.gnGone.push(P.name);return true}
 function cutNow(){return stEdit(function(g){return cut(g)?undefined:false})}
 /* a new seat in a running game: the newcomer gets the record a fresh game would give them */
 function grow(g,np){var n=g.P.length,F=newG({players:g.P.map(function(P){return{name:P.name,id:P.id,bot:P.bot,coach:P.coach}}).concat([np]),opts:JSON.parse(JSON.stringify(g.o||{})),live:1,seen:[],seed:(Math.random()*2147483648)|0});
  if(!F||F.P.length!==n+1||F.P[n].name!==np.name)return false;
  for(var x in F){if(x==="P"||x==="log"||x==="q"||x==="qq")continue;var a=F[x],b=g[x];if(Array.isArray(a)&&Array.isArray(b)&&a.length===n+1&&b.length===n)b.push(a[n])}
  g.P.push(F.P[n]);if(g.n===n)g.n=n+1;return true}
 async function addNow(uid,name){if(!canAdd(G)||ADD[SEG].indexOf(G.ph)>=0)return false;var nm=name,okk=await stEdit(function(g){if(g.ph==="over"||ADD[SEG].indexOf(g.ph)>=0||g.P.some(function(x){return x.id===uid})||g.P.length>=maxP())return false;nm=uniq(name,g.P.map(function(x){return x.name}));g.gnOut=(g.gnOut||[]).filter(function(u){return u!==uid});try{return grow(g,{name:nm,id:uid,bot:0,coach:false})}catch(e){return false}});if(okk)seat(uid,nm);return okk}

 /* ---- new rounds: Rematch seats people who are waiting, leaves out people who left; team games honor team picks ---- */
 var newG=null;
 function roster(L){var out=G.P.filter(function(P){return P.gx}).map(function(P){return P.name}),mn=minP(),mx=maxP(),w=waiting();
  L=L.slice();w.forEach(function(x){var nm=uniq(x.name,L.map(function(p){return p.name})),np={name:nm,id:x.uid,bot:0},k=L.findIndex(function(p){return out.indexOf(p.name)>=0});if(k<0&&L.length>=mx)k=L.findIndex(function(p){return p.bot===1||p.bot===3});if(k>=0){np.name=uniq(x.name,L.filter(function(p,i){return i!==k}).map(function(p){return p.name}));L[k]=np}else if(L.length<mx)L.push(np);else return;seat(x.uid,np.name)});
  for(var i=L.length-1;i>=0&&L.length>mn;i--)if(!L[i].id&&out.indexOf(L[i].name)>=0)L.splice(i,1);
  return L}
 function teams(L){var S=NET.seats||{},A=[],B=[],F=[],ca=Math.ceil(L.length/2),cb=L.length-ca,t=function(p){var s=p.id&&S[p.id];return s&&(s.tm===0||s.tm===1)?s.tm:-1};
  if(!L.some(function(p){return t(p)>=0}))return L;
  L.forEach(function(p){var k=t(p);if(k===0&&A.length<ca)A.push(p);else if(k===1&&B.length<cb)B.push(p);else F.push(p)});
  F.forEach(function(p){(A.length<ca?A:B).push(p)});return L.map(function(x,i){return i%2?B[(i-1)/2]:A[i/2]})}
 function hook(){if(E||!ok())return;var m=String(netRematch).match(/=\s*(\w+)\.newGame\(/);if(!m)return;try{E=(0,eval)(m[1])}catch(e){return}newG=E.newGame.bind(E);
  E.newGame=function(c){try{if(c&&c.players&&on()){var L=c.players;if(rem)L=roster(L);if(TEAM&&L.some(function(p){return p.id}))L=teams(L);if(L!==c.players)c=Object.assign({},c,{players:L})}}catch(e){}var F=newG(c);try{if(rem&&G)F.P.forEach(function(P){var o=P.id&&P.bot===2&&G.P.filter(function(x){return x.id===P.id})[0];if(o&&o.aw)P.aw=1})}catch(e){}return F};
  if(typeof setAuto==="function")W.setAuto=function(i,v){var u=G&&G.P[i]&&G.P[i].id,aw=v&&u&&!isHere(u);return stEdit(function(g){var P=g.P[i];if(!P||(P.bot&&P.bot!==2))return false;P.bot=v?2:0;if(aw)P.aw=1;else delete P.aw})};
  var nr=netRematch;W.netRematch=function(){rem=true;try{return nr.apply(this,arguments)}finally{rem=false}};
  if(typeof drawRoom==="function"){var dr=drawRoom;W.drawRoom=function(){var r=dr.apply(this,arguments);try{pick()}catch(e){}try{roomHost()}catch(e){}return r}}}

 /* ---- waiting room: pick a team ---- */
 function setT(u,v){ref("g/"+NET.gid+"/seats/"+u+"/tm").set(v)}
 function pick(){if(!TEAM||!on()||G||!$("rmSeats"))return;var S=NET.seats||{},any=false;
  [].forEach.call($("rmSeats").querySelectorAll("[data-gnuid]"),function(r){var u=r.getAttribute("data-gnuid"),s=S[u];if(!s)return;any=true;var b=d.createElement("button"),v=s.tm;b.type="button";b.className="gnTm"+(v===0||v===1?" t"+v:"");b.textContent=v===0||v===1?TEAM[v]:"Any team";b.setAttribute("aria-label","Team for "+s.name);
   if(boss()||u===NET.uid)b.onclick=function(){setT(u,v===0?1:v===1?null:0)};else b.disabled=true;r.insertBefore(b,r.querySelector("[data-kick]"))});
  css();if(!any||NET.tv)return;var me=S[NET.uid],h=d.createElement("div");h.className="gnTmB";
  h.innerHTML=(me?"<b>Which team do you want?</b><div>"+[0,1].map(function(i){return'<button type="button" class="gnTm t'+i+(me.tm===i?" on":"")+'" data-t="'+i+'">'+(me.tm===i?"✓ ":"")+TEAM[i]+"</button>"}).join("")+"</div>":"")+"<small>Teams have to be even. With an odd number, "+TEAM[0]+" gets the extra person, so someone may get moved.</small>";
  [].forEach.call(h.querySelectorAll("[data-t]"),function(b){b.onclick=function(){var i=+b.dataset.t;setT(NET.uid,me.tm===i?null:i)}});$("rmSeats").appendChild(h);css()}

 /* ---- the panel ---- */
 function css(){if($("gnSeS"))return;var s=d.createElement("style");s.id="gnSeS";s.textContent=
 "#gnPl{position:fixed;inset:0;z-index:99996;background:rgba(0,0,0,.66);display:grid;place-items:center;padding:12px;font:16px/1.35 system-ui,-apple-system,sans-serif}#gnPl *{box-sizing:border-box}#gnPl .p{width:min(560px,100%);max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;background:#1f1b17;color:#fff6e4;border-radius:20px;padding:14px;box-shadow:0 16px 40px rgba(0,0,0,.5)}#gnPl h2{font:800 21px system-ui,sans-serif;margin:0;color:#fff6e4;text-align:left;flex:1;text-shadow:none;letter-spacing:0}#gnPl .hd{display:flex;align-items:center;gap:8px;margin-bottom:8px}#gnPl .rw{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.07);margin-bottom:6px}#gnPl .rw b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gnPl .rw small{color:#d8cbb4;font-size:13px;white-space:nowrap}#gnPl p{margin:6px 2px 10px;font-size:15px;color:#e6dac5}#gnPl button,#gnWt button{font:700 16px system-ui,sans-serif;border:0;border-radius:12px;padding:11px 14px;min-height:44px;background:rgba(255,255,255,.14);color:#fff6e4;cursor:pointer;text-shadow:none;box-shadow:none}#gnPl .bg{display:block;width:100%;margin-bottom:7px;text-align:left}#gnPl .bg small{display:block;font:600 13px/1.3 system-ui,sans-serif;opacity:.85;margin-top:2px}#gnQR{background:#fff;border-radius:14px;padding:12px;width:min(300px,62vh,74vw);margin:4px auto 10px}#gnQR svg{display:block;width:100%;height:auto}#gnPl .go,#gnWt .go{background:#f4c24a;color:#2a1d0a}#gnPl .rd{background:#7c2a24;color:#fff}#gnPl button:focus{outline:3px solid #fff;outline-offset:1px}#gnPl input,#gnWt input{width:100%;font:16px system-ui;padding:11px;border-radius:10px;border:2px solid #f4c24a;background:#fff;color:#222;margin:4px 0 9px}#gnPl h4{margin:12px 2px 6px;font:800 14px system-ui;color:#f4c24a;text-align:left}"+
 "#gnWt{background:#1f1b17;color:#fff6e4;border:1px solid rgba(244,194,74,.6);border-radius:14px;padding:11px 12px;margin:8px 0;font:15px/1.35 system-ui,sans-serif;text-align:left}#gnWt b{display:block;margin-bottom:7px;font-size:16px}#gnWt .r{display:flex;flex-wrap:wrap;gap:7px}"+
 "#gnPB{font:700 14px system-ui,sans-serif;white-space:nowrap;padding:8px 13px;border-radius:99px;border:1px solid rgba(255,255,255,.35);background:rgba(20,16,12,.5);color:#fff;cursor:pointer;min-height:0}#gnPB:focus{outline:3px solid #f4c24a}#gnPB .n{background:#f4c24a;color:#2a1d0a;border-radius:99px;padding:1px 7px;margin-left:6px}"+
 ".gnTm{font:700 13px system-ui,sans-serif;border:2px solid transparent;border-radius:99px;padding:7px 12px;min-height:36px;background:rgba(127,127,127,.35);color:inherit;cursor:pointer;margin:0 4px;white-space:nowrap}.gnTm.t0{background:#b5541a;color:#fff}.gnTm.t1{background:#245fae;color:#fff}.gnTm.on{border-color:#ffd23f}.gnTm:disabled{opacity:1;cursor:default}.gnTmB{padding:10px 4px 4px;font:15px/1.35 system-ui,sans-serif}.gnTmB div{display:flex;gap:8px;margin:8px 0}.gnTmB div .gnTm{flex:1;padding:13px 8px;font-size:16px;margin:0}.gnTmB small{display:block;opacity:.8}#gnAw{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99990;background:#1f1b17;color:#fff6e4;border:2px solid #f4c24a;border-radius:16px;padding:12px 14px;font:16px/1.35 system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.55);max-width:560px;margin:0 auto}#gnAw div{display:flex;gap:8px;margin-top:9px;flex-wrap:wrap}#gnAw button{flex:1;font:700 15px system-ui,sans-serif;border:0;border-radius:12px;padding:12px;min-height:44px;background:rgba(255,255,255,.15);color:#fff6e4;cursor:pointer}#gnAw .go{background:#f4c24a;color:#2a1d0a}#gnAw.tv{width:max-content;max-width:80vw;bottom:14px;text-align:center;font-weight:800;font-size:clamp(17px,1.9vw,30px)}#gnAw small{display:block;font-weight:600;font-size:.72em;opacity:.85}";
 if(SEG==="decrypto"||SEG==="surveysays")s.textContent+=".gnTm.t0{background:#a92e2e}";d.head.appendChild(s)}
 function close(){var p=$("gnPl");if(p)p.remove();view=null}
 function open(v){css();if(!game())return;close();view=v||{k:"list"};var o=d.createElement("div");o.id="gnPl";o.innerHTML='<div class="p" role="dialog" aria-label="Players"></div>';o.onclick=function(e){e.stopPropagation();if(e.target===o)close()};d.body.appendChild(o);draw(true)}
 function twice(b,t,f){if(b.dataset.s){f();return}b.dataset.s=1;var o=b.innerHTML;b.textContent=t;setTimeout(function(){if(b.isConnected){delete b.dataset.s;b.innerHTML=o}},4500)}
 var say=function(t){try{tip(t)}catch(e){}};
 function draw(foc){var o=$("gnPl"),g=game();if(!o)return;if(!g){close();return}var p=o.firstChild,w=waiting(),A=[],h="",v=view,B=function(c,t,f){A.push(f);return'<button type="button" class="'+c+'" data-a="'+(A.length-1)+'">'+t+"</button>"};
  if(v.k==="qr"){var qi=g.P.findIndex(function(P){return P.id&&P.id===v.id}),mq=v.id===NET.uid;if(qi<0){close();return}
   h='<div class="hd"><h2>'+(mq?"Who's taking your spot?":"Take "+esc(g.P[qi].name)+"'s spot")+"</h2>"+B("","‹ Back",function(){view=mq?{k:"leave"}:{k:"one",i:qi,id:v.id};draw(true)})+'</div><div id="gnQR"></div><p style="text-align:center"><b>Scan this with the new player\'s camera.</b><br>They get '+(mq?"your":esc(g.P[qi].name)+"'s")+" score and keep playing right away.</p>"}
  else if(v.k==="leave"){var li=NET.me,lp=g.P[li];if(!lp||NET.tv){close();return}var ph2=g.ph!=="over",full=canCut(g);
   h='<div class="hd"><h2>🚪 Leaving, '+esc(lp.name)+"?</h2>"+B("","‹ Keep playing",close)+"</div>";
   w.forEach(function(x){h+=B("bg go","🔁 "+esc(x.name)+" takes my spot<small>They're already here, waiting to play</small>",function(){swapIn(li,x.uid,x.name).then(function(r){if(r)say(esc(x.name)+" has your spot now.")});close()})});
   h+=B("bg"+(w.length?"":" go"),"📱 Someone else takes my spot<small>They scan a code on this phone and keep your score</small>",function(){view={k:"qr",id:NET.uid};draw(true)});
   if(lp.bot!==2)h+=B("bg","🤖 The computer plays for me<small>Tap “I'm back” any time to take over again</small>",function(){setAuto(li,1);close()});
   h+=B("bg rd","🚪 Take me out of the game<small>"+(full?"You're gone from the next question, and the others play on":"This game needs every seat, so the computer finishes it. You're not in the next round.")+"</small>",function(b){twice(b,"Sure? Tap again to leave",function(){removeP(li);close()})});
   h+='<h4>Or pass this phone to someone</h4><input id="gnNm" maxlength="16" placeholder="Their name" aria-label="New name">'+B("bg","✏️ Change the name on my spot",function(){var e=$("gnNm"),x=e&&e.value.trim();if(!x){e&&e.focus();return}rename(li,x);close()})}
  else if(v.k==="one"){var i=v.i,P=g.P[i];if(!P||(v.id!==undefined&&(P.id||null)!==v.id)){view={k:"list"};return draw(true)}if(i===NET.me&&!NET.tv){view={k:"leave"};return draw(true)}var mine=false,n=esc(P.name),live=g.ph!=="over";
   h='<div class="hd"><h2>'+(mine?"You: ":"")+n+"</h2>"+B("","‹ Back",function(){view={k:"list"};draw(true)})+"</div>";
   if(P.id&&!isBot(P)&&P.id!==hostU())h+=B("bg","👑 Make "+n+" the host<small>They can swap, pause or remove people"+(NET.cfg.tv?"":" and start the next round")+"</small>",function(){setHost(P.id).then(function(){say("👑 "+n+" is the host now.")});close()});
   if(w.length){h+="<p>"+(mine?"Someone can take your seat and score:":"Who takes over "+n+"'s seat and score?")+"</p>";w.forEach(function(x){h+=B("bg go","🔁 "+esc(x.name)+" plays instead of "+(mine?"me":n),function(){swapIn(i,x.uid,x.name).then(function(r){if(r)say(esc(x.name)+" is in for "+n+".")});close()})})}
   if(!isBot(P))h+=B("bg"+(w.length?"":" go"),"📱 Someone new takes "+n+"'s spot<small>Shows a code to scan</small>",function(){view={k:"qr",id:P.id};draw(true)});
   if(live&&!isBot(P)){h+="<h4>"+(mine?"Taking a break or leaving?":"Stepped away or left?")+"</h4>";
    h+=P.bot===2?B("bg","🙋 Give "+(mine?"me":n)+" the seat back",function(){setAuto(i,0);close()}):B("bg","🤖 Computer plays until "+(mine?"I'm":n+" is")+" back",function(){setAuto(i,1);close()});
    h+=B("bg rd",mine?"🚪 I'm done playing":"🚪 Remove "+n,function(b){twice(b,mine?"Leave this game? Tap again":"Remove "+P.name+"? Tap again",function(){removeP(i).then(function(r){if(r&&!mine)say(n+" is out.")});close()})})+"<p>"+(canCut(g)?"They're gone from the next question, and the others play on.":"This game needs every seat, so the computer finishes it for them. They're left out of the next round.")+"</p>"}
  }else{h='<div class="hd"><h2>👥 Players</h2>'+B("","✕ Close",close)+"</div>";
   if(!NET.tv&&hostU()===NET.uid)h+="<p>👑 You're the host. Tap Change next to someone to make them the host.</p>";else if(!NET.tv&&angel()&&NET.me>=0)h+=B("bg go","👑 Take over as host<small>"+(hostN()?esc(hostN())+" is the host now":"Nobody is the host now")+"</small>",function(){setHost(NET.uid).then(function(){say("👑 You're the host.")});close()});
   if(w.length){h+="<h4>Waiting to play</h4>";w.forEach(function(x){h+='<div class="rw"><b>'+esc(x.name)+"</b>"+(boss()&&canAdd(g)?B("go","➕ Add now",function(){addNow(x.uid,x.name).then(function(r){say(r?esc(x.name)+" is in!":"Not at this moment. Try again on the next question.")});close()}):"<small>In from the next round</small>")+"</div>"});h+="<h4>Playing</h4>"}
   g.P.forEach(function(P,i){var me=i===NET.me&&!NET.tv,st=P.gx===2?"🚪 leaving":P.gx?"🚪 left, 🤖 finishing":isBot(P)?"🤖 computer":P.bot===2?"🤖 filling in":isHere(P.id)?"📱 here":"💤 away";h+='<div class="rw"><b>'+(P.id&&P.id===hostU()?"👑 ":"")+esc(P.name)+(me?" (you)":"")+"</b><small>"+st+"</small>"+((boss()||me)&&!(isBot(P)&&!w.length)?B(me?"rd":"",me?"🚪 Leave":"Change",function(){view={k:"one",i:i,id:P.id||null};draw(true)}):"")+"</div>"});
   if(TEAM&&!NET.tv&&NET.me>=0){var s=(NET.seats||{})[NET.uid]||{};h+="<h4>Your team next round</h4>"+[0,1].map(function(k){return'<button type="button" class="gnTm t'+k+(s.tm===k?" on":"")+'" data-tm="'+k+'">'+(s.tm===k?"✓ ":"")+TEAM[k]+"</button>"}).join("")}
   h+="<p>"+(boss()?"Tap Change to swap, pause or remove someone. ":"The TV or the host can change other seats. ")+"New people: scan the game's code.</p>"+(NET.tv&&W.__gnJoin?B("bg","📱 Show the code",function(){close();W.__gnJoin()}):"")}
  if(p.__h===h)return;if(!foc&&($("gnNm")&&$("gnNm").value||p.querySelector("[data-s]")))return;var ix=[].indexOf.call(p.querySelectorAll("button"),d.activeElement);p.__h=h;p.innerHTML=h;if(v.k==="qr"&&$("gnQR"))try{drawQR($("gnQR"),gameURL(NET.gid)+"&take="+encodeURIComponent(v.id))}catch(e){}
  [].forEach.call(p.querySelectorAll("[data-a]"),function(b){b.onclick=function(){A[+b.dataset.a](b)}});[].forEach.call(p.querySelectorAll("[data-tm]"),function(b){b.onclick=function(){var k=+b.dataset.tm,s=(NET.seats||{})[NET.uid]||{};setT(NET.uid,s.tm===k?null:k)}});
  var bs=p.querySelectorAll("button"),f=foc?(v.k!=="list"?bs[v.k==="qr"?0:1]:[].filter.call(bs,function(b){return b.textContent==="Change"||/Add now/.test(b.textContent)})[0])||bs[0]:bs[ix];if(f)f.focus({preventScroll:!!foc})}
 W.addEventListener("keydown",function(e){var s=$("gnPl");if(!s)return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();view&&view.k==="one"?(view={k:"list"},draw(true)):close();return}
  if(d.activeElement&&d.activeElement.tagName==="INPUT"&&!/^Arrow(Up|Down)$/.test(e.key)){e.stopImmediatePropagation();return}
  if(e.key==="Enter"||e.key===" "){e.stopImmediatePropagation();return}
  var k={ArrowRight:1,ArrowLeft:-1,ArrowDown:1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();e.stopImmediatePropagation();var A=[].slice.call(s.querySelectorAll("button,input")),i=A.indexOf(d.activeElement);A[Math.max(0,Math.min(A.length-1,i+k))].focus()},true);

 /* ---- a phone that scanned someone's "take my spot" code ---- */
 var take=(function(){try{var u=(performance.getEntriesByType("navigation")[0]||{}).name||location.href;return new URL(u).searchParams.get("take")||""}catch(e){return""}})(),taking=false;
 if(take&&LG("gn_took")===take+location.pathname)take="";
 function tookIt(){LSs("gn_took",take+location.pathname);take="";taking=false}
 function takeSpot(g){if(!take||taking||NET.tv)return;if(NET.me>=0){tookIt();return}var i=g.P.findIndex(function(P){return P.id===take}),n=myName();
  if(i<0){tookIt();say("That spot is already taken.");return}if(!n)return;taking=true;LSs("gn_out_"+NET.gid,null);var was=g.P[i].name;
  swapIn(i,NET.uid,n).then(function(r){tookIt();say(r?"You're in, "+esc(n)+"! You have "+esc(was)+"'s spot and score.":"That spot is already taken.")},function(){taking=false})}
 /* the game's own ✕ asks how you want to leave */
 d.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("#tQuit");if(!t||!ok())return;var g=game();if(!g||NET.tv||NET.me<0||g.ph==="over"||g.P[NET.me].bot)return;e.preventDefault();e.stopImmediatePropagation();open({k:"leave"})},true);
 /* ---- a phone that is watching ---- */
 function watcher(g){var b=$("gBanner"),o=$("gnWt");if(!g||NET.tv||NET.me>=0||!b){if(o)o.remove();return}css();
  if(!o){o=d.createElement("div");o.id="gnWt"}if(o.previousElementSibling!==b)b.parentNode.insertBefore(o,b.nextSibling);
  var n=myName(),A=[],h="",B=function(c,t,f){A.push(f);return'<button type="button" class="'+c+'" data-a="'+(A.length-1)+'">'+t+"</button>"};
  if(isOut())h="<b>You're out of this game. Thanks for playing!</b><div class='r'>"+B("go","🙋 Get back in",function(){LSs("gn_out_"+NET.gid,null);var c=LG("gn_out_night");LSs("gn_out_night",null);onlyWatch=false;if(c&&W.GNN)GNN.joinNight(c).catch(function(){});tick()})+B("","🏠 Home",function(){location.href="../"})+"</div>";
  else if(!n)h='<b>'+(take?"You're taking over a spot. What's your name?":"Want to play?")+'</b><input id="gnWn" maxlength="16" placeholder="Your name" aria-label="Your name"><div class="r">'+B("go","That's me",function(){var x=$("gnWn").value.trim();if(!x)return;try{GNN.setMe({name:x})}catch(e){}tick()})+"</div>";
  else if(onlyWatch)h="<b>You're just watching.</b><div class='r'>"+B("go","🙋 I want to play",function(){onlyWatch=false;tick()})+"</div>";
  else if(want)h="<b>⏳ "+esc(n)+", you're joining at the next question…</b>";
  else{var bots=g.ph==="over"?[]:g.P.map(function(P,i){return{P:P,i:i}}).filter(function(x){return isBot(x.P)});h="<b>"+(g.ph==="over"?esc(n)+", you're in the next round. Waiting for Rematch.":esc(n)+", you're in from the next round.")+"</b><div class='r'>";
   if(canAdd(g))h+=B("go","▶ Join right now",function(){want=true;tick()});
   bots.slice(0,4).forEach(function(x){h+=B(canAdd(g)?"":"go","🤖 Take over for "+esc(x.P.name),function(){swapIn(x.i,NET.uid,n).then(function(r){if(!r)say("Someone else just took that seat.")})})});
   h+=B("","👀 Just watch",function(){onlyWatch=true;tick()})+"</div>"}
  if(o.__h===h)return;if($("gnWn")&&$("gnWn")===d.activeElement&&!n&&!isOut())return;o.__h=h;o.innerHTML=h;[].forEach.call(o.querySelectorAll("[data-a]"),function(b){b.onclick=function(){A[+b.dataset.a](b)}})}

 function bar(g){var b=$("gnPB"),t=null;if(g&&wide()&&NET.tv)t=[].filter.call(d.querySelectorAll(".top"),function(e){return e.getClientRects().length&&e.getBoundingClientRect().top<90})[0]||null;
  if(!t){if(b)b.remove();return}css();var j=[].filter.call(t.querySelectorAll("button"),function(e){return /Join/.test(e.textContent)&&e.id!=="gnPB"})[0]||$("tRules"),w=waiting().length,x="👥 Players"+(w?'<span class="n">'+w+" waiting</span>":"");
  if(!b){b=d.createElement("button");b.id="gnPB";b.type="button";b.onclick=function(e){e.stopPropagation();open()}}
  if(j&&j.parentNode===t){if(b.nextSibling!==j)t.insertBefore(b,j)}else if(b.parentNode!==t)t.appendChild(b);if(b.__x!==x){b.__x=x;b.innerHTML=x}}
 function menus(g){if(!g)return;var P=d.querySelector("#gncS .p");if(P&&!P.classList.contains("r")&&!P.querySelector(".gnPlR")){var b=d.createElement("button");b.type="button";b.className="i gnPlR";b.innerHTML=NET.tv||NET.me<0?'<span class="e">👥</span>Players: add, swap or remove':'<span class="e">👥</span>Players · leave or give up my spot';b.onclick=function(e){e.stopPropagation();$("gncS").remove();open()};var r=P.querySelector(".gnBkR"),q=P.querySelector("[data-k=quit]");P.insertBefore(b,r?r.nextSibling:P.firstChild)}
  var q2=$("xQuit"),s=q2&&q2.parentNode;if(s&&!$("gnPlS")){var c=d.createElement("button");c.id="gnPlS";c.className="btn sec";c.textContent="👥 Players: add, swap or remove";c.onclick=function(){try{closeSheet()}catch(e){}open()};var h3=s.querySelector("h3");s.insertBefore(c,h3?h3.nextSibling:s.firstChild)}}
 function over(g){var a=$("again");if(!a||!g||g.ph!=="over"||!boss())return;var w=waiting().map(function(x){return x.name}),x=w.length?"🔄 Rematch, adding "+(w.length>2?w.length+" people":w.join(" and ")):null;if(x&&a.textContent!==x)a.textContent=x}

 var busy=false,cutting=false,wrote="";
 function tick(){try{if(!ok())return;hook();if(!on()){if(sub){sub();sub=null}cur=null;watch={};bossU=null;bossOK=false;if($("gnAw"))$("gnAw").remove();close();return}
  if(cur!==NET.gid){if(sub)sub();cur=NET.gid;want=false;onlyWatch=false;wrote="";watch={};var r=ref("g/"+cur+"/watch"),f=function(s){watch=s.val()||{};tick()};r.on("value",f);var br=ref("g/"+cur+"/boss"),bf=function(s){var v=s.val()||null,was=bossU;bossU=typeof v==="string"?v:null;var f1=!bossOK;bossOK=true;if(was!==bossU||f1)redraw();tick()};bossU=null;bossOK=false;br.on("value",bf);sub=function(){r.off("value",f);br.off("value",bf)}}
  claim();
  var g=game();
  if(g&&!NET.tv){
   if(g.gnOut&&g.gnOut.indexOf(NET.uid)>=0&&NET.me<0&&!LG("gn_outs_"+NET.gid+"_"+g.gnOut.filter(function(u){return u===NET.uid}).length)){LSs("gn_outs_"+NET.gid+"_"+g.gnOut.filter(function(u){return u===NET.uid}).length,"1");LSs("gn_out_"+NET.gid,"1");want=false;try{var N=GNN.night();if(N&&!N.mine){LSs("gn_out_night",N.code);GNN.leaveNight()}}catch(e){}}
   if(NET.me>=0)LSs("gn_out_"+NET.gid,null);
   var n=myName(),w=NET.me<0&&n?JSON.stringify([n,isOut()||onlyWatch?1:0]):"";
   if(w!==wrote){wrote=w;var wr=ref("g/"+cur+"/watch/"+NET.uid);w?wr.set({name:n,no:isOut()||onlyWatch?1:null,t:Date.now()}):wr.remove()}
   if(NET.me>=0)want=false;
   takeSpot(g);if(want&&!busy){if(!canAdd(g)){want=false}else{busy=true;addNow(NET.uid,n).then(function(r){if(r)want=false;busy=false},function(){busy=false})}}}
  if(g&&boss()&&!cutting&&g.P.some(function(P){return P.gx===2})&&canCut(g)){cutting=true;cutNow().then(function(){cutting=false},function(){cutting=false})}
  comeBack(g);awayBar(g);watcher(g);bar(g);menus(g);over(g);if($("gnPl"))draw()}catch(e){if(W.__gnsDbg)throw e}}
 function boot(){tick();setInterval(tick,900);new MutationObserver(function(){if($("gncS")||$("xQuit"))try{menus(game())}catch(e){}}).observe(d.body,{childList:true,subtree:true})}
 W.__gnE=function(){return E};W.__gnseats={cut:cut,CUT:CUT,open:open,grow:grow,teams:function(L){return teams(L)},ADD:ADD};
 if(d.body&&d.readyState!=="loading")boot();else d.addEventListener("DOMContentLoaded",boot)
}catch(e){}})();
