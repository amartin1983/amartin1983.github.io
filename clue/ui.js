/* Clue screens (Dec 26, 2026). Draws the house, plays each move back, and builds the cards, notebook and player strip. */
(function(W){"use strict";
var d=document,$=function(i){return d.getElementById(i)},A=W.CLA,C=W.CL,K=A.K,U={busy:false,fast:1},esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var HX={Red:"#ff5a5f",Blue:"#3aa0ff",Green:"#5fcf5a",Yellow:"#ffd23f",Orange:"#ff9f1c",Purple:"#b57bff",Pink:"#ff86b0",Teal:"#2ed0c4"};
U.col=function(g,p){var m=/^(\w+) team$/.exec(g.P[p].name);return m&&HX[m[1]]||A.SU[g.P[p].s][0]};
U.head=function(g,p){return A.head(g.P[p].s)};
/* ---------- where everything goes ---------- */
var B={w:0,h:0};
function geo(w,h){var land=w>h*1.05,c,bw,bh;if(land){c=Math.min((h-12)/C.GH,(w-Math.max(236,w*.25)-26)/C.GW);bw=c*C.GW;bh=c*C.GH;var pw=Math.min(w-bw-30,Math.max(300,bw*.5)),l=Math.max(8,(w-bw-pw-16)/2);B={w:w,h:h,land:true,c:c,bw:bw,bh:bh,bx:l,by:(h-bh)/2,px:l+bw+14,py:7,pw:Math.min(pw,w-l-bw-22),ph:h-14}}
 else{c=Math.min((w-8)/C.GW,h*.5/C.GH);bw=c*C.GW;bh=c*C.GH;B={w:w,h:h,land:false,c:c,bw:bw,bh:bh,bx:(w-bw)/2,by:4,px:10,py:bh+12,pw:w-20,ph:h-bh-20}}
 B.k=B.land?Math.max(.82,Math.min(2.2,B.pw/265,B.ph/405)):Math.max(.86,Math.min(1.7,B.pw/350,B.ph/290));var s=$("maS").style,v={bx:B.bx,by:B.by,bw:bw,bh:bh,px:B.px,py:B.py,pw:B.pw,ph:B.ph,c:c,sw:w,sh:h,dz:Math.min(c*2.9,110)};for(var i in v)s.setProperty("--"+i,v[i].toFixed(2)+"px");s.setProperty("--k",B.k.toFixed(3))}
U.geo=function(){return B};
function board(){var s="",i,q,z=B.c/40,fs=Math.max(25,Math.min(44,10.500/z)),W0=C.GW*40,H0=C.GH*40;
 s+=A.r(-9,-9,W0+18,H0+18,16,"#3b2417",8);s+='<rect x="0" y="0" width="'+W0+'" height="'+H0+'" fill="#4a1b30"/>';
 for(var k in C.FREE){q=k.split(",");s+='<rect x="'+q[0]*40+'" y="'+q[1]*40+'" width="40" height="40" fill="'+((+q[0]+ +q[1])%2?"#e6bf73":"#d8ab57")+'"/><rect x="'+(q[0]*40+4)+'" y="'+(q[1]*40+4)+'" width="32" height="32" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>'}
 /* the hall in the middle: a grand staircase and the case file */
 q=C.MID;s+='<g transform="translate('+q[0]*40+" "+q[1]*40+')">'+A.r(3,3,q[2]*40-6,q[3]*40-6,10,"#7b1e3a",6);for(i=0;i<5;i++)s+=A.r(36+i*9,18+i*20,248-i*18,20,2,i%2?"#a83a58":"#8f2b48",2.500);
 s+='<g transform="translate(160 118) rotate(-5)">'+A.r(-62,-38,124,80,6,"#f3dfb9",5)+A.p("M-62 -34 L0 16 L62 -34","#e6c994",4.500)+A.c(0,14,14,"#c2333d",4)+'<text x="0" y="21" text-anchor="middle" font-family="Caprasimo,Georgia,serif" font-size="20" fill="#fff">?</text></g></g>';
 C.RM.forEach(function(R,r){var b=R[1],x=b[0]*40,y=b[1]*40,w=b[2]*40,h=b[3]*40;s+='<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+" "+h+'">'+A.room(r,b[2],b[3])+"</svg>";
  if(C.PASS[r]!=null){var lx=b[0]?w-46:8,ly=h-34;s+='<g transform="translate('+(x+lx)+" "+(y+ly)+')">'+A.r(0,0,38,26,4,"#1c0914",4)+A.p("M8 18 H16 V12 H24 V7 H31","none",3).replace(/stroke="[^"]+"/,'stroke="#ffcf5c"')+"</g>"}
  s+=A.r(x,y,w,h,3,"none",8);
  R[2].forEach(function(t){var tx=t[0],ty=t[1],v=ty<b[1]?"u":ty>=b[1]+b[3]?"d":tx<b[0]?"l":"r",gx=v==="l"?x:v==="r"?x+w:tx*40+20,gy=v==="u"?y:v==="d"?y+h:ty*40+20,a={u:180,d:0,l:90,r:270}[v];s+='<g transform="translate('+gx+" "+gy+") rotate("+a+')"><rect x="-19" y="-7" width="38" height="14" fill="#8a4a2b" stroke="'+K+'" stroke-width="3.500"/><path d="M-8 24 L0 13 L8 24Z" fill="#7b1e3a"/></g>'});
  var nmw=R[0].length*fs*.56+fs*1.1;s+=A.r(x+w/2-nmw/2,y+7,nmw,fs*1.28,fs*.5,A.W,3.500)+'<text x="'+(x+w/2)+'" y="'+(y+7+fs*.98)+'" text-anchor="middle" font-family="Caprasimo,Georgia,serif" font-size="'+fs+'" fill="'+K+'">'+R[0]+"</text>"});
 return'<svg class="bd" viewBox="0 0 '+W0+" "+H0+'">'+s+"</svg>"}
U.board=function(){var s=$("maS"),w=s.clientWidth,h=s.clientHeight;if(!w||!h)return;if(B.w!==w||B.h!==h||!$("table").firstChild){geo(w,h);$("table").innerHTML=board();T.key="";if(T.g)tokens(T.g)}};
/* ---------- pieces ---------- */
var T={g:null,key:"",at:{},wp:{},el:{},we:{}};
function who(g){var L=g.P.map(function(P,i){return{s:P.s,p:i,at:P.at,out:P.out}});(g.np||[]).forEach(function(N){L.push({s:N.s,p:-1,at:N.at})});return L}
function tokens(g){var k=g.id+"|"+B.w+"|"+B.h;if(T.key===k)return;T.key=k;var t=$("maT");t.innerHTML=who(g).map(function(x){return'<div class="clP'+(x.p<0?" np":"")+'" data-s="'+x.s+'">'+A.pawn(x.s,x.p<0?"#8d7a86":U.col(g,x.p))+"</div>"}).join("")+[0,1,2,3,4,5].map(function(i){return'<div class="clW" data-w="'+i+'">'+A.weapon(i)+"</div>"}).join("")+'<div id="clD"></div>';T.el={};T.we={};[].forEach.call(t.querySelectorAll(".clP"),function(e){T.el[e.dataset.s]=e});[].forEach.call(t.querySelectorAll(".clW"),function(e){T.we[e.dataset.w]=e});var m=C.MID,D=$("clD").style;D.left=m[0]*B.c+"px";D.top=m[1]*B.c+"px";D.width=m[2]*B.c+"px";D.height=m[3]*B.c+"px";put(0)}
/* everyone in a room lines up on its floor: people from the left, weapons on the right */
function put(ms,only){var c=B.c,by={},wb={};Object.keys(T.at).forEach(function(s){var a=T.at[s];if(a.r!=null)(by[a.r]=by[a.r]||[]).push(s)});Object.keys(T.wp).forEach(function(w){(wb[T.wp[w]]=wb[T.wp[w]]||[]).push(w)});
 Object.keys(T.at).forEach(function(s){var e=T.el[s],a=T.at[s],x,y;if(!e)return;if(a.r!=null){var b=C.RM[a.r][1],L=by[a.r],nw=(wb[a.r]||[]).length,rm=b[2]-1.2-Math.min(nw*1.3,b[2]*.42)-(C.PASS[a.r]!=null?1:0),st=Math.min(1.9,rm/L.length),i=L.indexOf(s);x=(b[0]+(C.PASS[a.r]!=null&&!b[0]?1.9:1.1)+i*st)*c;y=(b[1]+b[3]-.12-(i%2?.32:0))*c}else{x=(a.x+.5)*c;y=(a.y+.86)*c}
  e.style.setProperty("--d",(ms==null?300:ms)/1000+"s");e.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)"+(a.r==null?" scale(.82)":"");e.style.zIndex=Math.round(y/c*2)});
 Object.keys(T.wp).forEach(function(w){var e=T.we[w],r=T.wp[w],b=C.RM[r][1],L=wb[r],i=L.indexOf(w),st=Math.min(1.45,b[2]*.42/L.length);if(!e)return;var x=(b[0]+b[2]-.95-(C.PASS[r]!=null&&b[0]?1.1:0)-i*st)*c,y=(b[1]+b[3]-.06)*c;e.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";e.style.zIndex=Math.round(y/c*2)+1})}
function snap(g){T.g=g;T.at={};who(g).forEach(function(x){T.at[x.s]=x.at.r!=null?{r:x.at.r}:{x:x.at.x,y:x.at.y}});T.wp=Object.assign({},g.wp);tokens(g);put(250);var D=$("clD");if(D&&g.ph!=="move")D.innerHTML="";mark(g)}
function mark(g){var cur=g.ph==="over"?-1:g.cur;g.P.forEach(function(P,i){var e=T.el[P.s];if(e){e.classList.toggle("on",i===cur&&!U.busy);e.classList.toggle("out",P.out)}})}
function die(n,t){var P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[n],s="";for(var i=1;i<10;i++)s+=P.indexOf(i)>=0?"<i></i>":"<u></u>";return'<div class="cdie'+(t?" t":"")+'">'+s+"</div>"}
U.die=die;U.dice=function(a,t){var D=$("clD");if(D)D.innerHTML=(a||[]).map(function(n){return die(n,t)}).join("")};
function pop(r,x,col){var b=C.RM[r][1],e=d.createElement("div");e.className="clPop";e.textContent=x;e.style.transform="translate("+Math.max(x.length*Math.max(15,Math.min(30,B.w*.023))*.3+4,Math.min(B.bw-90,(b[0]+b[2]/2)*B.c))+"px,"+(b[1]+b[3]*.62)*B.c+"px)";if(col)e.style.color=col;$("maT").appendChild(e);setTimeout(function(){e.remove()},1100)}
U.conf=function(n){if(W.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;var s=$("maS"),h="",c=Object.values(HX);for(var i=0;i<(n||46);i++)h+='<i class="conf" style="left:'+(10+Math.random()*80)+"%;top:-20px;background:"+c[i%8]+";--x:"+(Math.random()*240-120).toFixed(0)+"px;--y:"+(B.h*(.6+Math.random()*.5)).toFixed(0)+"px;animation-delay:"+(Math.random()*.6).toFixed(2)+'s"></i>';var b=d.createElement("div");b.innerHTML=h;s.appendChild(b);setTimeout(function(){b.remove()},2600)};
/* ---------- cards and panels ---------- */
U.card=function(c,o){o=o||{};return'<button type="button" class="cc'+(o.sel?" sel":"")+(o.x?" x":"")+'"'+(o.id?' data-c="'+o.id+'"':"")+(o.off?" disabled":"")+">"+A.pic(c)+"<b>"+esc(C.nm(c))+"</b></button>"};
U.tri=function(c){return'<div class="tri">'+c.map(function(x){return U.card(x,{off:1})}).join("")+"</div>"};
U.who=function(g,p,h,s){return'<div class="wh">'+U.head(g,p)+"<div><h3>"+h+"</h3>"+(s?"<p>"+s+"</p>":"")+"</div></div>"};
/* the last few questions, newest at the bottom; everybody can see these */
U.hist=function(g,n){var L=g.sug.slice(-(n||12)),room=Math.max(0,n||12);if(!L.length)return'<div class="hi"></div>';return'<div class="hi" data-n="'+room+'"><h4>Asked so far</h4>'+L.map(function(x){return"<div>"+U.head(g,x.by)+"<b>:</b>"+A.head(+x.c[0].slice(1))+'<i class="wp">'+A.weapon(+x.c[1].slice(1))+"</i><span>"+esc(C.nm(x.c[2]))+"</span><em>"+(x.q!=null?"shown by "+U.head(g,x.q):x.card===null&&x.q===null&&g.ph==="show"&&x===g.sug[g.sug.length-1]?"…":"nobody")+"</em></div>"}).join("")+"</div>"};
/* drop the oldest lines that don't fit */
U.fitHist=function(){[].forEach.call(d.querySelectorAll("#panel .hi"),function(h){var L=[].slice.call(h.children);if(!L.length)return;var i=1;while(L.length-i>0&&h.scrollHeight>h.clientHeight+1){L[i++].remove()}if(L.length-i<1||h.clientHeight<30)h.innerHTML=""})};
/* the notebook: who has what, as far as this player can know */
U.book=function(g,p,H,W0){var K1=C.know(g,p,g.o.note==="full"?1:0),n=g.n,ord=[p];for(var i=1;i<n;i++)ord.push((p+i)%n);var one=W0<620,rows=one?21+3:10,nr=Math.max(16,Math.min(one?30:46,(H-(one?20:8))/rows)),cw=one?Math.min(38,(W0-20)*.6/n):Math.min(34,(W0/3-20)*.56/n);
 var T3=[["Suspects",0,6],["Weapons",6,12],["Rooms",12,21]].map(function(R){return'<table><colgroup><col>'+ord.map(function(){return'<col style="width:'+cw.toFixed(1)+'px">'}).join("")+"</colgroup><tr><th>"+R[0]+"</th>"+ord.map(function(q){return"<th>"+(q===p?"You":U.head(g,q))+"</th>"}).join("")+"</tr>"+C.CARDS.slice(R[1],R[2]).map(function(c){var k=K1[c],e=k[K1.env],nm=C.nm(c);return'<tr class="'+(e===1?"c":e===0?"x":"")+'"><td>'+esc(nm)+"</td>"+ord.map(function(q){return'<td class="'+(k[q]===1?"y":k[q]===0?"n":"")+(q===p?" own":"")+'">'+(k[q]===1?"✓":k[q]===0?"·":"")+"</td>"}).join("")+"</tr>"}).join("")+"</table>"});
 return'<div class="nb" style="--nc:'+(one?1:3)+";--hw:"+Math.min(nr*.78,cw-1).toFixed(1)+"px;--nr:"+nr.toFixed(1)+"px;--nf:"+Math.max(11.500,Math.min(17,nr*.5,((one?W0:(W0-20)/3)-cw*n-14)/8.600)).toFixed(1)+'px">'+T3.join("")+"</div>"};
/* ---------- playing a move back ---------- */
var sfx=function(k,a){try{W.CLSFX&&W.CLSFX(k,a)}catch(e){}};
function wait(ms){ms*=U.fast;return new Promise(function(r){if(ms<8)return r();U.wake=r;setTimeout(r,ms)})}
var V={p:0,h:"",s:"",tri:null,an:[]};
function panel(g){var P=$("panel");P.__h=null;P.innerHTML='<div class="sd">'+U.who(g,V.p,V.h,V.s)+(V.tri?U.tri(V.tri):"")+(V.an.length?'<div class="an">'+V.an.map(function(x){return'<div class="'+(x[2]?"y":"")+'">'+(x[0]>=0?U.head(g,x[0]):"")+"<span>"+esc(x[1])+"</span></div>"}).join("")+"</div>":"")+(V.tri&&!B.land?"":U.hist({sug:g.sug.slice(0,V.tri?-1:undefined),P:g.P,n:g.n,ph:g.ph}))+"</div>";U.fitHist()}
function fly(a,b){var x=d.querySelector('#opps [data-p="'+a+'"] .hd'),y=d.querySelector('#opps [data-p="'+b+'"] .hd');if(!x||!y)return;var p=x.getBoundingClientRect(),q=y.getBoundingClientRect();if(!p.width||!q.width)return;var e=d.createElement("div");e.className="clC";e.style.left=p.left+"px";e.style.top=p.top-14+"px";d.body.appendChild(e);e.offsetWidth;e.style.transform="translate("+((q.left-p.left)/2)+"px,-70px) rotate(8deg)";setTimeout(function(){e.style.transform="translate("+(q.left-p.left)+"px,0) rotate(0)"},420);setTimeout(function(){e.remove()},1250)}
async function step(g,e){var N=function(p){return g.P[p].name},you=function(p){return N(p)==="You"},nm=e.p!=null?N(e.p):"";
 switch(e.k){
 case"roll":V={p:e.p,h:esc(you(e.p)?"You roll":nm+" rolls"),s:"",tri:null,an:[]};panel(g);U.dice(e.d,1);sfx("dice");await wait(1000);break;
 case"walk":{V={p:e.p,h:esc(you(e.p)?"You walk":nm+" walks"),s:"",tri:null,an:[]};panel(g);var s=g.P[e.p].s,el=T.el[s],ms=e.path.length>9?85:120;for(var i=0;i<e.path.length;i++){T.at[s]={x:e.path[i][0],y:e.path[i][1]};put(ms*U.fast);if(el){el.classList.remove("hop");void el.offsetWidth;el.classList.add("hop")}sfx("step",i);await wait(ms)}await wait(160);U.dice([]);break}
 case"passage":V={p:e.p,h:esc(you(e.p)?"You slip away":nm+" slips away"),s:"through the secret passage",tri:null,an:[]};panel(g);{var z=T.el[g.P[e.p].s];if(z)z.classList.add("gone");sfx("pass");await wait(650);T.at[g.P[e.p].s]={r:e.r};put(0);await wait(120);if(z)z.classList.remove("gone");await wait(300)}break;
 case"enter":T.at[g.P[e.p].s]={r:e.r};put(260);sfx("door");await wait(420);break;
 case"peek":pop(e.r,"A hidden card!");sfx("card");await wait(700);break;
 case"sug":V={p:e.p,h:esc(you(e.p)?"You ask...":nm+" asks..."),s:"",tri:["s"+e.s,"w"+e.w,"r"+e.r],an:[]};panel(g);T.wp[e.w]=e.r;put(400);sfx("ask");await wait(950);break;
 case"call":T.at[e.s]={r:e.r};put(550);sfx("pass");await wait(500);break;
 case"no":V.an.push([e.p,you(e.p)?"You can't show anything":N(e.p)+" can't show anything"]);panel(g);sfx("no");await wait(620);break;
 case"card":V.an.push([e.p,(you(e.p)?"You show ":N(e.p)+" shows ")+(you(e.to)?"you":N(e.to))+" a card",1]);panel(g);fly(e.p,e.to);sfx("card");await wait(1250);break;
 case"none":V.an.push([-1,"Nobody can show a card!",1]);panel(g);sfx("none");await wait(1500);break;
 case"acc":V={p:e.p,h:esc(you(e.p)?"You solve the case...":nm+" solves the case..."),s:"",tri:e.c,an:[]};panel(g);sfx("drum");await wait(1900);V.an.push([-1,e.ok?"Case closed!":"Wrong! "+(you(e.p)?"You are":nm+" is")+" off the case.",e.ok]);panel(g);sfx(e.ok?"win":"wrong");await wait(e.ok?1100:2100);break}}
/* bring the picture up to date; true while a move is still being played back */
U.sync=function(g,o){o=o||{};var fresh=T.g&&T.g.id===g.id;if(!fresh||o.jump||o.skip||d.hidden||g.en<T.n){T.n=g.en;U.q=[];if(!U.busy||!fresh){snap(g)}return fresh?U.busy:false}
 if(g.en>T.n){var gap=g.en-T.n;T.n=g.en;U.q=U.q||[];if(gap>1)U.q.push({g:g,ev:[],snap:1});U.q.push({g:C.clone(g),ev:g.ev});if(!U.busy)run();return U.busy}if(!U.busy)snap(g);return U.busy};
async function run(){U.busy=true;U.fast=1;var last=null;while(U.q.length){var q=U.q.shift();last=q.g;T.g=q.g;if(q.snap){snap(q.g);continue}for(var i=0;i<q.ev.length;i++){if(U.q.length>2)U.fast=.3;await step(q.g,q.ev[i])}}U.busy=false;U.fast=1;if(U.done)U.done()}
U.hurry=function(){if(U.busy&&U.fast>.2){U.fast=.15;if(U.wake)U.wake();return true}return false};
/* ---------- rooms to pick ---------- */
U.rooms=function(R,n,cb){U.unrooms();var t=$("maT");Object.keys(R).forEach(function(r){var b=C.RM[r][1],e=d.createElement("button"),now=R[r].d<=n;e.type="button";e.className="clR"+(now?" now":"");e.dataset.act="m:"+r;e.setAttribute("aria-label",C.nm("r"+r)+(now?", go in now":", walk toward it"));e.style.cssText="left:"+b[0]*B.c+"px;top:"+b[1]*B.c+"px;width:"+b[2]*B.c+"px;height:"+b[3]*B.c+"px";e.innerHTML="<span>"+(now?"Go in":Math.max(1,R[r].d-n)+(R[r].d-n===1?" step short":" steps short"))+"</span>";e.onclick=function(){cb("m:"+r)};t.appendChild(e)})};
U.unrooms=function(){[].forEach.call(d.querySelectorAll(".clR"),function(e){e.remove()})};
/* ---------- players along the bottom ---------- */
U.strip=function(g,d0){var box=$("opps"),n=g.n;box.style.setProperty("--pn",n);box.style.setProperty("--pp",n>4?3:n>3?2:n);var h=g.P.map(function(P,p){return'<button class="clL'+(g.ph!=="over"&&g.cur===p?" turn":"")+(P.out?" out":"")+'" data-p="'+p+'" style="--pc:'+U.col(g,p)+'">'+U.head(g,p)+'<span class="in"><span class="nm" data-gnuid="'+esc(P.bot?"":P.id||"")+'">'+(U.dot?U.dot(P):"")+esc(n>3?P.name.replace(/ team$/,""):P.name)+(P.bot&&n<5?" 🤖":"")+(P.coach?" 🎓":"")+'</span><span class="sb">'+(P.out?"off the case":n>4?P.hand.length+" cards":C.S[P.s][0])+"</span></span></button>"}).join("");if(box.__h!==h){box.__h=h;box.innerHTML=h;[].forEach.call(box.querySelectorAll("[data-p]"),function(b){b.onclick=function(){U.info&&U.info(+b.dataset.p)}})}};
W.CLU=U})(window);
