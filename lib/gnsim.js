/* gnsim v2 (Dec 23, 2026): faster party rooms (TV + phones, and online).
   1. Everyone answers at the same time. The game's own rules still take answers one by one; whoever taps next is moved to the front of the line.
   2. Anyone can tap Next after an answer is shown.
   3. TV rooms: if the phone we're waiting for drops, the TV counts down and a computer fills in until that phone is back.
   Pass-the-phone play is untouched. A phone without this file still works the old way. */
(function(){"use strict";try{
 var SEG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"",W=window;if(W.__gnsim)return;
 function line(get){return{list:function(g){var o=get(g);return o.q.slice(o.i)},focus:function(g,p){var o=get(g),k=o.q.indexOf(p,o.i);if(k<0)return false;var t=o.q[k];o.q[k]=o.q[o.i];o.q[o.i]=t;return true}}}
 var q=function(g){return{q:g.q,i:g.qi}},SIM={
  triviamurder:{on:function(g){return g.ph==="q"||g.ph==="fq"||g.ph==="kf"},id:function(g){return[g.ph,g.r,g.qi0]},l:line(q)},
  lightningtrivia:{on:function(g){return g.ph==="q"},id:function(g){return[g.qn]},l:line(q)},
  witsandwagers:{on:function(g){return g.ph==="guess"||g.ph==="bet"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  wise:{on:function(g){return g.ph==="write"||g.ph==="vote"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  poorlyexplained:{on:function(g){return g.ph==="q"||g.ph==="buzz"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q},get slow(){try{return G&&G.ph==="buzz"?1:0}catch(e){return 0}}},
  avalon:{on:function(g){return g.ph==="seen"||g.ph==="vote"||g.ph==="quest"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  deception:{on:function(g){return g.ph==="seen"||g.ph==="talk"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  chameleon:{on:function(g){return g.ph==="seen"||g.ph==="vote"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  decrypto:{on:function(g){return g.ph==="code"||g.ph==="guess"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  huesandcues:{on:function(g){return g.ph==="all"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  spyfall:{on:function(g){return g.ph==="seen"||g.ph==="acc"||g.ph==="fin"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  werewords:{on:function(g){return g.ph==="seen"||g.ph==="vote"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  fakeartist:{on:function(g){return g.ph==="seen"||g.ph==="vote"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  telestrations:{on:function(g){return g.ph==="draw"||g.ph==="write"||g.ph==="fav"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  soclover:{on:function(g){return g.ph==="clue"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  tworooms:{on:function(g){return g.ph==="seen"||g.ph==="pick"||g.ph==="ask"},id:function(g){return[g.bz]},l:line(q),who:function(g){return g.q}},
  popcorn:{on:function(g){return g.ph==="q"||g.ph==="buzz"},id:function(g){return[g.mv,g.bz]},l:line(q),who:function(g){return g.q},get slow(){try{return G&&G.ph==="buzz"?1:0}catch(e){return 0}}},
  disneytrivia:{on:function(g){return g.ph==="q"},id:function(g){return[g.qn]},l:line(q)},
  herdmentality:{on:function(g){return g.ph==="pick"},id:function(g){return[g.r,g.q]},l:line(function(g){return{q:g.qq,i:g.qi}})},
  linkee:{on:function(g){return g.ph!=="over"},id:function(g){return[g.c,g.s]},l:line(q),slow:1},
  timeline:{on:function(g){return g.ph==="steal"},id:function(g){return[g.card,g.pend.p,g.pend.slot]},l:line(function(g){return{q:g.pend.q,i:g.pend.qi}})},
  shotinthedark:{on:function(g){return g.ph==="guess"||g.ph==="bet"},id:function(g){return[g.ph,g.r]},
   l:{list:function(g){var k=g.ph==="guess"?"g":"b",o=[];for(var i=0;i<g.n;i++){var p=(g.first+i)%g.n;if(g.P[p][k]==null)o.push(p)}return o},focus:function(g,p){g.cur=p;return true},after:function(g){var o=SIM.shotinthedark.l.list(g);if(o.length)g.cur=o[0]}}},
  firsttoworst:{on:function(g){return g.ph==="guess"},id:function(g){return[g.r]},l:line(q),who:function(g){return g.q}},
  medium:{on:function(g){return g.ph==="link"},id:function(g){return[g.act,g.tr,g.pair,g.hist.length]},l:line(q),who:function(g){return g.q}},
  snakeoil:{on:function(g){return g.ph==="sell"},id:function(g){return[g.r,g.buyer]},l:line(q),who:function(g){return g.q}},
  dreamtales:{on:function(g){return g.ph==="play"||g.ph==="vote"},id:function(g){return[g.ph,g.teller,g.clue]},who:function(g){return g.P.map(function(P,p){return p}).filter(function(p){return p!==g.teller})},
   l:{list:function(g){var m=g.ph==="play"?g.played:g.votes;return SIM.dreamtales.who(g).filter(function(p){return m[p]==null})},focus:function(g,p){g.__as=p;return true}}},
  monikers:null,cockroachpoker:null,smart10:null,surveysays:null,scattergories:null,insider:null,ito:null,boggle:null};
 if(!(SEG in SIM))return;var X=SIM[SEG],E=null;
 Object.keys(W).forEach(function(k){if(k.slice(0,2)!=="__")return;var v;try{v=W[k]}catch(e){return}if(!v||typeof v!=="object"||v.nodeType)return;Object.keys(v).forEach(function(n){var x;try{x=v[n]}catch(e){return}if(x&&typeof x==="object"&&typeof x.newGame==="function"&&typeof x.dec==="function"&&typeof x.act==="function")E=x})});
 if(!E||typeof netMove!=="function"||typeof txn!=="function")return;
 var dec0=E.dec,netMove0=netMove,sched0=netSchedule,render0=render,coach0=E.coach;
 var live=function(){return MODE==="online"||MODE==="tv"},sim=function(g){return !!(X&&g&&g.ph!=="over"&&X.on(g))},rid=function(g){return JSON.stringify(X.id(g))};
 var owe=function(g){return X.l.list(g)},isNext=function(d){var o=d.opts&&d.opts.length===1&&d.opts[0];return !!o&&(o==="next"||o.id==="next")};
 E.dec=function(g){var d=dec0(g);if(g!==G||MODE!=="online"||NET.me<0||d.who<0||d.who===NET.me)return d;var P=g.P[NET.me];if(!P||P.bot)return d;
  if(isNext(d)||(sim(g)&&owe(g).indexOf(NET.me)>=0)){if(X&&SEG==="dreamtales"&&!isNext(d)){g.__as=NET.me;d=dec0(g);delete g.__as}return Object.assign({},d,{who:NET.me})}return d};
 if(coach0)E.coach=function(g){if(g===G&&live()&&NET.me>=0&&sim(g)&&owe(g).indexOf(NET.me)>=0){g=E.clone?E.clone(g):JSON.parse(JSON.stringify(g));X.l.focus(g,NET.me)}return coach0.call(this,g)};
 netMove=async function(id,who){var g0=G,d0=dec0(g0),nx=isNext(d0)&&id==="next";if(!nx&&!sim(g0))return netMove0(id,who);
  var turn=g0.turn,key=nx?"":rid(g0),why="";
  await txn(ref("g/"+NET.gid+"/st"),function(cur){why="";if(!cur)return;var g=JSON.parse(cur.s);
   if(nx){if(g.turn!==turn||!isNext(dec0(g))){why="late";return}if(!E.act(g,id))return;return{v:cur.v+1,ts:Date.now(),s:JSON.stringify(g)}}
   if(!sim(g)||rid(g)!==key||owe(g).indexOf(who)<0){why="late";return}
   if(!X.l.focus(g,who)||!E.act(g,id)){why="no";return}
   delete g.__as;var same=sim(g)&&rid(g)===key;if(same&&X.l.after)X.l.after(g);
   return{v:cur.v+1,ts:same?cur.ts:Date.now(),s:JSON.stringify(g)}});
  if(why==="no"&&who===NET.me)tip("That one's taken. Pick another.")};
 var play=function(p){var c=E.clone?E.clone(G):JSON.parse(JSON.stringify(G));if(!X.l.focus(c,p))return;netMove(E.bot(c,botLvl(G.P[p])),p)};
 netSchedule=function(g,d){if(!sim(g))return sched0(g,d);clearTimeout(netTimer);var v=NET.v,o=owe(g),b=o.filter(function(p){return g.P[p].bot}),lag=NET.isHost?0:2500;if(document.visibilityState==="hidden")lag+=9000;
  if(b.length){netTimer=setTimeout(function(){if(NET.v===v&&G)play(b[0])},(typeof FAST!=="undefined"&&FAST)?20:lag+(X.slow?2600+Math.random()*2600:500+Math.random()*900));return}
  if(NET.cfg&&NET.cfg.timer>0){var ms=deadline()-Date.now();if(ms<=0){netTimer=setTimeout(function(){if(NET.v===v&&G)play(o[0])},300+lag);return}netTimer=setTimeout(function(){render()},Math.min(ms,1000))}};
 var list=function(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1]};
 render=function(){var r=render0.apply(this,arguments);try{if(!G||!live()||G.ph==="over")return r;var g=G,st=document.querySelector("#status > div"),pn=document.getElementById("panel"),d=dec0(g);
   if(isNext(d)){if(MODE==="tv"&&pn){var w=pn.querySelector(".small.muted");if(w)w.textContent="▶ Tap Next on any phone to go on"}return r}
   if(!sim(g))return r;var o=owe(g),mine=NET.me>=0&&o.indexOf(NET.me)>=0,nm=list(o.map(function(p){return g.P[p].name})),all=o.length===g.n;
   var t=MODE==="tv"&&all?"📱 Everyone, answer on your phone!":"Waiting for "+nm;
   if(!mine){if(st)st.textContent=t;var h=pn&&pn.querySelector(".panel h3");if(h)h.textContent=MODE==="tv"?(all?t:"⏳ "+t+"…"):(NET.me<0?"⏳ ":"✔ You're in. ")+t+"…";var nu=document.getElementById("nudge");if(nu)nu.style.display="none"}
   if(MODE==="tv"&&pn&&!X.slow)badges(pn,g,o);
   var ops=document.getElementById("opps"),k=0;if(ops)g.P.forEach(function(P,p){if(p===VIEW)return;var e=ops.children[k++];if(e)e.classList.toggle("turn",o.indexOf(p)>=0)})}catch(e){}return r};

 /* TV: a big badge per player under the question; it flips to a green check with a pop and a soft tick when they lock in */
 var was={},wkey="";
 function badges(pn,g,o){var p0=pn.querySelector(".panel");if(!p0)return;if(!document.getElementById("gnsimC")){var c=document.createElement("style");c.id="gnsimC";c.textContent=".gnsB{display:flex;flex-wrap:wrap;gap:14px;margin:16px 0 4px}.gnsB span{display:flex;align-items:center;gap:12px;padding:12px 22px 12px 12px;border-radius:99px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.16);font:800 26px/1 system-ui,sans-serif;color:#fff6e4;transition:background .3s,border-color .3s}.gnsB i{font-style:normal;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:rgba(255,255,255,.12);animation:gnsW 1.6s ease-in-out infinite}.gnsB .in{background:linear-gradient(180deg,#2f8f55,#1e6a3d);border-color:#7be0a0}.gnsB .in i{background:#fff;color:#1e6a3d;animation:none}.gnsB .pop{animation:gnsP .5s cubic-bezier(.3,1.7,.5,1)}@keyframes gnsW{50%{transform:translateY(-5px)}}@keyframes gnsP{0%{transform:scale(.7)}60%{transform:scale(1.14)}100%{transform:none}}@media (prefers-reduced-motion:reduce){.gnsB i,.gnsB .pop{animation:none}}";document.head.appendChild(c)}
  var k=rid(g);if(k!==wkey){wkey=k;was={}}var b=p0.querySelector(".gnsB");if(!b){b=document.createElement("div");b.className="gnsB";p0.appendChild(b)}
  var who=X.who?X.who(g):SEG==="timeline"?g.pend.q:g.ph==="kf"?g.q:g.P.map(function(P,p){return p}),tick=false;
  var h=who.slice().sort(function(a,c){return a-c}).map(function(p){var i=o.indexOf(p)<0,nw=i&&was[p]===0;if(nw)tick=true;was[p]=i?1:0;return'<span class="'+(i?"in ":"")+(nw?"pop":"")+'"><i>'+(i?"✔":g.P[p].bot?"🤖":"🤔")+"</i>"+esc(g.P[p].name)+"</span>"}).join("");
  if(b.__h!==h){b.__h=h;b.innerHTML=h}if(tick)try{SFX.pop?SFX.pop():W.__gnsnd&&__gnsnd.play("yes")}catch(e){}}

 /* keep "I'm here" fresh: right after the phone reconnects or wakes up */
 var conn=null;
 setInterval(function(){try{if(!NET.on||!NET.db||NET.tv||MODE==="local")return;if(conn===NET.gid)return;conn=NET.gid;NET.db.ref(".info/connected").on("value",function(s){if(s.val())here(true)})}catch(e){}},1500);
 function here(arm){try{if(!NET.on||NET.tv||!NET.gid||!NET.uid)return;var h=ref("g/"+NET.gid+"/here/"+NET.uid);if(arm)h.onDisconnect().remove();h.set(Date.now())}catch(e){}}
 document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")here(false)});

 /* TV: a dropped phone never holds up the room */
 var since={},GRACE=+(new URLSearchParams(location.search).get("away")||25)*1000,box=null,busy=false;
 function mark(v){var k="gnsim_auto_"+NET.gid;try{if(v)sessionStorage.setItem(k,JSON.stringify(v));return JSON.parse(sessionStorage.getItem(k)||"{}")}catch(e){return v||{}}}
 function say(t){if(!t){if(box){box.remove();box=null}return}if(!box){box=document.createElement("div");box.id="gnsimB";box.style.cssText="position:fixed;left:50%;bottom:34px;transform:translateX(-50%);z-index:9990;background:#1f1b17;color:#fff6e4;border:2px solid #f4c24a;border-radius:18px;padding:14px 24px;font:800 24px/1.25 system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.55)";document.body.appendChild(box)}if(box.textContent!==t)box.textContent=t}
 setInterval(async function(){try{if(MODE!=="tv"||!NET.isHost||!G||G.ph==="over"||busy){if(box&&(!G||G.ph==="over"))say("");return}
   var g=G,now=Date.now(),au=mark(),hum=g.P.filter(function(P){return P.id&&(!P.bot||P.bot===2)});
   for(var i=0;i<g.P.length;i++){var P=g.P[i];if(P.bot===2&&au[P.id]&&isHere(P.id)){busy=true;delete au[P.id];mark(au);await setAuto(i,0);tip("👋 "+esc(P.name)+" is back!");busy=false;return}}
   if(!hum.some(function(P){return isHere(P.id)})){since={};say("");return}
   var d=dec0(g),w=isNext(d)?[]:(sim(g)?owe(g):[d.who]).filter(function(p){return p>=0&&!g.P[p].bot&&g.P[p].id&&!isHere(g.P[p].id)}),keep={};
   w.forEach(function(p){keep[g.P[p].id]=since[g.P[p].id]||now});since=keep;if(!w.length){say("");return}
   var a=w[0],left=GRACE-(now-since[g.P[a].id]);
   if(left<=0){busy=true;au[g.P[a].id]=1;mark(au);say("");await setAuto(a,1);tip("🤖 Computer is playing for "+esc(g.P[a].name)+" until they're back");busy=false;return}
   if(now-since[g.P[a].id]>4000)say("📵 "+g.P[a].name+"'s phone dropped. A computer steps in after "+Math.ceil(left/1000)+"s")}catch(e){busy=false}},1000);
 W.__gnsim={owe:owe,sim:sim,focus:function(g,p){return sim(g)&&X.l.focus(g,p)},E:E};if(typeof G!=="undefined"&&G&&live())render();
}catch(e){try{console.warn("gnsim",e)}catch(x){}}})();
