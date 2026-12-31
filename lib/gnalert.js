/* gnalert v4 (Dec 31, 2026): one small panel for signing in and for "It's your turn" alerts. The same panel opens from the menu on any page (GNALERT.open) and sits on My games (GNALERT.card).
   Sign in: Google, or an email link. Then one switch: Turn alerts. Alerts need a signed-in player, so the games and seats match on every device.
   iPhone and iPad: Apple only allows alerts from an app on the Home Screen, and that app does not share Safari's sign-in. So in Safari the switch shows how to add the icon (its address carries a
   one-time code that signs the app in), and an app opened any other way asks to sign in like everywhere else.
   Sending is done by the alert helper (Firebase functions; source on the alerts-server branch). This page only:
     asks the helper      people/<uid>/priv/ask/<id>  {k:"key"|"test"|"code"|"use"}   answer at people/<uid>/priv/ans/<id>
     saves this device    people/<uid>/priv/push/dev/<device>  {endpoint,keys,n:"app"|"web"}         choices at people/<uid>/priv/push/pref {tz,quiet}
   All of it is under priv, which only that player can write. Open to everyone since Dec 31, noon (GNACCT.show in gnnight.js). */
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
  return priv(f,"push/dev/"+dev()).set({endpoint:j.endpoint,keys:{p256dh:j.keys.p256dh,auth:j.keys.auth},n:app?"app":"web",t:Date.now()}).then(function(){return priv(f,"push/pref/tz").set(tz()||null)}).then(function(){ls("gn_alerts","1");return s})})})}
function on(){return can()&&ls("gn_alerts")==="1"&&Notification.permission==="granted"}
function off(){ls("gn_alerts",null);return X.GNN_fb().then(function(f){return priv(f,"push/dev/"+dev()).remove()}).then(function(){return nv.serviceWorker.getRegistration(ROOT)}).then(function(r){return r&&r.pushManager.getSubscription()}).then(function(s){return s&&s.unsubscribe()})}
/* once per visit, quietly: phones sometimes change the address, or a reinstall drops it */
function keep(){if(on()&&!keep.on){keep.on=1;key().then(save).catch(function(){keep.on=0})}}
function badge(n){try{if(on()&&nv.setAppBadge)(n?nv.setAppBadge(n):nv.clearAppBadge()).catch(function(){})}catch(e){}}
/* ---------- signing in ---------- */
var F=null;function user(){return F&&F.auth.currentUser}function isIn(){var u=user();return !!u&&!u.isAnonymous}
function mail(){var u=user();return u&&(u.email||u.providerData&&u.providerData[0]&&u.providerData[0].email)||""}
/* the name and photo saved in the account come to this device, or this device's go to a new account */
function profile(){var id=user().uid,m=X.GNN&&GNN.me()||{};ls("gn_acct",id);ls("gn_mine","1");return Promise.all([F.db.ref("people/"+id+"/pub").once("value"),F.db.ref("people/"+id+"/priv/email").once("value")]).then(function(r){var a=r[0].val()||{},g=user().providerData&&user().providerData[0]||{};
  var n=a.name||m.name||String(g.displayName||"").split(" ")[0]||"",ph=a.photo||m.photo||"",e=r[1].val()||m.email||mail();if(X.GNN&&GNN.setMe)GNN.setMe({name:n,photo:ph,email:e});
  return Promise.all([n&&!a.name?F.db.ref("people/"+id+"/pub").set({name:n,photo:ph,t:Date.now()}):0,e&&!r[1].val()?F.db.ref("people/"+id+"/priv/email").set(e):0])}).catch(function(){})}
function done(){return profile().then(function(){try{sessionStorage.setItem("gn_justin","1")}catch(e){}var u=new URL(location.href);if(/\/mygames\//.test(u.pathname))["c","get","check","alerts"].forEach(function(k){u.searchParams.delete(k)});if(u.href===location.href)location.reload();else location.replace(u.href);return new Promise(function(){})})}
/* a guest who makes a new account keeps the same player; if the account already exists, this device switches to it */
function join(link,plain){var u=user();return u&&u.isAnonymous?link(u).catch(function(x){if(/already-in-use|credential-already/.test(x.code||""))return plain(x);throw x}):plain()}
function google(){var p=new F.fz.auth.GoogleAuthProvider();return join(function(u){return u.linkWithPopup(p)},function(x){return x&&x.credential?F.auth.signInWithCredential(x.credential):F.auth.signInWithPopup(p)})}
function sendMail(e){return F.auth.sendSignInLinkToEmail(e,{url:ROOT+"me/?finish=1",handleCodeInApp:true}).then(function(){ls("gn_signin_email",e)})}
function finish(l,e){if(!F.auth.isSignInWithEmailLink(l))return Promise.reject(new Error("That isn't a Game Night sign-in link."));return join(function(u){return u.linkWithCredential(F.fz.auth.EmailAuthProvider.credentialWithLink(e,l))},function(){return F.auth.signInWithEmailLink(e,l)})}
function use(c){return ask({k:"use",code:c}).then(function(r){if(!r.token)throw new Error(r.err||"");return F.auth.signInWithCustomToken(r.token)}).then(function(){ls("gn_paired","1")})}
function out(){return off().catch(function(){}).then(function(){return F.auth.signOut()}).then(function(){["gn_acct","gn_paired","gn_stats_other","gn_stats_devs"].forEach(function(k){ls(k,null)});return F.auth.signInAnonymously()}).then(function(){location.reload();return new Promise(function(){})})}
/* in the middle of an online game: signing in could change who this phone is, and it would lose its seat */
function midGame(){try{if(X.GNDuo&&GNDuo.on)return true}catch(e){}try{return !!(NET&&NET.gid)}catch(e){return false}}

/* ---------- the panel ---------- */
var E=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})},B=null,view="",msg="",busy="",P={},code=null,typed="",email="",err=0,thing=/iPad/.test(nv.userAgent)||ios&&!/iPhone|iPod/.test(nv.userAgent)?"iPad":/iPhone|iPod|Android.*Mobile/.test(nv.userAgent)?"phone":"device",other=0;
var fmt=function(c){return c.slice(0,4)+" "+c.slice(4)};
var GLOGO='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.5 0 20.1 0 24s1 7.5 2.6 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';
var SHARE='<svg viewBox="0 0 24 24" width="20" height="20" role="img" aria-label="Share" style="vertical-align:-4px"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1" fill="none" stroke="#1268d3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function css(){if(d.getElementById("gnAC"))return;var e=d.createElement("style");e.id="gnAC";var I="!important;";e.textContent=
 "#gnAcS{position:fixed;inset:0;z-index:99996;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:14px}#gnAcS .gnA{width:min(440px,100%);max-height:calc(100vh - 28px);overflow:auto}"+
 ".gnA{position:relative;box-sizing:border-box;background:#fff6e4"+I+"color:#2a1d0a"+I+"border-radius:20px;padding:18px;margin:0 0 14px;box-shadow:0 5px 0 rgba(16,33,92,.45);font:500 16px/1.4 system-ui,-apple-system,sans-serif;text-align:left}.gnA *{box-sizing:border-box;text-shadow:none"+I+"}"+
 ".gnA h2{font:800 21px/1.2 system-ui,-apple-system,sans-serif"+I+"color:#2a1d0a"+I+"margin:0 36px 6px 0"+I+"text-shadow:none"+I+"}.gnA p,.gnA li,.gnA label{color:#2a1d0a"+I+"font-size:16px;margin:6px 0;opacity:1"+I+"}.gnA ol{margin:8px 0;padding-left:24px}.gnA .m{font-weight:800}.gnA .m.e{color:#a11717"+I+"}.gnA small{display:block;font-size:14px;font-weight:500;color:#5b4a30}"+
 ".gnA button{font:800 16px/1.2 system-ui,-apple-system,sans-serif"+I+"min-height:48px;border-radius:12px"+I+"cursor:pointer;color:#2a1d0a"+I+"background:#fff"+I+"border:2px solid #cdbb95"+I+"padding:10px 16px;margin:8px 0 0;width:100%;display:flex;gap:10px;align-items:center;justify-content:center;box-shadow:none"+I+"}.gnA button.go{background:#ffc531"+I+"border-color:#ffc531"+I+"}.gnA button.t{background:none"+I+"border:0"+I+"text-decoration:underline;font-weight:600"+I+"font-size:15px"+I+"min-height:44px;margin:4px 0 0;padding:6px;width:auto}.gnA button:disabled{opacity:.6}.gnA button:focus-visible,.gnA input:focus-visible{outline:4px solid #1268d3;outline-offset:2px}"+
 ".gnA .x{position:absolute;top:10px;right:10px;width:44px;min-height:44px;margin:0;padding:0;border:0"+I+"background:none"+I+"font-size:20px"+I+"}.gnA input[type=email],.gnA input[type=text],.gnA input[type=url]{width:100%;font:600 18px system-ui;padding:12px;border:2px solid #cdbb95"+I+"border-radius:12px;background:#fff"+I+"color:#2a1d0a"+I+"}.gnA #gaC{font:900 24px ui-monospace,Menlo,monospace;letter-spacing:3px;text-transform:uppercase}"+
 ".gnA .who{display:flex;gap:12px;align-items:center;margin:0 36px 0 0}.gnA .who b{font-size:19px;color:#2a1d0a"+I+"display:block}.gnA .who small{overflow-wrap:anywhere}.gnA .gnav{width:46px;height:46px;font-size:20px;line-height:46px;flex:none}"+
 ".gnA button.sw{justify-content:space-between;text-align:left;margin-top:14px;padding:12px 14px;min-height:64px}.gnA .sw i{flex:none;width:58px;height:34px;border-radius:34px;background:#8a7a5c;position:relative;transition:background .15s}.gnA .sw i:after{content:'';position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;background:#fff;transition:left .15s}.gnA .sw[aria-checked=true] i{background:#1f8a42}.gnA .sw[aria-checked=true] i:after{left:28px}.gnA .sw b{font-size:18px;color:#2a1d0a"+I+"}"+
 ".gnA .ck{display:flex;gap:10px;align-items:center;margin:12px 0 0;cursor:pointer}.gnA .ck input{width:24px;height:24px;flex:none;margin:0;accent-color:#1f8a42}.gnA .row{display:flex;flex-wrap:wrap;gap:0 16px;margin-top:6px}.gnA .kl{list-style:none;padding:0;margin:8px 0 0}.gnA .kl li{display:flex;gap:10px;margin:9px 0}.gnA .km{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:900 15px/1 system-ui;color:#fff"+I+"background:#8a7a5c}.gnA .km.y{background:#1f8a42}.gnA .km.n{background:#c62828}";d.head.appendChild(e)}
function btn(a,t,c){return'<button type="button" class="'+(c||"")+'" data-al="'+a+'"'+(busy?" disabled":"")+'>'+(busy===a?"One moment…":t)+"</button>"}
function put(h,b){var f=d.activeElement&&B.contains(d.activeElement)?d.activeElement.id||d.activeElement.dataset.al:"";B.className="gnA";B.innerHTML=(B.__pop?'<button type="button" class="x" data-al="close" aria-label="Close">✕</button>':"")+(h?"<h2>"+h+"</h2>":"")+b;if(f&&f!=="close"){var n=d.getElementById(f)||B.querySelector('[data-al="'+f+'"]');if(n&&B.contains(n))n.focus({preventScroll:true})}}
function say(){return msg?'<p class="m'+(err?" e":"")+'" role="status">'+E(msg)+"</p>":""}
var BACK=function(){return btn("home","‹ Back","t")};
function draw(){if(!B)return;if(!F)return put("Your account","<p>"+(P.down?"Can't connect right now. Check your internet and try again.":"One moment…")+"</p>"+(P.down?btn("retry","Try again"):""));
 if(!isIn()){
  if(midGame())return put("Finish this game first","<p>Signing in now could take you out of your seat. When the game is over, sign in from this menu or the home page.</p>"+(B.__pop?btn("close","OK","go"):""));
  if(view==="icon")return put("Welcome to the app","<p>Tap Continue and you're signed in, the same as in Safari.</p>"+say()+btn("cont","Continue","go")+btn("home","Sign in another way","t"));
  if(view==="mail")return put("Sign in by email","<p>We'll email you a link. No password needed.</p><label for=\"gaE\">Your email</label><input id=\"gaE\" type=\"email\" autocomplete=\"email\" value=\""+E(email)+'">'+say()+btn("send","Email me the link","go")+BACK());
  if(view==="sent")return put("Check your email","<p>We sent a link to <strong>"+E(email)+"</strong>. It can take a minute. Check spam too.</p>"+(app&&ios?"<p>Don't tap the link: it would open Safari instead of this app. Press and hold it, tap <strong>Copy Link</strong>, then paste it here.</p><label for=\"gaL\">The link</label><input id=\"gaL\" type=\"url\" autocomplete=\"off\">"+say()+btn("paste","Sign in","go"):"<p>Tap the link on this "+thing+" and you're signed in.</p>"+say())+BACK());
  if(view==="code")return put("Use a code from Safari","<p>In Safari, where you're signed in, open Game Night, tap ☰, then Alerts, and turn on the switch. It shows a code.</p><label for=\"gaC\">Code</label><input id=\"gaC\" type=\"text\" autocomplete=\"one-time-code\" autocapitalize=\"characters\" spellcheck=\"false\" maxlength=\"9\" value=\""+E(typed)+'">'+say()+btn("use","Sign in","go")+BACK());
  return put("Sign in","<p>See your games on every device, and get an alert when it's your turn.</p>"+(P.g?'<p class="m" role="status">Finish in the Google window. Nothing happening? Use another way below.</p>':say())+
   '<button type="button" class="go" data-al="google">'+GLOGO+"Sign in with Google</button>"+btn("mail","✉️ Sign in by email")+(app&&ios?btn("code","Trouble signing in?","t"):"")+(B.__pop?btn("close","Not now","t"):""))}
 /* signed in */
 if(view==="steps")return put("One more step on "+(thing==="iPad"?"an iPad":"an iPhone"),"<p>Apple only allows alerts from an app on your Home Screen.</p><ol><li>Tap "+SHARE+" <strong>Share</strong>. You may need to tap ••• first.</li><li>Tap <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li><li>Open the new <strong>Game Night</strong> icon and tap <strong>Continue</strong>.</li><li>Turn on alerts there.</li></ol><small>If the app asks for a code: <strong>"+(code?E(fmt(code.code)):"")+"</strong> (works once, for 15 minutes)</small>"+say()+btn("home","Done"));
 if(view==="check")return put("Alert check",checkHTML()+say()+btn("chk","Check again")+BACK());
 var m=X.GNN&&GNN.me()||{},o=on(),blocked=!(ios&&!app)&&can()&&Notification.permission==="denied",no=!can()&&!(ios&&!app),av=X.GNN&&GNN.av?GNN.av(m):"";
 put("",'<div class="who">'+av+"<div><b>"+E(m.name||"Signed in")+"</b><small>"+(mail()?"Signed in as "+E(mail()):"Signed in")+"</small></div></div>"+
  '<button type="button" class="sw" role="switch" aria-checked="'+o+'" data-al="'+(o?"off":"on")+'"'+(busy||no?" disabled":"")+'><span><b>🔔 Turn alerts</b><small>'+(busy==="on"?"Turning on…":busy==="off"?"Turning off…":no?"This browser can't show alerts. Use Chrome or Safari.":blocked?"Blocked in this "+thing+"'s settings":o?"On for this "+thing:other&&ios&&!app?"On in your Game Night app":"Off for this "+thing)+"</small></span><i></i></button>"+
  (blocked?"<p>"+(ios?"Open Settings, Notifications, Game Night, and allow them.":"Open this site's settings in your browser and allow notifications.")+"</p>":"")+
  (o?'<label class="ck"><input type="checkbox" id="gaQ"'+(P.quiet===false?"":" checked")+"> Quiet from 10 pm to 8 am</label>":"")+say()+
  '<div class="row">'+(o?btn("test","Send a test","t"):"")+(o||P.bad?btn("chk","Not getting alerts?","t"):"")+btn("out","Sign out","t")+"</div>")}
function run(a,p,then){busy=a;msg="";err=0;draw();return p.then(function(r){busy="";then&&then(r);draw()},function(e){busy="";err=1;msg=e&&e.message&&/ /.test(e.message)&&!/firebase|auth\//i.test(e.message)?e.message:"That didn't work. Check your internet and try again.";draw()})}
/* the icon keeps the address the page was loaded with, so My games loads again with the one-time code in it */
function steps(){if(!/\/mygames\//.test(location.pathname)){location.href=ROOT+"mygames/?get=1"+(q.get("fbmock")?"&fbmock="+encodeURIComponent(q.get("fbmock")):"");return}
 run("on",ask({k:"code"}).then(function(r){if(!r.code)throw new Error(r.err||"");try{sessionStorage.setItem("gn_code",JSON.stringify({code:r.code,t:r.t}))}catch(e){}var u=new URL(location.href);["alerts","get","check"].forEach(function(k){u.searchParams.delete(k)});u.searchParams.set("c",r.code);location.replace(u.href);return new Promise(function(){})}))}
function click(e){var b=e.target.closest("[data-al]");if(!b||busy&&b.dataset.al!=="close")return;e.stopPropagation();var a=b.dataset.al,v=function(i){var x=d.getElementById(i);return x?x.value.trim():""};
 if(a==="close")return shut();
 if(a==="retry"){P.down=0;draw();return start()}
 if(a==="home"){view="";msg="";code=null;P.g=0;return draw()}
 if(a==="mail"||a==="code"){view=a;msg="";P.g=0;draw();var i=d.getElementById(a==="mail"?"gaE":"gaC");return i&&i.focus()}
 if(a==="google"){/* right in the tap, or the phone blocks the window */P.g=1;msg="";err=0;var k=P.gn=(P.gn||0)+1;google().then(done).catch(function(x){if(P.gn!==k)return;P.g=0;var c=x&&x.code||"";err=/closed|cancelled/.test(c)?0:1;msg=err?(app&&ios?"Google can't open in this app right now. Sign in by email instead.":/blocked/.test(c)?"The Google window was blocked. Allow pop-ups, or sign in by email.":"Google sign-in didn't work. Try again, or sign in by email."):"";draw()});return draw()}
 if(a==="send"){email=v("gaE");if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err=1;msg="Type your email first.";return draw()}return run(a,sendMail(email),function(){view="sent"})}
 if(a==="paste"){var l=v("gaL");return run(a,finish(l,email||ls("gn_signin_email")||"").then(done))}
 if(a==="use"){typed=v("gaC").toUpperCase();return run(a,use(typed).then(done))}
 if(a==="cont")return run(a,use(typed).then(done)).then(function(){if(err){view="";msg="Please sign in once in this app.";err=0;draw()}});
 if(a==="on"){if(ios&&!app)return steps();var Q;try{Q=Notification.requestPermission()}catch(x){Q=Promise.reject(x)}
  return run(a,Promise.resolve(Q).then(function(r){if(r!=="granted")return 0;return key().then(save).catch(function(){ls("gn_push_key",null);return key().then(save)}).then(function(){return 1})}),function(ok){msg=ok?"You're all set.":""})}
 if(a==="off")return run(a,off().catch(function(){}));
 if(a==="test")return run(a,key().then(save).then(function(){return ask({k:"test"})}),function(r){err=r.err||!r.sent?1:0;msg=r.err||(r.sent?"Sent. It should show up in a few seconds.":"It couldn't be delivered. Turn alerts off and on again.")});
 if(a==="chk"){view="check";msg="";return check()}
 if(a==="out"){if(!b.dataset.s){b.dataset.s=1;b.textContent="Sure? Tap again";return}return run(a,out())}}
function change(e){if(e.target.id!=="gaQ")return;var v=e.target.checked;P.quiet=v;priv(F,"push/pref/quiet").set(v).catch(function(){err=1;msg="That didn't save. Try again.";draw()})}

/* ---------- "Not getting alerts?" ---------- */
var kn=0,rows=[],ORD=["app","allow","sign","help"];
function row(id,ok,t,s){rows=rows.filter(function(x){return x.id!==id}).concat([{id:id,ok:ok,t:t,s:s}]);if(view==="check")draw()}
function checkHTML(){var R=rows.slice().sort(function(a,b){return ORD.indexOf(a.id)-ORD.indexOf(b.id)}),bad=R.some(function(x){return x.ok===0}),wait=R.some(function(x){return x.ok===2});
 return'<p class="m" role="status">'+(wait?"Checking…":bad?"Something needs fixing.":"Everything is connected. If a test doesn't show up, look at this "+thing+"'s Focus or Do Not Disturb.")+'</p><ul class="kl">'+R.map(function(x){return'<li><span class="km '+(x.ok===1?"y":x.ok===0?"n":"")+'" role="img" aria-label="'+(x.ok===1?"OK":x.ok===0?"Needs fixing":"Checking")+'">'+(x.ok===1?"✓":x.ok===0?"✕":"…")+"</span><span><strong>"+E(x.t)+"</strong>"+(x.s?"<small>"+E(x.s)+"</small>":"")+"</span></li>"}).join("")+"</ul>"}
function check(){var me=++kn,live=function(){return me===kn},pm=can()?Notification.permission:"";rows=[];
 row("app",can()?1:0,can()?(app&&ios?"Opened as the Home Screen app":"This browser can show alerts"):"Alerts can't show here",can()?"":ios?"Open Game Night from its Home Screen icon.":"Use Chrome.");
 row("allow",pm==="granted"?1:0,pm==="granted"?"Alerts are allowed":"Alerts aren't allowed",pm==="granted"?"":ios?"Settings, Notifications, Game Night.":"Allow notifications for this site.");row("sign",2,"This "+thing+" is signed up");row("help",2,"The alert sender answers");
 (can()?nv.serviceWorker.getRegistration(ROOT).then(function(r){return r&&r.pushManager.getSubscription()}):Promise.resolve(null)).then(function(s){return priv(F,"push/dev/"+dev()).once("value").then(function(v){v=v.val();var g=!!(s&&v&&v.endpoint===s.endpoint);live()&&row("sign",g?1:0,g?"This "+thing+" is signed up":"This "+thing+" isn't signed up",g?"":"Go back and turn alerts off and on.")})}).catch(function(){live()&&row("sign",0,"Couldn't check the sign-up","Check your internet.")});
 ask({k:"key"}).then(function(r){live()&&row("help",r.key?1:0,r.key?"The alert sender answers":"The alert sender didn't answer",r.key?"":"Try again in a minute.")},function(){live()&&row("help",0,"The alert sender didn't answer","Try again in a minute.")})}

/* ---------- where it shows ---------- */
function start(){X.GNN_fb().then(function(f){F=f;if(!F.fz)F.fz=X.firebase;
  if(isIn()){if(ls("gn_acct")!==user().uid)ls("gn_acct",user().uid);if(view==="icon")view="";try{if(sessionStorage.getItem("gn_justin")){sessionStorage.removeItem("gn_justin");msg="You're signed in."}}catch(e){}
   priv(f,"push").once("value").then(function(s){var v=s.val()||{},D=v.dev||{};P.quiet=v.pref&&v.pref.quiet;other=Object.keys(D).some(function(k){return D[k].n==="app"});draw()}).catch(function(){});
   if(q.get("get")==="1"&&ios&&!app&&/\/mygames\//.test(location.pathname)&&!P.got){P.got=1;return steps()}}
  else if(ls("gn_acct"))ls("gn_acct",null);
  draw()}).catch(function(){P.down=1;draw()})}
function mount(el,pop){css();B=el;B.__pop=pop;B.addEventListener("click",click);B.addEventListener("change",change);draw();if(!F)start();else start()}
var last=null;
function shut(){var s=d.getElementById("gnAcS");if(!s)return;s.remove();B=null;view="";msg="";if(last&&last.isConnected)last.focus({preventScroll:true})}
function open(){var c=d.getElementById("al");if(c&&/\/mygames\//.test(location.pathname)){c.scrollIntoView({block:"start",behavior:"smooth"});return}if(d.getElementById("gnAcS"))return shut();last=d.activeElement;var s=d.createElement("div"),e=d.createElement("div");s.id="gnAcS";s.setAttribute("role","dialog");s.setAttribute("aria-modal","true");s.setAttribute("aria-label","Your account and alerts");s.appendChild(e);d.body.appendChild(s);
 s.addEventListener("click",function(x){x.stopPropagation();if(x.target===s)shut()});mount(e,1);var b=e.querySelector(".x");if(b)b.focus()}
addEventListener("keydown",function(e){var s=d.getElementById("gnAcS");if(!s)return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();return shut()}
 var st={ArrowDown:1,ArrowUp:-1}[e.key];if(e.key==="Tab")st=e.shiftKey?-1:1;if(!st){if(/^Arrow/.test(e.key)&&d.activeElement.tagName!=="INPUT")e.preventDefault();if(e.key!=="Tab")e.stopImmediatePropagation();return}var A=[].slice.call(s.querySelectorAll("button:not(:disabled),input"));if(!A.length)return;e.preventDefault();e.stopImmediatePropagation();A[(A.indexOf(d.activeElement)+st+A.length)%A.length].focus()},true);
function card(el){var c=(q.get("c")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(app&&ios&&c.length===8&&!ls("gn_acct")){typed=fmt(c);view="icon"}
 if(ios&&!app&&c)try{var k=JSON.parse(sessionStorage.getItem("gn_code")||"null");if(k&&k.code===c&&k.t>Date.now()){code=k;view="steps"}}catch(e){}
 mount(el,0)}
X.GNALERT={card:card,open:open,keep:keep,badge:badge,on:on};keep()})();
