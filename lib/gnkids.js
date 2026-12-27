/* gnkids v1 (Dec 25, 2026): the new look for the 16 Little kids games (not Mooki).
   - 3D toy pieces: every picture in art/kids was modelled in code (Blender, sources in the project doc). Emoji on these pages are swapped for them,
     but the emoji stays in the text, so the games' own code (which reads the text) and phones on the TV remote keep working.
   - scenes: a painted 3D landscape behind each game, with clouds, stars, bubbles or fireflies moving in it.
   - layout: the start page and the game are laid out at a fixed size (upright: 390 wide; sideways: lib/gnkids.css says) and scaled to the window,
     so nothing ever scrolls. All sizes live on <html> and <body>, never inside the panels, because kidtv.js copies the panels to phones.
   Loaded right after the kit (K), before the game's own code. */
(function(){"use strict";var W=window,d=document,R=d.documentElement;if(W.__gnkid||typeof K==="undefined")return;W.__gnkid=1;
var SEG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";
var E={"🐰":"rabbit","🐻":"bear","🐼":"panda","🐸":"frog","🐯":"tiger","🐵":"monkey","🐒":"monkey","🦄":"unicorn","🐶":"dog","🐕":"dog","🐱":"cat","😾":"grumpy","🐧":"penguin","🦁":"lion","🐮":"cow","🐄":"cow","🐷":"pig","🐖":"pig","🐔":"hen","🐤":"chick","🦉":"owl","🐢":"turtle","🐙":"octopus","🐳":"whale","🦋":"butterfly","🐞":"ladybug","🐝":"bee","🐴":"horse","🦒":"giraffe","🐘":"elephant","🦊":"fox","🦌":"deer","🦅":"eagle",
"🐟":"fish","🐠":"tropic","🐡":"puffer","🦈":"shark","🦀":"crab","🦑":"squid","🦞":"lobster","🐬":"dolphin","🦭":"seal","🍎":"apple","🍏":"apple_green","🍐":"pear","🍌":"banana","🍓":"strawberry","🍇":"grapes","🍉":"melon","🌻":"sunflower","⭐":"star","🌈":"rainbow","🚗":"car","🎈":"balloon","🐑":"sheep","🚜":"tractor","🛖":"coop","🐦‍⬛":"raven","🧺":"basket","🐿️":"squirrel","🌰":"acorn_y","🥬":"lettuce","🪺":"nest","☀️":"sun","🌅":"sunrise","🌙":"moon","🕳️":"burrow",
"🧦":"sock","🐛":"caterpillar","🪥":"toothbrush","🧽":"sponge","🍕":"pizza","🍩":"donut","🧁":"cupcake","🥦":"broccoli","🧀":"cheese","🪀":"yoyo","🧸":"teddy","🪶":"feather","🍭":"lollipop","🥨":"pretzel","🎩":"tophat","👓":"glasses","🧣":"scarf","☂️":"umbrella","🌹":"rose","🧤":"mitten","👜":"handbag","🎀":"bow","⌚":"watch","🪄":"wand","💍":"ring","🥾":"boot","🐾":"paw","👁️":"eye","🏆":"trophy","🥚":"egg","🐉":"dragon","⛺":"tent","🐍":"snakehead","🍒":"cherry","🦔":"st_hedge","🐊":"st_croc","🦜":"st_bird","🌳":"tree","💜":"woozle2"};
var norm=function(s){return s.replace(/\uFE0F/g,"")},M={};Object.keys(E).forEach(function(k){M[norm(k)]=E[k]});
var RX=new RegExp(Object.keys(M).sort(function(a,b){return b.length-a.length}).map(function(k){return k+"\uFE0F?"}).join("|"),"gu");
W.KPIC=function(e){return M[norm(e)]||""};
/* swap: <span class="kem k-cow">🐄</span>, the emoji itself is hidden */
var WHERE="#kStart,#kGame,#kEnd,#kSheet,.kfly,.kfloat,.kxturn,.kxpar,.kpass";
function wrap(t){var s=t.nodeValue;if(!s||s.length<1||!/[^\u0000-\u024f]/.test(s))return;var p=t.parentNode;if(!p||p.nodeType!==1||p.classList.contains("kem")||p.namespaceURI!=="http://www.w3.org/1999/xhtml"||/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.tagName))return;
 RX.lastIndex=0;var m=RX.exec(s);if(!m)return;var f=d.createDocumentFragment(),i=0;do{if(m.index>i)f.appendChild(d.createTextNode(s.slice(i,m.index)));var x=d.createElement("span");x.className="kem k-"+M[norm(m[0])];x.textContent=m[0];f.appendChild(x);i=m.index+m[0].length}while(m=RX.exec(s));if(i<s.length)f.appendChild(d.createTextNode(s.slice(i)));p.replaceChild(f,t)}
function walk(n){if(n.nodeType===3){if(n.parentElement&&n.parentElement.closest(WHERE))wrap(n);return}if(n.nodeType!==1)return;var L=[],w=d.createTreeWalker(n,4),t,in0=n.closest(WHERE);while(t=w.nextNode())if(in0||t.parentElement.closest(WHERE))L.push(t);L.forEach(wrap)}

/* ---- the scene behind the game ---- */
var SC={firstorchard:"orchard",chickens:"farm",squirrel:"forest",cascadiajr:"forest",hootowl:"night",outfoxed:"town",gofish:"sea",snakes:"jungle",dragomino:"island",memory:"room",oldmaid:"room",spotmatch:"room",woozle:"room",stacking:"farm",toppcake:"bakery",snailrace:"garden"}[SEG]||"farm";
var DARK={night:1,town:1}[SC],KIND={night:"star",town:"star",sea:"bub",room:"dot",bakery:"dot"}[SC]||"cloud";
R.classList.add("kNew","kS-"+SC,"kG-"+SEG);if(DARK)R.classList.add("kDark");
function scene(){if(d.getElementById("kScene"))return;var s=d.createElement("div");s.id="kScene";s.setAttribute("aria-hidden","true");var h='<div class="kSky"></div>',i,r=function(a,b){return(a+Math.random()*(b-a)).toFixed(2)};
 if(KIND==="cloud")for(i=0;i<4;i++)h+='<i class="kCl" style="top:'+r(2,34)+'%;--s:'+r(.55,1.2)+";animation-duration:"+r(70,130)+"s;animation-delay:-"+r(0,120)+'s"></i>';
 if(KIND==="star"){h+='<i class="kMo"></i>';for(i=0;i<34;i++)h+='<i class="kSt" style="left:'+r(1,99)+"%;top:"+r(1,52)+"%;--s:"+r(.5,1.5)+";animation-delay:-"+r(0,4)+'s"></i>'}
 if(KIND==="bub"){h+='<i class="kRay"></i>';for(i=0;i<12;i++)h+='<i class="kBu" style="left:'+r(2,97)+"%;--s:"+r(.4,1.5)+";animation-duration:"+r(9,18)+"s;animation-delay:-"+r(0,18)+'s"></i>'}
 h+='<div class="kLand"></div>';if(SC==="night"||SC==="forest")for(i=0;i<9;i++)h+='<i class="kFf" style="left:'+r(4,95)+"%;top:"+r(48,90)+"%;animation-duration:"+r(5,9)+"s,"+r(2,3.4)+"s;animation-delay:-"+r(0,9)+"s,-"+r(0,3)+'s"></i>';
 s.innerHTML=h;d.body.insertBefore(s,d.body.firstChild)}

/* ---- the start page: painting + title on one side, choices on the other ---- */
function hero(){var w=d.querySelector("#kStart>.kwrap");if(!w)return;var h=w.querySelector("h1.ktitle");if(!h)return;var o=d.createElement("div"),t=d.createElement("div"),g=w.querySelector(".ksub");o.className="khero";o.style.backgroundImage="linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(10,8,20,.78)),url(../art/"+((window.devicePixelRatio||1)>=1.5&&Math.max(innerWidth,innerHeight)>=1000&&Math.min(innerWidth,innerHeight)>=600?"big":"cards")+"/"+SEG+".webp)";t.className="kh1";t.textContent=h.textContent;o.appendChild(t);if(g)o.appendChild(g);w.replaceChild(o,h);
 var b=d.createElement("div");b.className="kpick";while(o.nextSibling)b.appendChild(o.nextSibling);w.appendChild(b)}

/* ---- fit ---- */
var top0=0,maxH=0,maxW=0,rootEl=null,wasL=null,key="";
function px(n){return Math.round(n*100)/100+"px"}
function inset(){var c=getComputedStyle(R),f=function(k){return parseFloat(c.getPropertyValue(k))||0};return{t:f("--sat"),b:f("--sab"),l:f("--sal"),r:f("--sar")}}
function set(k,v){if(R.style.getPropertyValue(k)!==v)R.style.setProperty(k,v)}
function fit(){var w=innerWidth,h=innerHeight,I=inset(),L=(w-I.l-I.r)/(h-I.t-I.b)>1.08;if(!d.body)return;if(L!==wasL){wasL=L;d.body.classList.toggle("kL",L);maxH=maxW=0}
 var st=d.getElementById("kStart"),gm=d.getElementById("kGame");
 if(st&&!st.hidden){maxH=0;rootEl=null;var b=st.querySelector(".kpick");if(!b)return;var bw=b.offsetWidth,bh=b.offsetHeight,aw=w-I.l-I.r,ah=h-I.t-I.b,s;
  if(L)s=Math.min((ah-20)/bh,aw*.56/bw,2.4);else s=Math.min(aw/390,(ah-16)/(bh+132),2.4);
  s=Math.max(.45,s);set("--ss",String(Math.round(s*1000)/1000));set("--sw",px(aw/s));set("--sh",px(ah/s));return}
 if(!gm||gm.hidden)return;var bd=d.getElementById("kBoard"),r=bd&&bd.firstElementChild;if(!r)return;
 if(r!==rootEl){rootEl=r;maxH=maxW=0}
 var bar=L?Math.max(40,Math.min(76,h*.115)):Math.max(56,Math.min(84,h*.075));set("--kbh",px(bar));
 maxW=Math.max(maxW,r.offsetWidth);maxH=Math.max(maxH,r.offsetHeight);
 var q=d.getElementById("kidtvB"),ql=q&&q.className==="q"&&L?Math.min(130,w*.13):0,pad=Math.max(6,Math.min(w,h)*.014),aW=w-I.l-I.r-pad*2-ql*2*0,aH=h-I.t-I.b-bar-pad*1.5,sc=Math.min(aW/maxW,aH/maxH,2.6);sc=Math.max(.3,sc);
 var k=Math.round(sc*1000)/1000;set("--ks",String(k));set("--kx",px(I.l+(w-I.l-I.r-r.offsetWidth*k)/2));set("--ky",px(I.t+bar+Math.max(0,(aH-r.offsetHeight*k)*(L?.5:.36))));W.__ks=k}
W.gnKidFit=fit;
var q0=0;function soon(){if(q0)return;q0=requestAnimationFrame(function(){q0=0;try{fit()}catch(e){}})}
addEventListener("resize",function(){maxH=maxW=0;fit();setTimeout(fit,250)});setInterval(soon,700);

/* ---- flying pieces: right size for the scaled board, and a gentle arc ---- */
var C0=K.center;K.fly=async function(html,from,to,ms){ms=ms||450;var a=C0(from),b=C0(to),k=W.__ks||1,f=d.createElement("div");f.className="kfly";f.innerHTML="<div>"+html+"</div>";f.style.left=a.x+"px";f.style.top=a.y+"px";f.firstChild.style.transform="scale("+k+")";d.body.appendChild(f);
 var dx=b.x-a.x,dy=b.y-a.y,up=Math.min(90,40+Math.hypot(dx,dy)*.16)*k*.8,t=function(x,y,s,r){return{transform:"translate(-50%,-50%) translate("+x+"px,"+y+"px) scale("+s+") rotate("+r+"deg)"}};
 ms=Math.round(ms*1.12);f.animate([t(0,0,1,0),t(dx*.5,dy*.5-up,1.25,dx>0?10:-10),t(dx,dy,.86,0)],{duration:ms,easing:"cubic-bezier(.45,.05,.4,1)"});await K.sleep(ms);f.remove()};
/* little helpers for the games */
W.KP=function(n,c){return'<u class="kp k-'+n+(c?" "+c:"")+'"></u>'};

scene();new MutationObserver(function(M){for(var i=0;i<M.length;i++){var m=M[i];if(m.type==="characterData")walk(m.target);else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}hero();soon()}).observe(d.body,{childList:true,subtree:true,characterData:true});
new MutationObserver(function(){maxH=maxW=0;fit()}).observe(d.body,{subtree:true,attributes:true,attributeFilter:["hidden"]});
/* fetch this game's pictures early */
addEventListener("load",function(){fit();setTimeout(fit,400);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit)});
})();
