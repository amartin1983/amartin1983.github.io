/* River City screens (Dec 26, 2026). Draws the board, plays each move back, and builds the deeds, property and trade screens. */
(function(W){"use strict";
var d=document,$=function(i){return d.getElementById(i)},A=W.RCA,C=W.RC,K=A.K,B=C.B,U={busy:false,fast:1},M=C.money,esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var HX={Red:"#ff5a5f",Blue:"#3aa0ff",Green:"#5fcf5a",Yellow:"#ffd23f",Orange:"#ff9f1c",Purple:"#b57bff",Pink:"#ff86b0",Teal:"#2ed0c4"};
U.col=function(g,p){var m=/^(\w+) team$/.exec(g.P[p].name);return m&&HX[m[1]]||C.TC[g.P[p].s]};
U.head=function(g,p){return A.head(g.P[p].s,U.col(g,p))};
/* ---------- where everything goes ---------- */
var O={w:0,h:0},N=1200,CO=160,CW=(N-2*CO)/9,NX=N,CWX=CW;/* NX, CWX: a phone on its side gets a wider board, so names and prices fit */
/* room taken by the camera and the round corners. The phone reports the same on both sides, but only the camera's side needs all of it */
U.ins=function(){if(U.testIns)return U.testIns;var e=d.createElement("div");e.style.cssText="position:fixed;visibility:hidden;padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px)";d.body.appendChild(e);var c=getComputedStyle(e),l=parseFloat(c.paddingLeft)||0,r=parseFloat(c.paddingRight)||0;e.remove();var o=W.orientation;if(l>30&&r>30){if(o===90)r=14;else if(o===-90||o===270)l=14}return[l,r]};
W.addEventListener("orientationchange",function(){setTimeout(function(){W.dispatchEvent(new Event("resize"))},350)});
/* sideways: the board takes the whole height, and everything else stacks in one column on the right */
function pcols(n){return n<=3?n:n===4?2:3}
function geo(w,h){var land=O.ld,b,bw;if(land&&h<480){var I=U.ins(),pl=Math.max(8,I[0]),pr=Math.max(8,I[1]),av=w-pl-pr-300-22;b=Math.min(h-6,av);bw=Math.max(b,Math.min(av,b*1.5));var c1=Math.min(420,w-pl-pr-bw-22),n1=T.n0||4,o1=Math.ceil(n1/pcols(n1))*(h<366?47:54)+4,l1=pl+(w-pl-pr-bw-c1-22)/2+4;O=Object.assign(O,{w:w,h:h,land:true,b:b,bx:l1,by:(h-b)/2,cw:c1,px:l1+bw+14,py:50+o1+6,pw:c1,ph:h-50-o1-14})}
 else if(land){var cm=Math.max(300,Math.min(400,w*.36));b=Math.min(h-6,w-cm-26);var cw=Math.min(w-b-26,Math.max(cm,b*.86)),l=Math.max(4,(w-b-cw-22)/2),n=T.n0||4,oh=Math.ceil(n/pcols(n))*54+4;O=Object.assign(O,{w:w,h:h,land:true,b:b,bx:l,by:(h-b)/2,cw:cw,px:l+b+14,py:50+oh+6,pw:cw,ph:h-50-oh-14})}
 else{b=Math.min(w-8,Math.max(h*.62,h-240));O=Object.assign(O,{w:w,h:h,land:false,b:b,bx:(w-b)/2,by:4,px:10,py:b+12,pw:w-20,ph:h-b-18})}
 if(!bw)bw=b;O.bw=bw;NX=N*bw/b;CWX=(NX-2*CO)/9;O.nm=land&&h<480&&CWX*b/N>=33;O.u=O.b/N;/* big tablets show the page zoomed, so ask for the real size on the glass */var zr=$("maS").getBoundingClientRect().width/w||1;O.big=O.b*Math.max(1,zr)>=470;O.k=Math.max(.84,O.land?Math.min(2.1,O.pw/400,O.ph/372):Math.min(1.6,O.pw/365,O.ph/275));var s=$("game").style,v={bx:O.bx,by:O.by,bw:O.bw,bh:O.b,px:O.px,py:O.py,pw:O.pw,ph:O.ph,sw:w,sh:h,ts:O.b*(O.land?.088:.094),dz:Math.min(O.b*.12,120)};for(var i in v)s.setProperty("--"+i,v[i].toFixed(2)+"px");s.setProperty("--k",O.k.toFixed(3))}
/* everything in the side panel has to fit, buttons included: first a shorter deed, then smaller words */
U.fit=function(){var P=$("panel"),s=P.querySelector(".sd");P.classList.remove("cmp");P.style.removeProperty("--k");if(!s)return;var k=O.k,of=function(){return s.scrollHeight>s.clientHeight+1||[].some.call(s.children,function(e){return e.getBoundingClientRect().bottom>P.getBoundingClientRect().bottom+1})};if(!of())return;if(s.querySelector(".dd")&&k<1.1)P.classList.add("cmp");while(of()&&k>.62){k-=.04;P.style.setProperty("--k",k.toFixed(2));if(k<1&&s.querySelector(".dd"))P.classList.add("cmp")}};
U.geo=function(){return O};
/* a space: x, y, w, h and which side it's on (0 bottom, 1 left, 2 top, 3 right) */
function sp(i){var s=Math.floor(i/10),j=i%10,q=CO+(9-j)*CW;if(!j)return{s:s,c:1,x:s===0||s===3?NX-CO:0,y:s<2?N-CO:0,w:CO,h:CO};return s===0?{s:0,x:CO+(9-j)*CWX,y:N-CO,w:CWX,h:CO}:s===1?{s:1,x:0,y:q,w:CO,h:CW}:s===2?{s:2,x:CO+(j-1)*CWX,y:0,w:CWX,h:CO}:{s:3,x:NX-CO,y:CO+(j-1)*CW,w:CO,h:CW}}
var BD=34;
/* the colored band along the inside edge, and the owner strip along the outside edge */
function inb(q,z){z=z||BD;return q.s===0?[q.x,q.y,q.w,z]:q.s===1?[q.x+q.w-z,q.y,z,q.h]:q.s===2?[q.x,q.y+q.h-z,q.w,z]:[q.x,q.y,z,q.h]}
function outb(q,z){return q.s===0?[q.x,q.y+q.h-z,q.w,z]:q.s===1?[q.x,q.y,z,q.h]:q.s===2?[q.x,q.y,q.w,z]:[q.x+q.w-z,q.y,z,q.h]}
function rc(a,f,w,x){return'<rect x="'+a[0].toFixed(1)+'" y="'+a[1].toFixed(1)+'" width="'+a[2].toFixed(1)+'" height="'+a[3].toFixed(1)+'" fill="'+f+'"'+(w?' stroke="'+K+'" stroke-width="'+w+'"':"")+(x||"")+"/>"}
function txt(x,y,s,f,h,a){return'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" font-family="'+(a||"Nunito,system-ui,sans-serif")+'" font-weight="'+(a?400:900)+'" font-size="'+s+'" fill="'+f+'">'+h+"</text>"}
var CP="Caprasimo,Georgia,serif";
function corner(i,q){var s="",x=q.x,y=q.y,t2=function(a,b,yy,f){return txt(x+80,y+yy,f||27,K,a,CP)+(b?txt(x+80,y+yy+(f||27),f||27,K,b,CP):"")};
 if(i===0)s=rc([x,y,160,160],"#bff0c9",6)+txt(x+80,y+42,34,K,"Payday",CP)+txt(x+80,y+92,46,"#1d8a4a","$200",CP)+A.p("M"+(x+128)+" "+(y+126)+" H"+(x+44)+" V"+(y+110)+" L"+(x+16)+" "+(y+130)+" L"+(x+44)+" "+(y+150)+" V"+(y+136)+" H"+(x+128)+"Z","#e5484d",5);
 if(i===10){s=rc([x,y,160,160],"#ffe3b0",6)+rc([x+46,y,114,114],"#ff9331",6);for(var j=0;j<4;j++)s+=A.ln("M"+(x+66+j*25)+" "+(y+8)+" V"+(y+106),K,7);s+=txt(x+103,y+72,31,"#fff","JAIL",CP).replace("<text",'<text stroke="'+K+'" stroke-width="9" paint-order="stroke"')+txt(x+90,y+145,22,K,"Just visiting")}
 if(i===20)s=rc([x,y,160,160],"#c5dcff",6)+'<svg x="'+(x+25)+'" y="'+(y+42)+'" width="110" height="80" viewBox="0 20 100 66">'+A.p("M8 62 L18 42 H70 L84 62 L96 66 V80 H4 V66Z","#e5484d",4)+A.p("M24 47 H42 V60 H17Z M48 47 H66 L76 60 H48Z","#dff6ff",3)+A.c(26,80,9,K,0)+A.c(74,80,9,K,0)+"</svg>"+t2("Free","",34,30)+txt(x+80,y+149,30,K,"Parking",CP);
 if(i===30)s=rc([x,y,160,160],"#ffc9c2",6)+t2("Go to jail","",36,30)+'<svg x="'+(x+28)+'" y="'+(y+46)+'" width="104" height="104" viewBox="0 0 100 100">'+A.p("M12 80 Q12 56 50 56 Q88 56 88 80 V100 H12Z","#2f5fc4",4)+A.c(50,46,24,"#ffd9b0",4)+A.p("M18 36 Q22 8 50 8 Q78 8 82 36 Q50 24 18 36Z","#2f5fc4",4)+A.c(50,20,6,A.G,3)+A.c(42,46,3.500,K,0)+A.c(58,46,3.500,K,0)+A.ln("M42 58 H58",K,4)+A.p("M44 74 L50 68 L56 74 L50 82Z",A.G,3)+"</svg>";
 return s}
/* phone on its side: every name and price upright, as big as the space allows */
var MC=null;function wide(s){if(!MC)MC=d.createElement("canvas").getContext("2d");MC.font="800 100px Nunito,system-ui,sans-serif";return MC.measureText(s).width/100}
function label(i,q){var b=B[i],bd=b.g!=null?BD:0,x=q.x+(q.s===3?bd:0),y=q.y+(q.s===0?bd:0),w=q.w-(q.s%2?bd:0),h=q.h-(q.s%2?0:bd),s="",c=x+w/2;
 if(b.t==="luck"||b.t==="mail"){var z=Math.min(w,h)*.92;return'<svg x="'+(c-z/2).toFixed(1)+'" y="'+(y+h/2-z*.44).toFixed(1)+'" width="'+z.toFixed(1)+'" height="'+(z*.885).toFixed(1)+'" viewBox="-2 -10 104 92">'+A.place(i)+"</svg>"}
 var W0=b.n.split(" "),best=null,ic=b.g==null&&q.s%2===0?52:0,H=h-ic-8,k;for(k=1;k<=W0.length;k++){var a=W0.slice(0,k).join(" "),r=W0.slice(k).join(" "),L=r?[a,r]:[a],f=Math.min(36,(w-9)/Math.max.apply(null,L.map(wide)),H/(L.length*.98+.98));if(!best||f>best.f+.4)best={f:f,L:L}}
 var f=best.f,pf=Math.min(33,Math.max(f,28)),tot=best.L.length*f*.98+pf*.98,y0=y+ic+(h-ic-tot)/2;if(ic)s+='<svg x="'+(c-30)+'" y="'+(y+7)+'" width="60" height="53" viewBox="-2 -10 104 92">'+A.place(i)+"</svg>";
 best.L.forEach(function(t,k){s+=txt(c,y0+f*(.8+k*.98),f.toFixed(1),K,esc(t))});return s+txt(c,y0+best.L.length*f*.98+pf*.8,pf.toFixed(1),"#b3262b","$"+(b.c||b.a))}
function board(){var big=O.big,s="",i,q,c;s+='<rect x="-10" y="-10" width="'+(NX+20).toFixed(1)+'" height="1220" rx="22" fill="'+K+'"/>';
 s+='<svg x="'+CO+'" y="'+CO+'" width="'+(NX-320).toFixed(1)+'" height="880" viewBox="0 0 880 880" preserveAspectRatio="xMidYMid slice">'+A.middle()+"</svg>"+rc([CO,CO,NX-320,880],"none",7);
 for(i=0;i<40;i++){q=sp(i);if(q.c){s+=corner(i,q);continue}var b=B[i],ic=big?(b.g!=null?60:68):92,ce=[q.x+q.w/2,q.y+q.h/2],off=big?(b.g!=null?25:12):(b.g!=null?8:0),dx=[0,-1,0,1][q.s],dy=[1,0,-1,0][q.s];
  s+=rc([q.x,q.y,q.w,q.h],b.g!=null?"#fff8ea":{t:"#fff3cf",u:"#e3f3ff",luck:"#fff0b8",mail:"#dcebff",tax:"#ece6f7"}[b.t],5);if(b.g!=null)s+=rc(inb(q),C.GR[b.g][0],5);if(O.nm){s+=label(i,q);continue}
  c=[ce[0]+dx*off,ce[1]+dy*off];s+='<svg x="'+(c[0]-ic/2).toFixed(1)+'" y="'+(c[1]-ic*.44).toFixed(1)+'" width="'+ic+'" height="'+(ic*.885).toFixed(1)+'" viewBox="-2 -10 104 92">'+A.place(i)+"</svg>";
  if(big){var R="rotate("+[0,90,180,270][q.s]+" "+ce[0].toFixed(1)+" "+ce[1].toFixed(1)+")",w=b.n.split(" "),n1=w.length>1&&b.n.length>8?[w.slice(0,-1).join(" "),w[w.length-1]]:[b.n],y0=ce[1]-80,hh=160,top=b.g!=null?BD+18:20,fz=Math.min(21.5,q.w?((q.s%2?q.h:q.w)-15)/Math.max.apply(null,n1.map(wide)):17);
   s+='<g transform="'+R+'">'+n1.map(function(x,k){return txt(ce[0],y0+top+fz*.12+k*fz*.95,fz.toFixed(1),K,esc(x))}).join("")+(b.c||b.a?txt(ce[0],y0+hh-7,21,K,"$"+(b.c||b.a)):"")+"</g>"}}
 return'<svg class="bd" viewBox="-10 -10 '+(NX+20).toFixed(1)+' 1220">'+s+"</svg>"}
/* what changes: owners, buildings, mortgages, the space being talked about */
function over(g){var e=$("rcO");if(!e)return;var s="",i,q,o;for(i=0;i<40;i++){o=g.own[i];if(!B[i].c)continue;q=sp(i);if(o>=0){if(g.m[i])s+=rc([q.x,q.y,q.w,q.h],O.nm?"rgba(27,36,64,.36)":"rgba(27,36,64,.62)");var st=O.big||O.nm,sz=O.nm?20:14;s+=rc(outb(q,st?0:22),U.col(g,o),st?0:4);if(st){var ib=inb(q,sz),f=[[0,-sz],[sz,0],[0,sz],[-sz,0]][q.s];s+=rc([ib[0]+f[0],ib[1]+f[1],ib[2],ib[3]],U.col(g,o),4)}}
  if(g.h[i]){var b=inb(q),cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,z=O.big?1:1.150;if(g.h[i]===5)s+=A.ht(cx,cy+2,z);else for(var k=0;k<g.h[i];k++){var t=(k-(g.h[i]-1)/2)*22;s+=q.s%2?A.hs(cx,cy+t,z):A.hs(cx+t,cy,z)}}}
 var l=g.last&&g.ph!=="over"?g.last.i:-1;if(g.ph==="auc"&&g.auc)l=g.auc.i;if(U.sel!=null)l=U.sel;if(l>=0){q=sp(l);s+='<rect class="rcL" x="'+q.x+'" y="'+q.y+'" width="'+q.w+'" height="'+q.h+'" fill="none" stroke="#fff" stroke-width="13"/>'}
 e.innerHTML=s}
U.mark=function(g){over(g||T.g)};
U.board=function(g){var ld=innerWidth>innerHeight*1.1,n=g?g.n:T.n0;if(ld!==O.ld||n!==T.n0){O.ld=ld;T.n0=n;O.w=0;$("game").classList.toggle("ld",ld)}var s=$("maS"),w=s.clientWidth,h=s.clientHeight;if(!w||!h)return;var ik=ld&&h<480?U.ins().join():"";if(O.w!==w||O.h!==h||O.ik!==ik||!$("table").firstChild){O.ik=ik;geo(w,h);$("table").innerHTML=board()+'<svg id="rcO" viewBox="-10 -10 '+(NX+20).toFixed(1)+' 1220"></svg>';T.key="";$("game").classList.toggle("sht",O.ld&&h<480);$("game").classList.toggle("sht2",O.ld&&h<366);if(T.g){tokens(T.g);over(T.g)}}};
/* ---------- pieces ---------- */
var T={g:null,key:"",at:[],el:[]};
function tokens(g){var k=g.id+"|"+O.w+"|"+O.h;if(T.key===k)return;T.key=k;var t=$("maT");t.innerHTML=g.P.map(function(P,i){return'<div class="rcP" data-p="'+i+'" style="--pc:'+U.col(g,i)+'"><i></i>'+A.token(P.s)+"</div>"}).join("")+'<div id="rcD"></div>';T.el=[].slice.call(t.querySelectorAll(".rcP"));put(0,g)}
function put(ms,g){g=g||T.g;var by={};T.at.forEach(function(a,p){if(g.P[p]&&!g.P[p].gone)(by[a.i+(a.j?"j":"")]=by[a.i+(a.j?"j":"")]||[]).push(p)});
 T.at.forEach(function(a,p){var e=T.el[p];if(!e)return;var q=sp(a.i),L=by[a.i+(a.j?"j":"")]||[p],n=L.length,k=L.indexOf(p),x=q.x+q.w/2,y=q.y+q.h/2;if(a.i===10){if(a.j){x=q.x+103;y=q.y+57}else{x=q.x+26;y=q.y+90}}
  if(n>1){var r=a.i===10&&!a.j?0:n>3?40:30,d0=n>3?36:26,o=[[-1,-1],[1,1],[1,-1],[-1,1],[0,-1.900],[0,1.900]][k];if(a.i===10&&!a.j){x+=k>1?26+k*18:0;y+=k>1?44:(k?34:-34)}else{x+=o[0]*r*.8;y+=o[1]*d0*.8}}
  x=(x+10)/(NX+20)*O.bw;y=(y+10)/1220*O.b;e.style.setProperty("--d",(ms==null?300:ms)/1000+"s");e.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px) scale("+(n>3?.72:n>1?.86:1)+")";e.style.zIndex=Math.round(y)+(k||0)})}
function snap(g){T.g=g;T.at=g.P.map(function(P){return{i:P.pos,j:P.jail>0}});U.cash=g.P.map(function(P){return P.cash});g.P.forEach(function(P,i){if(T.el[i])T.el[i].style.display=P.out?"none":""});tokens(g);put(250);over(g);var D=$("rcD");if(D&&g.ph!=="buy"&&!(g.ph==="go"&&g.dbl)&&g.ph!=="end")D.innerHTML="";mark(g)}
function mark(g){var cur=g.ph==="over"?-1:g.cur;T.el.forEach(function(e,i){e.classList.toggle("on",i===cur&&!U.busy);if(g.P[i]&&g.P[i].out)e.style.display="none"})}
function die(n,t){var P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[n],s="";for(var i=1;i<10;i++)s+=P.indexOf(i)>=0?"<i></i>":"<u></u>";return'<div class="cdie'+(t?" t":"")+'">'+s+"</div>"}
U.dice=function(a,t){var D=$("rcD");if(D)D.innerHTML=(a||[]).map(function(n){return die(n,t)}).join("")};
/* money flying up over a player on the bottom row */
function pop(p,x,bad){var e=d.querySelector('#opps [data-p="'+p+'"]');if(!e)return;var r=e.getBoundingClientRect();if(!r.width)return;var o=d.createElement("div");o.className="rcM"+(bad?" b":"");o.textContent=x;o.style.left=r.left+r.width/2+"px";o.style.top=(O.ld?r.bottom+30:r.top-4)+"px";d.body.appendChild(o);setTimeout(function(){o.remove()},1300)}
function cash(p,n){if(p<0||!U.cash)return;U.cash[p]+=n;var e=d.querySelector('#opps [data-p="'+p+'"] .csh');if(e){e.textContent=M(U.cash[p]);e.classList.remove("ch");void e.offsetWidth;e.classList.add("ch")}pop(p,(n>0?"+":"")+M(n).replace("-","−"),n<0)}
U.conf=function(n){if(W.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;var s=$("maS"),h="",c=Object.values(HX);for(var i=0;i<(n||46);i++)h+='<i class="conf" style="left:'+(5+Math.random()*90)+"%;top:-20px;background:"+c[i%8]+";--x:"+(Math.random()*240-120).toFixed(0)+"px;--y:"+(O.h*(.6+Math.random()*.5)).toFixed(0)+"px;animation-delay:"+(Math.random()*.6).toFixed(2)+'s"></i>';var b=d.createElement("div");b.innerHTML=h;s.appendChild(b);setTimeout(function(){b.remove()},2600)};
/* ---------- deeds ---------- */
var GC=function(i){return B[i].g!=null?C.GR[B[i].g][0]:B[i].t==="t"?"#3b4668":"#7a8bb5"};U.gc=GC;/* dark words on the two pale colors, light blue and yellow */var GT=function(i){return B[i].g===1||B[i].g===5?";--gt:#1b2440;--gs:none":""};
/* the whole deed: picture, name, every rent */
U.deed=function(g,i,x){var q=B[i],o=g.own[i],rows=[],now=-1,fl=C.full(g,i);
 if(q.t==="s"){rows=[["Rent",q.r[0]],["With the full set",q.r[0]*2],["1 house",q.r[1]],["2 houses",q.r[2]],["3 houses",q.r[3]]].concat(g.o.len==="quick"?[]:[["4 houses",q.r[4]]]).concat([["Hotel",q.r[5]]]);if(o>=0)now=g.h[i]===5?rows.length-1:g.h[i]?g.h[i]+1:fl?1:0}
 else if(q.t==="t"){rows=[["1 ride",25],["2 rides",50],["3 rides",100],["All 4 rides",200]];if(o>=0)now=C.fam(i).filter(function(j){return g.own[j]===o}).length-1}else{rows=[["1 utility","4 x roll"],["Both","10 x roll"]];if(o>=0)now=fl?1:0}if(g.m[i])now=-1;
 return'<div class="dd'+(g.m[i]?" mo":"")+'" style="--gc:'+GC(i)+GT(i)+'"><div class="dh"><b>'+esc(q.n)+"</b><span>"+M(q.c)+"</span></div>"+'<div class="db"><div class="dp">'+A.pic(i,q.g)+(o>=0?'<em style="--pc:'+U.col(g,o)+'">'+U.head(g,o)+esc(g.P[o].name)+"</em>":'<em class="f">For sale</em>')+(g.h[i]?'<s>'+(g.h[i]===5?"Hotel":g.h[i]+(g.h[i]>1?" houses":" house"))+"</s>":"")+(g.m[i]?"<s>Mortgaged</s>":"")+"</div><table>"+rows.map(function(r,k){return'<tr class="'+(k===now?"n":"")+'"><td>'+r[0]+"</td><td>"+(typeof r[1]==="number"?M(r[1]):r[1])+"</td></tr>"}).join("")+(q.t==="s"?'<tr class="l"><td>A house costs</td><td>'+M(C.hc(i))+"</td></tr>":"")+"</table></div>"+(x||"")+"</div>"};
/* a small deed, for lists and trades */
U.mini=function(g,i,o){o=o||{};var q=B[i],h=g.h[i];return'<button type="button" class="pt'+(o.sel?" sel":"")+(g.m[i]?" mo":"")+(o.off?" off":"")+'" data-i="'+i+'" style="--gc:'+GC(i)+GT(i)+'"'+(o.dis?" disabled":"")+'><span class="b'+(o.pr?" p":"")+'">'+(o.pr?"<q>"+M(q.c)+"</q>":h===5?"<u></u>":h?"<i></i>".repeat(h):"")+"</span>"+A.icon(i)+"<b>"+esc(q.n)+"</b>"+(g.m[i]?"<em>Mortgaged</em>":"")+"</button>"};
U.who=function(g,p,h,s){return'<div class="wh">'+U.head(g,p)+"<div><h3>"+h+"</h3>"+(s?"<p>"+s+"</p>":"")+"</div></div>"};
U.card=function(k,n){return'<div class="lc '+k+'"><b>'+(k==="luck"?"Lucky Break":"City Mail")+"</b>"+A.icon(k==="luck"?7:2)+"<p>"+esc(C.CK[k][n][0])+"</p></div>"};
U.hist=function(g){var L=g.log.slice(-14);return'<div class="hi"><h4>What happened</h4>'+L.map(function(x){return"<div>"+esc(x.t)+"</div>"}).join("")+"</div>"};
U.fitHist=function(){[].forEach.call(d.querySelectorAll("#panel .hi"),function(h){var L=[].slice.call(h.children);if(!L.length)return;var i=1;while(L.length-i>0&&h.scrollHeight>h.clientHeight+1){L[i++].remove()}if(L.length-i<1||h.clientHeight<34)h.innerHTML=""})};
/* ---------- playing a move back ---------- */
var sfx=function(k,a){try{W.RCSFX&&W.RCSFX(k,a)}catch(e){}};
function wait(ms){ms*=U.fast;return new Promise(function(r){if(ms<8)return r();U.wake=r;setTimeout(r,ms)})}
function panel(g,p,h,s,x){var P=$("panel");P.__h=null;P.innerHTML='<div class="sd">'+U.who(g,p,h,s||"")+(x||"")+"</div>";U.fit()}
async function step(g,e){var P=e.p!=null?g.P[e.p]:null,nm=P?P.name:"",yo=nm==="You",v=function(a,b){return esc(nm+" "+(yo?a:b))},to=e.to>=0?(g.P[e.to].name==="You"?"you":esc(g.P[e.to].name)):"the bank";
 switch(e.k){
 case"roll":panel(g,e.p,v("roll","rolls"));U.dice(e.d,1);sfx("dice");await wait(950);panel(g,e.p,v("rolled","rolled")+" "+(e.d[0]+e.d[1]),e.d[0]===e.d[1]?"Doubles!":"");break;
 case"walk":{var ms=e.path.length>9?120:165;for(var i=0;i<e.path.length;i++){T.at[e.p]={i:e.path[i]};put(ms*U.fast);var el=T.el[e.p];if(el){el.classList.remove("hop");void el.offsetWidth;el.classList.add("hop")}sfx("step",i);await wait(ms)}await wait(180);break}
 case"land":panel(g,e.p,(yo?"You're":esc(nm)+" is")+" on "+esc(B[e.i].n),"",B[e.i].c?U.deed(g,e.i):"");await wait(B[e.i].c&&g.own[e.i]<0?250:750);break;
 case"rent":panel(g,e.p,esc(B[e.i].n)+": "+M(e.n)+" rent",(yo?"You owe ":esc(nm)+" owes ")+(e.to>=0?to:"")+".",U.deed(g,e.i));sfx("owe");await wait(e.n>=400?1700:1250);break;
 case"get":cash(e.p,e.n);sfx("cash");await wait(620);break;
 case"pay":cash(e.p,-e.n);if(e.to>=0)cash(e.to,e.n);sfx(e.to>=0&&U.mine&&U.mine(g,e.to)?"cash":e.n>=300?"big":"pay");await wait(e.n>=300?1150:760);break;
 case"buy":cash(e.p,-e.n);over(g);panel(g,e.p,v("buy","buys")+" "+esc(B[e.i].n),"",U.deed(g,e.i));sfx("buy");await wait(1000);break;
 case"card":panel(g,e.p,v("draw","draws")+" a card","",U.card(e.d,e.n));sfx("card");await wait(2900);break;
 case"build":cash(e.p,-C.hc(e.i));over(g);panel(g,e.p,v(e.h===5?"build a hotel":"build a house",e.h===5?"builds a hotel":"builds a house"),"on "+esc(B[e.i].n),U.deed(g,e.i));sfx(e.h===5?"hotel":"build");await wait(g.P[e.p].bot?900:380);break;
 case"sell":case"mort":cash(e.p,e.n);over(g);sfx("cash");await wait(g.P[e.p].bot?700:250);break;
 case"unmort":cash(e.p,-C.lift(e.i));over(g);sfx("buy");await wait(g.P[e.p].bot?700:250);break;
 case"many":{var up=e.op==="b"||e.op==="h",c0=e.n<0;cash(e.p,-e.n);over(g);panel(g,e.p,up?v("build","builds")+(e.h===5?" hotels":e.h?" houses":""):e.op==="u"?v("pay","pays")+" them off":e.op==="m"?v("mortgage","mortgages")+" them":v("sell","sells")+" buildings",(up?"on ":"")+e.X.length>4?e.X.length+" properties":esc(C.names(e.X)),e.X.length>6?"":'<div class="lot"><div class="tl">'+e.X.map(function(i){return U.mini(g,i,{dis:1})}).join("")+"</div></div>");sfx(up?(e.h===5?"hotel":"build"):c0?"cash":"buy");await wait(1000);break}
 case"auc":over(g);panel(g,g.cur,"Auction!",esc(B[e.i].n)+" goes to the highest bidder. The asking price was "+M(B[e.i].c)+".",U.deed(g,e.i));sfx("gavel");await wait(1100);break;
 case"bid":pop(e.p,M(e.n));sfx("bid");await wait(520);break;case"drop":pop(e.p,"Out",1);sfx("no");await wait(420);break;
 case"sold":cash(e.p,-e.n);over(g);panel(g,e.p,"Sold to "+(yo?"you":esc(nm))+" for "+M(e.n),"",U.deed(g,e.i));sfx("gavel");await wait(1400);break;
 case"unsold":panel(g,g.cur,"Nobody wanted it","");await wait(800);break;
 case"cop":panel(g,e.p,"Go to jail!","");sfx("siren");await wait(900);break;case"fast":panel(g,e.p,"Three doubles in a row!","That's speeding.");sfx("siren");await wait(1100);break;
 case"jail":T.at[e.p]={i:10,j:1};put(750);sfx("jail");await wait(1100);break;
 case"stay":panel(g,e.p,"No doubles",v("stay","stays")+" in jail.");await wait(1000);break;
 case"free":T.at[e.p]={i:10};put(350);panel(g,e.p,"Out of jail!","");sfx("free");await wait(600);break;
 case"bust":panel(g,e.p,(yo?"You're":esc(nm)+" is")+" out of money","");if(T.el[e.p])T.el[e.p].style.display="none";sfx("bust");over(g);await wait(1900);break;
 case"fresh":U.cash=g.P.map(function(P){return P.cash});over(g);panel(g,e.p,"A fresh start",v("lose everything, but start over with $500.","loses everything, but starts over with $500."));sfx("bust");await wait(2300);break;
 case"offer":panel(g,e.p,v("offer","offers")+" "+to+" a trade","");sfx("card");await wait(800);break;
 case"deal":{var t=e.t;U.cash=g.P.map(function(P){return P.cash});over(g);panel(g,e.p,"It's a deal!",esc(nm)+" and "+to,U.deal(g,t,1));sfx("deal");if(t.c){pop(t.a,(t.c>0?"−":"+")+M(Math.abs(t.c)),t.c>0);pop(t.b,(t.c>0?"+":"−")+M(Math.abs(t.c)),t.c<0)}await wait(2300);break}
 case"beat":panel(g,e.p,(yo?"You offer ":esc(nm)+" offers ")+M(e.n),"Anybody can beat that price.",U.lot(g,{X:e.X,s:e.to,of:{}}));sfx("gavel");await wait(1300);break;
 case"nodeal":panel(g,e.p,"No deal",e.keep?v("keep","keeps")+" it.":v("turn","turns")+" it down."+(e.more?" "+esc(nm)+" wants "+M(e.more)+" more.":""));sfx("no");await wait(e.more?1900:1000);break}}
/* the printed price, before anybody bargains */
U.ask=function(X){return X.reduce(function(a,i){return a+B[i].c},0)};
/* property for sale: what it is, who is selling, and everybody's price so far */
U.lot=function(g,t){var L=C.alive(g).filter(function(p){return t.of[p]!=null}).sort(function(a,b){return t.of[b]-t.of[a]});return'<div class="lot"><h4>'+U.head(g,t.s)+(g.P[t.s].name==="You"?"You're selling":esc(g.P[t.s].name)+" is selling")+"<span>Asking price "+M(U.ask(t.X))+'</span></h4><div class="tl">'+t.X.map(function(i){return U.mini(g,i,{dis:1,pr:1})}).join("")+"</div>"+(L.length?'<div class="lof">'+L.map(function(p,k){return'<span class="'+(k?"":"mx")+'" style="--pc:'+U.col(g,p)+'">'+U.head(g,p)+M(t.of[p])+"</span>"}).join("")+"</div>":"")+"</div>"};
/* both sides of a trade */
U.deal=function(g,t,done){var one=function(p,X,c,w){return'<div class="ts" style="--pc:'+U.col(g,p)+'"><h4>'+U.head(g,p)+w+"</h4><div class=\"tl\">"+X.map(function(i){return U.mini(g,i,{dis:1,pr:1})}).join("")+(c>0?'<div class="tc">'+M(c)+"</div>":"")+(X.length||c>0?"":'<div class="tn">Nothing</div>')+"</div></div>"},n=function(p){return g.P[p].name==="You"?(done?"You gave":"You give"):esc(g.P[p].name)+(done?" gave":" gives")};return'<div class="tw">'+one(t.a,t.G,t.c,n(t.a))+one(t.b,t.H,-t.c,n(t.b))+"</div>"};
/* bring the picture up to date; true while a move is still being played back */
U.sync=function(g,o){o=o||{};var fresh=T.g&&T.g.id===g.id;if(!fresh||o.jump||o.skip||d.hidden||g.en<T.n){T.n=g.en;U.q=[];if(!U.busy||!fresh){snap(g)}return fresh?U.busy:false}
 if(g.en>T.n){var gap=g.en-T.n;T.n=g.en;U.q=U.q||[];if(gap>1)U.q.push({g:g,ev:[],snap:1});U.q.push({g:C.clone(g),ev:g.ev});if(!U.busy)run();return U.busy}if(!U.busy)snap(g);return U.busy};
async function run(){U.busy=true;U.fast=1;while(U.q.length){var q=U.q.shift();T.g=q.g;if(q.snap){snap(q.g);continue}for(var i=0;i<q.ev.length;i++){if(U.q.length>2)U.fast=.3;await step(q.g,q.ev[i])}}U.busy=false;U.fast=1;if(U.done)U.done()}
U.hurry=function(){if(U.busy&&U.fast>.2){U.fast=.15;if(U.wake)U.wake();return true}return false};
/* ---------- players along the bottom ---------- */
U.strip=function(g){var box=$("opps"),n=g.n;box.style.setProperty("--pn",n);box.style.setProperty("--pp",n>4?3:n>3?2:n);if(O.ld)box.style.setProperty("--pn",pcols(n));var few=O.ld?O.cw/pcols(n)<172:n>4||innerWidth<700,h=g.P.map(function(P,p){var c=U.busy&&U.cash?U.cash[p]:P.cash,F=C.GI.concat([C.ST,C.UT]).map(function(G){var m=G.filter(function(i){return g.own[i]===p}).length;return m&&(!few||m===G.length)?'<i class="'+(m===G.length?"f":"")+'" style="--gc:'+GC(G[0])+GT(G[0])+'">'+(m===G.length?"":m)+"</i>":""}).join("");
 return'<button class="rcS'+(g.ph!=="over"&&g.cur===p?" turn":"")+(P.out?" out":"")+'" data-p="'+p+'" style="--pc:'+U.col(g,p)+'">'+U.head(g,p)+'<span class="in"><span class="nm" data-gnuid="'+esc(P.bot?"":P.id||"")+'">'+(U.dot?U.dot(P):"")+esc(n>3?P.name.replace(/ team$/,""):P.name)+(P.bot&&n<5?" 🤖":"")+(P.coach?" 🎓":"")+'</span><span class="sb"><b class="csh">'+(P.out?"out":M(c))+'</b><span class="fs">'+(few&&!P.out?'<i class="ct">'+C.props(g,p).length+'</i>':'')+F+"</span></span></span></button>"}).join("");if(box.__h!==h){box.__h=h;box.innerHTML=h;[].forEach.call(box.querySelectorAll("[data-p]"),function(b){b.onclick=function(){U.info&&U.info(+b.dataset.p)}})}};
W.RCU=U})(window);
