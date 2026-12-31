/* gnalert v3 (Dec 31, 2026): "It's your turn" alerts on this phone.
   The sending is done by the alert helper (Firebase functions; source on this repo's alerts-server branch). This page only:
     asks the helper      people/<uid>/priv/ask/<id>  {k:"key"|"test"|"code"|"use"}   answer at people/<uid>/priv/ans/<id>
     saves this device    people/<uid>/priv/push/dev/<device>  {endpoint,keys}         choices at people/<uid>/priv/push/pref {tz,quiet}
   All of it is under priv, which only that player can read or write.
   iPhone and iPad: Apple only allows alerts from an app on the Home Screen, and that app does not share Safari's sign-in. So Safari shows a code (also inside the icon's own
   address), and the app trades it for the same player, so the seats and games match.
   For now the card shows only to people who opened mygames/?alerts=1 (gn_alerts_try). */
(function(){"use strict";var X=window,d=document;if(X.GNALERT)return;
var nv=navigator,q=new URLSearchParams(location.search),ios=/iPhone|iPad|iPod/.test(nv.userAgent)||/Mac/.test(nv.platform||"")&&nv.maxTouchPoints>1,app=nv.standalone===true||!!(X.matchMedia&&matchMedia("(display-mode: standalone)").matches),
 can=function(){return"serviceWorker"in nv&&"PushManager"in X&&"Notification"in X};
var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
var ROOT=(function(){var s=d.currentScript&&d.currentScript.src;return s?s.replace(/lib\/gnalert\.js.*$/,""):location.origin+"/"})();
function dev(){var i=ls("gn_dev_id");if(!i){i=Math.random().toString(36).slice(2,12);ls("gn_dev_id",i)}return i}
function tz(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){return""}}
function priv(f,p){return f.db.ref("people/"+f.auth.currentUser.uid+"/priv/"+p)}
function ask(o){return X.GNN_fb().then(function(f){var id=f.db.ref("x").push().key||String(Date.now()),a=priv(f,"ans/"+id),t;return new Promise(function(ok,no){
  var end=function(g,v){clearTimeout(t);a.off();if(v)a.remove().catch(function(){});g(v||new Error("slow"))};t=setTimeout(function(){priv(f,"ask/"+id).remove().catch(function(){});end(no)},30e3);
  a.on("value",function(s){var v=s.val();if(v)end(ok,v)});priv(f,"ask/"+id).set(o).catch(function(){end(no)})})})}
function key(){var k=ls("gn_push_key");if(k)return Promise.resolve(k);return ask({k:"key"}).then(function(r){if(!r.key)throw new Error("no key");ls("gn_push_key",r.key);return r.key})}
function bytes(s){s=atob((s+"===".slice((s.length+3)%4)).replace(/-/g,"+").replace(/_/g,"/"));var a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function same(sub,k){try{var a=new Uint8Array(sub.options.applicationServerKey),b=bytes(k);return a.length===b.length&&a.every(function(x,i){return x===b[i]})}catch(e){return true}}
function reg(){return nv.serviceWorker.register(ROOT+"sw.js",{scope:ROOT}).then(function(r){if(r.active)return r;var w=r.installing||r.waiting;return new Promise(function(ok){if(!w)return ok(r);w.addEventListener("statechange",function(){if(w.state==="activated")ok(r)});if(w.state==="activated")ok(r)})})}
/* make sure this device is signed up and the helper has its current address */
function save(k){return reg().then(function(r){return r.pushManager.getSubscription().then(function(s){if(s&&same(s,k))return s;return(s?s.unsubscribe():Promise.resolve()).then(function(){return r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(k)})})})}).then(function(s){var j=s.toJSON();return X.GNN_fb().then(function(f){
  return priv(f,"push/dev/"+dev()).set({endpoint:j.endpoint,keys:{p256dh:j.keys.p256dh,auth:j.keys.auth},t:Date.now()}).then(function(){return priv(f,"push/pref/tz").set(tz()||null)}).then(function(){ls("gn_alerts","1");return s})})})}
function on(){return can()&&ls("gn_alerts")==="1"&&Notification.permission==="granted"}
function off(){ls("gn_alerts",null);return X.GNN_fb().then(function(f){return priv(f,"push/dev/"+dev()).remove()}).then(function(){return nv.serviceWorker.getRegistration(ROOT)}).then(function(r){return r&&r.pushManager.getSubscription()}).then(function(s){return s&&s.unsubscribe()})}
/* once per visit, quietly: phones sometimes change the address, or a reinstall drops it */
function keep(){if(on()&&!keep.on){keep.on=1;key().then(save).catch(function(){keep.on=0})}}
function badge(n){try{if(on()&&nv.setAppBadge)(n?nv.setAppBadge(n):nv.clearAppBadge()).catch(function(){})}catch(e){}}
/* the Home Screen app becomes the same player as Safari */
function use(code){return ask({k:"use",code:code}).then(function(r){if(!r.token)throw new Error(r.err||"");return X.GNN_fb().then(function(f){return f.auth.signInWithCustomToken(r.token).then(function(){ls("gn_paired","1");ls("gn_alerts_try","1");ls("gn_mine","1");
  return f.db.ref("people/"+f.auth.currentUser.uid+"/pub").once("value").then(function(s){var p=s.val();if(p&&p.name&&X.__gnn_setMe)X.__gnn_setMe(p);else if(p&&p.name&&!ls("gn_me")){ls("gn_me",JSON.stringify({name:p.name,photo:p.photo||"",t:Date.now()}));ls("gn_name",p.name)}},function(){})})})})}

/* ---------- the card on My games ---------- */
var E=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})},B,view="",msg="",busy=0,pref=null,code=null,typed="",thing=/iPad/.test(nv.userAgent)||ios&&!/iPhone|iPod/.test(nv.userAgent)?"iPad":/iPhone|iPod|Android.*Mobile/.test(nv.userAgent)?"phone":"device";
var fmt=function(c){return c.slice(0,4)+" "+c.slice(4)};
function btn(a,t,go){return'<button class="b '+(go?"go":"x")+'" data-al="'+a+'"'+(busy?" disabled":"")+'>'+t+"</button>"}
var SHARE='<svg viewBox="0 0 24 24" width="20" height="20" role="img" aria-label="Share" style="vertical-align:-4px"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1" fill="none" stroke="#1268d3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function box(h,s,b){B.innerHTML='<div class="c al"><div class="i"><b>'+h+"</b>"+s+(msg?'<p class="wh" role="status">'+E(msg)+"</p>":"")+(b?'<div class="r">'+b+"</div>":"")+"</div></div>"}
function entry(h){box(h||"Connect this app to your games",(typed.length>8&&!msg?"<p>Your code is filled in. Tap Connect, and this app has the same games as Safari.</p>":"<p>In Safari, open My games and tap Get alerts. It shows a code for this app.</p>")+"<p><label for=\"alC\">Code</label><input id=\"alC\" autocomplete=\"one-time-code\" autocapitalize=\"characters\" spellcheck=\"false\" maxlength=\"9\" value=\""+E(typed)+'"></p>',btn("use",busy?"Connecting…":"Connect",1)+(K?"":btn("chk","Check"))+btn("home","Not now"))}
function draw(){if(!B)return;
 if(view==="code")return entry();
 if(on())return box("🔔 Alerts are on","<p>This "+thing+" gets an alert when it's your turn and you're not already on Game Night.</p><label class=\"ck\"><input type=\"checkbox\" id=\"alQ\""+(pref&&pref.quiet===false?"":" checked")+"> Quiet from 10 pm to 8 am. One alert in the morning instead.</label>",btn("test",busy?"Sending…":"Send a test",1)+(K?"":btn("chk","Check"))+btn("off","Turn off"));
 if(ios&&!app){if(view!=="ios")return box("🔔 Know when it's your turn","<p>Get an alert on this "+thing+" even when Game Night is closed.</p>",btn("ios",busy?"One moment…":"Get alerts",1)+(K?"":btn("chk","Check")));
  return box("Put Game Night on your Home Screen","<p>Apple only allows alerts from an app on the Home Screen. It's free and takes a minute.</p><ol><li>Tap "+SHARE+" <strong>Share</strong> in Safari. You may need to tap ••• first.</li><li>Tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>. If you see <strong>Open as Web App</strong>, leave it on.</li><li>Open <strong>Game Night</strong> from the new icon.</li><li>In the new app, tap <strong>Connect</strong>, then <strong>Turn on alerts</strong>.</li></ol><p>If it asks for a code, type:</p><p class=\"cd\">"+(code?E(fmt(code.code)):"…")+"</p><p class=\"pt\">The code works once, for 15 minutes.</p>",btn("ios",busy?"One moment…":"New code")+btn("home","Not now"))}
 if(!can())return box("🔔 Turn alerts","<p>This browser can't show alerts. On an iPhone or iPad, use Safari. On Android or a computer, use Chrome.</p>","");
 if(Notification.permission==="denied")return box("🔕 Alerts are blocked","<p>"+(ios?"Open Settings, then Notifications, then Game Night, and allow notifications. Then come back here.":"Open this site's settings in your browser, allow Notifications, then come back here.")+"</p>",btn("home","Check again"));
 box("🔔 Know when it's your turn","<p>Get an alert on this "+thing+" even when Game Night is closed.</p>",btn("on",busy?"Turning on…":"Turn on alerts",1)+(K?"":btn("chk","Check"))+(app&&ios&&!ls("gn_paired")&&!ls("gn_acct")?btn("code","I have a code"):""))}
function run(p,done){busy=1;msg="";draw();p.then(function(r){busy=0;done&&done(r);draw();if(K)check()},function(e){busy=0;msg=e&&e.message&&/ /.test(e.message)?e.message:"That didn't work. Check your internet and try again.";draw()})}
/* the icon keeps the address this page was LOADED with, so load it again with the code in the address: then the app opens with the code filled in */
function getCode(){run(ask({k:"code"}).then(function(r){if(!r.code)throw new Error(r.err||"");return r}),function(r){try{sessionStorage.setItem("gn_code",JSON.stringify({code:r.code,t:r.t}));var u=new URL(location.href);u.searchParams.delete("alerts");u.searchParams.set("c",r.code);location.replace(u.href);return}catch(e){}code=r;view="ios"})}
function click(e){var b=e.target.closest("[data-al]");if(!b||busy)return;var a=b.dataset.al;msg="";
 if(a==="chk"){showCheck();try{K.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(x){}}
 else if(a==="home"){view="";code=null;draw()}
 else if(a==="code"){view="code";draw();var i=d.getElementById("alC");i&&i.focus()}
 else if(a==="ios")getCode();
 else if(a==="use"){typed=(d.getElementById("alC").value||"").toUpperCase();run(use(typed),function(){location.replace(location.pathname+"?check=1"+(q.get("fbmock")?"&fbmock="+encodeURIComponent(q.get("fbmock")):""))})}
 else if(a==="on"){/* must be asked for right in the tap */var P;try{P=Notification.requestPermission()}catch(x){P=Promise.reject(x)}
  run(Promise.resolve(P).then(function(r){if(r!=="granted")return 0;return key().then(save).catch(function(){ls("gn_push_key",null);return key().then(save)}).then(function(){return 1})}),function(ok){msg=ok?"You're all set. Tap Send a test to see one.":Notification.permission==="denied"?"":"Alerts are still off."})}
 else if(a==="off")run(off().catch(function(){}),function(){msg="Alerts are off on this "+thing+"."});
 else if(a==="test")run(key().then(save).then(function(){return ask({k:"test"})}),function(r){msg=r.err||(r.sent?"Sent. It should show up in a few seconds.":"It couldn't be delivered. Turn alerts off and on again.")})}
function change(e){if(e.target.id!=="alQ")return;var v=e.target.checked;pref=pref||{};pref.quiet=v;X.GNN_fb().then(function(f){return priv(f,"push/pref/quiet").set(v)}).catch(function(){msg="That didn't save. Try again.";draw()})}
/* ---------- "Alert check": is everything on this device connected ---------- */
var K,kn=0,rows=[];
function row(id,ok,t,s){rows=rows.filter(function(x){return x.id!==id}).concat([{id:id,ok:ok,t:t,s:s}]);paint()}
var ORD=["app","who","allow","sign","help"];
function paint(){if(!K)return;var R=rows.slice().sort(function(a,b){return ORD.indexOf(a.id)-ORD.indexOf(b.id)}),bad=R.filter(function(x){return x.ok===0}),wait=R.some(function(x){return x.ok===2});
 K.innerHTML='<div class="c al"><div class="i"><b>Alert check</b><p class="wh" role="status">'+(wait?"Checking…":ios&&!app?"This is Safari. Check again in the Home Screen app.":bad.length?"Not ready yet. "+(bad.length===1?"1 thing needs":bad.length+" things need")+" fixing.":"Everything is connected. Alerts will reach this "+thing+".")+'</p><ul class="kl">'+R.map(function(x){return'<li><span class="km '+(x.ok===1?"y":x.ok===0?"n":"w")+'" role="img" aria-label="'+(x.ok===1?"OK":x.ok===0?"Needs fixing":"Checking")+'">'+(x.ok===1?"✓":x.ok===0?"✕":"…")+'</span><span><strong>'+E(x.t)+"</strong>"+(x.s?"<br>"+E(x.s):"")+"</span></li>"}).join("")+'</ul><div class="r"><button class="b x" data-al="chk"'+(wait?" disabled":"")+">Check again</button></div></div></div>"}
function check(){if(!K)return;var me=++kn,live=function(){return me===kn},perm="Notification"in X?Notification.permission:"",ck={k:"key"};rows=[];
 var phone=ios&&!app;
 row("app",phone||!can()?0:1,phone?"You're in Safari":!can()?"This browser can't show alerts":ios?"Opened as the Home Screen app":"This browser can show alerts",phone?"Alerts only work in the Home Screen app. Open the Game Night icon and check there.":!can()?"Use the Home Screen app on an iPhone or iPad, or Chrome on Android or a computer.":"");
 if(!phone)row("allow",perm==="granted"?1:0,perm==="granted"?"Alerts are allowed":perm==="denied"?"Alerts are blocked":"Alerts aren't allowed yet",perm==="granted"?"":perm==="denied"?(ios?"Open Settings, Notifications, Game Night, and allow them.":"Allow notifications in this site's browser settings."):"Tap Turn on alerts above.");
 row("who",2,"Your player");if(!phone)row("sign",2,"This "+thing+" is signed up");row("help",2,"The alert sender answers");
 X.GNN_fb().then(function(f){if(!live())return;var u=f.auth.currentUser,ok=!!ls("gn_paired")||!!ls("gn_acct")||!(app&&ios),nm="";try{nm=(JSON.parse(ls("gn_me")||"{}").name||"").trim()}catch(e){}
   row("who",ok?1:0,ok?"Connected as "+(nm||"you"):"Not connected to your Safari games",(ok?"":"Tap Connect above. ")+"Player ID ends in "+u.uid.slice(-4).toUpperCase()+". It should match in Safari and in the app.");
   if(phone)0;else{var S=can()&&perm==="granted"?nv.serviceWorker.getRegistration(ROOT).then(function(r){return r&&r.pushManager.getSubscription()}):Promise.resolve(null);
   S.then(function(s){return priv(f,"push/dev/"+dev()).once("value").then(function(v){v=v.val();if(!live())return;var good=!!(s&&v&&v.endpoint===s.endpoint&&ls("gn_alerts")==="1");row("sign",good?1:0,good?"This "+thing+" is signed up":"This "+thing+" isn't signed up yet",good?"":"Tap Turn on alerts above.")})}).catch(function(){live()&&row("sign",0,"Couldn't check the sign-up","Check your internet and try again.")})}
   return ask(ck).then(function(r){if(!live())return;if(r.key)ls("gn_push_key",r.key);row("help",r.key?1:0,r.key?"The alert sender answers":"The alert sender didn't answer",r.key?"":"Try again in a minute.")},function(){live()&&row("help",0,"The alert sender didn't answer","Check your internet and try again in a minute.")})
  }).catch(function(){if(!live())return;["who","sign","help"].filter(function(i){return!phone||i!=="sign"}).forEach(function(i){row(i,0,i==="who"?"Can't reach Game Night online":i==="sign"?"Couldn't check the sign-up":"Couldn't reach the alert sender","Check your internet and try again.")})})}
function showCheck(){if(!K){K=d.createElement("div");B.parentNode.insertBefore(K,B.nextSibling);K.addEventListener("click",click)}check()}
function card(el){if(q.get("alerts")==="1"||q.get("check")==="1")ls("gn_alerts_try","1");B=el;var c=(q.get("c")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
 /* the Home Screen app starts with Connect, with or without a code in its address */
 if(app&&ios&&!on()&&!ls("gn_paired")&&!ls("gn_acct")){ls("gn_alerts_try","1");typed=c.length===8?fmt(c):"";view="code"}
 if(ios&&!app&&c){try{var k=JSON.parse(sessionStorage.getItem("gn_code")||"null");if(k&&k.code===c&&k.t>Date.now()){code=k;view="ios"}}catch(e){}}
 if(!ls("gn_alerts_try")&&!on())return;
 B.addEventListener("click",click);B.addEventListener("change",change);B.addEventListener("input",function(e){if(e.target.id==="alC")typed=e.target.value});
 if(q.get("check")==="1")showCheck();
 if(on()||view==="code"){draw();if(on())X.GNN_fb().then(function(f){return priv(f,"push/pref").once("value")}).then(function(s){pref=s.val();if(!d.activeElement||d.activeElement.id!=="alC")draw()}).catch(function(){});return}
 /* nothing shows until the helper answers */
 key().then(draw).catch(function(){})}
X.GNALERT={card:card,keep:keep,badge:badge,on:on};keep()})();
