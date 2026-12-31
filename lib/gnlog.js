/* gnlog v1 (Dec 29, 2026): which games get played, and by whom, so the host can see what to improve (page: /whatsplayed/).
   The home page tells players about this in its last line (#gnLogNote). Keep that line for as long as this file records names.
   One small record per game opened, at people/<uid>/priv/log/<id>, readable only by that player and the Game Night admin:
     g game, t opened, u last seen, s seconds of real play, d device, w local|online|tv|solo, f times finished, n names at the table, np seats, me name on this device
   Nothing is written until someone has used the game for 20 seconds. Not recorded: computer players, made-up names, chats, answers or moves.
   A test browser can opt out: open any game once with ?nolog=1 (?nolog=0 turns it back on). */
(function(){"use strict";try{var W=window,d=document;if(W.__gnlog||!W.GNN_fb)return;W.__gnlog=1;
var q=new URLSearchParams(location.search),mock=!!q.get("fbmock");
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
if(q.has("nolog"))try{q.get("nolog")==="0"?localStorage.removeItem("gn_nolog"):localStorage.setItem("gn_nolog","1")}catch(e){}
if(g("gn_nolog")||(!mock&&!/(^|\.)github\.io$/.test(location.hostname)))return;
var seg=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean),slug=seg[seg.length-1]||"";if(slug==="teams")slug="werewords";
if(!slug||/\./.test(slug)||/^(me|tv|remote|league|recap|trivianight|testnight|players|whatsplayed|mygames|tools)$/.test(slug))return;
var FAST=mock?20:1,id=Date.now().toString(36)+Math.random().toString(36).slice(2,7),T0=Date.now(),secs=0,acts=0,last=0,fin=0,sent=0,sentF=0,was=null,names=[],np=0,way="",busy=0;
function hit(){last=Date.now();acts++}
["pointerdown","keydown","click"].forEach(function(e){d.addEventListener(e,hit,{capture:true,passive:true})});
function game(){try{return G}catch(e){return null}}
function mode(){try{return String(MODE||"")}catch(e){return""}}
function dev(){var u=navigator.userAgent;return/iPhone/.test(u)?"iPhone":/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?"iPad":/CrKey|SmartTV|SMART-TV|Tizen|Web0S|AFT|BRAVIA|Android TV|GoogleTV/i.test(u)?"TV":/Android/.test(u)?(/Mobile/.test(u)?"Android phone":"Android tablet"):/Mac/.test(u)?"Mac":/Windows/.test(u)?"Windows PC":"Computer"}
function myName(){try{return String((JSON.parse(g("gn_me")||"{}")||{}).name||"").trim().slice(0,20)}catch(e){return""}}
function real(n){n=String(n||"").trim();if(!n||/^(you|me|computer( \d+)?|bot( \d+)?|guest( \d+)?|player ?\d*|p\d|[a-z]+ team|team [a-z0-9]+)$/i.test(n))return"";try{if(W.GNDEF&&W.GNDEF(n))return""}catch(e){}return n.slice(0,20)}
function look(){var x=game(),P=x&&(x.P||x.players),m=mode(),my=myName();way=m==="online"?"online":m==="tv"||q.get("rc")||q.get("tvauto")?"tv":"local";
  if(Array.isArray(P)&&P.length){np=P.length;var hu=P.filter(function(p){return p&&typeof p==="object"&&!(p.bot||p.ai||p.cpu||p.isBot||p.robot||p.comp||p.computer)});
    if(way==="local"&&hu.length===1)way="solo";
    /* online, every player's own device keeps its own record, so only this device's player is named here */
    if(way!=="online"){var s={};names=[];hu.forEach(function(p){var n=real(/^(you|me)$/i.test(String(p.name||p.n||""))?my:(p.name||p.n));if(n&&!s[n.toLowerCase()]&&names.length<16){s[n.toLowerCase()]=1;names.push(n)}})}}}
function shown(e){if(!e.offsetParent&&getComputedStyle(e).position!=="fixed")return false;var r=e.getBoundingClientRect();return r.width>20&&r.height>10&&getComputedStyle(e).visibility!=="hidden"}
var AG=/^\W*(play again|rematch|try again|race again|dream again|fly again)\W*$/i;
function over(){var x=game();try{if(x&&typeof x==="object"&&("ph" in x||"phase" in x||"over" in x))return x.ph==="over"||x.phase==="over"||x.over===true||(!!x.over&&typeof x.over!=="function")}catch(e){}
  var K=d.querySelector(".kagain,.ksticker");if(K&&shown(K))return true; /* the little-kids games end on a sticker or a "Try again!" */
  var B=d.querySelectorAll("button,a.btn,[role=button]");for(var i=0;i<B.length;i++){var t=B[i].textContent;if(t&&t.length<30&&AG.test(t)&&shown(B[i]))return true}return false}
function put(){if(busy)return;busy=1;var f=fin;look();
  W.GNN_fb().then(function(F){var my=myName(),r={g:slug,t:T0,u:Date.now(),s:Math.round(secs),d:dev(),w:way,f:f};if(my&&real(my))r.me=real(my);if(names.length)r.n=names;if(np)r.np=np;
    return F.db.ref("people/"+F.auth.currentUser.uid+"/priv/log/"+id).set(r).then(function(){if(q.has("logcheck"))check(F,r)})}).then(function(){sent=Date.now();sentF=f;busy=0},function(e){sent=Date.now();busy=0;if(q.has("logcheck"))d.title="logcheck: refused"})}
/* ?logcheck=1: read the record back, say so in the page title, then delete it (for testing the live site) */
function check(F,r){var u="people/"+F.auth.currentUser.uid+"/priv/log/"+id;F.db.ref(u).once("value").then(function(s){var v=s.val(),ok=v&&v.g===r.g&&v.s===r.s;return F.db.ref(u).remove().then(function(){return F.db.ref("people").once("value").then(function(){return"EVERYONE READABLE"},function(){return"others refused"})}).then(function(x){d.title="logcheck: "+(ok?"saved, read back, deleted":"not saved")+"; "+x})}).catch(function(){d.title="logcheck: failed"})}
setInterval(function(){var n=Date.now();if(d.visibilityState==="visible"&&last&&n-last<150000/FAST)secs+=3*FAST;
  var o=over();if(was===null)was=o;else if(o&&!was){was=true;if(secs>=20)fin++}else if(!o)was=false;
  if(secs>=20&&acts>=2&&(!sent||fin!==sentF||(n-sent>60000/FAST&&last>sent)))put()},3000/FAST);
d.addEventListener("visibilitychange",function(){if(d.visibilityState==="hidden"&&sent&&last>sent)put()});
}catch(e){}})();
