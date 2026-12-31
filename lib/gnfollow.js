/* gnfollow v1 (Dec 30, 2026): phones follow the TV into every game, and back.
   The TV menu (/tv) has a 4-letter code. Whatever game the TV then opens, picked on a phone or with the TV remote, this file (on the TV) writes
   the game's room to online/tvlink/CODE {path, gid, duo, t} and the code to online/tvroom/GID. The phones read it: remote/index.html goes to the game,
   this file (on the phone) sits the player down once, and remote/gn-tvback.js brings everyone back when the TV returns to the menu.
   The TV menu clears the room when it opens. Nothing here touches a game's rules or its saved state. */
(function(){"use strict";var W=window,d=document;if(W.__gnfw)return;W.__gnfw=1;
var P=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean),slug=P[P.length-1]||"";if(!slug||P.length!==1||/^(tv|remote|me|players|recap|league|trivianight|whatsplayed|testnight)$/.test(slug))return;
function ss(k){try{return JSON.parse(sessionStorage.getItem(k)||"null")}catch(e){return null}}
function q(k){return new URLSearchParams(location.search).get(k)}
function db(cb){var n=0,t=setInterval(function(){var f=W.firebase;if(++n>1200){clearInterval(t);return}try{if(f&&f.apps&&f.apps.length&&f.auth&&f.auth().currentUser&&f.database){clearInterval(t);cb(f.database())}}catch(e){}},500)}
var F=ss("gn_from_tv"),onTV=!!(F&&F.c&&Date.now()-(F.t||0)<12*3600e3);
if(onTV){/* the TV: tell the phones which room is open */
 db(function(D){var last=null,ref=D.ref("online/tvlink/"+F.c);
  function look(){var g=(q("g")||"").toUpperCase();if(!/^[A-Z0-9]{4,8}$/.test(g))g="";if(g===last)return;var was=last;last=g;
   if(g){ref.update({path:slug,game:slug,gid:g,duo:W.GNDuo?1:0,t:Date.now()}).catch(function(){last=null});D.ref("online/tvroom/"+g).set({c:F.c,t:Date.now()}).catch(function(){})}
   else if(was)ref.update({gid:null,path:null}).catch(function(){})}
  if(!W.__gnTvTell)W.__gnTvTell=function(){return ref.update({gid:null,path:null,menu:{t:Date.now()}})};
  look();setInterval(look,800)});return}
/* a phone in a room */
function back(){if(W.__gntvb||d.querySelector('script[src*="gn-tvback"]'))return;var s=d.createElement("script");s.src="/remote/gn-tvback.js?v=2";d.head.appendChild(s)}
function mine(){var T=ss("gn_tv");return T&&T.c&&Date.now()-(T.t||0)<6*3600e3?T:null}
var tries=0;
function sit(){/* sit down by itself: only when it came here from the TV, only before the game starts, at most three presses */
 var gk="gn_sat_"+(q("g")||"").toUpperCase();if(!mine()||W.GNDuo)return;try{if(sessionStorage.getItem(gk))return}catch(e){}var n=0,t=setInterval(function(){if(++n>60||tries>=3){clearInterval(t);return}var b=d.getElementById("rmJoinBtn"),i=d.getElementById("rmMyName");if(!b||!b.getClientRects().length||b.disabled)return;
  if(i&&!i.value.trim()){var nm="";try{nm=JSON.parse(localStorage.getItem("gnr_name")||'""')||(JSON.parse(localStorage.getItem("gn_me")||"{}")||{}).name||""}catch(e){try{nm=localStorage.getItem("gnr_name")||""}catch(x){}}if(!nm)return;i.value=String(nm).slice(0,16);i.dispatchEvent(new Event("input",{bubbles:true}))}
  tries++;n+=6;try{sessionStorage.setItem(gk,"1")}catch(e){}b.click()},500)}
if(q("g")){sit();if(mine())back();else{var g=q("g").toUpperCase();/* scanned the game's own code: remember the TV, so this phone comes back to the menu too */
 db(function(D){D.ref("online/tvroom/"+g).once("value").then(function(s){var v=s.val();if(!v||!/^[A-Z]{4}$/.test(v.c||"")||Date.now()-(v.t||0)>6*3600e3||mine())return;var k=["fbmock","peerhost","net"].filter(q).map(function(x){return"&"+x+"="+encodeURIComponent(q(x))}).join("");
  try{sessionStorage.setItem("gn_tv",JSON.stringify({c:v.c,r:"j",h:"",t:Date.now(),q:k}))}catch(e){}back()}).catch(function(){})})}}
else if(mine()&&!q("tvt"))back();
})();
