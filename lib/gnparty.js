/* gnparty v1 (Jan 1, 2027): the base of the two bilingual party games, La Encuesta and Caras y Gestos.
   The TV (or one shared screen) owns the game. A phone that scans the code is a helper: it gets the state and sends button presses.
   Firebase online/party/CODE/: s {j,l,b} the game as text, b the TV's heartbeat   cmd/<key> {u,n,c,a} a press, removed by the TV when done
   A page calls GP.run({slug,S,act(c,a,who),tv(S),phone(S),fx(name)}). Every button carries data-c="command" and maybe data-a="value". */
(function(){"use strict";var W=window,d=document,Q=new URLSearchParams(location.search),$=function(i){return d.getElementById(i)};
var E=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
function lg(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}function ls(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var GP=W.GP={E:E,lg:lg,ls:ls,S:null,me:"",role:"",code:"",linked:false,skew:0},H,R=null,F=null,hist=[],sent="",beatAt=0,everTV=false,off=0;
/* ---- two languages: "both" shows Spanish big with English beside it ---- */
GP.L=function(es,en){var l=(GP.S||{}).lang||"both";return l==="en"?E(en):l==="es"?E(es):es===en?E(es):E(es)+' <small class="en">'+E(en)+"</small>"};
GP.T1=function(es,en){return((GP.S||{}).lang||"both")==="en"?en:es};
/* ---- sounds, made on the spot ---- */
var ac=null;function tone(f,t,dur,ty,v,f2){if(!ac)return;var o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+t;o.type=ty||"triangle";o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+dur);g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v||.25,a+.015);g.gain.exponentialRampToValueAtTime(.0001,a+dur);o.connect(g);g.connect(ac.destination);o.start(a);o.stop(a+dur+.03)}
var SND={ding:function(){tone(988,0,.5);tone(1319,.09,.8)},buzz:function(){tone(150,0,.75,"sawtooth",.28,95);tone(113,0,.75,"square",.14)},tick:function(){tone(880,0,.06,"square",.08)},go:function(){[523,659,784].forEach(function(f,i){tone(f,i*.11,.25)})},win:function(){[523,659,784,1047,784,1047,1319].forEach(function(f,i){tone(f,i*.13,.42,"triangle",.28)})},end:function(){tone(440,0,.3,"square",.2);tone(330,.28,.3,"square",.2);tone(220,.56,.8,"square",.22)},flip:function(){tone(420,0,.09,"triangle",.16,760)}};
GP.snd=function(n){if(lg("gp_mute"))return;try{ac=ac||new(W.AudioContext||W.webkitAudioContext)();if(ac.state==="suspended")ac.resume();SND[n]&&SND[n]()}catch(e){}};
/* ---- the game's owner (TV or one shared screen) ---- */
function mid(S){return !!S&&S.ph!=="setup"&&S.ph!=="over"}
/* the join code over the game, for 45 seconds or until someone hides it */
GP.qrB=function(w){return'<button class="b dim'+(w?" w":"")+'" data-c="qr">📱 '+(GP.S.qr?GP.L("Quitar el código","Hide the code"):GP.L("Enseñar el código en la tele","Show the code on the TV"))+"</button>"};
function qrCard(){return'<div class="qrc"><b>📱 '+GP.L("Escanea para entrar","Scan to join")+"</b>"+(GP.linked?GP.qr():"…")+'<button class="b" data-c="qr">✕ '+GP.L("Quitar","Hide")+"</button></div>"}
setInterval(function(){var S=GP.S;if(GP.role==="tv"&&S&&S.qr&&Date.now()>S.qr){S.qr=0;save();push();GP.draw()}},1000);
function menuRow(){var q=d.querySelector("#gnGoS .gnGoL");if(!q||q.querySelector(".gpQ")||!GP.S||GP.role!=="tv"&&GP.role!=="phone")return;var a=d.createElement("a");a.className="gpQ";a.href="#";a.style.gridColumn="1/-1";a.innerHTML="<span>📱</span>"+(GP.S.qr?"Hide the join code":"Show the join code on the TV");a.onclick=function(e){e.preventDefault();e.stopPropagation();var s=$("gnGoS");if(s)s.remove();GP.act("qr")};q.insertBefore(a,q.firstChild)}
new MutationObserver(menuRow).observe(d.body,{childList:true});
GP.newB=function(){return'<button class="b dim w" data-c="new" data-q="¿Empezar un juego nuevo? · Start a new game?">🔄 '+GP.L("Juego nuevo","New game")+"</button>"};
GP.oldB=function(){return GP.S.old?'<button class="b dim w" data-c="old"><span>↩ '+GP.L("Seguir el juego anterior","Keep playing the last game")+"</span></button>":""};
function save(){ls("gp_"+H.slug,{S:GP.S,c:GP.code,t:Date.now()})}
function push(){if(!R)return;var S=GP.S,o={j:JSON.stringify(S),l:S.end?Math.max(0,S.end-Date.now()):0,b:++off};sent=o.j;R.child("s").set(o).catch(function(){})}
GP.act=function(c,a,who){
 if(GP.role==="phone"){if(!R)return;if(c==="_back"){GP.forget&&GP.forget();return}R.child("cmd").push().set({u:GP.me,n:GP.name(),c:c,a:a==null?"":a}).catch(function(){});return}
 var S=GP.S,b=JSON.stringify(S),qr=S.qr;if(c==="qr"){S.fx=null;S.qr=qr?0:Date.now()+45000}else if(c==="undo"){if(hist.length){var h=S.host,ac2=S.actor;GP.S=JSON.parse(hist.pop());GP.S.host=h;if(ac2!==undefined)GP.S.actor=ac2;GP.S.fx=null}}
 else if(c==="old"){var o=S.old&&lg("gp_"+H.slug+"_old");if(!o)return;if("host"in o)o.host=S.host||o.host;if(o.end)o.end=Math.max(o.end,Date.now()+5000);o.fx=null;GP.S=o}
 else{S.fx=null;if(c==="new"&&mid(S))ls("gp_"+H.slug+"_old",S);if(H.act(c,a,who||{u:GP.me,n:""})===false)return;if(!/^(_|host|name|lang|set)/.test(c)&&JSON.stringify(S)!==b){hist.push(b);if(hist.length>40)hist.shift()}if(c==="new"&&mid(JSON.parse(b)))GP.S.old=1;if(c==="start")delete GP.S.old}
 if(c!=="qr")GP.S.qr=qr||0;if(GP.S.fx)GP.snd(GP.S.fx);save();push();GP.draw()};
GP.canUndo=function(){return hist.length>0};
/* ---- drawing: only when something changed, and the spot the TV remote was on stays put ---- */
var last="";GP.draw=function(){var S=GP.S,h=GP.role==="phone"?(S?H.phone(S):H.wait()):GP.role?H.tv(S)+(S.qr&&GP.role==="tv"?qrCard():""):H.menu();if(h===last)return;last=h;var f=d.activeElement,k=f&&f.dataset&&f.dataset.c?f.dataset.c+"|"+(f.dataset.a||""):"",tx=f&&f.tagName==="INPUT"?[f.id,f.value,f.selectionStart]:null,y=W.scrollY;
 $("app").innerHTML=h;if(tx&&tx[0]&&$(tx[0])){var i=$(tx[0]);i.value=tx[1];i.focus();try{i.setSelectionRange(tx[2],tx[2])}catch(e){}}else if(k)[].some.call(d.querySelectorAll("[data-c]"),function(b){if(b.dataset.c+"|"+(b.dataset.a||"")===k){b.focus({preventScroll:true});return 1}});
 if(GP.role==="phone")W.scrollTo(0,y);if(H.after)H.after()};
d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-c]");if(!b||b.disabled)return;e.preventDefault();var c=b.dataset.c,a=b.dataset.a;if(b.dataset.q&&!W.confirm(b.dataset.q))return;if(c==="_tv")return asTV();if(c==="_solo")return solo(0);if(c==="_resume")return solo(1);if(c==="_mute"){ls("gp_mute",lg("gp_mute")?null:1);last="";GP.draw();return}if(c==="_rules"){rules();return}if(c==="_x"){var m=$("gpM");if(m)m.remove();return}GP.act(c,a)});
d.addEventListener("keydown",function(e){if((e.key==="Escape"||e.key==="Backspace"&&!/INPUT/.test((d.activeElement||{}).tagName))&&$("gpM")){$("gpM").remove();e.preventDefault()}});
function rules(){var m=d.createElement("div");m.id="gpM";m.innerHTML='<div class="p">'+H.rules()+'<button class="b go" data-c="_x">OK</button></div>';d.body.appendChild(m);m.querySelector("button").focus()}
GP.name=function(){return String((lg("gn_me")||{}).name||"").trim().slice(0,16)};
/* ---- connecting ---- */
function fb(){return new Promise(function(ok,no){var n=0;(function t(){if(W.GNN_fb)return W.GNN_fb().then(ok,no);if(++n>100)return no();setTimeout(t,150)})()})}
function code(){var A="ABCDEFGHJKLMNPQRSTUVWXYZ",s="";for(var i=0;i<5;i++)s+=A[Math.floor(Math.random()*A.length)];return s}
var keep=["fbmock","nolog"].filter(function(k){return Q.get(k)}).map(function(k){return"&"+k+"="+encodeURIComponent(Q.get(k))}).join("");
GP.url=function(){return location.origin+location.pathname+"?g="+GP.code+keep};
GP.qr=function(){try{var q=W.qrcode(0,"M");q.addData(GP.url());q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return""}};
function asTV(){GP.role="tv";d.documentElement.className="tv";var v=lg("gp_"+H.slug),g=(Q.get("g")||"").toUpperCase(),fresh=!v||Date.now()-v.t>4*3600e3;GP.code=/^[A-Z]{5}$/.test(g)?g:!fresh&&v.c||code();GP.S=!fresh&&v.S&&v.c===GP.code&&g?v.S:H.fresh();
 /* only a refreshed page (its address has the room) goes on by itself. Opened from the menu, or with "Start over": a new game, same teams, settings, room and host, and a button for the old one */
 if(!g&&!fresh&&v.S){["T","tp","lang","R","sec","lv","host"].forEach(function(k){if(v.S[k]!==undefined)GP.S[k]=v.S[k]});if(mid(v.S)){ls("gp_"+H.slug+"_old",v.S);GP.S.old=1}else if(v.S.old&&v.S.ph==="setup")GP.S.old=1;save()}
 history.replaceState(null,"","?tvauto=1&g="+GP.code+keep);GP.draw();
 fb().then(function(f){F=f;GP.me=f.auth.currentUser.uid;R=f.db.ref("online/party/"+GP.code);R.child("cmd").set(null).catch(function(){});GP.linked=true;last="";GP.draw();push();
  R.child("cmd").on("child_added",function(s){var x=s.val(),k=s.key;if(!x)return;R.child("cmd/"+k).set(null).catch(function(){});if(x.c&&x.c[0]!=="_")GP.act(String(x.c),x.a===""?undefined:x.a,{u:String(x.u),n:String(x.n||"").slice(0,16)})});
  setInterval(push,6000)},function(){GP.nolink=true;last="";GP.draw();setTimeout(function(){location.reload()},45000)})}
function solo(re){GP.role="solo";d.documentElement.className="solo";var v=lg("gp_"+H.slug);GP.S=re&&v?v.S:H.fresh();GP.S.host=null;GP.draw()}
GP.resumable=function(){var v=lg("gp_"+H.slug);return !!(v&&v.S&&v.S.ph!=="setup"&&v.S.ph!=="over"&&Date.now()-v.t<12*3600e3)};
function phone(g){GP.role="phone";GP.code=g;d.documentElement.className="phone";GP.draw();
 fb().then(function(f){F=f;GP.me=f.auth.currentUser.uid;R=f.db.ref("online/party/"+g);R.child("s").on("value",function(s){var x=s.val();if(!x||!x.j)return;everTV=true;beatAt=Date.now();var N=JSON.parse(x.j);if(N.end)N.end=Date.now()+x.l;var P=GP.S;/* keep a smooth clock: only move it if it is off by more than half a second */if(P&&P.end&&N.end&&Math.abs(P.end-N.end)<500)N.end=P.end;GP.S=N;if(H.news)H.news(P,N);GP.draw()})},function(){GP.nolink=true;last="";GP.draw()});
 setInterval(function(){var o=everTV&&Date.now()-beatAt>20000;if(o!==!!GP.lost){GP.lost=o;last="";GP.draw()}},2000)}
/* ---- start ---- */
GP.run=function(h){H=h;var g=(Q.get("g")||"").toUpperCase();if(Q.get("tvauto")||Q.get("tv"))asTV();else if(/^[A-Z]{5}$/.test(g))phone(g);else GP.draw()};
/* keep the phone awake while it holds the answers or the word */
var wl=null;function awake(){if(GP.role&&navigator.wakeLock&&!d.hidden)navigator.wakeLock.request("screen").then(function(x){wl=x},function(){})}d.addEventListener("click",function(){if(!wl||wl.released)awake()});d.addEventListener("visibilitychange",function(){if(!d.hidden)awake()});
/* team names: pairs to pick with the remote, or typed on a phone */
GP.TEAMS=[[["Rojos","Reds"],["Azules","Blues"]],[["Tías","Aunts"],["Tíos","Uncles"]],[["Mujeres","Women"],["Hombres","Men"]],[["Jóvenes","Young ones"],["Mayores","Grown-ups"]],[["Cocina","Kitchen"],["Patio","Backyard"]],[["Chiles","Chilies"],["Limones","Limes"]]];
GP.tn=function(i){var t=GP.S.T[i];return E(GP.S.lang==="en"?t[1]:t[0])};GP.tz=function(i){var t=GP.S.T[i],n=(GP.S.lang==="en"?t[1]:t[0]).length;return n>9?' style="font-size:'+(2.3*9/n+.15).toFixed(2)+'rem"':""};
GP.confetti=function(){var s="",C=["#e8452c","#f4c24a","#2f9e6b","#3a8ac0","#d94f8a","#fff3d0"];for(var i=0;i<46;i++)s+='<i style="left:'+(i*37%100)+"%;background:"+C[i%6]+";animation-delay:"+(i%12*.18).toFixed(2)+"s;animation-duration:"+(2.6+i%5*.5)+'s"></i>';return'<div class="conf" aria-hidden="true">'+s+"</div>"};
})();
