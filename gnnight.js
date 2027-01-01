/* gnnight v1 (Dec 15, 2026): Game Night rooms, player profiles, join codes and avatars. Website only.
   - Profile: name + photo (+ email/phone, private) saved on this device as gn_me; signed-in players also
     keep it in Firebase: people/<uid>/pub {name,photo} (any player can read), people/<uid>/priv {email,phone}
     (only that player and admins). Edited on /me/.
   - Game Night room: a 5-letter code (nights/<CODE>). Friends join once from the link ?night=CODE; whenever
     the host opens an online game, everyone in the room gets a "Join" banner and follows.
   - Join by code: every online game's code is listed at join/<CODE> -> its link, so the home page's Join box
     takes room codes, game codes, and the TV remote's 4-letter codes.
   - Avatars: any element with data-gnuid="<uid>" gets that player's photo. */
(function(){
if(window.__gnn)return;window.__gnn=1;
var d=document,W=window;
if(!/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname))return;
var QS=new URLSearchParams(location.search);
var ROOT=(function(){var s=d.currentScript&&d.currentScript.src;return s?s.replace(/gnnight\.js.*$/,""):location.origin+"/"})();
var RP=new URL(ROOT).pathname,REL=location.pathname.indexOf(RP)===0?location.pathname.slice(RP.length):"",SLUG=REL.split("/")[0];
var HOME=SLUG===""||SLUG==="index.html",PAGE=HOME?"home":SLUG;
var LS={g:function(k,v){try{var x=localStorage.getItem(k);return x===null?v:x}catch(e){return v}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}},r:function(k){try{localStorage.removeItem(k)}catch(e){}}};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var MOCK=QS.get("fbmock");
function withMock(u){return MOCK&&u.indexOf("fbmock=")<0?u+(u.indexOf("?")<0?"?":"&")+"fbmock="+encodeURIComponent(MOCK):u}

/* ---------- profile (this device) ---------- */
function me(){try{return JSON.parse(LS.g("gn_me","")||"null")||{}}catch(e){return{}}}
var NAMEKEYS=["cit_name","gn_name","gnr_name","wt_name","w7_name","tpc_name","sgp_name","zoo_name","qw_name","mk_name","dt_name","dom_name"];
function pushName(n){if(!n)return;NAMEKEYS.forEach(function(k){LS.s(k,n)});try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/_name$/.test(k)&&k!=="gn_room_name")LS.s(k,n)}}catch(e){}}
function setMe(p){var m=Object.assign(me(),p,{t:Date.now()});LS.s("gn_me",JSON.stringify(m));pushName(m.name);kick();return m}
function avHTML(p,cls){p=p||{};var n=(p.name||"?").trim();return p.photo?'<img class="gnav '+(cls||"")+'" src="'+esc(p.photo)+'" alt="">':'<span class="gnav gnav0 '+(cls||"")+'" style="background:'+hue(n)+'">'+esc((n[0]||"?").toUpperCase())+'</span>'}
function hue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return"hsl("+h+",55%,45%)"}
/* fill empty name boxes in online lobbies */
function prefill(){var n=me().name;if(!n)return;d.querySelectorAll("#myName,#rmMyName,input[data-gn-name]").forEach(function(i){if(!i.value&&d.activeElement!==i){i.value=n;i.dispatchEvent(new Event("input",{bubbles:true}))}})}

/* ---------- Firebase (same project and default app as the games) ---------- */
var CFG={apiKey:"AIzaSyDnpQSau4WYf-v8MO2MwZxY0MtEkaqe0-s",authDomain:"nb-game-night.firebaseapp.com",databaseURL:"https://nb-game-night-default-rtdb.firebaseio.com",projectId:"nb-game-night",storageBucket:"nb-game-night.firebasestorage.app",messagingSenderId:"945812072823",appId:"1:945812072823:web:cbd8adb267291cbc9a9972"};
var FBV="10.12.2";
function loadS(src){return new Promise(function(res,rej){var s=d.createElement("script");s.src=src;s.onload=res;s.onerror=function(){rej(new Error("load"))};d.head.appendChild(s)})}
var fbP=null;
function fb(){if(fbP)return fbP;fbP=(async function(){
  /* the game may already be loading the same files: wait for it instead of loading them twice */
  for(var w=0;w<80&&!(W.firebase&&W.firebase.auth&&W.firebase.database)&&d.querySelector('script[src*="firebasejs"],script[src*="__fb"]');w++)await new Promise(function(r){setTimeout(r,100)});
  if(!(W.firebase&&W.firebase.auth&&W.firebase.database)){if(MOCK)await loadS(MOCK);else{var u=function(x){return"https://www.gstatic.com/firebasejs/"+FBV+"/firebase-"+x+"-compat.js"};
    if(!W.firebase)await loadS(u("app"));if(!W.firebase.auth)await loadS(u("auth"));if(!W.firebase.database)await loadS(u("database"))}}
  var fz=W.firebase;if(!fz.apps.length)fz.initializeApp(CFG);var a=fz.auth();
  await new Promise(function(r){try{var un=a.onAuthStateChanged(function(){if(un)un();r()})}catch(e){r()}});
  if(!a.currentUser)await a.signInAnonymously();
  var F={fz:fz,auth:a,db:fz.database(),uid:a.currentUser.uid,user:a.currentUser};pubSync(F);return F})().catch(function(e){fbP=null;throw e});return fbP}
W.GNN_fb=fb;
/* Sign in and turn alerts (Dec 31, 2026): one panel, lib/gnalert.js, opened from the menu on any page, the home page and My games.
   Open to everyone since Dec 31, noon. ACCT_ALL=false hides it again, except in the iPhone Home Screen app and on devices already using it. */
var ACCT_ALL=true,ACCT_V=5;
W.GNACCT={show:function(){if(PAGE==="tv"||QS.get("tv")==="1"||QS.get("table"))return false;return ACCT_ALL||navigator.standalone===true||!!LS.g("gn_alerts_try","")||!!LS.g("gn_alerts","")},
 on:function(){return LS.g("gn_alerts","")==="1"&&!!W.Notification&&Notification.permission==="granted"},
 icon:function(){return !LS.g("gn_acct","")?"👤":W.GNACCT.on()?"🔔":"🔕"},text:function(){return !LS.g("gn_acct","")?"Sign in":W.GNACCT.on()?"Alerts: on":"Alerts: off"},
 /* who is signed in here, in one line */
 row:function(){var i=LS.g("gn_acct",""),m=me(),o=W.GNACCT.on(),dot=function(c){return'<i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:'+c+';border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.4);box-sizing:border-box;vertical-align:-1px;margin-right:6px"></i>'};
  return'<span class="gnAcI" style="flex:none;display:grid;place-items:center;font-size:26px" aria-hidden="true">'+(i&&m.name?avHTML(m):"👤")+'</span><span style="flex:1;min-width:0;font-size:inherit"><b style="display:block;font-weight:800;font-size:17px;line-height:1.25">'+(i?esc(m.name||"Signed in"):"Not signed in")+'</b><small style="display:block;font-weight:700;font-size:14px;line-height:1.35">'+(i?dot("#22b455")+"Signed in · "+(o?"🔔 Alerts on":"🔕 Alerts off"):dot("#e02d2d")+"Tap to sign in")+'</small></span><span style="flex:none;font-size:20px" aria-hidden="true">›</span>'},
 load:function(f){if(W.GNALERT)return f();var o=d.querySelector('script[src*="lib/gnalert.js"]');if(!o){o=d.createElement("script");o.src=ROOT+"lib/gnalert.js?v="+ACCT_V;d.head.appendChild(o)}o.addEventListener("load",f);o.addEventListener("error",function(){toast("Can't connect right now.")})},
 open:function(){W.GNACCT.load(function(){W.GNALERT.open()})}};
/* back from signing in: show that it worked */
W.addEventListener("load",function(){try{if(!sessionStorage.getItem("gn_justin")||PAGE==="mygames")return}catch(e){return}W.GNACCT.open()});
/* the home page always says who is signed in and whether alerts are on */
if(HOME)W.addEventListener("load",function(){var t=d.getElementById("gnTop");if(!t||!W.GNACCT.show())return;var b=d.createElement("button");b.type="button";b.id="gnAcH";b.style.cssText="display:flex;align-items:center;gap:12px;width:100%;max-width:760px;margin:14px auto 0;box-sizing:border-box;padding:12px 16px;border:0;border-radius:16px;background:#fff6e4;color:#2a1d0a;text-align:left;font:800 17px/1.25 system-ui,-apple-system,sans-serif;cursor:pointer;position:relative;z-index:2;box-shadow:0 4px 0 rgba(16,33,92,.35)";
 function dr(){var h=W.GNACCT.row();if(!b.isConnected)t.parentNode.insertBefore(b,t);if(b.__h!==h){b.__h=h;b.innerHTML=h}}
 b.onclick=function(e){e.stopPropagation();W.GNACCT.open()};dr();setInterval(dr,3000)});
/* everyone with a name/photo shares it (people/<uid>/pub) so seats can show it; email/phone only via /me/ when signed in */
function pubSync(F){var m=me();if(!m.name)return;var k="gn_pub_"+F.uid,v=String(m.t||1);if(LS.g(k,"")===v)return;
  F.db.ref("people/"+F.uid+"/pub").set({name:m.name,photo:m.photo||"",t:Date.now()}).then(function(){LS.s(k,v)}).catch(function(){})}

/* ---------- what can others join on this page? ---------- */
function curJoin(){try{if(typeof W.GN_JOIN==="function"){var j=W.GN_JOIN();if(j)return{url:j,code:(j.match(/[?&]c=([A-Z]{4})/i)||[])[1]}}}catch(e){}
  var q=new URLSearchParams(location.search),P=[["g","g"],["room","room"],["pg","pg"],["rr","rr"]];
  for(var i=0;i<P.length;i++){var v=q.get(P[i][0]);if(v)return{url:withMock(location.origin+location.pathname+"?"+P[i][1]+"="+encodeURIComponent(v)),code:v}}return null}
function title(){return (d.title||PAGE).replace(/\s*[—|·-]\s*Game Night.*$/i,"").trim()}

/* ---------- Game Night room ---------- */
var NIGHT=null,NREF=null,NCB=null,lastPub="",lastIdx="";
function code5(){var a="ABCDEFGHJKLMNPQRSTUVWXYZ",s="";for(var i=0;i<5;i++)s+=a[Math.floor(Math.random()*a.length)];return s}
function nightURL(c){return withMock(ROOT+"?night="+c)}
function myMember(){var m=me();return{name:m.name||"Player",photo:m.photo||"",t:Date.now()}}
async function startNight(){var f=await fb(),c,ok=false;for(var k=0;k<5&&!ok;k++){c=code5();var s=await f.db.ref("nights/"+c+"/host").once("value");ok=!s.val()}
  var now=Date.now(),mem={};mem[f.uid]=myMember();
  await f.db.ref("nights/"+c).set({host:f.uid,hostName:me().name||"Host",created:now,last:now,members:mem});
  LS.s("gn_night",c);attach();return c}
async function joinNight(c){c=String(c||"").toUpperCase().replace(/[^A-Z]/g,"");var f=await fb();var s=await f.db.ref("nights/"+c).once("value");var N=s.val();
  if(!N||!N.host)return false;await f.db.ref("nights/"+c+"/members/"+f.uid).set(myMember());LS.s("gn_night",c);LS.s("gn_night_in_"+c,String(Date.now()));if(LS.g("gn_out_night","")===c)LS.r("gn_out_night");LS.s("gn_night_seen_"+c,String(Date.now()-1));attach();return N}
async function leaveNight(){var c=LS.g("gn_night","");if(!c)return;try{var f=await fb();if(NIGHT&&NIGHT.host===f.uid)await f.db.ref("nights/"+c).remove();else await f.db.ref("nights/"+c+"/members/"+f.uid).remove()}catch(e){}
  detach();LS.r("gn_night");NIGHT=null;drawAll()}
function detach(){if(NREF&&NCB)NREF.off("value",NCB);NREF=NCB=null}
async function attach(){var c=LS.g("gn_night","");if(!c)return;detach();var f;try{f=await fb()}catch(e){return}
  watchKick(f,c);NREF=f.db.ref("nights/"+c);NCB=function(s){var N=s.val();if(!N||!N.host){if(NIGHT)toast("The Game Night room "+c+" has closed.");NIGHT=null;LS.r("gn_night");detach();drawAll();return}
    N.code=c;N.mine=N.host===f.uid;NIGHT=N;
    /* back on the list after a hiccup, unless this phone was just removed */if(!N.mine&&!(N.members||{})[f.uid])setTimeout(function(){if(LS.g("gn_night","")===c&&NIGHT&&NIGHT.code===c)f.db.ref("nights/"+c+"/members/"+f.uid).set(myMember())},2500);
    drawAll();follow(N)};NREF.on("value",NCB)}
function follow(N){if(N.mine||!N.url||!N.ts)return;var seen=+LS.g("gn_night_seen_"+N.code,"0");if(N.ts<=seen)return;
  var j=curJoin();if(j&&sameGame(j.url,N.url)){LS.s("gn_night_seen_"+N.code,String(N.ts));return}
  banner(N)}
function sameGame(a,b){try{var A=new URL(a),B=new URL(b);return A.pathname===B.pathname&&A.search.replace(/[&?](fbmock|tv)=[^&]*/g,"")===B.search.replace(/[&?](fbmock|tv)=[^&]*/g,"")}catch(e){return a===b}}
/* host: tell the room whenever this page has a game to join; everyone: list the code for the Join box */
async function tick(){prefill();decorate();var j=curJoin();
  if(j&&j.url!==lastIdx&&j.code){lastIdx=j.url;try{var f=await fb();var r=f.db.ref("join/"+String(j.code).toUpperCase());var s=await r.once("value");var v=s.val();if(!v||v.uid===f.uid||Date.now()-(v.t||0)>2*864e5)await r.set({url:j.url,t:Date.now(),uid:f.uid,game:PAGE,title:title()})}catch(e){}}
  if(j&&j.code)lateJoin(j);
  if(NIGHT&&NIGHT.mine&&j&&j.url!==lastPub){lastPub=j.url;try{var f2=await fb();await f2.db.ref("nights/"+NIGHT.code).update({url:j.url,game:PAGE,title:title(),ts:Date.now(),last:Date.now()})}catch(e){}}}
/* Trivia Night latecomers (Dec 24, 2026): the code on the TV during a game is that game's own code, so someone who scanned it
   was left behind when the next game started. The TV notes which night a game belongs to; a phone that opens the game joins that night. */
var ljP="",ljR="";
async function lateJoin(j){var c=String(j.code).toUpperCase(),tv=/[?&]tv(auto)?=1/.test(location.search),pl=null;if(!/^[A-Z0-9]+$/.test(c))return;
  try{pl=JSON.parse(LS.g("gn_tnight","null"))}catch(e){}
  if(NIGHT&&NIGHT.mine){if(ljP===c||!tv||!pl||pl.done||pl.mode!=="tv")return;ljP=c;try{var f=await fb();await f.db.ref("online/gnnights/"+c).set({n:NIGHT.code,t:Date.now()})}catch(e){ljP=""}return}
  if(tv||ljR===c)return;ljR=c;
  try{var f2=await fb(),v=(await f2.db.ref("online/gnnights/"+c).once("value")).val();if(!v||!/^[A-Z]{5}$/.test(v.n||"")||Date.now()-(v.t||0)>432e5||LS.g("gn_night","")===v.n||LS.g("gn_out_night","")===v.n)return;
    var N=(await f2.db.ref("nights/"+v.n).once("value")).val();if(N&&N.host&&N.host!==f2.uid)await joinNight(v.n)}catch(e){}}
function kick(){if(fbP)fbP.then(pubSync).catch(function(){});if(NIGHT&&fbP)fbP.then(function(f){if(NIGHT)f.db.ref("nights/"+NIGHT.code+"/members/"+f.uid).set(myMember())}).catch(function(){});drawAll()}

/* ---------- join by code (home page box, room sheet) ---------- */
async function joinCode(raw){var c=String(raw||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(!c)return"Type a code";
  if(/^[A-Z]{5}$/.test(c)){var N=await joinNight(c).catch(function(){return null});if(N){if(N.url){LS.s("gn_night_seen_"+c,String(N.ts||Date.now()));location.href=N.url}else openSheet();return""}}
  try{var f=await fb();var s=await f.db.ref("join/"+c).once("value");var v=s.val();if(v&&v.url){location.href=v.url;return""}}catch(e){return"Can't connect right now"}
  if(/^[A-Z]{4}$/.test(c)){location.href=withMock(ROOT+"remote/?c="+c);return""}
  return"No game or room with code "+c}
W.GNN={me:me,setMe:setMe,av:avHTML,fb:fb,startNight:startNight,joinNight:joinNight,leaveNight:leaveNight,joinCode:joinCode,night:function(){return NIGHT},nightURL:nightURL,open:function(){openSheet()},onChange:function(f){HOOKS.push(f)}};
var HOOKS=[];

/* ---------- avatars on data-gnuid ---------- */
var PUB={},PEND={};
function decorate(){var els=d.querySelectorAll("[data-gnuid]:not([data-gnav])");if(!els.length)return;
  els.forEach(function(e){var u=e.dataset.gnuid;if(!u)return;if(u in PUB){e.dataset.gnav=1;var p=PUB[u];if(p&&p.photo)e.insertAdjacentHTML("afterbegin",avHTML(p,"gnsm"))}else if(!PEND[u]){PEND[u]=1;fb().then(function(f){return f.db.ref("people/"+u+"/pub").once("value")}).then(function(s){PUB[u]=s.val()||null;decorate()}).catch(function(){PUB[u]=null})}})}

/* ---------- UI ---------- */
var CSS=".gnav{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none;display:inline-grid;place-items:center;color:#fff;font:800 16px/1 system-ui;vertical-align:middle;box-shadow:0 0 0 2px rgba(255,255,255,.7)}.gnav.gnsm{width:24px;height:24px;font-size:12px;margin-right:6px}.gnav.gnbig{width:64px;height:64px;font-size:28px}"+
 "#gnnS{position:fixed;inset:0;z-index:99992;background:rgba(0,0,0,.5);display:flex;align-items:flex-start;justify-content:center;padding:calc(env(safe-area-inset-top) + 40px) 12px 12px;font:600 16px/1.35 system-ui,-apple-system,sans-serif}"+
 "#gnnS .p{width:min(420px,100%);max-height:calc(100vh - 60px);overflow:auto;background:#1f1b17;color:#fff6e4;border-radius:22px;padding:18px;box-shadow:0 16px 40px rgba(0,0,0,.5);position:relative}"+
 "#gnnS h2{margin:0 0 4px;font-size:22px;color:#f4c24a}#gnnS .sub{opacity:.75;font-size:14px;margin:0 0 12px}#gnnS .code{font:900 40px/1 ui-monospace,monospace;letter-spacing:.18em;text-align:center;background:#2c2620;border-radius:14px;padding:14px 0;margin:8px 0 12px;color:#ffe08a}"+
 "#gnnS .b{display:block;width:100%;padding:13px;border-radius:14px;border:0;background:#f4c24a;color:#2a1d0a;font:800 16px system-ui;cursor:pointer;margin:8px 0 0;text-align:center;text-decoration:none;box-sizing:border-box}#gnnS .b.s{background:#3a332c;color:#fff6e4}#gnnS .b.r{background:#5b2a24;color:#ffd9d2}"+
 "#gnnS .row{display:flex;gap:8px}#gnnS .row>*{flex:1}#gnnS input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid #5a524b;background:#2c2620;color:#fff;font:700 18px system-ui;text-transform:uppercase;letter-spacing:.12em;text-align:center}"+
 "#gnnS .m{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}#gnnS .m .h{margin-left:auto;font-size:12px;opacity:.7}#gnnS .x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:18px system-ui;cursor:pointer}#gnnS .err{color:#ff9a8a;font-size:14px;min-height:18px;margin-top:6px}"+
 "#gnnB{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 14px);z-index:99993;width:min(440px,calc(100% - 20px));background:#1f1b17;color:#fff6e4;border:2px solid #f4c24a;border-radius:18px;padding:12px 14px;box-shadow:0 12px 30px rgba(0,0,0,.5);font:700 16px/1.3 system-ui,-apple-system,sans-serif;display:flex;align-items:center;gap:10px}"+
 "#gnnB .t{flex:1}#gnnB small{display:block;opacity:.7;font-weight:600}#gnnB button{border:0;border-radius:12px;padding:10px 14px;font:800 15px system-ui;cursor:pointer;background:#f4c24a;color:#2a1d0a}#gnnB button.s{background:#3a332c;color:#fff6e4}"+
 "#gnnT{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 12px);transform:translateX(-50%);z-index:99994;background:#1f1b17;color:#fff6e4;padding:10px 16px;border-radius:14px;font:700 15px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.4)}"+
 "button#gnnTV{border:1px solid rgba(255,255,255,.35);cursor:pointer;line-height:1.1}#gnnTV:focus,#gnnTV:hover{outline:4px solid #ffd23f;outline-offset:2px}#gnnTV .ed{opacity:.8;font-size:.85em}#gnnW{position:fixed;inset:0;z-index:99994;background:rgba(6,8,16,.72);display:grid;place-items:center;padding:14px;font:600 17px/1.3 system-ui,sans-serif}#gnnW .p{width:min(540px,100%);max-height:calc(100vh - 28px);overflow:auto;background:#1f1b17;color:#fff6e4;border-radius:22px;padding:18px;box-sizing:border-box}#gnnW h2{margin:0 0 12px;font:800 24px system-ui;color:#ffe08a}#gnnW .w{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.07);border-radius:14px;padding:8px 12px;margin:0 0 7px}#gnnW .w b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#gnnW small{display:block;font-weight:600;opacity:.7;font-size:13px}#gnnW p{margin:10px 2px;opacity:.8;font-size:15px}#gnnW .q{display:flex;align-items:center;gap:16px;margin:12px 0 4px}#gnnW .q b{font-size:21px;color:#ffe08a}#gnnW .q p{margin:4px 0 0}#gnnW .qi{flex:none;width:min(200px,38vw);height:min(200px,38vw);background:#fff;border-radius:12px;overflow:hidden}#gnnW .qi img{display:block;width:100%;height:100%;image-rendering:pixelated}#gnnW .r{display:flex;gap:10px;justify-content:flex-end}#gnnW button{font:800 16px system-ui;border:0;border-radius:12px;padding:12px 16px;background:#3a332c;color:#fff6e4;cursor:pointer}#gnnW .k{background:#8a2c25}#gnnW button:focus{outline:4px solid #fff}@media(min-width:860px){#gnnW .p{width:min(830px,100%)}#gnnW .c{display:flex;gap:20px;align-items:flex-start}#gnnW .l{flex:1;min-width:0;max-height:calc(100vh - 190px);overflow:auto;padding:4px}#gnnW .q{flex:none;width:260px;display:block;text-align:center;margin:0}#gnnW .q .qi{margin:0 auto 8px;width:min(230px,40vh);height:min(230px,40vh)}}"+
 "#gnnTV{position:fixed;left:16px;bottom:16px;z-index:99980;display:flex;align-items:center;gap:10px;background:rgba(20,16,12,.78);color:#fff6e4;padding:10px 16px;border-radius:40px;font:800 22px system-ui;backdrop-filter:blur(6px)}#gnnTV .gnav{width:52px;height:52px;font-size:22px;margin-left:-14px}#gnnTV .gnav:first-of-type{margin-left:0}#gnnTV b{font-family:ui-monospace,monospace;letter-spacing:.15em;color:#ffe08a}@media(max-height:700px){#gnnTV{left:auto;right:66px;bottom:auto;top:8px;gap:7px;padding:4px 12px 4px 5px;font-size:14px}#gnnTV .gnav{width:28px;height:28px;font-size:13px;margin-left:-9px}}"+
 "#gncS .gnnI .gnav{width:26px;height:26px;font-size:13px}";
function css(){if(d.getElementById("gnnCss"))return;var s=d.createElement("style");s.id="gnnCss";s.textContent=CSS;d.head.appendChild(s)}
function toast(t){css();var o=d.getElementById("gnnT");if(o)o.remove();var e=d.createElement("div");e.id="gnnT";e.textContent=t;d.body.appendChild(e);setTimeout(function(){e.remove()},3500)}
var bt=null;
function banner(N){css();var o=d.getElementById("gnnB");if(o)o.remove();clearInterval(bt);
  var host=(N.members||{})[N.host]||{name:N.hostName},n=HOME?3:8,e=d.createElement("div");e.id="gnnB";
  e.innerHTML=avHTML(host)+'<div class="t">'+esc(host.name||N.hostName||"The host")+' opened '+esc(N.title||N.game)+'<small>Game Night room '+esc(N.code)+' · going in <span>'+n+'</span>s</small></div><button data-a="go">Join</button><button class="s" data-a="no">Stay</button>';
  d.body.appendChild(e);var done=function(go){clearInterval(bt);LS.s("gn_night_seen_"+N.code,String(N.ts));e.remove();if(go){try{sessionStorage.setItem("gnauto","1")}catch(e){}location.href=N.url+(N.url.indexOf("?")>=0?"&":"?")+"gnauto=1"}};
  e.addEventListener("click",function(x){var b=x.target.closest("[data-a]");if(b)done(b.dataset.a==="go")});
  bt=setInterval(function(){n--;var s=e.querySelector(".t span");if(s)s.textContent=n;if(n<=0)done(true)},1000)}
function share(url,text){if(navigator.share)navigator.share({title:"Game Night",text:text,url:url}).catch(function(){});else copy(url)}
function copy(t){try{navigator.clipboard.writeText(t);toast("Link copied")}catch(e){prompt("Copy this link:",t)}}
function openSheet(){css();var o=d.getElementById("gnnS");if(o)o.remove();var s=d.createElement("div");s.id="gnnS";d.body.appendChild(s);drawSheet();
  s.addEventListener("click",async function(e){if(e.target===s||e.target.closest(".x")){s.remove();return}var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a,err=s.querySelector(".err");
    try{if(a==="nm"){var nv=s.querySelector("#gnnNm");keepName(nv.value);if(me().name){nv.blur();drawSheet()}else nv.focus()}
    else if(a==="start"){b.disabled=true;b.textContent="Starting…";await startNight();drawSheet()}
    else if(a==="join"){var v=s.querySelector("input").value;b.disabled=true;var m=await joinCode(v);b.disabled=false;if(m&&err)err.textContent=m;else drawSheet()}
    else if(a==="share")share(nightURL(NIGHT.code),"Join my Game Night! Room code "+NIGHT.code);
    else if(a==="copy")copy(nightURL(NIGHT.code));
    else if(a==="leave"){if(!NIGHT||!NIGHT.mine||confirm("End the Game Night room for everyone?")){await leaveNight();drawSheet()}}
    else if(a==="go"){s.remove();location.href=NIGHT.url}}catch(x){if(err)err.textContent="Can't connect right now — check your internet.";b.disabled=false}});
  s.addEventListener("keydown",function(e){if(e.key==="Enter"){var b=s.querySelector('[data-a="nm"]')||s.querySelector('[data-a="join"]');if(b)b.click()}})}
function drawSheet(){var s=d.getElementById("gnnS");if(!s)return;var o0=s.querySelector("#gnnNm"),v0=o0?o0.value:"",f0=o0&&d.activeElement===o0;var N=NIGHT,h='<div class="p"><button class="x" aria-label="Close">✕</button>';
  if(N){var M=N.members||{},ids=Object.keys(M).sort(function(a,b){return a===N.host?-1:b===N.host?1:(M[a].t||0)-(M[b].t||0)});
    h+='<h2>🎉 Game Night room</h2><p class="sub">'+(N.mine?"Friends tap your link (or type the code on the Game Night home page). When you open an online game, everyone here follows you.":"You'll follow "+esc(N.hostName)+" into each game.")+'</p>'+(!N.mine&&!me().name?'<div style="background:#2c2620;border:2px solid #f4c24a;border-radius:14px;padding:12px;margin:0 0 10px"><b>What\'s your name?</b><input id="gnnNm" maxlength="16" placeholder="Your name" autocomplete="given-name" style="text-transform:none;letter-spacing:0;margin-top:8px"><button class="b" data-a="nm">That\'s me</button><p class="sub" style="margin:8px 0 0">Every game tonight will use it.</p></div>':'')+'<div class="code">'+esc(N.code)+'</div>'+
      '<div class="row"><button class="b" data-a="share">📤 Share link</button><button class="b s" data-a="copy">🔗 Copy link</button></div>'+
      (N.url&&!N.mine?'<button class="b" data-a="go">▶ Go to '+esc(N.title||N.game)+'</button>':N.url?'<p class="sub" style="margin-top:10px">Now playing: <b>'+esc(N.title||N.game)+'</b></p>':'<p class="sub" style="margin-top:10px">'+(N.mine?"Open any game and start an online game — the room follows you.":"Waiting for "+esc(N.hostName)+" to pick a game…")+'</p>')+
      '<div style="margin-top:12px">'+ids.map(function(u){return'<div class="m">'+avHTML(M[u])+'<span>'+esc(M[u].name)+'</span><span class="h">'+(u===N.host?"host":"")+'</span></div>'}).join("")+'</div>'+
      '<button class="b r" data-a="leave">'+(N.mine?"End the room":"Leave the room")+'</button>'}
  else h+='<h2>🎉 Game Night room</h2><p class="sub">Start a room and share one link. Your friends join once, then follow you from game to game all night.</p><button class="b" data-a="start">Start a Game Night room</button>'+
      '<p class="sub" style="margin:18px 0 6px">Have a code? (room, game or TV code)</p><input maxlength="8" placeholder="CODE" autocomplete="off" autocapitalize="characters"><button class="b s" data-a="join">Join</button><div class="err"></div>'+
      (me().name?'':'<p class="sub" style="margin-top:14px">Tip: <a style="color:#f4c24a" href="'+withMock(ROOT+"me/")+'">set up your profile</a> so friends see your name and photo.</p>');
  s.innerHTML=h+'</div>';var n1=s.querySelector("#gnnNm");if(n1){n1.value=v0;if(f0)n1.focus()}}
/* a guest's first typed name becomes this phone's profile name, so later games already know it (Dec 24, 2026) */
function keepName(v){v=String(v||"").trim().slice(0,16);if(v&&!me().name)setMe({name:v})}
d.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#rmJoinBtn");if(!b)return;var i=d.getElementById("rmMyName");if(i)keepName(i.value)});
/* ☰ menu items */
function menuItems(){var S=d.getElementById("gncS");if(!S||S.classList.contains("r")||S.querySelector(".gnnI"))return;var P=S.querySelector(".p");if(!P)return;css();
  var m=me(),N=NIGHT,h='<a class="i gnnI" href="'+withMock(ROOT+"me/")+'"><span class="e">'+(m.name?avHTML(m):"👤")+'</span>'+(m.name?esc(m.name):"My profile")+'<span class="v">'+(!m.name?"set up":!(W.GNACCT&&GNACCT.show())?"profile":LS.g("gn_acct","")?"signed in":"not signed in")+'</span></a>'+
   '<a class="i gnnI" href="'+withMock(ROOT+"mygames/")+'"><span class="e">🎲</span>My games<span class="v">whose turn</span></a>'+(W.GNACCT&&GNACCT.show()?'<button class="i gnnI" data-gnn="acct"><span class="e">'+GNACCT.icon()+'</span>'+GNACCT.text()+'</button>':'')+'<button class="i gnnI" data-gnn="room"><span class="e">🎉</span>Game Night room<span class="v">'+(N?esc(N.code)+" · "+Object.keys(N.members||{}).length+" here":"start / join")+'</span></button>'+(function(){var t='set one up';try{var db=JSON.parse(localStorage.getItem('gn_leagues')||'null');var lg=db&&db.active&&db.list[db.active];if(lg)t=esc(lg.name)}catch(e){}return '<a class="i gnnI" href="'+withMock(ROOT+"league/")+'"><span class="e">🏆</span>Tournament<span class="v">'+t+'</span></a>'})();
  var first=P.querySelector("a.i");if(first)first.insertAdjacentHTML("afterend",h);else P.insertAdjacentHTML("afterbegin",h);
  var r=P.querySelector('[data-gnn="room"]');r.addEventListener("click",function(e){e.stopPropagation();S.remove();openSheet()});var ac=P.querySelector('[data-gnn="acct"]');if(ac)ac.addEventListener("click",function(e){e.stopPropagation();S.remove();GNACCT.open()})}
/* TV: who's here, big */
function drawTV(){var tv=PAGE==="tv"||d.body.classList.contains("tv")||QS.get("tv")==="1";var o=d.getElementById("gnnTV");
  var ph=tvPhones();if(!tv||(!NIGHT&&!ph.length)){if(o)o.remove();return}css();if(!o){o=d.createElement("button");o.type="button";o.id="gnnTV";o.onclick=function(e){e.stopPropagation();whoSheet()};(PAGE==="tv"&&d.querySelector(".thd nav #phBtn")?d.getElementById("phBtn").insertAdjacentElement("afterend",o):d.body.appendChild(o))}var M=NIGHT&&NIGHT.members||{};
  /* the TV itself is in the room too, but it isn't a player */if(!drawTV.u&&fbP)fbP.then(function(f){if(!drawTV.u){drawTV.u=f.uid;drawTV()}}).catch(function(){});
  if(PAGE==="tv"){var nn=Object.keys(M).filter(function(u){return u!==drawTV.u&&u!==(NIGHT&&NIGHT.host)}).length+ph.length;o.innerHTML='<span>👥 '+nn+(nn===1?' phone':' phones')+'</span>'}else o.innerHTML=Object.keys(M).filter(function(u){return u!==drawTV.u}).slice(0,10).map(function(u){return avHTML(M[u])}).join("")+(NIGHT?'<span>Room <b>'+esc(NIGHT.code)+'</b></span>':'<span>📱 '+ph.length+(ph.length===1?" phone":" phones")+'</span>')+'<span class="ed" aria-hidden="true">✎</span>';o.setAttribute("aria-label","Who's connected. Remove someone.");if(d.getElementById("gnnW"))whoSheet(1)}
/* who's connected, with a way to remove people (Dec 24, 2026). Room members, plus phones paired as a remote on the TV page.
   A kick is written to online/gnkick/<ROOM>/<uid>; that phone leaves the room and shows why. Scanning again lets them back in. */
function tvPhones(){try{return PAGE==="tv"&&W.__tvC?Array.from(W.__tvC.conns).filter(function(c){return c.open!==false}):[]}catch(e){return[]}}
async function kickUid(u){if(!NIGHT)return;var f=await fb(),c=NIGHT.code;await f.db.ref("online/gnkick/"+c+"/"+u).set(Date.now());try{await f.db.ref("nights/"+c+"/members/"+u).remove()}catch(e){/* that phone takes itself off the list */}}
function kickPhone(c){try{c.send({going:"kicked"})}catch(e){}setTimeout(function(){try{c.close()}catch(e){}try{var T=W.__tvC,n;T.conns.delete(c);T.sendAll();n=T.conns.size;T.status(n?"📱 "+n+(n===1?" phone":" phones")+" connected.":"Waiting for a phone…")}catch(e){}drawTV()},350)}
W.gnWho=function(){drawTV()};
function whoSheet(again){var o=d.getElementById("gnnW");if(again&&!o)return;css();var M=NIGHT&&NIGHT.members||{},L=Object.keys(M).filter(function(u){return u!==drawTV.u&&u!==(NIGHT&&NIGHT.host)}).sort(function(a,b){return(M[a].t||0)-(M[b].t||0)}).map(function(u){return{k:"u"+u,p:M[u],s:"in the room",f:function(){kickUid(u).catch(function(){toast("Can't connect right now.")})}}});
  tvPhones().forEach(function(c,i){L.push({k:"c"+(c.peer||i),p:{name:c.gnName},s:"phone remote",f:function(){kickPhone(c)}})});
  var qu="";try{qu=PAGE==="tv"&&W.__tvC&&W.__tvC.url?W.__tvC.url():NIGHT?nightURL(NIGHT.code):""}catch(e){}
  var sig=qu+"|"+L.map(function(x){return x.k+x.p.name}).join("|");if(again&&o.__s===sig)return;var wx=again&&d.activeElement&&d.activeElement.className==="x";if(o)o.remove();o=d.createElement("div");o.id="gnnW";o.__s=sig;
  o.innerHTML='<div class="p"><h2>📱 Who\'s connected</h2><div class="c"><div class="l">'+(L.length?L.map(function(x,i){return'<div class="w">'+avHTML(x.p)+'<b>'+esc(x.p.name||"Phone")+'<small>'+x.s+'</small></b><button type="button" class="k" data-i="'+i+'">✕ Remove</button></div>'}).join(""):'<p>Nobody right now.</p>')+'</div>'+(qu?'<div class="q"><div class="qi"></div><div><b>Scan to join</b><p>Point a phone camera at this code. '+(L.length?"Anyone you removed can come back the same way.":"The phone then follows the TV into the games.")+'</p></div></div>':'<p>They can come back by scanning the code again.</p>')+'</div><div class="r">'+(L.length>1?'<button type="button" class="k" data-i="all">Remove everyone</button>':"")+'<button type="button" class="x">Close</button></div></div>';
  o.onclick=function(e){e.stopPropagation();var b=e.target.closest("button");if(e.target===o||b&&b.className==="x"){o.remove();var t=d.getElementById("gnnTV");if(t)t.focus();return}if(!b)return;
   if(!b.dataset.s){b.dataset.s=1;var h=b.textContent;b.textContent="Sure? Tap again";setTimeout(function(){if(b.isConnected){delete b.dataset.s;b.textContent=h}},4500);return}
   b.disabled=true;(b.dataset.i==="all"?L:[L[+b.dataset.i]]).forEach(function(x){x.f()})};
  d.body.appendChild(o);if(qu)whoQR(o.querySelector(".qi"),qu);var a=o.querySelector(wx?".x":"button");if(a)a.focus()}
/* join code inside the who's-connected box (Dec 24, 2026) */
function whoQR(el,u){function go(){try{var q=W.qrcode(0,"M");q.addData(u);q.make();var im=new Image();im.alt="QR code to join";im.src=q.createDataURL(8,32);el.innerHTML="";el.appendChild(im)}catch(e){var x=el.parentNode;if(x)x.remove()}}
  if(W.qrcode)return go();var s=d.createElement("script");s.src=ROOT+"lib/qrcode.js";s.onload=go;s.onerror=go;d.head.appendChild(s)}
addEventListener("keydown",function(e){var o=d.getElementById("gnnW");if(!o)return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();o.remove();return}var k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!k){if(e.key==="Enter"||e.key===" ")e.stopImmediatePropagation();return}e.preventDefault();e.stopImmediatePropagation();var A=[].slice.call(o.querySelectorAll("button")),i=A.indexOf(d.activeElement);A[Math.max(0,Math.min(A.length-1,i+k))].focus()},true);
/* on the phone that was removed */
var kRef=null;function watchKick(f,c){if(kRef)kRef.off();kRef=f.db.ref("online/gnkick/"+c+"/"+f.uid);kRef.on("value",function(s){var t=+s.val()||0;if(!t||t<=+LS.g("gn_night_in_"+c,"0")||NIGHT&&NIGHT.host===f.uid)return;kRef.off();kRef=null;LS.s("gn_out_night",c);leaveNight();toast("You were taken out of the Game Night room. Scan the TV's code to come back.")})}
function drawAll(){drawSheet();drawTV();HOOKS.forEach(function(f){try{f(NIGHT)}catch(e){}})}

/* ---------- start ---------- */
function boot(){css();
  new MutationObserver(function(){if(d.getElementById("gncS"))menuItems()}).observe(d.body,{childList:true});
  var dq=0;new MutationObserver(function(){if(dq)return;dq=1;requestAnimationFrame(function(){dq=0;decorate()})}).observe(d.body,{childList:true,subtree:true});
  var nq=QS.get("night");
  if(nq){var c=nq.toUpperCase().replace(/[^A-Z]/g,"");history.replaceState(null,"",location.pathname+(MOCK?"?fbmock="+encodeURIComponent(MOCK):""));
    joinNight(c).then(function(N){if(!N){toast("That Game Night room has ended.");return}if(N.url){LS.s("gn_night_seen_"+c,String(N.ts||Date.now()));try{sessionStorage.setItem("gnauto","1")}catch(e){}location.href=N.url}else{openSheet()}}).catch(function(){toast("Can't connect right now.")})}
  else if(LS.g("gn_night",""))attach();
  pushName(me().name);setInterval(tick,1500);tick()}
if(d.body)boot();else d.addEventListener("DOMContentLoaded",boot);
})();

/* gnstats v1 (Dec 22, 2026): Game night stats, kept on this device only (localStorage gn_stats).
   Records a finished game whenever a game page reaches game over (G.ph==="over" with G.final), with a win/loss
   for the player on this device when that is clear (playing against computers, or online). Other games count
   as played after 3 minutes of tapping around. Games can also call window.gnStatsRecord({won:true|false}). */
(function(){try{
 var seg=location.pathname.split('/').filter(Boolean);var slug=seg[seg.length-1]||'';if(/\.html?$/.test(slug))slug=seg[seg.length-2]||'';if(slug==='teams')slug='werewords';
 if(!slug||/^(me|tv|remote|league|recap|trivianight|testnight|players|whatsplayed|mygames|amartin1983\.github\.io)$/.test(slug)||!document.querySelector('script[src*="gnnight.js"]'))return;
 var KEY='gn_stats';function load(){try{return JSON.parse(localStorage.getItem(KEY))||{v:1,games:{},hist:[]}}catch(e){return{v:1,games:{},hist:[]}}}
 function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
 var done=false,finKeys={};
 function gG(){try{return G}catch(e){return undefined}} function gM(){try{return MODE}catch(e){return ''}} function gN(){try{return NET}catch(e){return null}}
 var tRec=0;
 function rec(o){var s=load();var g=s.games[slug]=s.games[slug]||{n:0,w:0,l:0,last:0,first:Date.now()};
  if(tRec&&o.how!=='played'){/* this page load was already counted as played: just add the result */for(var i=0;i<s.hist.length;i++)if(s.hist[i].t===tRec&&s.hist[i].s===slug){s.hist.splice(i,1);g.n--;break}tRec=0}
  g.n++;if(o.won===true)g.w++;else if(o.won===false)g.l++;g.last=Date.now();
  if(o.how==='played')tRec=g.last;var hx={s:slug,t:g.last,won:o.won==null?null:!!o.won,np:o.np||0,how:o.how||''};if(o.N&&o.N.length){hx.N=o.N;hx.W=o.W||[]}s.hist.unshift(hx);if(s.hist.length>200)s.hist.length=200;save(s);done=true;if(o.how!=='played')try{document.dispatchEvent(new CustomEvent('gn:over',{detail:{won:o.won==null?null:!!o.won}}))}catch(e){}}
 window.gnStatsRecord=function(o){rec(o||{})};
 function seat(G){try{var hs=G.P.map(function(P,i){return P.bot?-1:i}).filter(function(i){return i>=0});
   var M=gM(),N=gN();if(M==='online'&&N&&N.me>=0)return N.me;if(M==='tv')return -1;return hs.length===1?hs[0]:-1}catch(e){return -1}}
 setInterval(function(){try{var G=gG();if(!G||G.ph!=='over'||!G.final||!G.P)return;
   var k=(G.rs0||G.seed||'')+'|'+(G.log?G.log.length:0)+'|'+G.P.length;if(finKeys[k])return;finKeys[k]=1;
   var me=seat(G),W=G.final.winners||(G.final.winner!=null?[G.final.winner]:null),won=null;
   if(me>=0&&W)won=W.indexOf(me)>=0;else if(me>=0&&G.final.win!=null)won=!!G.final.win;
   var who=names(G);rec({won:won,np:G.P.length,how:gM()||'',N:who.N,W:who.W});leagueOffer(G,W)}catch(e){}},2500);
 /* who played and who won, by name, for the night recap (/recap/); computer players are left out */
 function names(G){try{var F=G.final,W=F.winners||F.tied||(typeof F.winner==='number'?[F.winner]:F.order?[F.order[0]]:F.win||F.won?G.P.map(function(P,i){return i}):[]);
   var my=((JSON.parse(localStorage.getItem('gn_me')||'{}')||{}).name)||'',nm=function(P){return String(P.name==='You'&&my?my:P.name||'').slice(0,20)},ok=function(P){return P&&P.name&&!P.bot};
   return{N:G.P.filter(ok).slice(0,16).map(nm),W:F.draw?[]:W.map(function(i){return G.P[i]}).filter(ok).slice(0,16).map(nm)}}catch(e){return{N:[],W:[]}}}
 function leagueOffer(G,W){try{var db=JSON.parse(localStorage.getItem('gn_leagues')||'null');var lg=db&&db.active&&db.list[db.active];if(!lg||lg.done||!W)return;
   var myName=((JSON.parse(localStorage.getItem('gn_me')||'{}')||{}).name)||'';var nm=function(P){return P.name==='You'&&myName?myName:P.name};
   var win=W.map(function(i){return G.P[i]}).filter(function(P){return P&&!P.bot}).map(nm);var rest=G.P.filter(function(P,i){return !P.bot&&W.indexOf(i)<0}).map(nm);
   var low=lg.players.map(function(x){return x.toLowerCase()});var hits=win.concat(rest).filter(function(n){return low.indexOf(String(n).toLowerCase())>=0}).length;
   localStorage.setItem('gn_league_pending',JSON.stringify({game:slug,places:win.length?[win]:[],t:Date.now()}));
   var b=document.createElement('div');b.id='gnLgOffer';b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 14px);z-index:2147483000;background:#2a1d0a;color:#fff6e4;border:2px solid #f4c24a;border-radius:16px;padding:10px 12px;display:flex;gap:10px;align-items:center;font:700 15px system-ui;box-shadow:0 8px 30px rgba(0,0,0,.5);width:min(94vw,440px);box-sizing:border-box';
   b.innerHTML='<span>🏆 Add this game to <b>'+String(lg.name).replace(/[<>&]/g,'')+'</b>?</span><a href="../league/?add=1" style="background:#f4c24a;color:#2a1d0a;border-radius:11px;padding:8px 12px;text-decoration:none;font-weight:900">Add</a><button style="background:none;border:0;color:#fff6e4;font-size:18px;cursor:pointer" aria-label="No thanks">✕</button>';
   b.querySelector('button').onclick=function(){b.remove()};var o=document.getElementById('gnLgOffer');if(o)o.remove();document.body.appendChild(b)}catch(e){}}
 var taps=0,t0=Date.now();document.addEventListener('pointerdown',function(){taps++},{passive:true});
 setInterval(function(){if(done)return;if(Date.now()-t0>180000&&taps>=8)rec({how:'played'})},20000);
}catch(e){}})();

/* tvauto (Dec 22, 2026): opened from the Game Night TV hub (?tvauto=1): start the game's own "Show on a TV" room automatically. */
(function(){try{var q=new URLSearchParams(location.search);if(!q.get('tvauto'))return;var tries=0;
 /* Dec 23: keep trying until the room is really open (the first click can land before the connection is ready).
    From Trivia Night: no computer fillers, as many seats as the game allows, and the room is named after the game. */
 var vis=function(id){var e=document.getElementById(id);return e&&e.offsetParent!==null?e:null};
 var t=setInterval(function(){tries++;var b=vis('mTV');if(b){clearInterval(t);b.click();var k=0,last=0;var t2=setInterval(function(){k++;
   if(vis('room')||vis('game')||k>120){clearInterval(t2);return}
   var c=vis('gCreate');if(c&&(last===0||k-last>=16)){last=k;{/* every TV room (not only Trivia Night): as many seats as the game allows, empty seats are not filled with computers */var gb=document.getElementById('gBots');if(gb)gb.checked=false;var gm=document.getElementById('gMax');if(gm&&gm.options.length)gm.value=gm.options[gm.options.length-1].value;var gn=document.getElementById('gName');if(gn&&!gn.value)gn.value=(document.title||'').replace(/\s*[·|–-].*$/,'')}c.click()}},250)}if(tries>40)clearInterval(t)},250)}catch(e){}})();

/* gnstats sync (Dec 22, 2026): when signed in (Google / email link on /me/), each device keeps its own copy at
   people/<uid>/priv/stats/dev/<deviceId> and reads the others, so stats follow you between phone, PC and TV.
   priv is readable only by you (and the Game Night admin). Anonymous players stay device-only. */
(function(){try{
 var LSg=function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},LSs=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 function dev(){var d=null;try{d=localStorage.getItem('gn_dev')}catch(e){}if(!d){d='d'+Math.random().toString(36).slice(2,10);try{localStorage.setItem('gn_dev',d)}catch(e){}}return d}
 function devName(){var u=navigator.userAgent;return /iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?(/Mobile/.test(u)?'Android phone':'Android tablet'):/CrKey|SmartTV|Tizen|Web0S|AFT/.test(u)?'TV':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows PC':'Computer'}
 function merge(list){var out={v:1,games:{},hist:[]};list.forEach(function(s){if(!s)return;var G=s.games||{};Object.keys(G).forEach(function(k){var a=out.games[k]=out.games[k]||{n:0,w:0,l:0,last:0};var b=G[k];a.n+=b.n||0;a.w+=b.w||0;a.l+=b.l||0;a.last=Math.max(a.last,b.last||0)});(s.hist||[]).forEach(function(h){out.hist.push(h)})});out.hist.sort(function(a,b){return b.t-a.t});if(out.hist.length>200)out.hist.length=200;return out}
 window.gnStatsAll=function(){return merge([LSg('gn_stats',null),LSg('gn_stats_other',null)])};
 window.gnStatsDevices=function(){return LSg('gn_stats_devs',[])};
 var busy=false,again=false;
 window.gnStatsSync=function(){var acct=null;try{acct=localStorage.getItem('gn_acct')}catch(e){}if(!acct||!window.GNN_fb)return;if(busy){again=true;return}busy=true;
  window.GNN_fb().then(function(F){if(!F.auth.currentUser||F.auth.currentUser.isAnonymous||F.auth.currentUser.uid!==acct){busy=false;return}
   var base=F.db.ref('people/'+acct+'/priv/stats/dev');var mine=LSg('gn_stats',{v:1,games:{},hist:[]});
   return base.child(dev()).set({games:mine.games||{},hist:(mine.hist||[]).slice(0,80),t:Date.now(),name:devName()}).then(function(){return base.once('value')}).then(function(snap){var all=snap.val()||{},others=[],devs=[];
     Object.keys(all).forEach(function(k){var v=all[k];var n=0;Object.keys(v.games||{}).forEach(function(g){n+=v.games[g].n||0});devs.push({id:k,name:v.name||'Device',t:v.t||0,n:n,me:k===dev()});if(k!==dev())others.push(v)});
     LSs('gn_stats_other',merge(others));LSs('gn_stats_devs',devs);try{localStorage.setItem('gn_stats_synced',String(Date.now()))}catch(e){}
     try{window.dispatchEvent(new Event('gnstats'))}catch(e){}
     /* tournaments follow you too (newest copy wins) */var lref=F.db.ref('people/'+acct+'/priv/leagues');return lref.once('value').then(function(ls){var r=ls.val(),lt=+(localStorage.getItem('gn_leagues_t')||0);
      if(r&&r.t>lt&&r.db){try{localStorage.setItem('gn_leagues',r.db);localStorage.setItem('gn_leagues_t',String(r.t));window.dispatchEvent(new Event('gnleagues'))}catch(e){}}
      else if(lt&&(!r||lt>r.t)){var db=localStorage.getItem('gn_leagues');if(db&&db.length<200000)return lref.set({t:lt,db:db})}}).catch(function(){}).then(function(){/* favorites follow you too (newest wins) */var fref=F.db.ref('people/'+acct+'/priv/favs');return fref.once('value').then(function(fs){var r=fs.val(),ft=+(localStorage.getItem('gn_favs_t')||0);if(r&&r.t>ft&&Array.isArray(r.list)){LSs('gn_favs',r.list.slice(0,80));try{localStorage.setItem('gn_favs_t',String(r.t));window.dispatchEvent(new Event('gnfavs'))}catch(e){}}else if(ft&&(!r||ft>r.t)){return fref.set({t:ft,list:LSg('gn_favs',[]).slice(0,80)})}}).catch(function(){})})}).then(function(){busy=false;if(again){again=false;window.gnStatsSync()}})}).catch(function(){busy=false})};
 window.gnStatsResetMine=function(){try{localStorage.removeItem('gn_stats')}catch(e){}window.gnStatsSync()};
 var go=function(){setTimeout(window.gnStatsSync,2500)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 /* push after each recorded game */var lastLen=-1;setInterval(function(){var s=LSg('gn_stats',null);var n=s&&s.hist?s.hist.length+':'+(s.hist[0]||{}).t:'0';if(lastLen===-1){lastLen=n;return}var lt=(localStorage.getItem('gn_leagues_t')||'')+'|'+(localStorage.getItem('gn_favs_t')||'');if(n!==lastLen||lt!==lastLt){lastLen=n;lastLt=lt;window.gnStatsSync()}},5000);var lastLt=(localStorage.getItem('gn_leagues_t')||'')+'|'+(localStorage.getItem('gn_favs_t')||'');
 window.gnFavsSet=function(list){LSs('gn_favs',list);try{localStorage.setItem('gn_favs_t',String(Date.now()))}catch(e){}window.gnStatsSync()};
}catch(e){}})();

/* Trivia Night (Dec 22, 2026): /trivianight/ sends players here with ?tnight=1 after setting up seats and options.
   On this device the game starts by itself; on a TV the tvauto room opens. When the game ends, the result goes back to the scoreboard. */
(function(){try{var q=new URLSearchParams(location.search);if(!q.get('tnight'))return;
 var plan=null;try{plan=JSON.parse(localStorage.getItem('gn_tnight')||'null')}catch(e){}
 var slug=(location.pathname.split('/').filter(Boolean).pop()||'');if(!plan||plan.done||plan.cur!==slug)return;
 var back='../trivianight/';
 if(!q.get('tvauto')){var k=0,t=setInterval(function(){k++;var m=document.getElementById('mLocal');if(m&&m.offsetParent!==null){clearInterval(t);m.click();var j=0,t2=setInterval(function(){j++;var s=document.getElementById('startLocal');if(s&&s.offsetParent!==null){clearInterval(t2);s.click()}if(j>20)clearInterval(t2)},200)}if(k>40)clearInterval(t)},200)}
 var lastG=null;
 setInterval(function(){var g=null;try{g=G}catch(e){}if(!g||g===lastG||g.ph!=='over'||!g.final)return;lastG=g;
  var W=g.final.winners||[g.final.winner],sc=g.final.sc||g.P.map(function(){return 0});
  var rest=g.P.map(function(P,i){return i}).filter(function(i){return W.indexOf(i)<0}).sort(function(a,b){return sc[b]-sc[a]});
  var places=[W.map(function(i){return g.P[i].name})],prev=null;rest.forEach(function(i){if(prev!==null&&sc[i]===sc[prev])places[places.length-1].push(g.P[i].name);else places.push([g.P[i].name]);prev=i});
  try{localStorage.setItem('gn_tnight_res',JSON.stringify({game:slug,places:places,t:Date.now()}))}catch(e){}
  var b=document.createElement('div');b.id='gnTnBack';b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 64px);z-index:2147483001;background:#1a1030;color:#f4f0ff;border:2px solid #ffcc33;border-radius:16px;padding:10px 12px;display:flex;gap:10px;align-items:center;font:700 15px system-ui;box-shadow:0 8px 30px rgba(0,0,0,.5);width:min(94vw,440px);box-sizing:border-box';
  b.innerHTML='<span style="flex:1">🎯 Result saved for Trivia Night</span><a href="'+back+'" style="background:#ffcc33;color:#1a1030;border-radius:11px;padding:9px 12px;text-decoration:none;font-weight:900;white-space:nowrap">Back to Trivia Night ›</a>';
  if(innerHeight<700&&innerWidth>=900){b.style.top='auto';b.style.bottom='8px';b.style.left='auto';b.style.right='12px';b.style.transform='none';b.style.padding='6px 8px';b.style.width='400px';b.style.fontSize='14px'}
  var o=document.getElementById('gnTnBack');if(o)o.remove();document.body.appendChild(b)},1500)}catch(e){}})();


/* pressing Go / Enter after typing your name joins the room (Dec 24, 2026) */
document.addEventListener('keydown',function(e){if(e.key!=='Enter'||!e.target||e.target.id!=='rmMyName')return;var b=document.getElementById('rmJoinBtn');if(b){e.preventDefault();e.target.blur();b.click()}});

/* gnauto (Dec 22, 2026): arriving from a Game Night room banner (?gnauto=1) takes your seat in the game's online room by itself,
   using the name saved in your profile, so a TV game night needs no extra taps on each phone. */
(function(){try{var q=new URLSearchParams(location.search),ss=null;try{ss=sessionStorage.getItem('gnauto');sessionStorage.removeItem('gnauto')}catch(e){}var nv='';try{nv=(performance.getEntriesByType('navigation')[0]||{}).name||''}catch(e){} /* the game may already have tidied the address before this script runs, so look at the address the page was opened with */
 if(!q.get('gnauto')&&!ss&&!/[?&]gnauto=1/.test(nv))return;var k=0,hits=0,last=-9;
 /* Dec 23: wait until the room has really loaded, and keep trying until the seat is taken (a tap that lands too early is lost) */
 var gone=0;
 var t=setInterval(function(){k++;var b=document.getElementById('rmJoinBtn'),n=document.getElementById('rmMyName');
  if(b&&n&&b.offsetParent!==null&&!b.disabled&&__gnRoomReady()){if(!n.value){var nm='';try{nm=(JSON.parse(localStorage.getItem('gn_me')||'{}')||{}).name||''}catch(e){}if(nm){n.value=nm;n.dispatchEvent(new Event('input',{bubbles:true}))}}
   if(n.value&&document.activeElement!==n&&k-last>=6){last=k;hits++;b.click()}}
  var gm=document.getElementById('game');if(hits>12||k>120||(hits&&b&&(gone=b.offsetParent===null?gone+1:0)>25)||(gm&&gm.offsetParent!==null))clearInterval(t)},400)}catch(e){}})();
/* A Join tap before the room has loaded is held and sent as soon as it's ready. */
function __gnRoomReady(){var c=document.getElementById('rmCount');return !c||/\d/.test(c.textContent)}
document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('#rmJoinBtn');if(!b||__gnRoomReady())return;e.preventDefault();e.stopImmediatePropagation();if(b.__held)return;b.__held=1;var k=0,o=b.textContent;b.textContent='Joining…';
 var t=setInterval(function(){k++;if(__gnRoomReady()||k>100){clearInterval(t);b.__held=0;b.textContent=o;if(__gnRoomReady())b.click()}},150)},true);

/* gngo v1 (Dec 22, 2026): "Go to" links between the site's pages, and Home that remembers the TV.
   - /tv saves sessionStorage gn_from_tv = {c:code, h:host, q:extra params, t}. While it is set, every Home link in this tab
     goes back to /tv (same code + host). Opening the regular home page or /remote clears it.
   - Games already have ☰ (gnctl): the links are added to that sheet. Pages without it, and TV mode (where ☰ is hidden),
     get a small ☰ of their own (#gnGo). Links marked data-gngo are never redirected. */
(function(){try{
 var d=document,W=window;if(!/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname))return;
 var src=d.currentScript&&d.currentScript.src,ROOT=src?src.replace(/gnnight\.js.*$/,''):location.origin+'/',RP=new URL(ROOT).pathname;
 var REL=location.pathname.slice(RP.length).replace(/index\.html$/,''),SEG=REL.split('/')[0],HOME=REL==='';
 var mock=new URLSearchParams(location.search).get('fbmock');
 var KEY='gn_from_tv';
 if(HOME||SEG==='remote')try{sessionStorage.removeItem(KEY)}catch(e){}
 function from(){try{var v=JSON.parse(sessionStorage.getItem(KEY)||'null');return v&&v.c&&Date.now()-v.t<12*3600e3?v:null}catch(e){return null}}
 function url(p){return ROOT+p+(mock?'?fbmock='+encodeURIComponent(mock):'')}
 function tvURL(){var f=from();return f?ROOT+'tv/?c='+f.c+(f.h?'&rh='+encodeURIComponent(f.h):'')+(f.q||''):url('tv/')}
 var leaving=false;
 function goTV(){if(leaving)return;leaving=true;var u=tvURL(),n=0,go=function(){if(n++)return;location.href=u};
  try{if(W.GNR&&W.GNR.tellTV&&W.GNR.count>0){W.GNR.tellTV();setTimeout(go,350);return}}catch(e){}
  try{if(W.__gnTvTell){W.__gnTvTell().then(go,go);setTimeout(go,1500);return}}catch(e){}
  go()}
 W.addEventListener('pageshow',function(){leaving=false});
 function isHome(a){try{var u=new URL(a.href);return u.origin===location.origin&&u.pathname.replace(/index\.html$/,'')===RP&&!a.hasAttribute('data-gngo')&&!/^#/.test(a.getAttribute('href'))}catch(e){return false}}
 W.addEventListener('click',function(e){if(HOME||SEG==='tv'||!from()||e.defaultPrevented)return;var a=e.target.closest&&e.target.closest('a[href]');
  if(a&&(a.hasAttribute('data-gntv')||isHome(a))){e.preventDefault();goTV()}});
 var L=[['','🏠','Home page'],['tv/','📺','TV mode'],['remote/','📱','Phone remote'],['trivianight/','🏆','Trivia Night'],['league/','🥇','Tournament'],['recap/','📸','Night recap'],['players/','👥','Players'],['me/','👤','My profile'],['testnight/','🔧','Test night']];
 function links(skip){var f=from();return L.filter(function(x){return skip.indexOf(x[0])<0&&x[0]!==REL}).map(function(x){var tv=x[0]==='tv/';
  return '<a href="'+(tv?tvURL():url(x[0]))+'" '+(tv&&f?'data-gntv':'data-gngo')+'><span>'+x[1]+'</span>'+(x[0]===''&&f?'Regular website':tv&&f?'TV menu':x[2])+'</a>'}).join('')}
 function css(){if(d.getElementById('gnGoCss'))return;var s=d.createElement('style');s.id='gnGoCss';s.textContent=
  '#gnBk{flex:none;margin:0 10px 0 0;border:1px solid rgba(255,255,255,.45);border-radius:99px;background:rgba(20,16,12,.7);color:#fff;font:800 14px/1 system-ui,sans-serif;padding:9px 14px;cursor:pointer;white-space:nowrap}#gnBk:hover,#gnBk:focus{outline:3px solid #f4c24a}#gncS .gnBkR,#gnGoS .p .gnBkR{position:static;display:block;width:calc(100% - 12px);height:auto;margin:0 6px 8px;padding:14px;border:0;border-radius:12px;background:#f4c24a;color:#2a1d0a;font:900 17px/1.15 system-ui,sans-serif;cursor:pointer;opacity:1;text-align:center}.gnBkR:focus{outline:3px solid #fff}'+
  '.gnGoL{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:2px 6px 8px}.gnGoL a{display:flex;align-items:center;gap:8px;padding:11px 10px;border-radius:12px;background:rgba(255,255,255,.09);color:#fff6e4!important;text-decoration:none;font:700 14px/1.15 system-ui,-apple-system,sans-serif}.gnGoL a.gnAcR{grid-column:1/-1;background:rgba(255,255,255,.18)}.gnGoL a.gnAcR .gnav{width:40px;height:40px;line-height:40px;font-size:18px}.gnGoL a span{font-size:19px;flex:none}.gnGoL a:hover,.gnGoL a:focus{background:#f4c24a!important;color:#2a1d0a!important;outline:none}.gnGoH{padding:8px 12px 6px;font:800 13px system-ui,sans-serif;color:#f4c24a}'+
  '#gnGo{position:fixed;z-index:99989;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(20,16,12,.62);color:#fff;font:22px/1 system-ui;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 4px 12px rgba(0,0,0,.3)}#gnGo.t{opacity:.6}#gnGo:hover,#gnGo:focus{opacity:1;outline:3px solid #f4c24a}'+
  '#gnGoS{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:14px}#gnGoS .p{width:min(440px,100%);max-height:calc(100vh - 28px);overflow:auto;background:#1f1b17;border-radius:22px;padding:12px;box-shadow:0 16px 40px rgba(0,0,0,.5);position:relative}#gnGoS .gnGoH{font-size:20px;padding:6px 10px 12px}#gnGoS .gnGoL{gap:8px}#gnGoS .gnGoL a{padding:15px 12px;font-size:17px}#gnGoS .gnGoL a span{font-size:24px}#gnGoS button{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font:18px system-ui;cursor:pointer}#gnGoS button:focus{outline:3px solid #f4c24a}';d.head.appendChild(s)}
 /* one step back (Dec 24, 2026): a game opened from Trivia Night goes back to Trivia Night, a game opened from the TV menu goes back there */
 function tn(){try{var p=JSON.parse(localStorage.getItem('gn_tnight')||'null');return p&&!p.done&&p.idx>=0&&p.cur===SEG&&(p.mode==='tv'?wide():true)?p:null}catch(e){return null}}
 function wide(){return innerWidth>=900&&innerWidth>innerHeight*1.3}
 function bk(){if(HOME||/^(tv|remote|trivianight|me|players|whatsplayed|league|recap|testnight)$/.test(SEG))return null;if(tn())return{x:'Back to Trivia Night',f:function(){location.href=ROOT+'trivianight/'+(wide()?'?tv=1':'')+(mock?(wide()?'&':'?')+'fbmock='+encodeURIComponent(mock):'')}};if(from()&&wide())return{x:'Back to the TV menu',f:goTV};return null}
 function live(){try{return !!G&&G.ph!=='over'&&!(d.getElementById('room')&&d.getElementById('room').getClientRects().length)}catch(e){return false}}
 /* leaving a game that is still going asks once more */
 function sure(b,t,f){if(live()&&!b.getAttribute('data-sure')){b.setAttribute('data-sure','1');var o=b.innerHTML;b.textContent='Leave this game? Tap again';setTimeout(function(){if(b.isConnected){b.removeAttribute('data-sure');b.innerHTML=o}},4500);return}f()}
 function bkRow(){var t=bk();if(!t)return null;var b=d.createElement('button');b.type='button';b.className='gnBkR';b.textContent='‹ '+t.x;b.addEventListener('click',function(e){e.stopPropagation();sure(b,t.x,t.f)});return b}
 function bkBar(){var t=bk(),o=d.getElementById('gnBk'),bar=null;
  if(t&&wide()&&SEG!=='codenames')bar=[].filter.call(d.querySelectorAll('.top'),function(e){return e.getClientRects().length&&!e.closest('#app')&&e.getBoundingClientRect().top<90})[0]||null;
  if(!bar){if(o)o.remove()}else if(!o||o.parentNode!==bar){if(o)o.remove();css();o=d.createElement('button');o.id='gnBk';o.type='button';o.textContent='‹ Back';o.title=t.x;o.addEventListener('click',function(e){e.stopPropagation();var z=bk();if(z)sure(o,z.x,z.f)});bar.insertBefore(o,bar.firstChild)}
  /* the waiting room: say where Leave goes, and go straight there from Trivia Night */
  var l=d.getElementById('rmLeave');if(l&&t&&wide()&&!l.__bk){l.__bk=1;var T=tn();l.textContent=T?'‹ Back to Trivia Night':'‹ Back to game options';if(T)l.addEventListener('click',function(e){if(!tn())return;e.stopImmediatePropagation();e.preventDefault();var z=bk();z&&z.f()},true);
   else{var q=d.createElement('button');q.type='button';q.className=l.className;q.textContent='‹ '+t.x;q.id='gnBkL';q.onclick=function(){var z=bk();z&&z.f()};l.parentNode.insertBefore(q,l.nextSibling)}}}
 /* own sheet; arrow keys work for TV remotes */
 function close(){var s=d.getElementById('gnGoS');if(s){s.remove();var b=d.getElementById('gnGo');if(b)b.focus({preventScroll:true})}}
 /* My games, and Sign in / Alerts (the panel in lib/gnalert.js) */
 function mine(){return(SEG==='mygames'?'':'<a href="'+url('mygames/')+'" data-gngo><span>🎲</span>My games</a>')}
 function acct(){return W.GNACCT&&GNACCT.show()?'<a href="#" class="gnAcR" data-gnacct>'+GNACCT.row()+'</a>':''}
 function open(extra){css();if(d.getElementById('gnGoS')){close();return}var s=d.createElement('div');s.id='gnGoS';s.innerHTML='<div class="p"><div class="gnGoH">Go to…</div><button aria-label="Close">✕</button><div class="gnGoL">'+acct()+links([])+mine()+'</div></div>';if(!(extra&&extra.forEach)&&W.__gnTLold)extra=[{t:'🖥️',x:'TV layout: old',f:function(){try{localStorage.removeItem('gn_tvlay')}catch(e){}location.reload()}}];if(extra&&extra.forEach){var GL=s.querySelector('.gnGoL');extra.slice().reverse().forEach(function(x){var a=d.createElement('a');a.href='#';a.innerHTML='<span>'+x.t+'</span>'+x.x;a.onclick=function(e){e.preventDefault();e.stopPropagation();close();x.f()};GL.insertBefore(a,GL.firstChild)})}
  s.onclick=function(e){if(e.target.closest('.gnBkR'))return;if(e.target.closest('[data-gnacct]')){e.preventDefault();e.stopPropagation();close();GNACCT.open();return}if(e.target===s||e.target.closest('button'))close()};d.body.appendChild(s);var br=bkRow();if(br){br.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();br.click()}});s.querySelector('.p').insertBefore(br,s.querySelector('.gnGoL'))}var a=br||s.querySelector('[data-gntv]')||s.querySelector('a:not([data-gnacct])');if(a)a.focus()}
 W.addEventListener('keydown',function(e){var s=d.getElementById('gnGoS');if(!s)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return}
  var k={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2}[e.key];if(!k)return;e.preventDefault();e.stopImmediatePropagation();
  var A=[].slice.call(s.querySelectorAll('.gnBkR,a')),B=s.querySelector('button:not(.gnBkR)'),i=A.indexOf(d.activeElement);if(i<0){A[0].focus();return}var ar=A.findIndex(function(x){return x.hasAttribute('data-gnacct')}),j=ar>=0&&i===ar&&k===2?i+1:ar>=0&&k===-2&&(i===ar+1||i===ar+2)?ar:i+k;if(j<0)B.focus();else A[Math.min(j,A.length-1)].focus()},true);
 /* the game's ☰ sheet: relabel Home, add the links */
 W.__gnGoOpen=open;
 function sheet(){var P=d.querySelector('#gncS .p');if(!P||P.classList.contains('r')||P.querySelector('.gnGoL'))return;var h=[].filter.call(P.querySelectorAll('a.i'),isHome)[0];if(!h)return;css();
  var br=bkRow();if(br){h.parentNode.insertBefore(br,h);h.style.display='none'}if(from())h.innerHTML='<span class="e">📺</span>Back to the TV menu';
  h.insertAdjacentHTML('afterend','<div class="gnGoL">'+links((from()?['tv/']:['']).concat(['league/','me/']))+'</div>')}
 /* keep our button out of the way of the game's own buttons and text */
 function busy(x,y){return [[0,0],[-16,-16],[16,-16],[-16,16],[16,16]].some(function(o){return d.elementsFromPoint(x+o[0],y+o[1]).some(function(e){if(e.closest('#gnGo,#gnGoS'))return false;
   if(/^(BUTTON|A|INPUT|SELECT|IMG)$/.test(e.tagName)||(e.closest('button,a')))return true;return [].some.call(e.childNodes,function(n){if(n.nodeType!==3||!n.nodeValue.trim())return false;var r=d.createRange();r.selectNodeContents(n);return [].some.call(r.getClientRects(),function(q){return x+20>q.left&&x-20<q.right&&y+20>q.top&&y-20<q.bottom})})})})}
 function spots(){var w=d.documentElement.clientWidth,h=innerHeight;var q=window.gnSafe?gnSafe():{t:0,b:0},y=31+q.t,z=h-83-q.b;return [[w-31,y],[w-83,y],[31,y],[w-31,z],[31,z],[w-31,h/2]]}
 var spot=-1;
 function button(){var g=d.getElementById('gnc'),need=!g||!g.getClientRects().length,b=d.getElementById('gnGo');
  if(!need){if(b)b.remove();return}css();var tv=!!g||d.body.classList.contains('tv')||REL==='werewolf/tv/'||SEG==='remote';
  if(!b){b=d.createElement('button');b.id='gnGo';b.type='button';b.textContent='☰';b.title='Go to another page';b.setAttribute('aria-label','Go to another page');b.onclick=function(e){e.stopPropagation();open()};d.body.appendChild(b);spot=-1}
  b.classList.toggle('t',tv);var S=spots();if(spot<0||(tv&&SEG!=='remote'&&busy(S[spot][0],S[spot][1]))){/* the remote page scrolls: pick a spot once, don't hop */var n=-1;for(var i=0;i<S.length;i++)if(!busy(S[i][0],S[i][1])){n=i;break}spot=n<0?(spot<0?0:spot):n}
  b.style.left=(S[spot][0]-21)+'px';b.style.top=(S[spot][1]-21)+'px'}
 function label(){if(HOME||SEG==='tv'||!from())return;d.querySelectorAll('a[href="../"],a[href="../../"]').forEach(function(a){if(!a.children.length&&!a.hasAttribute('data-gngo')&&/^(🏠|‹|←)\s*(Back to )?Game Night( home)?$/.test(a.textContent.trim()))a.textContent='📺 Game Night TV'})}
 function boot(){new MutationObserver(sheet).observe(d.body,{childList:true});var t=function(){try{button();label();bkBar()}catch(e){}};setTimeout(t,300);setInterval(t,1500);W.addEventListener('resize',t)}
 if(d.body)boot();else d.addEventListener('DOMContentLoaded',boot);
}catch(e){}})();

/* gnfx loader (Dec 23, 2026): shared motion for the game pages (see gnfx.js) */
(function(){try{var c=document.querySelector('script[src*="gnnight.js"]');if(!c)return;var root=c.src.replace(/gnnight\.js.*$/,'');var rel=location.pathname.slice(new URL(root).pathname.length).split('/')[0];
 if(!rel||/^(tv|remote|me|players|whatsplayed|league|testnight|trivianight|index\.html)$/.test(rel))return;var s=document.createElement('script');s.src=root+'gnfx.js?v=5';s.defer=true;s.onload=function(){var x=document.createElement('script');x.src=root+'lib/gnthm.js?v=3';document.head.appendChild(x)};document.head.appendChild(s)}catch(e){}})();
/* gnsim (Dec 23, 2026): trivia rooms where everyone answers at once, see lib/gnsim.js */
(function(){try{if(!/\/(smart10|linkee|timeline|triviamurder|lightningtrivia|disneytrivia|popcorn|witsandwagers|wise|poorlyexplained|avalon|deception|chameleon|decrypto|huesandcues|spyfall|werewords|fakeartist|telestrations|monikers|cockroachpoker|soclover|tworooms|herdmentality|shotinthedark|surveysays|firsttoworst|medium|snakeoil|dreamtales|scattergories|insider|ito|boggle)\//.test(location.pathname))return;var a=document.querySelector('script[src*="gnnight.js"]');if(!a)return;
 var s=document.createElement('script');s.src=a.src.replace(/gnnight\.js.*$/,'')+'lib/gnsim.js?v=13';document.head.appendChild(s)}catch(e){}})();
/* waiting room on a TV browser (page size about 960x540): QR on the left, Start and seats on the right, so Start is never below the fold */
(function(){try{var d=document;function go(){var r=d.getElementById("room"),q=d.getElementById("rmQR"),b=d.getElementById("rmStart");if(!r||!q||!b||b.parentNode!==r)return;var c=q;while(c&&c.parentNode!==r)c=c.parentNode;if(!c)return;c.classList.add("gnRq");
var s=d.createElement("style");s.textContent="@media(min-width:900px) and (max-height:700px){#room:not(.hidden){display:grid;grid-template-columns:minmax(300px,2fr) 3fr;gap:8px 14px;align-items:start;align-content:start}#room>*{grid-column:2;margin-top:0;margin-bottom:0;min-width:0}#room>.title,#room>.homepill{grid-column:1/-1}#room>.title{grid-row:1}#room>.homepill{grid-row:1;justify-self:start;z-index:2}#room>.gnRq{grid-column:1;grid-row:2/span 12}#room>#rmStart{grid-row:2}#room #rmSeats{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}}";d.head.appendChild(s)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",go);else go()}catch(e){}})();

/* browsers before Chrome 128 report sizes inside a zoomed element in its own units: gnZr gives real screen units either way */
(function(){var L=null;window.gnZold=function(){if(L===null){var e=document.createElement("div");e.style.cssText="position:absolute;left:0;top:0;width:100px;height:10px;visibility:hidden;zoom:.5";document.body.appendChild(e);L=e.getBoundingClientRect().width>75;e.remove()}return L};
window.gnZr=function(e){var b=e.getBoundingClientRect(),z=gnZold()?parseFloat(e.style.zoom)||1:1;return{top:b.top*z,bottom:b.bottom*z,height:b.height*z}}})();
/* TV fit (Dec 23, 2026): a TV browser's page is only about 540 px tall. In TV mode, shrink a table that would run off the bottom until it fits (never below 58%). */
(function(){try{var d=document,W=window,fw=null;function on(){try{return MODE==="tv"&&innerWidth>=900&&innerHeight<700&&W.GNNOFIT!==true}catch(e){return false}}
function set(t,z,w){var s=t.style;s.zoom=z===1?"":z;s.width=w?w+"px":"";s.maxWidth=z===1?"":(w?w+"px":"none");s.marginLeft=s.marginRight=w?"auto":""}
/* games without a #table: fit the whole game page, minus an event log that sits under everything */
function tgt(){return d.getElementById("table")||d.getElementById("game")}
function logs(t,x){if(t.id!=="game")return;var l=d.getElementById("log");if(!l)return;var c=l;while(c.parentNode&&c.parentNode!==t&&c.parentNode.childElementCount<4&&c.parentNode.children[0]!==c&&!/gridtv|wrap/.test(c.className)&&c.parentNode.querySelector("#log")&&c.parentNode.textContent.length<c.textContent.length+60)c=c.parentNode;
 if(!x){if(t.__lg){t.__lg.style.display="";t.__lg=null}return}if(!t.__lg&&gnZr(l).top>innerHeight*.6){t.__lg=c;c.style.display="none"}}
/* the join QR under or beside the log is left out of the measuring, so it never makes the game smaller */
function fit(){fw=null;var t=tgt();if(!t||!t.getClientRects().length)return;if(!on()){logs(t,0);if(t.__z){set(t,1);t.__z=0}return}
 var y=W.pageYOffset||0,r=gnZr(t),lim=innerHeight-6-y,sz=innerWidth+"x"+innerHeight,sb=t.id==="table"&&d.getElementById("status");if(sb&&(t.compareDocumentPosition(sb)&4))lim-=Math.min(SG0==="bomb"?96:26,sb.offsetHeight);
 if(t.__sz===sz&&Math.abs(r.bottom-t.__b)<4)return;
 var qr=t.id==="game"?d.getElementById("tvQR"):null,qd=qr?qr.style.display:"";if(qr)qr.style.display="none";
 if(t.__z){set(t,1);t.__z=0}r=gnZr(t);
 if(r.bottom>lim+3&&r.top<=innerHeight*.45){if(t.id==="game"){logs(t,1);r=gnZr(t)}
  if(r.bottom>lim+3){var h=r.height,w=t.offsetWidth,avail=lim-r.top,zb=Math.max(SG0==="welcometo"?.54:.58,Math.floor(avail/h*100)/100),best=0,z;
   for(z=1;z>zb+.02;z=Math.round((z-.08)*100)/100){set(t,z===1?.999:z);if(gnZr(t).bottom<=lim+3&&d.documentElement.scrollWidth<=innerWidth+3){best=z===1?.999:z;break}}
   if(!best){set(t,zb);if(t.id!=="game"&&gnZr(t).bottom>lim+3)set(t,zb,Math.round(w))}
   t.__z=1}}
 if(qr)qr.style.display=qd;t.__b=gnZr(t).bottom;t.__sz=sz}
function css(x){var e=d.createElement("style");e.textContent="@media(min-width:900px) and (max-height:700px){"+x+"}";d.head.appendChild(e)}
if(/\/skyjo\//.test(location.pathname)&&!newTV())css(".gxseat{display:none!important}.gxtv{padding:16px 24px!important;min-height:0!important}");
/* boards whose player side ran past the bottom, or whose parts overlapped */
var CS={
 wingspan:"body.tv .gridtv{grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:12px}body.tv #opps{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:start}body.tv #opps>*{margin:0;min-width:0}",
 zooloretto:"body.tv .gridtv{grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:12px}body.tv #opps{grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px;align-items:start}body.tv #opps>*{margin:0;min-width:0}",
 railroadink:"body.tv #opps{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:start}body.tv #opps>*{margin:0;min-width:0}",
 colt:"body.tv .felt{max-height:none!important}body.tv .car{width:100px!important}body.tv .car .body{min-height:84px!important}body.tv .gridtv{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr)!important}body.tv .gridtv>*{min-width:0}",
 bomb:"body.tv .felt{max-height:none!important;overflow:visible}",
 yacht:"body.tv .gridtv{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)!important}body.tv .gridtv>div:first-child{display:contents}body.tv #table{grid-column:1;grid-row:1}body.tv #status{grid-column:1;grid-row:2}body.tv #panel{grid-column:1;grid-row:3}body.tv .gridtv>div:last-child{grid-column:1;grid-row:4}body.tv #meBox{grid-column:2;grid-row:1/span 5;zoom:.9}body.tv #meBox small,body.tv #meBox .small{display:none}body.tv #meBox td,body.tv #meBox th{padding-top:4px!important;padding-bottom:4px!important}body.tv .gridtv{gap:4px 16px!important;grid-template-rows:auto auto auto 1fr;align-items:start}",
 qwirkle:"body.tv .gridtv>*{min-width:0}"};
var SG0=location.pathname.split("/").filter(Boolean).slice(-1)[0];function newTV(){try{return localStorage.getItem('gn_tvlay')!=='old'&&d.getElementById('rmStart')&&d.querySelector('.gridtv')}catch(e){return false}}if(CS[SG0]&&!newTV())css(CS[SG0]);
function wide(o){for(var i=0;i<o.children.length;i++)if(o.children[i].scrollWidth>o.children[i].clientWidth+3)return true;return d.documentElement.scrollWidth>innerWidth+3}
/* the players' boards down the side: shrink them together until the last one is on screen */
function side(){var o=d.getElementById("opps");if(!o||!/^(wingspan|zooloretto|railroadink)$/.test(SG0))return;if(!on()){if(o.__s){o.style.zoom="";o.__s=0}return}
 var L=innerHeight-6-(W.pageYOffset||0),k=innerWidth+"x"+innerHeight,b=gnZr(o).bottom;if(o.__s&&o.__k===k&&Math.abs(b-o.__b)<4)return;o.style.zoom="";
 if(gnZr(o).bottom>L+3||wide(o))for(var q=.92;q>=.44;q=Math.round((q-.06)*100)/100){o.style.zoom=q;if(gnZr(o).bottom<=L+3&&!wide(o))break}
 o.__s=1;o.__k=k;o.__b=gnZr(o).bottom}
if(/\/nana\//.test(location.pathname)&&!newTV())css("body.tv #opps{display:grid;grid-template-columns:1fr 1fr;gap:6px}body.tv #opps>*{margin:0;min-width:0}");
/* game over on a small TV page: slide down so the winner is on screen; back to the top when the next game starts */
var won=0;function winner(){var g=null;try{g=G}catch(e){}if(!on()||!g)return;var ov=g.ph==="over"||g.phase==="over";
 if(!ov){if(won){won=0;W.scrollTo(0,0)}return}if(won)return;won=1;
 setTimeout(function(){var p=d.getElementById("panel"),b;if(!won||!p||!p.getClientRects().length)return;b=p.getBoundingClientRect();if(b.bottom>innerHeight+4)W.scrollTo({top:Math.max(0,(W.pageYOffset||0)+b.top-64),behavior:"smooth"})},2200)}
function hook(){if(W.__gnTL){W.__gnfitMain=1;return}var o=W.render;if(typeof o!=="function"||!d.getElementById("rmStart")||!tgt())return;W.__gnfitMain=1;W.render=function(){var r=o.apply(this,arguments);try{fit();side();winner()}catch(e){}return r};
 addEventListener("resize",function(){clearTimeout(fw);fw=setTimeout(function(){try{fit();side()}catch(e){}},200)})}
if(d.readyState==="complete")hook();else addEventListener("load",hook)}catch(e){}})();

/* same idea for three older party games: during play, shrink the whole page a little so every button is on a short, wide screen */
(function(){try{if(!/\/(wavelength|flip7|poorlyexplained|popcorn|witsandwagers)\//.test(location.pathname))return;var d=document,tm=null,z=1,sz="";
if(/witsandwagers/.test(location.pathname)){var st=d.createElement("style");st.textContent="@media(min-width:900px) and (max-height:700px) and (orientation:landscape){#app{max-width:1500px!important}.board{grid-auto-columns:minmax(0,1fr)!important}.slot{min-width:0!important;min-height:150px!important;padding:8px 5px!important}.slot .od{width:50px!important;height:50px!important;font-size:18px!important}.slot .vl{font-size:clamp(17px,2.4vw,24px)!important;word-break:normal!important;overflow-wrap:normal}.qcard{font-size:28px!important;padding:14px 20px!important}}";d.head.appendChild(st)}
function go(){tm=null;var a=d.getElementById("app");if(!a)return;var ok=innerWidth>=900&&innerHeight<700&&!(/wavelength/.test(location.pathname)&&gnZold()),H=innerHeight,s=innerWidth+"x"+H;
 function h(){var b=gnZr(a);return b.bottom+(W.pageYOffset||0)}var W=window;
 if(z<1){a.style.zoom="";z=1}if(!ok)return;var n=h();if(n<=H+8||n>H*1.9)return;
 for(var q=.92;q>=.64;q=Math.round((q-.07)*100)/100){a.style.zoom=q;z=q;if(h()<=H+4)break}}
function kick(){if(!tm)tm=setTimeout(go,30)}
function boot(){var a=d.getElementById("app");if(!a)return;new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)if(ms[i].type==="childList"){kick();return}}).observe(a,{childList:true,subtree:true});addEventListener("resize",kick);kick()}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot()}catch(e){}})();

/* Waiting room: every room update (someone joins, a phone checks in) used to reset the name box, erasing what a guest was typing. Once a person has typed, only they can change it. */
(function(){try{var d=document;function go(){var e=d.getElementById("rmMyName");if(!e||e.__keep)return;e.__keep=1;var P=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value"),t=false;
e.addEventListener("input",function(ev){if(ev.isTrusted)t=true});
Object.defineProperty(e,"value",{configurable:true,get:function(){return P.get.call(e)},set:function(v){if(t||v===P.get.call(e))return;P.set.call(e,v)}})}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",go);else go()}catch(x){}})();

/* TV join codes (Dec 23): waiting room code is large with a proper white edge; during a game the code is either wholly on screen or replaced by a "Join code" button, never cut off. */
(function(){try{var d=document,W=window,s=d.createElement("style");
s.textContent="@media(min-width:900px){body.gnTvQ #rmQR{width:min(44vh,34vw)!important;height:min(44vh,34vw)!important;padding:14px!important;box-sizing:border-box;border-radius:8px}}#gnJC{position:fixed;right:12px;bottom:10px;z-index:60;font:700 16px system-ui,sans-serif;padding:9px 16px;border-radius:99px;border:2px solid #fff;background:#12306b;color:#fff;cursor:pointer}#gnJO{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font:700 20px system-ui,sans-serif;text-align:center}#gnJO .q{background:#fff;padding:18px;border-radius:10px;width:min(66vh,80vw);height:min(66vh,80vw);box-sizing:border-box}#gnJO svg,#gnJO img{width:100%;height:100%;display:block}";d.head.appendChild(s);
function big(){var v=d.querySelector("#tvq svg,#tvq img");if(!v||d.getElementById("gnJO"))return;var o=d.createElement("div");o.id="gnJO";o.innerHTML='<div class="q"></div><div>'+(function(){try{var p=JSON.parse(localStorage.getItem("gn_tnight")||"null");return p&&!p.done&&p.mode==="tv"&&p.idx>=0&&location.pathname.indexOf("/"+p.cur+"/")>=0}catch(e){return false}}()?"Just arrived? Scan now to play from the next game":"Scan to take your seat back, or to watch")+'</div><button style="font:700 18px system-ui;padding:10px 26px;border-radius:99px;border:0;background:#ffd23f;color:#12306b">Close</button>';o.firstChild.appendChild(v.cloneNode(true));o.onclick=function(){o.remove()};d.body.appendChild(o);o.querySelector("button").focus()}
W.__gnJoin=big;
function tick(){var tv=false;try{tv=MODE==="tv"||!!NET.tv}catch(e){return}d.body.classList.toggle("gnTvQ",tv);
 var b=d.getElementById("gnJC"),t=d.getElementById("tvQR"),q=d.getElementById("tvq"),g=d.getElementById("game");
 if(!tv||!t||!q||!q.firstElementChild||!g||!g.getClientRects().length){if(b)b.remove();return}
 var k=t.style.display;if(k==="none")t.style.display="";var bot=q.getBoundingClientRect().bottom+(W.pageYOffset||0),ok=bot<=innerHeight-4&&bot>0;t.style.display=ok?"":"none";
 if(ok){if(b)b.remove()}else if(!b){b=d.createElement("button");b.id="gnJC";b.textContent="📱 Join code";b.onclick=big;d.body.appendChild(b)}}
setInterval(tick,700)}catch(e){}})();

/* Join codes as pictures (Dec 23): a device may still hold the old saved copy of /lib/qrcode.js, which draws an SVG that Angel's TV shows as a blank white box. Whatever copy loads, hand out a real picture. */
(function(){try{var W=window,cur;function wrap(f){if(typeof f!=="function"||f.__gn)return f;return new Proxy(f,{get:function(t,k){return k==="__gn"?true:t[k]},apply:function(t,th,a){var q=t.apply(th,a);
q.createSvgTag=function(o){var fit=o&&typeof o==="object"&&o.scalable;return '<img class="gnqr" alt="QR code to join" src="'+q.createDataURL(8,16)+'" style="display:block;image-rendering:pixelated;'+(fit?"width:100%;height:100%":"")+'">'};return q}})}
cur=wrap(W.qrcode);
if(!cur)Object.defineProperty(W,"qrcode",{configurable:true,enumerable:true,get:function(){return cur},set:function(v){cur=wrap(v)}});else W.qrcode=cur}catch(e){}})();

/* TV layout for every online game (lib/tvlay.js), only where there is a waiting room */
(function(){try{var d=document;function go(){if(!d.getElementById("rmStart")||!d.querySelector(".gridtv")||W0())return;var s=d.createElement("script");s.src="/lib/tvlay.js?v=29";d.head.appendChild(s)}function W0(){return d.querySelector('script[src*="tvlay.js"]')}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",go);else go()}catch(e){}})();

/* start screens on a TV: painting left, settings right (lib/tvstart.js). Loaded only on wide, short screens. */
(function(){try{var d=document,on=0;function go(){if(on||!(innerWidth>=900&&innerHeight>=480&&innerHeight<=1100))return;on=1;var s=d.createElement("script");s.src="/lib/tvstart.js?v=12";d.head.appendChild(s)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",go);else go();addEventListener("resize",go)}catch(e){}})();

/* the lesson card (gnLrn) sits in the page on phones instead of covering the question (Dec 24, 2026) */
(function(){try{if(innerWidth>=900||!document.body&&!document.documentElement)return;var d=document;
 function go(){var st=d.createElement('style');st.textContent='#gnLrn.gnIn{position:relative!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;transform:none!important;width:auto!important;max-width:none!important;margin:8px 10px 6px!important;padding:9px 11px!important;border-width:1px!important;animation:none!important;box-shadow:none!important;font-size:14px!important;line-height:1.35!important;z-index:1!important}#gnLrn.gnIn .k{display:none}#gnLrn.gnIn h4{font-size:15px!important;margin:0 30px 2px 0!important}#gnLrn.gnIn p{margin:0 0 7px!important}#gnLrn.gnIn .r button{padding:7px 12px!important;font-size:13px!important}';d.head.appendChild(st);
  function put(){var c=d.getElementById('gnLrn'),g=d.getElementById('game'),t=g&&g.querySelector('.top');if(!c||!t||t.parentNode!==g||c.parentNode===g||!g.getClientRects().length)return;c.classList.add('gnIn');g.insertBefore(c,t.nextSibling)}
  new MutationObserver(put).observe(d.body,{childList:true});put()}
 if(d.body)go();else d.addEventListener('DOMContentLoaded',go)}catch(e){}})();

/* 👥 Players panel (Dec 24, 2026): swap, remove or add people in a running game; team picks in team games. See lib/gnseats.js. */
(function(){try{var a=document.querySelector('script[src*="gnnight.js"]');if(!a)return;var go=function(){if(typeof window.netRematch!=='function')return;var s=document.createElement('script');s.src=a.src.replace(/gnnight\.js.*$/,'')+'lib/gnseats.js?v=4';document.head.appendChild(s)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}catch(e){}})();

/* ⚡ Quick play on the TV: color teams, no phones (Dec 24, 2026). See lib/gnquick.js. */
(function(){try{var a=document.querySelector('script[src*="gnnight.js"]');if(a&&!window.__gnQL&&!/\/(codenames|trivianight)\//.test(location.pathname)){var go=function(){if(document.getElementById('startLocal')&&document.getElementById('rmStart')&&!document.querySelector('script[src*="gnquick.js"]')){var z=document.createElement('script');z.src=a.src.replace(/gnnight\.js.*$/,'')+'lib/gnquick.js?v=18';document.head.appendChild(z)}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();return}if(!a||!/\/(codenames|trivianight|smart10|timeline|linkee|triviamurder|lightningtrivia|disneytrivia|popcorn|poorlyexplained|shotinthedark|surveysays|herdmentality|firsttoworst|witsandwagers|connect4|mancala|boop|backgammon|sorry|blokus|cantstop)\/(index\.html)?$/.test(location.pathname)||innerWidth<900)return;var s=document.createElement('script');s.src=a.src.replace(/gnnight\.js.*$/,'')+'lib/gnquick.js?v=17';document.head.appendChild(s)}catch(e){}})();

/* Dec 25, 2026: gnfit keeps every TV screen on one page; gnart = the drawings; gnlobby = the TV waiting screen; gnstart = every game's start page */
(function(){try{var a=document.querySelector('script[src*="gnnight.js"]');if(!a)return;var B=a.src.replace(/gnnight\.js.*$/,'')+'lib/',wide=innerWidth>=900,L=[];
L.push('gnsafe.js?v=4');L.push('gnmenu.js?v=3');if(/\/(splendor|jaipur|nana|citadels|dominion|7wonders|sushigo|welcometo)\//.test(location.pathname))L.push('tvwide.js?v=4');L.push('gnyou.js?v=1');L.push('gnregs.js?v=3');L.push('gnfollow.js?v=5');L.push('gnpad.js?v=3');(function w(){try{if(localStorage.getItem('gn_night')){var s=document.createElement('script');s.src=B+'gntn.js?v=1';document.head.appendChild(s)}else setTimeout(w,1500)}catch(e){}})();if(wide)L.push('gnfit.js?v=3');if(/\/(clever|friday|splendor|jaipur|nana|citadels|dominion|7wonders|sushigo|welcometo|azul|kingdomino|kingoftokyo|pointsalad|qwixx|quacks|camelup|forbiddenisland|lostcities|sagrada|tickettoride|thegame|cartographers|themind|hanabi|skull|loveletter|justone|thecrew)\/(index\.html)?$/.test(location.pathname))L.push('gnwide.js?v=8');L.push('gnkeys.js?v=2');L.push('gnarrows.js?v=2');if(Math.min(innerWidth,innerHeight)<=500&&Math.max(innerWidth,innerHeight)<=1000)L.push('gnside.js?v=1');L.push('gnjump.js?v=7');L.push('gnset.js?v=1');if(innerWidth>=700){L.push('gnsize.js?v=6');if(Math.min(innerWidth,innerHeight)>=700&&Math.max(innerWidth,innerHeight)>=900)L.push('gnport.js?v=1')}if(!/\/(tv|remote|testnight|werewolf|me|players|whatsplayed|league|recap|trivianight)\//.test(location.pathname)&&/\/[a-z0-9-]+\/(index\.html)?$/.test(location.pathname)){L.push('gnart.js?v=2');if(wide)L.push('gnlobby.js?v=10');if(document.getElementById('game')){L.push('gnwin.js?v=1');var k=document.createElement('link');k.rel='stylesheet';k.href=B+'gnskin.css?v=1';document.head.appendChild(k)}if(!/\/tablet\//.test(location.pathname)){L.push('gnstart.js?v=11');var h=document.createElement('style');h.textContent='#menu{opacity:0}';document.head.appendChild(h);setTimeout(function(){h.remove()},1500)}}
L.forEach(function(f){var s=document.createElement('script');s.async=false;s.src=B+f;document.head.appendChild(s)})}catch(e){}})();

/* Dec 29, 2026: which games get played, and by whom (the home page says so in its last line). See lib/gnlog.js; the host's page is /whatsplayed/. */
/* Dec 31, 2026: My games (/mygames/): whose turn it is in every online game. See lib/gnmine.js. */
(function(){try{var a=document.querySelector('script[src*="gnnight.js"]');if(!a||!window.GNN_fb||/\/(tv|remote|mygames)\//.test(location.pathname))return;var s=document.createElement('script');s.src=a.src.replace(/gnnight\.js.*$/,'')+'lib/gnmine.js?v=7';document.head.appendChild(s)}catch(e){}})();
(function(){try{var a=document.querySelector('script[src*="gnnight.js"]');if(!a||!window.GNN_fb)return;var s=document.createElement('script');s.src=a.src.replace(/gnnight\.js.*$/,'')+'lib/gnlog.js?v=3';document.head.appendChild(s)}catch(e){}})();
