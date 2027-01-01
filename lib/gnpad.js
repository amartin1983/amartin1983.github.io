/* gnpad v1 (Jan 1, 2027): the phone is the TV's full remote, in every game and on the TV menu.
   Phone: a "📺 Remote" button (and a line in ☰) opens a panel over the game: the live TV picture on top (tap it like a touch screen), arrows, another game, start over, TV menu.
   Close it and you are back at your own cards. Made because a phone that had joined a game could only play: nothing on it could end the game or pick the next one.
   One phone holds the remote at a time (online/tvpad/CODE/rem); any other phone in the room can take it from ☰.
   Firebase, online/tvpad/CODE/:  on {id,p,n,k} the TV's heartbeat   rem {u,n,t}   cmd/<key> {k,id,u,...} a press, removed by the TV when done   ask/<uid> a phone is watching
                                  css {k,h} the page's styles   pic {k,w,h,...} the page's visible part, as HTML   say {t,...} the TV needs something typed
   The picture is the TV page's own HTML with the scripts left out, shown in a frame that can't run scripts. It only holds what the TV shows, so no hidden cards.
   Only sent while a phone is watching. */
(function(){"use strict";var W=window,d=document;if(W.GNPAD||!W.GNN_fb)return;
var P=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean),slug=P[0]||"",QS=new URLSearchParams(location.search);
function sg(k){try{return JSON.parse(sessionStorage.getItem(k)||"null")}catch(e){return null}}
function lg(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function ls(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var H6=6*3600e3,keep=["fbmock","peerhost","net"].filter(function(k){return QS.get(k)}).map(function(k){return"&"+k+"="+encodeURIComponent(QS.get(k))}).join("");
var T=sg("gn_from_tv"),isTV=slug==="tv"||!!(T&&/^[A-Z]{4}$/.test(T.c||"")&&Date.now()-(T.t||0)<12*3600e3&&slug&&slug!=="remote");
var E=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
function hash(s){var h=5381,i=s.length,st=i>60000?7:1;for(i-=1;i>=0;i-=st)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)+s.length.toString(36)}
function title(){return (d.title||slug).replace(/\s*[|·—–]\s*.*$/,"").replace(/^🔔.*$/,"").trim().slice(0,40)||slug}

/* ================= the TV ================= */
function slow(){var v=null;try{v=localStorage.getItem("gn_lite")}catch(e){}return v==="1"||v!=="0"&&/Tizen|SMART-TV|SmartTV|Web0S|WebOS|HbbTV|VIDAA|NetCast/i.test(navigator.userAgent)}
/* slow TV browsers: no moving backgrounds, blur or long animations; everything still ends up where it belongs */
function lite(on){var s=d.getElementById("gnLiteC");if(!on){if(s)s.remove();return}if(s)return;s=d.createElement("style");s.id="gnLiteC";s.textContent="*,*::before,*::after{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;scroll-behavior:auto!important}#gnhSnow,.gnsnow,.gxrain{display:none!important}";d.head.appendChild(s)}
function tvSide(){var C=function(){return W.__tvC&&W.__tvC.code?W.__tvC.code():(T&&T.c)||""},id=Math.random().toString(36).slice(2,9),n=0,F,R,rem=null,lastAsk=0,dirty=true,lastSig="",lastCss="",cost=60,t0=0;
 if(slow())lite(true);
 var wait=setInterval(function(){if(/^[A-Z]{4}$/.test(C())){clearInterval(wait);W.GNN_fb().then(go).catch(function(){setTimeout(function(){location.reload()},30e3)})}},400);
 function go(f){F=f;R=F.db.ref("online/tvpad/"+C());beat();setInterval(beat,5000);
  R.child("rem").on("value",function(s){rem=s.val()});
  R.child("ask").on("value",function(s){if(s.val()){lastAsk=Date.now();if(!loop.on)loop()}});
  R.child("cmd").on("child_added",function(s){var v=s.val(),k=s.key;if(!v)return;R.child("cmd/"+k).set(null).catch(function(){});
   if(!rem||rem.u!==v.u)return;if(v.id!==id&&!/^(open|menu|again)$/.test(v.k))return;if(W.__tvWake)try{__tvWake()}catch(e){}try{act(v)}catch(e){}dirty=true;setTimeout(function(){dirty=true},350);setTimeout(function(){dirty=true},1200)});
  new MutationObserver(function(){dirty=true}).observe(d.documentElement,{childList:true,subtree:true,attributes:true,characterData:true});addEventListener("scroll",function(){dirty=true},true)}
 function beat(){R.child("on").set({id:id,p:slug,n:slug==="tv"?"":title(),k:++n,l:d.getElementById("gnLiteC")?1:0}).catch(function(){})}
 function home(x){var t=T||sg("gn_from_tv")||{},u="/tv/?c="+C()+(t.h?"&rh="+encodeURIComponent(t.h):"")+(x||"")+(t.q||keep);
  var g=function(){location.href=u};if(slug==="tv")return g();try{W.GNR&&GNR.tellTV&&GNR.tellTV()}catch(e){}
  F.db.ref("online/tvlink/"+C()).update({gid:null,path:null,menu:{t:Date.now()}}).then(g,g);setTimeout(g,2500)}
 function quietly(fn){/* the phone already asked "sure?": a question box on the TV would freeze it */var c=W.confirm,a=W.alert,p=W.prompt;W.confirm=function(){return true};W.alert=function(){};W.prompt=function(){return null};try{fn()}finally{setTimeout(function(){W.confirm=c;W.alert=a;W.prompt=p},50)}}
 function act(v){
  if(v.k==="menu"){if(slug!=="tv")home();else if(W.__tvTop)__tvTop();return}
  if(v.k==="open"||v.k==="again"){var g=v.k==="again"?slug:String(v.g||"");if(!/^[a-z0-9-]{2,30}$/.test(g)||g==="tv")return;if(v.k==="again")try{sessionStorage.setItem("gn_again",JSON.stringify({g:g,t:Date.now()}))}catch(e){}if(slug==="tv"&&W.__tvOpen)return __tvOpen(g);return home("&open="+g)}
  if(v.k==="lite"){try{localStorage.setItem("gn_lite",v.v?"1":"0")}catch(e){}lite(!!v.v);beat();return}
  if(v.k==="key")return key(v.v);
  if(v.k==="tap")return tap(v.x*innerWidth,v.y*innerHeight);
  if(v.k==="scroll"){var x=v.x*innerWidth,y=v.y*innerHeight,e=d.elementFromPoint(x,y),dy=v.d*innerHeight;while(e&&e!==d.body&&e!==d.documentElement){var cs=getComputedStyle(e);if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(cs.overflowY)){e.scrollTop+=dy;return}e=e.parentElement}scrollBy(0,dy);return}
  if(v.k==="type"){var i=tap.el;if(!i||!i.isConnected)return;i.focus();i.value=String(v.v||"").slice(0,200);i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}))}}
 var KC={ArrowUp:38,ArrowDown:40,ArrowLeft:37,ArrowRight:39,Enter:13,Escape:27};
 function key(k){if(!KC[k])return;quietly(function(){var el=d.activeElement||d.body,e=new KeyboardEvent("keydown",{key:k,code:k,bubbles:true,cancelable:true});try{Object.defineProperty(e,"keyCode",{get:function(){return KC[k]}});Object.defineProperty(e,"which",{get:function(){return KC[k]}})}catch(x){}
   var ok=el.dispatchEvent(e);if(ok&&k==="Enter"&&el!==d.body&&el.click)el.click();el.dispatchEvent(new KeyboardEvent("keyup",{key:k,code:k,bubbles:true}))})}
 function tap(x,y){var e=d.elementFromPoint(x,y);if(!e)return;quietly(function(){
   if(e.tagName==="SELECT"){e.selectedIndex=(e.selectedIndex+1)%e.options.length;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));return}
   if(e.tagName==="INPUT"&&e.type==="range"){var r=e.getBoundingClientRect(),mn=+e.min||0,mx=+e.max||100,s=+e.step||1;e.value=Math.round((mn+(mx-mn)*Math.max(0,Math.min(1,(x-r.left)/r.width)))/s)*s;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));return}
   if(e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&!/^(checkbox|radio|button|submit|color|file)$/.test(e.type)){tap.el=e;e.focus();R.child("say").set({t:Date.now(),id:id,l:e.placeholder||e.getAttribute("aria-label")||"Type it here",v:e.value}).catch(function(){});return}
   var f=e.closest&&e.closest("a[href],button,[tabindex],label");if(f&&f.focus)try{f.focus({preventScroll:true})}catch(x1){}
   var o={bubbles:true,cancelable:true,view:W,clientX:x,clientY:y,button:0,detail:1},po=Object.assign({pointerId:1,isPrimary:true,pointerType:"mouse"},o);
   function s(C,n,q){try{e.dispatchEvent(new C(n,q))}catch(x2){}}if(W.PointerEvent)s(PointerEvent,"pointerdown",Object.assign({buttons:1},po));s(MouseEvent,"mousedown",Object.assign({buttons:1},o));if(W.PointerEvent)s(PointerEvent,"pointerup",po);s(MouseEvent,"mouseup",o);if(e.click)e.click();else s(MouseEvent,"click",o)})}
 /* ---- the picture ---- */
 function css(){var h="";[].forEach.call(d.querySelectorAll('style,link[rel~="stylesheet"]'),function(e){if(e.tagName==="LINK"){if(!e.disabled)h+='<link rel="stylesheet" href="'+E(e.href)+'">'}else if(e.textContent)h+="<style>"+e.textContent.replace(/<\/style/gi,"")+"</style>"});return h}
 var SKIP=/^(SCRIPT|STYLE|LINK|META|NOSCRIPT|TEMPLATE|IFRAME|AUDIO|VIDEO|TITLE|HEAD|OBJECT|EMBED)$/,VOID=/^(IMG|BR|HR|INPUT|WBR|SOURCE|COL)$/,H,VW;
 function attrs(e,more){var a=e.attributes,o="",i,nm;for(i=0;i<a.length;i++){nm=a[i].name;if(/^on|^(nonce|srcset|autofocus|contenteditable)$/i.test(nm)||more&&nm in more)continue;o+=" "+nm+'="'+E(a[i].value)+'"'}for(nm in more||{})if(more[nm]!=null)o+=" "+nm+'="'+E(more[nm])+'"';return o}
 function ser(e){if(e.nodeType===3)return E(e.nodeValue);if(e.nodeType!==1)return"";var t=e.tagName;if(SKIP.test(t)||e.id==="gnPad")return"";if(t==="OPTION"||t==="OPTGROUP")return"<option"+(e.selected?" selected":"")+">"+E(e.textContent)+"</option>";
  if(t==="svg"){return e.getClientRects().length?e.outerHTML.replace(/\son\w+="[^"]*"/g,""):""}
  var q=e.getClientRects();if(!q.length){if(!e.firstElementChild||getComputedStyle(e).display!=="contents")return""}
  var r=e.getBoundingClientRect(),T1=t.toLowerCase();
  if(t==="CANVAS"){var src="";try{var k=Math.min(1,900/Math.max(1,e.width)),c=e;if(k<1){c=d.createElement("canvas");c.width=e.width*k;c.height=e.height*k;c.getContext("2d").drawImage(e,0,0,c.width,c.height)}src=c.toDataURL("image/webp",.6)}catch(x){}return"<img"+attrs(e,{src:src,width:null,height:null,style:(e.getAttribute("style")||"")+";width:"+e.offsetWidth+"px;height:"+e.offsetHeight+"px"})+">"}
  var out=q.length&&r.width&&(r.bottom<-40||r.top>H+40||r.right<-40||r.left>VW+40);
  if(out&&e.childElementCount>1)return"<"+T1+attrs(e,{style:(e.getAttribute("style")||"")+";box-sizing:border-box;width:"+e.offsetWidth+"px;height:"+e.offsetHeight+"px;min-height:"+e.offsetHeight+"px"})+"></"+T1+">";
  var m={};if(e.scrollTop>1||e.scrollLeft>1)m["data-gs"]=Math.round(e.scrollTop)+","+Math.round(e.scrollLeft);
  if(t==="INPUT"){if(/checkbox|radio/.test(e.type))m.checked=e.checked?"":null;else m.value=e.type==="password"?"":e.value}
  if(t==="OPTION")m.selected=e.selected?"":null;if(t==="IMG"){m.src=e.currentSrc||e.src;m.loading=null}if(t==="TEXTAREA")return"<textarea"+attrs(e)+">"+E(e.value)+"</textarea>";
  if(e===d.activeElement&&e!==d.body)m["data-gf"]="1";
  if(VOID.test(t))return"<"+T1+attrs(e,m)+">";var h="<"+T1+attrs(e,m)+">",x=e.firstChild;while(x){h+=ser(x);x=x.nextSibling}return h+"</"+T1+">"}
 function loop(){loop.on=1;if(Date.now()-lastAsk>10e3){loop.on=0;lastSig="";return}
  if(!dirty&&Date.now()-t0<4000){setTimeout(loop,250);return}dirty=false;t0=Date.now();var s0=performance.now();
  try{H=innerHeight;VW=innerWidth;var c=css(),ck=hash(c);if(ck!==lastCss){lastCss=ck;R.child("css").set({k:ck,h:c}).catch(function(){lastCss=""})}
   var b="",x=d.body.firstChild;while(x){b+=ser(x);x=x.nextSibling}var de=d.documentElement,se=d.scrollingElement||de,o={id:id,c:ck,w:VW,h:H,x:Math.round(se.scrollLeft),y:Math.round(se.scrollTop),u:location.href,ha:attrs(de),ba:attrs(d.body),b:b},sig=hash(JSON.stringify(o));
   if(b.length<1500000&&sig!==lastSig){lastSig=sig;o.k=sig;R.child("pic").set(o).catch(function(){lastSig=""})}}catch(e){}
  cost=performance.now()-s0;setTimeout(loop,Math.max(350,Math.min(2500,cost*6)))}}

/* ================= the phone ================= */
var S=null,O=null,F=null,R=null,C="",on=null,onAt=0,rem=null,tvGid=null,offs=[],frame=null,cssK="",picK="",scale=1,view="tv",pend=null,msg="",G=null,find="",zoom=1;
function link(){var t=sg("gn_tv");if(t&&/^[A-Z]{4}$/.test(t.c||"")&&Date.now()-(t.t||0)<H6)return{c:t.c,h:t.r==="h"};if(slug==="remote"&&W.__rm){var r=__rm();if(/^[A-Z]{4}$/.test(r.code||"")&&r.on)return{c:r.code,h:r.host}}return null}
function uid(){return F&&F.auth.currentUser&&F.auth.currentUser.uid}
function myName(){return((lg("gn_me")||{}).name||"").trim()||"Someone"}
function mineRem(){return !!(rem&&rem.u===uid())}
function alive(){return !!on&&Date.now()-onAt<13e3}
function attach(c){if(C===c||!F)return;offs.forEach(function(f){f()});offs=[];C=c;on=null;rem=undefined;cssK=picK="";R=F.db.ref("online/tvpad/"+c);
 function L(ref,cb){ref.on("value",cb);offs.push(function(){ref.off("value",cb)})}
 L(R.child("on"),function(s){var v=s.val();if(!v)return;if(!on||v.id!==on.id||v.k!==on.k)onAt=on||v.k<3?Date.now():Date.now()-8500;var nw=!on||on.id!==v.id;on=v;if(nw){picK="";if(pend&&pend.id!==v.id)pend=null}paint(nw)});
 L(R.child("rem"),function(s){rem=s.val();var l=link();if(!rem&&l&&l.h)take();paint(true)});
 L(F.db.ref("online/tvlink/"+c+"/gid"),function(s){tvGid=s.val();L2()});
 ls("gn_link",{c:c,t:Date.now()})}
function take(){if(R&&uid())return R.child("rem").set({u:uid(),n:myName(),t:Date.now()})}
var kn=0;function send(o){if(!R)return Promise.resolve();o.u=uid();o.id=on&&on.id||"";var k="p"+Date.now().toString(36)+(kn++%1296).toString(36);if(!/^(tap|key|scroll|type)$/.test(o.k)){pend={id:on&&on.id,t:Date.now(),x:o.x0||"Working…"};delete o.x0;paint()}
 return R.child("cmd/"+k).set(o).then(function(){if(/^(open|menu|again)$/.test(o.k)){var r=R.child("cmd/"+k);setTimeout(function(){r.once("value").then(function(s){if(s.val()&&S){msg="The TV didn't answer. Is Game Night still open on it?";pend=null;paint()}})},9000)}},function(){msg="Couldn't reach the TV. Check your internet.";pend=null;paint()})}
function css(){if(d.getElementById("gnPadC"))return;var s=d.createElement("style"),I="!important;";s.id="gnPadC";s.textContent=
 "#gnPad{position:fixed;inset:0;z-index:2147482000;background:#14110f"+I+"color:#fff6e4"+I+"font:600 16px/1.35 system-ui,-apple-system,sans-serif;display:flex;flex-direction:column;overflow:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);touch-action:manipulation;-webkit-user-select:none;user-select:none}#gnPad *{box-sizing:border-box;text-shadow:none"+I+"}"+
 "#gnPad .hd{display:flex;align-items:center;gap:10px;padding:8px 12px;flex:none}#gnPad .hd b{flex:1;min-width:0;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff6e4"+I+"}#gnPad .dot{width:12px;height:12px;border-radius:50%;background:#e02d2d;flex:none;border:2px solid #fff}#gnPad .dot.y{background:#22b455}"+
 "#gnPad button{font:800 16px/1.15 system-ui,-apple-system,sans-serif"+I+"min-height:50px;border-radius:14px"+I+"border:0"+I+"background:#3a332c"+I+"color:#fff6e4"+I+"padding:8px 12px;margin:0"+I+"cursor:pointer;box-shadow:none"+I+"width:auto;display:flex;align-items:center;justify-content:center;gap:8px}#gnPad button.go{background:#f4c24a"+I+"color:#2a1d0a"+I+"}#gnPad button:active{transform:scale(.97)}#gnPad button:disabled{opacity:.5}#gnPad button:focus-visible{outline:4px solid #fff;outline-offset:1px}"+
 "#gnPad .scr{position:relative;flex:none;background:#000;overflow:hidden;margin:0 auto}#gnPad .scr iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;pointer-events:none;background:#000}#gnPad .tch{position:absolute;inset:0;touch-action:none;cursor:pointer}#gnPad .cv{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:16px;background:rgba(0,0,0,.72);font-weight:800}#gnPad .rip{position:absolute;width:44px;height:44px;margin:-22px;border-radius:50%;border:4px solid #f4c24a;animation:gnrip .5s forwards;pointer-events:none}@keyframes gnrip{from{transform:scale(.3)}to{transform:scale(1.2);opacity:0}}"+
 "#gnPad .ct{flex:1;min-height:0;overflow:auto;padding:10px 12px 14px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}#gnPad .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}#gnPad .pad{display:grid;grid-template-columns:repeat(3,68px);grid-auto-rows:56px;gap:6px;justify-content:center}#gnPad .pad button{min-height:0;height:100%;padding:0;font-size:24px"+I+"}#gnPad .pad .ok{font-size:19px"+I+"}#gnPad .s{font-size:14px;opacity:.85;margin:0;text-align:center;color:#fff6e4"+I+"}#gnPad .m{background:#5b2a24;color:#ffd9d2"+I+"border-radius:12px;padding:10px 12px;margin:0;font-weight:700}"+
 "#gnPad .fr{display:flex;gap:10px;align-items:center}#gnPad .fr>*{flex:1}#gnPad .tg{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:15px;padding:4px 2px}#gnPad input{width:100%;font:700 18px system-ui;padding:12px 14px;border-radius:14px;border:2px solid #6b5a3a"+I+"background:#0e0a0b"+I+"color:#fff"+I+"-webkit-user-select:text;user-select:text}#gnPad .ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}#gnPad .ls button{justify-content:flex-start;text-align:left}"+
 "@media (orientation:landscape) and (max-height:560px){#gnPad{flex-wrap:wrap;align-content:flex-start;flex-direction:column}#gnPad .hd{width:42%;order:2}#gnPad .scr{width:58%;order:1;margin:0}#gnPad .ct{width:42%;order:3;flex:1}}"+
 "#gnPadB{position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9998;border:2px solid #f4c24a;background:#1f1b17;color:#fff6e4;border-radius:22px;min-height:44px;padding:8px 15px;font:800 15px/1 system-ui,-apple-system,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)}body.gnpadded{padding-bottom:64px!important}#gnTvBack{display:none!important}"+
 "#gnPadL{position:fixed;left:10px;right:10px;bottom:calc(64px + env(safe-area-inset-bottom));z-index:9998;max-width:440px;margin:0 auto;background:#1f1b17;color:#fff6e4;border:2px solid #f4c24a;border-radius:18px;padding:14px;font:700 16px/1.35 system-ui,-apple-system,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.5)}#gnPadL button{display:block;width:100%;margin:10px 0 0;min-height:48px;border:0;border-radius:12px;background:#f4c24a;color:#2a1d0a;font:800 16px system-ui}";d.head.appendChild(s)}
function size(){if(!S)return;var b=S.querySelector(".scr"),w=on&&frame&&frame.__w||960,h=on&&frame&&frame.__h||540,land=innerWidth>innerHeight&&innerHeight<=560,bw=land?innerWidth*.58:innerWidth,bh=land?innerHeight:innerHeight*.46;scale=Math.min(bw/w,bh/h);b.style.width=Math.round(w*scale)+"px";b.style.height=Math.round(h*scale)+"px";if(frame){frame.style.width=w+"px";frame.style.height=h+"px";frame.style.transform="scale("+scale+")"}}
function draw(p){if(!S||!p||p.id&&on&&p.id!==on.id)return;if(p.k===picK)return;var go=function(){var D=frame&&frame.contentDocument;if(!D||!D.body||!S)return;picK=p.k;frame.__w=p.w;frame.__h=p.h;
   var z=D.createElement("div");z.innerHTML="<i"+p.ha+"></i><i"+p.ba+"></i>";[[z.children[0],D.documentElement],[z.children[1],D.body]].forEach(function(q){var a=q[1].attributes,i;for(i=a.length-1;i>=0;i--)q[1].removeAttribute(a[i].name);for(i=0;i<q[0].attributes.length;i++)q[1].setAttribute(q[0].attributes[i].name,q[0].attributes[i].value)});
   D.body.innerHTML=p.b;size();[].forEach.call(D.querySelectorAll("[data-gs]"),function(e){var v=e.getAttribute("data-gs").split(",");e.scrollTop=+v[0];e.scrollLeft=+v[1]});try{frame.contentWindow.scrollTo(p.x,p.y)}catch(e){}cover()};
 if(p.c!==cssK){R.child("css").once("value").then(function(s){var v=s.val();if(!v||!S||v.k!==p.c)return;cssK=v.k;picK="";newFrame(p.u,v.h,go)})}else go()}
function newFrame(u,h,cb){var b=S.querySelector(".scr"),f=d.createElement("iframe");f.setAttribute("sandbox","allow-same-origin");f.title="The TV's picture";f.tabIndex=-1;f.onload=function(){f.onload=null;if(!S)return;if(frame)frame.remove();frame=f;f.style.visibility="";cb()};f.style.visibility="hidden";
 f.srcdoc='<!DOCTYPE html><html><head><base href="'+E(u)+'">'+h+"<style>*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}html{overflow:hidden!important}[data-gf]{outline:5px solid #ffd23f!important;outline-offset:2px}</style></head><body></body></html>";b.insertBefore(f,b.firstChild)}
function cover(){if(!S)return;var c=S.querySelector(".cv"),t=pend?pend.x:!alive()?"Looking for the TV…":!picK?"Getting the picture…":"";c.style.display=t?"":"none";c.textContent=t}
function now(){return !on?"":on.p==="tv"?"TV menu":on.n||on.p}
function controls(){var A=S.querySelector(".ct");
 if(view==="games"){if(!A.querySelector("#gnpF")){A.innerHTML='<div class="fr"><button data-p="back" style="flex:none">‹ Back</button><input id="gnpF" placeholder="Find a game" autocomplete="off" aria-label="Find a game"></div><div class="ls"></div>';A.querySelector("input").value=find;A.querySelector("input").oninput=function(){find=this.value;list()}}list();return}
 if(view.charAt(0)==="?"){var q=view.slice(1).split("|");A.innerHTML='<p style="font-size:19px;font-weight:800;text-align:center;margin:12px 0">'+E(q[2])+'</p><button class="go" data-p="yes" data-a="'+E(q[0])+'" data-g="'+E(q[1])+'">'+E(q[3])+'</button><button data-p="back">Cancel</button>';return}
 if(rem===undefined){A.innerHTML='<p class="s">One moment…</p>';return}
 if(!mineRem()){A.innerHTML='<p style="font-size:18px;text-align:center;margin:10px 0">'+(rem?"👑 "+E(rem.n)+" has the remote.":"Nobody has the remote.")+'</p><button class="go" data-p="take">Take the remote</button><button data-p="close">‹ '+(slug==="remote"?"Close":"Back to my game")+"</button>";return}
 var tvm=on&&on.p==="tv";
 A.innerHTML=(msg?'<p class="m" role="status">'+E(msg)+"</p>":'<p class="s">Tap the picture like a touch screen. Slide on it to scroll.</p>')+
  '<div class="g2"><button class="go" data-p="games">🎮 '+(tvm?"Pick a game":"Another game")+'</button><button data-p="close">🃏 '+(slug==="remote"?"Close":"My cards")+"</button>"+(tvm?"":'<button data-p="menu">📺 TV menu</button><button data-p="again">🔄 Start over</button>')+"</div>"+
  '<div class="pad"><button data-k="Escape" aria-label="Back" style="font-size:15px!important">Back</button><button data-k="ArrowUp" aria-label="Up">▲</button><span></span><button data-k="ArrowLeft" aria-label="Left">◀</button><button class="ok go" data-k="Enter">OK</button><button data-k="ArrowRight" aria-label="Right">▶</button><span></span><button data-k="ArrowDown" aria-label="Down">▼</button><span></span></div>'+
  '<button data-p="lite" style="min-height:44px">'+(on&&on.l?"✨ Turn the TV's animations back on":"🐢 TV feels slow? Turn off animations")+"</button>"}
function list(){var b=S.querySelector(".ls");if(!G){b.innerHTML='<p class="s">Loading…</p>';return}var q=find.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");b.innerHTML=G.filter(function(g){return !q||g.f.indexOf(q)>=0}).map(function(g){return'<button data-p="pick" data-g="'+g.s+'" data-n="'+E(g.n)+'">'+E(g.n)+"</button>"}).join("")||'<p class="s">No game with that name.</p>'}
function games(){if(G)return;fetch("/tv/").then(function(r){return r.text()}).then(function(t){var D=new DOMParser().parseFromString(t,"text/html"),seen={},L=[];[].forEach.call(D.querySelectorAll('a[href^="../"]'),function(a){var m=a.getAttribute("href").match(/^\.\.\/([a-z0-9-]+)\//);if(!m||seen[m[1]]||/^(tv|remote|me|players|recap|league|testnight|mygames|whatsplayed)$/.test(m[1]))return;var n=a.textContent.replace(/[🌐🏆]/gu,"").trim();if(!n||n.length>40)return;seen[m[1]]=1;L.push({s:m[1],n:n,f:n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")})});L.sort(function(a,b){return a.n.replace(/^(The|A) /,"").localeCompare(b.n.replace(/^(The|A) /,""))});G=L;if(S&&view==="games")list()}).catch(function(){msg="Couldn't load the list. Try again.";view="tv";paint(true)})}
var lastUI="";function paint(force){btnUI();if(!S)return;if(pend&&Date.now()-pend.t>25e3)pend=null;var b=S.querySelector(".hd b"),a=alive();b.textContent="TV "+C+(now()?" · "+now():"");S.querySelector(".dot").className="dot"+(a?" y":"");
 var k=[view,msg,rem===undefined?"?":rem&&rem.u,on&&on.p,on&&on.l,!!pend].join("|");if(force&&k!==lastUI||k!==lastUI){lastUI=k;controls()}cover()}
function open(){var l=link()||(C?{c:C}:null);if(!l)return;if(S)return close();css();S=d.createElement("div");S.id="gnPad";S.setAttribute("role","dialog");S.setAttribute("aria-modal","true");S.setAttribute("aria-label","TV remote");lastUI="";view="tv";msg="";frame=null;cssK=picK="";O=d.activeElement;
 S.innerHTML='<div class="hd"><span class="dot"></span><b></b><button data-p="close" aria-label="Close the remote" style="min-height:44px">✕</button></div><div class="scr"><div class="tch"></div><div class="cv"></div></div><div class="ct"></div>';d.body.appendChild(S);S.addEventListener("click",click);["keydown","keyup","touchstart","touchmove","pointerdown"].forEach(function(n){S.addEventListener(n,function(e){e.stopPropagation()})});touch(S.querySelector(".tch"));size();
 W.GNN_fb().then(function(f){F=f;attach(l.c);if(!rem)R.child("rem").once("value").then(function(s){if(!s.val())take()});games();ask();
  var pr=R.child("pic"),pc=function(s){S&&(draw.l=s.val(),draw(draw.l))},sr=R.child("say"),s0,sc=function(s){var v=s.val(),t=v&&v.t||0;if(s0===undefined){s0=t;return}if(!v||t===s0||!S||!mineRem())return;s0=t;ask2(v)};pr.on("value",pc);sr.on("value",sc);S.__off=function(){pr.off("value",pc);sr.off("value",sc)};paint(true)}).catch(function(){msg="Can't connect. Check your internet.";rem=null;paint(true)});
 tick.t=setInterval(tick,1000)}
var an=0;function ask(){if(S&&R&&uid()&&d.visibilityState!=="hidden"){var r=R.child("ask/"+uid());r.set(Date.now()+(an++)).catch(function(){});if(!ask.d){ask.d=1;try{r.onDisconnect().remove()}catch(e){}}}}
function tick(){if(!S){clearInterval(tick.t);return}tick.n=(tick.n||0)+1;if(tick.n%4===0)ask();if(draw.l&&!picK)draw(draw.l);paint()}
function ask2(v){var o=d.createElement("div");o.className="cv";o.style.cssText="z-index:3;position:fixed;inset:0;background:rgba(0,0,0,.8)";o.innerHTML='<div style="width:min(420px,100%)"><p>'+E(v.l)+'</p><input maxlength="200"><div class="g2" style="margin-top:12px"><button>Cancel</button><button class="go">Done</button></div></div>';S.appendChild(o);var i=o.querySelector("input"),B=o.querySelectorAll("button");i.value=v.v||"";i.focus();B[0].onclick=function(e){e.stopPropagation();o.remove()};B[1].onclick=function(e){e.stopPropagation();send({k:"type",v:i.value});o.remove()};i.onkeydown=function(e){if(e.key==="Enter")B[1].onclick(e)}}
function close(){if(!S)return;clearInterval(tick.t);if(S.__off)S.__off();try{R&&R.child("ask/"+uid()).remove()}catch(e){}S.remove();S=null;frame=null;btnUI();if(O&&O.isConnected&&O.focus)try{O.focus({preventScroll:true})}catch(e){}}
function click(e){e.stopPropagation();var b=e.target.closest("button");if(!b)return;if(b.dataset.k){buzz();send({k:"key",v:b.dataset.k});return}var a=b.dataset.p,tvm=on&&on.p==="tv";if(!a)return;buzz();if(a!=="yes")msg="";
 if(a==="close")return close();if(a==="back")view="tv";else if(a==="take"){Promise.resolve(take()).catch(function(){});return}
 else if(a==="games"){view="games";find=""}
 else if(a==="pick"){if(tvm){view="tv";send({k:"open",g:b.dataset.g,x0:"Opening "+b.dataset.n+"…"})}else view="?open|"+b.dataset.g+"|Close "+now()+" and open "+b.dataset.n+" for everyone?|Open "+b.dataset.n}
 else if(a==="menu")view="?menu||Close "+now()+" and go back to the TV menu? Everyone goes with you.|Go to the TV menu";
 else if(a==="again")view="?again||Start "+now()+" over from the beginning?|Start over";
 else if(a==="yes"){var n=b.dataset.a;view="tv";send({k:n,g:b.dataset.g,x0:n==="menu"?"Going to the TV menu…":"Opening…"})}
 else if(a==="lite")send({k:"lite",v:on&&on.l?0:1,x0:"One moment…"}).then(function(){setTimeout(function(){pend=null;paint(true)},700)});
 paint(true)}
function buzz(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
function touch(el){var x0,y0,ly,mv,acc=0,lt=0;function q(e){var r=el.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
 el.addEventListener("pointerdown",function(e){e.stopPropagation();e.preventDefault();x0=e.clientX;ly=y0=e.clientY;mv=false;acc=0;try{el.setPointerCapture(e.pointerId)}catch(x){}});
 el.addEventListener("pointermove",function(e){if(y0==null)return;if(!mv&&Math.abs(e.clientY-y0)+Math.abs(e.clientX-x0)>14)mv=true;if(mv){acc+=ly-e.clientY;ly=e.clientY;if(Date.now()-lt>160&&Math.abs(acc)>3)fl(e)}});
 function fl(e){lt=Date.now();var p=q({clientX:x0,clientY:y0}),h=el.getBoundingClientRect().height;if(mineRem())send({k:"scroll",x:p.x,y:p.y,d:acc/h});acc=0}
 el.addEventListener("pointerup",function(e){if(y0==null)return;if(mv){if(Math.abs(acc)>2)fl(e)}else if(!mineRem()){msg="";paint(true)}else{var p=q(e),r=d.createElement("i");r.className="rip";r.style.left=p.x*100+"%";r.style.top=p.y*100+"%";el.appendChild(r);setTimeout(function(){r.remove()},520);buzz();send({k:"tap",x:p.x,y:p.y})}y0=null});el.addEventListener("pointercancel",function(){y0=null})}
/* the button on the game page, for the phone that holds the remote */
function btnUI(){var l=link(),b=d.getElementById("gnPadB"),want=!S&&!!l&&(rem?mineRem():l.h||rem===null);if(!want){if(b)b.remove();d.body.classList.remove("gnpadded");return}css();if(b)return;b=d.createElement("button");b.id="gnPadB";b.type="button";b.textContent="📺 Remote";b.onclick=function(e){e.stopPropagation();open()};d.body.appendChild(b);d.body.classList.add("gnpadded")}
function row(){var q=d.querySelector("#gncS .p");if(!q||q.classList.contains("r")||q.querySelector(".gnPadR")||!link())return;var b=d.createElement("button");b.className="i gnPadR";b.type="button";b.innerHTML='<span class="e">📺</span>TV remote<span class="v">'+(rem&&!mineRem()?E(rem.n)+" has it · take over":"see and control the TV")+"</span>";b.onclick=function(e){e.stopPropagation();var s=d.getElementById("gncS");if(s)s.remove();open()};b.style.cssText="background:rgba(244,194,74,.16);color:#ffd766;margin-bottom:4px";q.insertBefore(b,q.firstChild)}
/* the "Go to…" menu (pages without the game menu, like La Encuesta): the same line, and no links for connecting again */
function goRow(){var q=d.querySelector("#gnGoS .gnGoL");if(!q||q.querySelector(".gnPadG")||!link())return;var b=d.createElement("a");b.className="gnPadG";b.href="#";b.style.cssText="grid-column:1/-1;background:rgba(52,199,110,.28)";q.insertBefore(b,q.firstChild);
 b.onclick=function(e){e.preventDefault();e.stopPropagation();var s=d.getElementById("gnGoS");if(s)s.remove();open()};
 var was="";function look(){var l=link(),a=alive()&&C===(l||{}).c,o=rem&&!mineRem(),k=[a,o&&rem.n,l&&l.c].join();if(!l||k===was)return;was=k;
  b.innerHTML='<span>📺</span><span style="font-size:inherit;flex:1">'+(o?"Take over the TV remote":"TV remote")+'<small style="display:block;font-weight:600;font-size:13px;opacity:.9">'+(a?"Connected to TV "+l.c:"TV "+l.c+" isn't answering")+(o?" · "+E(rem.n)+" has the remote":"")+"</small></span>";
  [].forEach.call(q.querySelectorAll("a[href]"),function(x){var h="";try{h=new URL(x.href).pathname}catch(e){}if(x!==b&&/^\/(tv|remote)\/(index\.html)?$/.test(h))x.style.display=a?"none":""})}
 look();var t=setInterval(function(){if(!b.isConnected){clearInterval(t);return}look()},600)}
function vis(i){var e=d.getElementById(i);return !!e&&e.getClientRects().length>0}function out(){return vis("menu")||vis("gnSt")&&!vis("game")&&!vis("room")&&!vis("lobby")}
/* this phone left the game, but the TV is still in it */
function L2(){var o=d.getElementById("gnPadL"),l=link(),show=l&&slug!=="remote"&&slug&&tvGid&&(!new URLSearchParams(location.search).get("g")||out())&&!QS.get("tvt")&&!QS.get("tvh")&&!QS.get("tvj");if(!show||S){if(o)o.remove();return}if(o)return;css();o=d.createElement("div");o.id="gnPadL";o.innerHTML='You left the game. The TV is still playing.<button type="button">Go back in</button>';o.querySelector("button").onclick=function(e){e.stopPropagation();try{sessionStorage.removeItem("gn_sat_"+tvGid)}catch(x){}location.href="/remote/?c="+C+keep};d.body.appendChild(o)}
/* for lib/gnfollow.js: is this phone connected, and is the TV showing this very game? here: true | false | null (not known yet) */
function st(){var l=link();if(!l)return null;var g=(new URLSearchParams(location.search).get("g")||"").toUpperCase(),a=C===l.c&&alive();return{c:l.c,on:a,known:C===l.c&&!!on,here:!(C===l.c&&on)?null:a&&on.p===slug&&(!tvGid||!g||tvGid===g),n:a?now():""}}
function phoneSide(){W.GNPAD={open:open,send:send,st:st};new MutationObserver(function(){row();goRow()}).observe(d.body,{childList:true});
 var t=setInterval(function(){var l=link();if(!l){btnUI();return}if(C===l.c){L2();btnUI();return}W.GNN_fb().then(function(f){F=f;attach(l.c)}).catch(function(){})},1500)}
/* the home page after the app was closed: one tap back to the TV */
function homeSide(){var l=lg("gn_link");if(!l||!/^[A-Z]{4}$/.test(l.c||"")||Date.now()-(l.t||0)>H6)return;W.GNN_fb().then(function(f){var r=f.db.ref("online/tvpad/"+l.c+"/on"),k0;r.on("value",function(s){var v=s.val();if(!v)return;if(k0===undefined){k0=v.id+v.k;return}if(v.id+v.k===k0||d.getElementById("gnPadH"))return;/* the TV is on right now */
   var t=d.getElementById("gnAcH")||d.getElementById("gnTop");if(!t)return;var b=d.createElement("a");b.id="gnPadH";b.href="/remote/?c="+l.c+keep;b.style.cssText="display:flex;align-items:center;gap:12px;max-width:760px;box-sizing:border-box;margin:14px auto 0;padding:14px 16px;border-radius:16px;background:#1f1b17;color:#fff6e4;border:2px solid #f4c24a;text-decoration:none;font:800 17px/1.25 system-ui,-apple-system,sans-serif;position:relative;z-index:2";
   b.innerHTML='<span style="font-size:26px" aria-hidden="true">📺</span><span style="flex:1">Back to the TV<small style="display:block;font-weight:600;font-size:14px;opacity:.85">'+E(v.p==="tv"?"It's on the menu":"Playing "+v.n)+" · TV "+l.c+'</small></span><span aria-hidden="true">›</span>';t.parentNode.insertBefore(b,t.nextSibling)})}).catch(function(){})}
function boot(){if(isTV)tvSide();else if(!slug)homeSide();else phoneSide()}
addEventListener("resize",size);if(d.body)boot();else d.addEventListener("DOMContentLoaded",boot)})();
