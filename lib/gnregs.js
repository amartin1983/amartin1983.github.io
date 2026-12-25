/* gnregs v1 (Dec 25, 2026): your regulars. Save family and friends once on this device (gn_regs, a list of names), then tap who's playing
   on any setup screen instead of typing. Anyone not picked keeps a fun name. Loaded by gnnight.js on every page.
   Signed in: the list follows you (people/<uid>/priv/regs). A phone in a Game Night room can also send its list to the TV (online/gnregs/<room>).
   GNREG.open() = the editor. Setup screens are found by their name boxes, so games need nothing special. */
(function(){"use strict";try{var W=window,d=document;if(W.GNREG)return;
var SG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";
function J(k,f){try{return JSON.parse(localStorage.getItem(k)||"null")||f}catch(e){return f}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function clean(n){return String(n||"").replace(/\s+/g," ").trim().slice(0,14)}
function low(n){return clean(n).toLowerCase()}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function def(n){return !clean(n)||/\bteam$/i.test(clean(n))||low(n)==="you"||/^computer( \d+)?$/i.test(n)||!!(W.GNDEF&&W.GNDEF(n))}
function list(){var L=J("gn_regs",[]);return Array.isArray(L)?L.filter(function(x){return typeof x==="string"&&x}):[]}
function save(L,quiet){var s={};L=L.map(clean).filter(function(n){var k=low(n);if(!k||s[k])return false;s[k]=1;return true}).slice(0,30);put("gn_regs",L);put("gn_regs_t",Date.now());if(!quiet)cloud();draw()}
function add(t){var L=list();String(t).split(/[,\n]/).forEach(function(n){n=clean(n);/* the TV keypad types in capitals */if(tv()&&n===n.toUpperCase())n=n.toLowerCase().replace(/(^|[ -])[a-z]/g,function(c){return c.toUpperCase()});if(n)L.push(n)});save(L)}
function meName(){return clean((J("gn_me",{})||{}).name)}
function tv(){try{return SG==="tv"||!!sessionStorage.getItem("gn_from_tv")}catch(e){return SG==="tv"}}
function vis(e){return !!e&&e.getClientRects().length>0}
function $$(q,r){return [].slice.call((r||d).querySelectorAll(q))}
function fire(e,v){e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}))}

/* ---- the three kinds of setup screens: one box per seat, one box with an Add button, one box with a list ---- */
var SEAT='#pList input[type=text],.row input[data-name],#ros input[data-i],#setup #n1,#n1,#n2,#np,#nc,input[data-set][placeholder="Your name"],input[data-set][placeholder="Second player"]';
var FORM={werewolf:["#pname",".plist .pname"],league:["#pn","#pl .chip"],whiteelephant:["form.add #nm","#ls *"]}[SG];
function boxes(){var A=$$(SEAT).filter(vis);if(SG==="roadtrip")A=$$(".row input[type=text]").filter(function(e){return vis(e)&&W.GNDEF&&W.GNDEF(e.placeholder)});return A}
function row(e){return e.closest(".prow,.row")||e.parentNode}
function tog(e){return row(e).querySelector('[data-tog],[data-act="bot"],[data-act="bot2"],select[data-b]')}
function bot(e){var t=tog(e);if(!t)return false;if(t.tagName==="SELECT")return t.value!=="0";if(t.dataset.act)try{return !!S.bots[+t.dataset.v]}catch(x){return e.placeholder==="Computer"}return/computer/i.test(t.textContent)}
function flip(e){var t=tog(e);if(!t)return;if(t.tagName==="SELECT"){t.value=t.value==="0"?"1":"0";t.dispatchEvent(new Event("change",{bubbles:true}))}else t.click()}
function delB(e){return row(e).querySelector('[data-del],[data-act="delname"],[data-x],button[onclick*="splice"]')}
function more(){return $$('#addH,#addP,[data-act="addname"],button[onclick*="players.push"]').filter(function(b){return vis(b)&&!b.disabled&&b.tagName==="BUTTON"})[0]}
function lists(){return $$('input[data-set="names"],input[data-set="playersA"],input[data-set="playersB"]').filter(vis)}
function split(v){return v.split(",").map(clean).filter(Boolean)}
function kind(){if(FORM){var f=d.querySelector(FORM[0]);return vis(f)?{k:"form",e:f}:null}var L=lists();if(L.length)return{k:"list",e:L[0],all:L};var B=boxes();if(B.length)return{k:"seat",e:B[0],all:B};return null}
function seatName(e){return bot(e)?"":clean(e.value)}
function inNow(K){var o={};if(!K)return o;if(K.k==="seat")K.all.forEach(function(e){var n=low(seatName(e));if(n)o[n]=1});else if(K.k==="list")K.all.forEach(function(e){split(e.value).forEach(function(n){o[low(n)]=1})});else $$(FORM[1]).forEach(function(e){var n=low(e.textContent.replace(/[✕×]/g,""));if(n)o[n]=1});return o}
var was={};/* how each regular got in, so a second tap can undo it */
function setSeat(i,n){var e=boxes()[i];if(e)fire(e,n)}
function pick(n){var K=kind(),k=low(n);if(!K)return;
 if(K.k==="form"){if(inNow(K)[k]){if(SG==="league"){var c=$$(FORM[1]).filter(function(e){return low(e.textContent.replace(/[✕×]/g,""))===k})[0];if(c)c.click()}else say(n+" is already in");return}
  K.e.value=n;var f=K.e.form;f.requestSubmit?f.requestSubmit():f.querySelector("button").click();return later()}
 if(K.k==="list"){var on=K.all.filter(function(e){return split(e.value).some(function(x){return low(x)===k})})[0];
  if(on)fire(on,split(on.value).filter(function(x){return low(x)!==k}).join(", "));
  else{var t=K.all.slice().sort(function(a,b){return split(a.value).length-split(b.value).length})[0];fire(t,split(t.value).concat(n).join(", "))}return later()}
 var B=K.all,i=B.findIndex(function(e){return low(seatName(e))===k});
 if(i>=0){var w=was[k]||{};delete was[k];
  if(w.how==="add"&&delB(B[i])&&!delB(B[i]).disabled){delB(B[i]).click();return later()}
  if(w.how==="bot"){setSeat(i,w.name);flip(boxes()[i]);return later()}
  setSeat(i,blank(B[i],i));return later()}
 i=B.findIndex(function(e){return !bot(e)&&def(e.value)});
 if(i>=0){was[k]={how:"def"};setSeat(i,n);return later()}
 i=B.findIndex(bot);
 if(i>=0&&tog(B[i])){was[k]={how:"bot",name:B[i].value};for(var q=0;q<4&&boxes()[i]&&bot(boxes()[i]);q++)flip(boxes()[i]);setSeat(i,n);return later()}
 var m=more();if(m){var c0=B.length;m.click();return setTimeout(function(){var A=boxes();if(A.length>c0){i=A.length-1;for(var q=0;q<4&&boxes()[i]&&bot(boxes()[i]);q++)flip(boxes()[i]);was[k]={how:"add"};setSeat(i,n)}later()},60)}
 say("That's everyone who fits. Tap a name to take it out.")}
function blank(e,i){if(e.placeholder&&W.GNDEF&&W.GNDEF(e.placeholder)||!W.GNPN)return"";return W.GNPN(i,boxes().map(function(x){return x.value}))}
var sT=0;function say(t){var s=d.querySelector("#gnRg .n");if(!s)return;s.textContent=t;clearTimeout(sT);sT=setTimeout(function(){if(s)s.textContent=""},3200)}

/* ---- the strip ---- */
function css(){if(d.getElementById("gnRgC"))return;var s=d.createElement("style");s.id="gnRgC";s.textContent=
"#gnRg{all:initial;display:block;box-sizing:border-box;width:100%;flex:1 0 100%;grid-column:1/-1;margin:0 0 10px;padding:10px 12px 12px;border-radius:16px;background:#18254f;color:#fff;font:700 15px/1.3 Nunito,system-ui,sans-serif;text-align:left}"+
"#gnRg .h{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:8px}#gnRg .n{color:#ffd76a;font-size:13.5px}#gnRg .n:not(:empty){margin-top:8px}"+
"#gnRg button,#gnRE button{all:unset;box-sizing:border-box;cursor:pointer;font:800 16px/1.2 Nunito,system-ui,sans-serif;border-radius:999px;-webkit-tap-highlight-color:transparent}"+
"#gnRg .c{display:flex;flex-wrap:wrap;gap:8px}#gnRg .c button{background:#fff;color:#17204a;padding:10px 15px;min-height:42px;display:inline-flex;align-items:center}#gnRg .c button[aria-pressed=true]{background:#ffd23f}"+
"#gnRg .c button[aria-pressed=true]:before{content:'✓';margin-right:6px}#gnRg .c .pl,#gnRg .ed{background:rgba(255,255,255,.14);color:#fff}#gnRg .ed{padding:7px 12px;font-size:14px}"+
"#gnRg button:focus-visible,#gnRE button:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}"+
"#gnRE{position:fixed;inset:0;z-index:99990;background:rgba(8,12,34,.72);display:flex;align-items:flex-start;justify-content:center;padding:calc(env(safe-area-inset-top) + 14px) 14px 14px;overflow:auto;box-sizing:border-box}"+
"#gnRE .rgB{text-align:left;width:100%;max-width:520px;background:#fff;color:#17204a;border-radius:22px;padding:18px;font:600 16px/1.4 Nunito,system-ui,sans-serif;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.45)}#gnRE h3{font:400 25px/1.1 Caprasimo,Georgia,serif;margin:0 0 4px;color:#17204a;text-align:left}#gnRE p{text-align:left;margin:0 0 12px;color:#4a5478;font-size:15px}"+
"#gnRE form{display:flex;gap:8px;margin:0 0 14px}#gnRE input{flex:1;min-width:0;box-sizing:border-box;font:700 18px Nunito,system-ui,sans-serif;padding:12px 14px;border-radius:14px;border:2px solid #b9c4e6;background:#fff;color:#17204a}"+
"#gnRE .rgA,#gnRE .rgK{background:#2459d6;color:#fff;padding:12px 18px;text-align:center}#gnRE .rgK{display:block;width:100%;margin-top:14px}#gnRE .rgL{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 4px}#gnRE .rgL button{background:#e8edfb;color:#17204a;padding:9px 14px;min-height:42px;display:inline-flex;align-items:center;gap:8px}#gnRE .rgL i{font-style:normal;color:#b3261e}"+
"#gnRE .rgS{margin-top:14px}#gnRE .rgS .rgL button{background:#fff3c4}#gnRE .rgT{background:#e8edfb;color:#17204a;display:block;width:100%;padding:12px;text-align:center;margin-top:10px}#gnRE .rgM{min-height:0;color:#1c6b3a;font-weight:800;font-size:15px;margin:10px 0 0}#gnRE .rgM:empty{display:none}";d.head.appendChild(s)}
var last="",raf=0;
function later(){if(!raf){raf=1;setTimeout(function(){raf=0;draw()},60)}}
function spot(K){if(K.k==="seat"){var p=K.e.closest("#pList,#ros");if(p)return p;var r=K.e.closest(".row");if(r)return r;var l=K.e.previousElementSibling;return l&&/lbl|LABEL/.test(l.className+l.tagName)?l:K.e}if(K.k==="form")return K.e.form;var q=K.e.previousElementSibling;return q&&q.tagName==="LABEL"?q:K.e}
function draw(){var s=d.getElementById("gnRg"),K=null;try{K=kind()}catch(e){}
 if(K&&K.k==="seat"&&K.all.length<2&&!more()&&!K.all[0].dataset.set)K=null;
 if(!K){if(s)s.remove();last="";return}
 css();var L=list(),on=inNow(K),h=L.length?'<div class="h"><span>Who\'s playing? Tap to add.</span><button type="button" class="ed" data-rg="edit">Edit</button></div><div class="c">'+L.map(function(n){return'<button type="button" data-rn="'+esc(n)+'" aria-pressed="'+!!on[low(n)]+'">'+esc(n)+"</button>"}).join("")+'</div><div class="n" aria-live="polite"></div>'
  :'<div class="h" style="margin:0"><span>Save your family and friends once, then just tap who\'s playing.</span><button type="button" class="ed" data-rg="edit" style="flex:none;background:#ffd23f;color:#17204a">Add names</button></div>';
 var at=spot(K);if(!s){s=d.createElement("div");s.id="gnRg";last=""}
 if(at.previousElementSibling!==s)at.parentNode.insertBefore(s,at);
 if(h!==last){var f=d.activeElement&&s.contains(d.activeElement)?d.activeElement.dataset.rn:null,nt=(s.querySelector(".n")||{}).textContent||"";s.innerHTML=h;last=h;if(nt)say(nt);if(f){var b=$$("[data-rn]",s).filter(function(x){return x.dataset.rn===f})[0];if(b)b.focus()}}
 if(!first){first=1;if(tv())fromRoom();pull()}}
var first=0;
d.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-rn],[data-rg]");if(!t||!t.closest("#gnRg"))return;e.preventDefault();e.stopPropagation();if(t.dataset.rg)open();else pick(t.dataset.rn)},true);
d.addEventListener("input",function(e){if(d.getElementById("gnRg")&&!(e.target.closest&&e.target.closest("#gnRE")))later()});

/* ---- the editor ---- */
function known(){var o={},L=list(),A=[];function t(n){n=clean(n);var k=low(n);if(k&&!def(n)&&!o[k]&&!L.some(function(x){return low(x)===k})){o[k]=1;A.push(n)}}
 t(meName());var K=null;try{K=kind()}catch(e){}if(K&&K.k==="seat")K.all.forEach(function(e){t(seatName(e))});if(K&&K.k==="list")K.all.forEach(function(e){split(e.value).forEach(t)});
 try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/_seats$/.test(k))(J(k,[])||[]).forEach(function(s){if(s&&!s.bot)t(s.name)})}}catch(e){}return A.slice(0,10)}
function room(){try{var c=localStorage.getItem("gn_night")||"";return/^[A-Z]{5}$/.test(c)?c:""}catch(e){return""}}
/* where to share: the Game Night room and the 4-letter TV code (a phone remembers the last one it used; the TV keeps its own) */
function codes(){var o=[],c=room(),t="";if(c)o.push(c);try{t=tv()?(JSON.parse(sessionStorage.getItem("gn_from_tv")||"{}")||{}).c:localStorage.getItem("gnr_code")}catch(e){}if(/^[A-Z]{4}$/.test(t||""))o.push(t);return o}
function open(){css();var o=d.getElementById("gnRE");if(o)o.remove();o=d.createElement("div");o.id="gnRE";o.setAttribute("role","dialog");o.setAttribute("aria-label","Your regulars");d.body.appendChild(o);
 o.innerHTML='<div class="rgB"><h3>Your regulars</h3><p>Save the people you play with. On any setup screen, tap who\'s playing.</p><form><input type="text" id="gnRI" maxlength="200" placeholder="Mom, Dad, Sofia" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Name"><button class="rgA" type="submit">Add</button></form><div class="rgL" id="gnRL"></div><div class="rgS" id="gnRS"></div>'+(codes().length&&!tv()?'<button type="button" class="rgT">📺 Send this list to the TV</button>':"")+'<div class="rgM" aria-live="polite"></div><button type="button" class="rgK">Done</button></div>';
 var msg=function(t){o.querySelector(".rgM").textContent=t};
 function dr(){var L=list(),K=known();o.querySelector("#gnRL").innerHTML=L.map(function(n){return'<button type="button" data-x="'+esc(n)+'" aria-label="Remove '+esc(n)+'">'+esc(n)+' <i>✕</i></button>'}).join("");o.querySelector("#gnRS").innerHTML=K.length?'<p style="margin:0 0 8px">Played here before. Tap to save:</p><div class="rgL">'+K.map(function(n){return'<button type="button" data-k="'+esc(n)+'">＋ '+esc(n)+"</button>"}).join("")+"</div>":""}
 dr();o.dr=dr;
 o.querySelector("form").onsubmit=function(e){e.preventDefault();var i=o.querySelector("#gnRI");if(!clean(i.value))return;add(i.value);i.value="";dr();if(!tv())i.focus()};
 o.addEventListener("click",function(e){var t=e.target;if(t===o||t.closest(".rgK")){var i=o.querySelector("#gnRI");if(clean(i.value))add(i.value);o.remove();return draw()}
  var x=t.closest("[data-x]"),k=t.closest("[data-k]");if(x){save(list().filter(function(n){return n!==x.dataset.x}));msg(x.dataset.x+" removed");dr()}else if(k){add(k.dataset.k);dr()}
  else if(t.closest(".rgT")){if(!list().length){msg("Add a name first.");return}msg("Sending…");W.GNN_fb().then(function(F){return Promise.all(codes().map(function(c){return F.db.ref("online/gnregs/"+c).set({t:Date.now(),list:list()})}))}).then(function(){msg("Sent. The names show on the TV's next setup screen.")}).catch(function(){msg("That didn't go through. Check the connection and try again.")})}});
 if(tv())fromRoom();else o.querySelector("#gnRI").focus()}

/* ---- sharing ---- */
function fromRoom(){var C=codes();if(!C.length||!W.GNN_fb)return;W.GNN_fb().then(function(F){return Promise.all(C.map(function(c){return F.db.ref("online/gnregs/"+c).once("value")}))}).then(function(R){var rt=+J("gn_regs_rt",0),top=rt,L=list();R.forEach(function(s){var v=s.val();if(!v||!v.t||v.t<=rt||Date.now()-v.t>2*864e5)return;top=Math.max(top,v.t);var a=v.list;a=Array.isArray(a)?a:Object.keys(a||{}).map(function(k){return a[k]});L=L.concat(a.filter(function(x){return typeof x==="string"}))});if(top===rt)return;put("gn_regs_rt",top);save(L);var o=d.getElementById("gnRE");if(o)o.dr()}).catch(function(){})}
function acct(f){var u=null;try{u=localStorage.getItem("gn_acct")}catch(e){}if(!u||!W.GNN_fb)return;W.GNN_fb().then(function(F){var q=F.auth.currentUser;if(!q||q.isAnonymous||q.uid!==u)return;return f(F.db.ref("people/"+u+"/priv/regs"))}).catch(function(){})}
function cloud(){acct(function(r){return r.set({t:+J("gn_regs_t",0),list:list()})})}
function pull(){acct(function(r){return r.once("value").then(function(s){var v=s.val(),t=+J("gn_regs_t",0);if(v&&v.t>t){put("gn_regs",Array.isArray(v.list)?v.list:[]);put("gn_regs_t",v.t);draw()}else if(t&&(!v||t>v.t))return r.set({t:t,list:list()})})})}
W.GNREG={open:open,list:list,add:add,draw:draw};
function go(){draw();new MutationObserver(function(M){for(var i=0;i<M.length;i++){var t=M[i].target;if(!(t.closest&&t.closest("#gnRg,#gnRE"))){later();return}}}).observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]})}
if(d.body)go();else d.addEventListener("DOMContentLoaded",go);
}catch(e){}})();
