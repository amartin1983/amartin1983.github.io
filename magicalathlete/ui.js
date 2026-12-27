/* Magical Athlete screens (Dec 26, 2026). Draws the stadium, plays each race back event by event, and asks every question in the middle of the track. */
(function(W){"use strict";
var d=document,$=function(i){return d.getElementById(i)},Z=W.MAA,K=Z.K,U={busy:false,after:null,fast:1},esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var PC=U.PC=["#ff5a5f","#3aa0ff","#ffd23f","#6fd65a","#c77dff","#ff9f1c"];
/* what a racer shouts when its power happens */
var SH={alch:"Poof!",baba:"Trip!",banana:"Slip!",blimp:"Whoosh!",centaur:"Kick!",cheer:"Rah rah!",coach:"Hustle!",copy:"Copied!",dice:"Reroll!",duel:"Duel!",egg:"Crack!",flip:"Swap!",genius:"I know!",gunk:"Goo!",hare:"Zzz",heckler:"Ha ha!",baby:"Mine!",hypno:"Come here!",inch:"Wiggle!",lackey:"Very good!",toad:"Boing!",legs:"Jog!",loser:"Aww!",magic:"Abracadabra!",master:"I predict...",mouth:"Chomp!",party:"Party!",rocket:"Boom!",roman:"Love!",scooch:"Scooch!",sisy:"Oh no!",skip:"My turn!",stick:"Actually...",sucker:"Wait up!",wheel:"Me too!",twin:"Double!"};
/* ---------- the track: spaces 0 to 30 as boxes, for a wide or a tall screen ---------- */
var B={w:0,h:0,c:[],land:true};
function geo(w,h){var land=w>h*1.02,A=land?w:h,C=land?h:w,m=5,pad=m,lane=Math.max(46,Math.min(land?C*.205:C*.185,land?104:82)),end=Math.max(lane,Math.min(lane*1.12,A*.12)),n=15,cw=(A-2*pad-end)/n,c=[],i;
 for(i=0;i<=11;i++)c[i]=[pad+(i+3)*cw,pad,cw,lane];
 var x=A-pad-end,mid=(C-2*pad-2*lane)/2;c[12]=[x,pad,end,lane];c[13]=[x,pad+lane,end,mid];c[14]=[x,pad+lane+mid,end,mid];c[15]=[x,C-pad-lane,end,lane];
 for(i=16;i<=30;i++)c[i]=[x-(i-15)*cw,C-pad-lane,cw,lane];
 if(!land)c=c.map(function(q){return[q[1],A-q[0]-q[2],q[3],q[2]]});
 B={w:w,h:h,c:c,land:land,lane:lane,cw:cw,end:end,pad:pad,t:Math.max(30,Math.min(lane*.92,cw*1.28,84)),t0:Math.max(30,Math.min(lane*.92,cw*1.28,84)),inf:land?[pad+6,pad+lane+4,w-2*pad-end-14,h-2*pad-2*lane-8]:[pad+lane+4,pad+end+4,w-2*pad-2*lane-8,h-2*pad-end-12]}}
function cen(p){var q=B.c[Math.max(0,Math.min(30,p))];return[q[0]+q[2]/2,q[1]+q[3]/2]}
/* the starting pen is the start box plus the three empty spots behind it */
function spot(p,k,n){var q=B.c[p],a,b;if(p===0){var per=n>4?3:n,row=Math.floor(k/per),nr=Math.ceil(n/per),inrow=Math.min(per,n-row*per),st=B.cw*(n>4?1.12:n>3?.92:1.1),back=(k%per)*st+(row?B.cw*.35:0);a=q[0]+q[2]/2;b=q[1]+q[3]/2;if(B.land)return[a-back-(n>3?0:B.cw*.12),b+(nr>1?(row?.27:-.2):.1)*B.lane+B.t*.16];return[a+(nr>1?(row?.24:-.2):0)*B.lane,b+back+B.t*.16]}
 a=q[0]+q[2]/2;b=q[1]+q[3]/2+B.t*.18;if(n>1){var s=Math.min(1,(n-1)*.55),f=k/(n-1)-.5,along=B.cw*.62*s*f,cross=B.lane*(n>2?.42:.26)*(k%2?.5:-.5);if(p>=12&&p<=15){along=B.end*.5*f}if(B.land===(p<13||p>14)){a+=along;b+=cross}else{a+=cross;b+=along}}return[a,b]}
function board(tr){var w=B.w,h=B.h,wild=tr==="wild",sp=W.MA.TRACKS[tr].sp,o=B.pad,L=B.lane,E=B.end,s="",i,q,run=wild?"#7d4fc4":"#e2603f",run2=wild?"#6a3eae":"#d2512f",ln=wild?"#f3dcff":"#fff3df",g1=wild?"#1f7a78":"#69bd52",g2=wild?"#1a6c6c":"#5fb14a",R=Math.min(L*.8,60);
 var rnd=W.MAE.mul(wild?7:3);
 s+='<rect width="'+w+'" height="'+h+'" fill="'+(wild?"#3a2470":"#2d8f86")+'"/>';
 /* seats full of fans behind the track */
 for(i=0;i<(w*h)/2600;i++){var x=rnd()*w,y=rnd()*h;s+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="4.500" fill="'+["#ffd23f","#ff6b9a","#5cc8ff","#fff3df","#8fdc4a","#ff9f43"][Math.floor(rnd()*6)]+'" opacity=".42"/>'}
 /* running surface */
 var pen=B.land?[o,o,w-2*o,h-2*o]:[o,o,w-2*o,h-2*o];
 var q0=12;s+='<path d="'+(B.land?"M"+(o+q0)+" "+o+" H"+(w-o-R)+" Q"+(w-o)+" "+o+" "+(w-o)+" "+(o+R)+" V"+(h-o-R)+" Q"+(w-o)+" "+(h-o)+" "+(w-o-R)+" "+(h-o)+" H"+(o+q0)+" Q"+o+" "+(h-o)+" "+o+" "+(h-o-q0)+" V"+(o+q0)+" Q"+o+" "+o+" "+(o+q0)+" "+o:"M"+o+" "+(h-o-q0)+" V"+(o+R)+" Q"+o+" "+o+" "+(o+R)+" "+o+" H"+(w-o-R)+" Q"+(w-o)+" "+o+" "+(w-o)+" "+(o+R)+" V"+(h-o-q0)+" Q"+(w-o)+" "+(h-o)+" "+(w-o-q0)+" "+(h-o)+" H"+(o+q0)+" Q"+o+" "+(h-o)+" "+o+" "+(h-o-q0))+'Z" fill="'+run+'" stroke="'+K+'" stroke-width="4"/>';
 /* infield: from the inner edge of the track to the open end */
 var f=B.land?[-20,o+L,w-o-E+20,h-2*o-2*L]:[o+L,o+E,w-2*o-2*L,h],r2=Math.min(R*.8,44);
 s+='<clipPath id="maI"><rect x="'+f[0]+'" y="'+f[1]+'" width="'+f[2]+'" height="'+f[3]+'" rx="'+r2+'"/></clipPath><g clip-path="url(#maI)"><rect x="'+f[0]+'" y="'+f[1]+'" width="'+f[2]+'" height="'+f[3]+'" fill="'+g1+'"/>';
 for(i=0;i<Math.max(w,h)/44;i+=2)s+=B.land?'<rect x="'+i*44+'" y="0" width="44" height="'+h+'" fill="'+g2+'"/>':'<rect y="'+i*44+'" x="0" height="44" width="'+w+'" fill="'+g2+'"/>';
 function deco(x,y,z){var t=Math.floor(rnd()*3);if(wild)return'<g transform="translate('+x+' '+y+') scale('+z+')">'+(t===0?Z.p("M-5 14 L-4 0 L4 0 L5 14Z","#fff3df",2.4)+Z.p("M-15 2 Q-12 -14 0 -14 Q12 -14 15 2 Q0 7 -15 2Z","#ff5a8a",2.4)+Z.c(-5,-5,2.400,"#fff",0)+Z.c(5,-7,2.800,"#fff",0):t===1?Z.p("M-9 14 L-12 -2 L-4 -14 L2 -4 L6 -10 L12 2 L9 14Z","#7fe6ff",2.4)+Z.p("M-4 -14 L-3 14 M6 -10 L5 14","none",1.4):Z.p("M0 14 Q-2 2 4 -4","none",4)+Z.c(5,-9,7,"#ffcf4a",2.4)+Z.c(5,-9,2.600,"#ff5a8a",0))+"</g>";
  return'<g transform="translate('+x+' '+y+') scale('+z+')">'+(t===0?Z.p("M-3 16 L-3 2 L3 2 L3 16Z","#8d5a34",2.4)+Z.c(-6,-2,8.500,"#3f9a45",2.4)+Z.c(7,-3,8,"#3f9a45",2.4)+Z.c(0,-10,9,"#4cb052",2.4):t===1?[0,1,2,3,4].map(function(i){var a=i*1.257;return Z.c(5.5*Math.cos(a),5.5*Math.sin(a),3.800,"#fff",1.8)}).join("")+Z.c(0,0,3.400,"#ffd23f",1.8):Z.p("M-14 12 Q-14 0 -4 2 Q0 -8 8 0 Q15 2 14 12Z","#58a84e",2.4)+Z.c(-3,7,1.800,"#ff5a5f",0)+Z.c(6,6,1.800,"#ff5a5f",0))+"</g>"}
 var fx=Math.max(0,f[0]),fw=Math.min(f[2],w-fx);for(i=0;i<14;i++){var e=i%2,px,py;if(B.land){px=fx+20+(fw-60)*rnd();py=e?f[1]+16+rnd()*10:f[1]+f[3]-20-rnd()*6}else{px=e?fx+16+rnd()*8:fx+fw-18-rnd()*8;py=f[1]+30+(h-f[1]-60)*rnd()}s+=deco(px.toFixed(0),py.toFixed(0),(B.land?.8:.62)+rnd()*.35)}
 s+='</g><rect x="'+f[0]+'" y="'+f[1]+'" width="'+f[2]+'" height="'+f[3]+'" rx="'+r2+'" fill="none" stroke="'+K+'" stroke-width="4"/>';
 /* the starting pen */
 q=B.c[0];var pn=B.land?[o,o,q[0]+q[2]-o,L]:[q[0],q[1],q[2],h-o-q[1]];
 /* lines between spaces, lane line, numbers and special spaces */
 for(i=0;i<=30;i++){q=B.c[i];var cx=q[0]+q[2]/2,cy=q[1]+q[3]/2,S=sp[i],m=Math.min(q[2],q[3]),corner=i===12||i===15;
  if(i%2&&!corner)s+='<rect x="'+q[0]+'" y="'+q[1]+'" width="'+q[2]+'" height="'+q[3]+'" fill="'+run2+'" opacity=".55"/>';
  if(i===30){var n=4,sz=Math.min(q[2],q[3])/n,a,b;s+='<g>';for(a=0;a<Math.ceil(q[2]/sz);a++)for(b=0;b<Math.ceil(q[3]/sz);b++)s+='<rect x="'+(q[0]+a*sz).toFixed(1)+'" y="'+(q[1]+b*sz).toFixed(1)+'" width="'+Math.min(sz,q[2]-a*sz).toFixed(1)+'" height="'+Math.min(sz,q[3]-b*sz).toFixed(1)+'" fill="'+((a+b)%2?"#2b1738":"#fffaf0")+'"/>';s+="</g>"}
  if(S&&S.s)s+=Z.star(cx,cy,m*.42,"#ffd23f",3);
  if(S&&S.t)s+='<g transform="translate('+cx+' '+cy+') scale('+m/52+')">'+Z.p("M-20 14 L-17 -5 L-6 -16 L9 -13 L19 0 L20 14 Z","#a9a4b8",3)+Z.p("M-6 -16 L-3 -4 L-14 2 M-3 -4 L10 2 L9 -13","none",2)+"</g>";
  if(S&&S.a){var dir=(i<=12?0:i<16?90:180)+(S.a<0?180:0);if(!B.land)dir-=90;s+='<g transform="translate('+cx+' '+cy+') rotate('+dir+') scale('+m/52+')">'+Z.p("M-18 -9 L0 -9 L0 -20 L21 0 L0 20 L0 9 L-18 9Z",S.a>0?"#7fe08a":"#ff8fa3",3)+'</g><text x="'+cx+'" y="'+cy+'" dy=".36em" text-anchor="middle" font-family="Caprasimo,Georgia,serif" font-size="'+m*.3+'" fill="'+K+'">'+Math.abs(S.a)+"</text>"}
  if(i>0&&i<30){var tx=B.land?q[0]+5:q[0]+5,ty=q[1]+13;if(corner){tx=i===12?(B.land?q[0]+6:q[0]+q[2]-18):(B.land?q[0]+6:q[0]+5);ty=q[1]+q[3]-6;if(!B.land)ty=q[1]+q[3]-6}s+='<text x="'+tx+'" y="'+ty+'" font-family="Nunito,sans-serif" font-weight="900" font-size="11.500" fill="'+ln+'" opacity=".85">'+i+"</text>"}
  /* divider at the start of the space */
  if(i>0&&i<=30){var v=B.land,ps=B.c[i-1],x1,y1,x2,y2;if(i<=12){if(v){x1=x2=q[0];y1=q[1];y2=q[1]+q[3]}else{y1=y2=q[1]+q[3];x1=q[0];x2=q[0]+q[2]}}else if(i<=15){if(v){y1=y2=q[1];x1=q[0];x2=q[0]+q[2]}else{x1=x2=q[0];y1=q[1];y2=q[1]+q[3]}}else{if(v){x1=x2=q[0]+q[2];y1=q[1];y2=q[1]+q[3]}else{y1=y2=q[1];x1=q[0];x2=q[0]+q[2]}}
   s+='<path d="M'+x1+" "+y1+" L"+x2+" "+y2+'" stroke="'+ln+'" stroke-width="'+(i===1?6:i===30?5:2)+'" opacity="'+(i===1||i===30?1:.75)+'"/>'}}
 s+='<text font-family="Caprasimo,Georgia,serif" font-size="'+13+'" fill="'+ln+'" opacity=".9" '+(B.land?'transform="translate('+(pn[0]+10)+" "+(pn[1]+17)+')"':'transform="translate('+(pn[0]+6)+" "+(pn[1]+pn[3]-8)+')"')+'>Start</text>';
 return'<svg class="bd" viewBox="0 0 '+w+" "+h+'" preserveAspectRatio="none">'+s+"</svg>"}
/* ---------- racers on the track ---------- */
var T={key:"",n:0,s:null,el:[]};
function fresh(R){return{pos:R.racers.map(function(){return 0}),trip:R.racers.map(function(){return false}),out:R.racers.map(function(){return false}),fin:[],br:R.racers.map(function(){return 0}),cur:-1,roll:null,mods:[],guess:null,cp:R.racers.map(function(){return[]})}}
function apply(s,e){if(e.k==="turn"){s.cur=e.s;s.roll=null;s.mods=[];s.guess=null}else if(e.k==="move"){s.pos[e.s]=e.b;e.r.forEach(function(x){s.pos[x]=e.b})}else if(e.k==="warp"||e.k==="shove")s.pos[e.s]=e.b;else if(e.k==="swap"){s.pos[e.s]=e.a;s.pos[e.q]=e.b}else if(e.k==="trip")s.trip[e.s]=true;else if(e.k==="up")s.trip[e.s]=false;else if(e.k==="out")s.out[e.s]=true;else if(e.k==="fin"){s.pos[e.s]=30;s.fin.push(e.s)}else if(e.k==="told"){s.fin.push(e.s)}else if(e.k==="star")s.br[e.s]+=e.n;else if(e.k==="roll"){s.roll=e.n;s.mods=[]}else if(e.k==="mod")s.mods.push(e.n);else if(e.k==="guess")s.guess=e.n;else if(e.k==="gain")s.cp[e.s].push(e.p)}
function place(ms,hop){var s=T.s,by={};s.pos.forEach(function(p,i){if(!s.out[i])(by[p]=by[p]||[]).push(i)});T.el.forEach(function(el,i){var p=s.pos[i],g=by[p]||[i],k=Math.max(0,g.indexOf(i)),xy=spot(p,k,g.length);el.style.setProperty("--d",(ms||0)/1000+"s");el.style.transform="translate("+xy[0].toFixed(1)+"px,"+xy[1].toFixed(1)+"px)";el.style.zIndex=Math.round(xy[1]/6)+k;
  el.classList.toggle("l",B.land?p>14:p>13);el.classList.toggle("dn",s.trip[i]);el.classList.toggle("gone",s.out[i]);el.classList.toggle("on",i===s.cur&&s.pos[i]<30&&!s.trip[i]&&!hop);if(hop&&hop.indexOf(i)>=0){el.classList.remove("hop");void el.offsetWidth;el.classList.add("hop")}})}
function tokens(g,R){var t=$("maT");B.t=g.rc.ids.length>4?Math.min(B.t0,B.lane*.68):g.rc.ids.length>3?Math.min(B.t0,B.lane*.8):B.t0;t.style.setProperty("--t",B.t+"px");t.innerHTML=g.rc.ids.map(function(id,i){return'<div class="tok" style="--pc:'+PC[g.rc.ow[i]]+'"><div class="b"></div><div class="f">'+Z.racer(id)+"</div></div>"}).join("");T.el=[].slice.call(t.querySelectorAll(".tok"))}
function pop(i,x,col){if(!T.el[i])return;var xy=/([-\d.]+)px,\s*([-\d.]+)px/.exec(T.el[i].style.transform);if(!xy)return;var e=d.createElement("div");e.className="pop";e.textContent=x;var hw=x.length*Math.max(15,Math.min(30,B.w*.023))*.3+8;e.style.transform="translate("+Math.max(hw,Math.min(B.w-hw,+xy[1]))+"px,"+Math.max(B.t*.7,+xy[2]-B.t*.45)+"px)";if(col)e.style.color=col;$("maT").appendChild(e);setTimeout(function(){e.remove()},950)}
U.conf=function(n){if(W.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;var s=$("maS"),h="";for(var i=0;i<(n||46);i++)h+='<i class="conf" style="left:'+(10+Math.random()*80)+"%;top:-20px;background:"+PC[i%6]+";--x:"+(Math.random()*240-120).toFixed(0)+"px;--y:"+(B.h*(.6+Math.random()*.5)).toFixed(0)+"px;animation-delay:"+(Math.random()*.6).toFixed(2)+'s"></i>';var b=d.createElement("div");b.innerHTML=h;s.appendChild(b);setTimeout(function(){b.remove()},2600)};
/* ---------- the middle of the track ---------- */
function vars(){var i=B.inf,s=Math.max(.72,Math.min(1.9,B.land?Math.min(i[2]/760,i[3]/255):Math.min(i[2]/250,i[3]/520)));return"left:"+i[0]+"px;top:"+i[1]+"px;width:"+i[2]+"px;height:"+i[3]+"px;padding:"+(B.land?"8px 18px 8px 14px":"14px 4px 8px")+";--nw:"+(B.land?Math.min(i[2]*.36,280*s):Math.min(i[2]-26,220*s))+"px;--ah:"+(B.land?94:92)*s+"px;--n1:"+(B.land?24:20)*s+"px;--n2:"+(B.land?16.5:13.5)*s+"px;--h:"+(B.land?33:21)*s+"px;--bt:"+(B.land?19:15)*s+"px;--dz:"+(B.land?80:58)*s+"px;"+(B.land?"":"flex-direction:column;justify-content:flex-start;")}
function nowCard(g,i){var id=g.rc.ids[i],p=g.rc.ow[i],cp=T.s?T.s.cp[i]:[];return'<div class="now" style="--pc:'+PC[p]+'">'+Z.scene(id,1)+'<div class="tx"><b>'+esc(W.MA.RX[id].n)+'</b><span class="own"><i></i>'+esc(g.P[p].name)+"</span><p>"+esc(W.MA.text(g,id))+"</p>"+cp.map(function(c){return"<p>"+esc(W.MA.RX[c].n)+": "+esc(W.MA.text(g,c))+"</p>"}).join("")+"</div></div>"}
function rt(g){var r=g.rc?g.rc.r:g.race;return'<div class="rt">Race '+(r+1)+" of 4 &nbsp;🥇 "+W.MA.GOLD[r]+" &nbsp;🥈 "+W.MA.SILVER[r]+"</div>"}
U.play=function(g){if($("maPl")&&$("maPl").dataset.k===T.key)return;$("panel").__h=null;$("panel").innerHTML='<div class="inf" id="maPl" style="'+vars()+'"><div id="maN" style="display:contents"></div><div class="do">'+rt(g)+'<div class="dr" id="maD"></div><div class="cap" id="maC"></div></div></div>';$("maPl").dataset.k=T.key;$("maN").dataset.i=-1;now(g,T.s.cur)};
function now(g,i){var n=$("maN");if(!n||i<0)return;var k=i+"|"+T.s.cp[i].join();if(n.dataset.i===k)return;n.dataset.i=k;n.innerHTML=nowCard(g,i);fitNow()}
function fitNow(){var c=d.querySelector("#panel .now"),bx=c&&c.closest(".inf");if(!c)return;var lim=B.land?bx.clientHeight-8:bx.clientHeight*.52,a=parseFloat(bx.style.getPropertyValue("--ah")),f=parseFloat(bx.style.getPropertyValue("--n2"));for(var i=0;i<14&&c.offsetHeight>lim;i++){a*=.9;if(a<54)f*=.95;c.style.setProperty("--ah",a+"px");c.style.setProperty("--n2",Math.max(10.500,f)+"px")}}
function cap(x){var c=$("maC");if(c)c.textContent=x}
function die(tum){var s=T.s,b=$("maD");if(!b)return;b.innerHTML=s.roll==null?"":'<div class="die'+(tum?" t":"")+'">'+s.roll+"</div>"+s.mods.map(function(m){return'<span class="md'+(m<0?" neg":"")+'">'+(m>0?"+":"\u2212")+Math.abs(m)+"</span>"}).join("")}
/* ---------- playing a race back ---------- */
var sfx=function(k,a){try{W.MASFX&&W.MASFX(k,a)}catch(e){}};
function wait(ms){ms*=U.fast;return new Promise(function(r){if(ms<8)return r();U.wake=r;setTimeout(r,ms)})}
async function step(g,R,e,nx){var s=T.s,N=function(i){return W.MA.RX[g.rc.ids[i]].n};
 switch(e.k){
 case"turn":apply(s,e);place(120);U.strip(g);now(g,e.s);die();cap(N(e.s)+" is up");await wait(320);break;
 case"roll":apply(s,e);die(1);sfx("dice");cap(e.r?"Rolls again: "+e.n:N(e.s)+" rolls a "+e.n);await wait(780);break;
 case"mod":apply(s,e);die();cap((e.n>0?"+":"\u2212")+Math.abs(e.n)+" from "+N(e.q));sfx("tick");await wait(380);break;
 case"go":if(s.mods.length||s.roll!==e.n){cap(N(e.s)+" moves "+e.n);await wait(260)}break;
 case"move":{var who=[e.s].concat(e.r),st=e.b>e.a?1:-1,n=Math.abs(e.b-e.a),ms=n>7?95:n>3?130:165;if(e.g){apply(s,e);place(260,who);sfx("step",e.b);if(!(nx&&nx.k==="move"&&nx.g))await wait(300);break}
   for(var q=e.a+st,c=0;c<n;q+=st,c++){who.forEach(function(x){s.pos[x]=q});place(ms*U.fast,who);sfx("step",q);await wait(ms)}apply(s,e);place(80);await wait(60);break}
 case"warp":pop(e.s,"Zap!","#9be8ff");T.el[e.s].classList.add("poof");sfx("warp");await wait(210);apply(s,e);place(0);await wait(260);T.el[e.s].classList.remove("poof");break;
 case"swap":[e.s,e.q].forEach(function(x){T.el[x].classList.add("poof")});sfx("warp");cap(N(e.s)+" swaps with "+N(e.q));await wait(210);apply(s,e);place(0);await wait(300);[e.s,e.q].forEach(function(x){T.el[x].classList.remove("poof")});break;
 case"shove":apply(s,e);place(200);sfx("bump");await wait(220);break;
 case"trip":apply(s,e);place(150);pop(e.s,"Oof!","#ff9db0");cap(N(e.s)+" trips and will miss a roll");sfx("trip");await wait(620);break;
 case"up":apply(s,e);place(200);cap(N(e.s)+" gets back up");sfx("up");await wait(700);break;
 case"nap":cap(N(e.s)+" is way ahead, so it naps");pop(e.s,"Zzz","#d6c2ff");sfx("nap");await wait(800);break;
 case"stay":cap(N(e.s)+" doesn't move");await wait(420);break;
 case"over":cap(N(e.s)+" rolled too far and stays put");await wait(700);break;
 case"arrow":cap(e.n>0?"Arrow: "+e.n+" forward":"Arrow: "+-e.n+" back");sfx(e.n>0?"boost":"bump");await wait(420);break;
 case"star":apply(s,e);pop(e.s,(e.n>0?"+":"\u2212")+Math.abs(e.n)+" ⭐");sfx(e.n>0?"star":"bump");U.strip(g);await wait(e.n===1?430:300);break;
 case"pow":pop(e.s,SH[e.p]||"Power!");sfx("pow",e.p);if(e.p!=="scooch"&&!(nx&&nx.k==="roll"))cap(N(e.s)+(W.MA.RX[e.p].n!==N(e.s)?" uses "+W.MA.RX[e.p].n+"'s power":"'s power"));await wait(e.p==="scooch"||e.p==="gunk"||e.p==="coach"?170:360);break;
 case"guess":apply(s,e);cap(N(e.s)+" guesses "+e.n);await wait(480);break;
 case"right":pop(e.s,"Called it!");cap("Right! "+N(e.s)+" goes again");sfx("star");await wait(620);break;
 case"pred":cap(N(e.s)+" predicts "+(e.q===e.s?"itself":N(e.q))+" will win");await wait(1100);break;
 case"duel":{var b=$("maD");if(b)b.innerHTML='<div class="die t">'+e.a+'</div><span class="md">vs</span><div class="die t">'+e.b+"</div>";sfx("dice");cap(N(e.s)+" rolls "+e.a+", "+N(e.q)+" rolls "+e.b);await wait(1150);die();break}
 case"gain":apply(s,e);now(g,e.s);cap(N(e.s)+" gets "+W.MA.RX[e.p].n+"'s power");sfx("up");await wait(1300);break;
 case"out":pop(e.s,"Chomp!","#ff9db0");sfx("chomp");apply(s,e);place(300);cap(N(e.s)+" is out of the race");await wait(900);break;
 case"fin":apply(s,e);place(200);U.strip(g);pop(e.s,e.n===1?"1st!":"2nd!");cap(N(e.s)+(e.n===1?" wins the race!":" takes second!"));sfx(e.n===1?"win":"second");if(e.n===1)U.conf();await wait(e.n===1?1500:1200);break;
 case"told":apply(s,e);U.strip(g);cap(N(e.s)+" saw it coming and takes second!");sfx("second");await wait(1500);break}}
/* bring the picture up to date with the game; true while the race is still being played back */
U.sync=function(g,o){o=o||{};if(!g.rc){T.key="";$("maT").innerHTML="";T.el=[];return false}
 var R=W.MA.race(g),k=g.rc.seed+"|"+g.rc.r;if(k!==T.key){T.key=k;T.n=0;T.s=fresh(R);T.sz="";if(o.jump){R.evs.forEach(function(e){apply(T.s,e)});T.n=R.evs.length}}
 var sz=B.w+"x"+B.h+k;if(T.sz!==sz){T.sz=sz;tokens(g,R);place(0)}
 if(T.n>=R.evs.length)return U.busy;
 if(o.skip||d.hidden){for(;T.n<R.evs.length;T.n++)apply(T.s,R.evs[T.n]);place(200);return false}
 if(!U.busy)go(g);U.g=g;return true};
async function go(g){U.busy=true;U.g=g;U.fast=1;var key=T.key,n0=T.n;U.play(g);
 for(;;){g=U.g;if(!g||!g.rc||T.key!==key)break;var R=W.MA.race(g);if(T.n>=R.evs.length)break;if(T.n-n0===26&&U.fast===1)U.fast=.5;var e=R.evs[T.n],nx=R.evs[T.n+1];if(d.hidden)apply(T.s,e);else await step(g,R,e,nx);if(T.key!==key)break;T.n++}
 U.busy=false;U.fast=1;if(T.key===key&&T.s){place(120)}if(U.done)U.done()}
/* a press while a race is being played back speeds it up */
U.hurry=function(){if(U.busy&&U.fast>.2){U.fast=.12;if(U.wake)U.wake();return true}return false};
U.at=function(){return T.s};
/* ---------- the board and page size ---------- */
U.board=function(g){var s=$("maS"),w=s.clientWidth,h=s.clientHeight;if(!w||!h)return;var tr=g.rc?g.rc.track:g.track||"mild";s.classList.toggle("night",tr==="wild");if(B.w!==w||B.h!==h)geo(w,h);var k=w+"|"+h+"|"+tr,t=$("table");if(t.dataset.k!==k){t.dataset.k=k;t.innerHTML=board(tr)}t.style.visibility=g.rc&&(g.ph==="race"||U.busy||U.hold)?"":"hidden";$("maT").style.visibility=t.style.visibility};
/* ---------- racer cards that always fit ---------- */
U.card=function(g,id,o){o=o||{};return'<button class="mc'+(o.h?" h":"")+(o.used?" used":"")+'" data-r="'+id+'"'+(o.off||o.used?" disabled":"")+">"+Z.scene(id,o.wide)+'<div class="tx"><b>'+esc(W.MA.RX[id].n)+"</b><p>"+esc(g?W.MA.text(g,id):W.MA.RX[id].t)+"</p></div></button>"};
/* after drawing: a card whose words don't fit gives up some picture first, then a little type size */
U.fitCards=function(){[].forEach.call(d.querySelectorAll("#game .gr>.mc"),function(c){var x=c.querySelector(".tx");if(!x||!x.clientHeight)return;c.style.removeProperty("--ah");c.style.removeProperty("--fs");var cs=getComputedStyle(c),h=c.classList.contains("h"),a=parseFloat(cs.getPropertyValue("--ah")),f=parseFloat(cs.getPropertyValue("--fs")),a0=a;for(var i=0;i<16&&x.scrollHeight>x.clientHeight+1;i++){if(!h&&a>a0*.62){a*=.92;c.style.setProperty("--ah",a+"px")}else if(f>11){f*=.95;c.style.setProperty("--fs",f+"px")}else break}})};
U.grid=function(g,ids,o){requestAnimationFrame(U.fitCards);setTimeout(U.fitCards,250);setTimeout(U.fitCards,1100);var s=$("maS"),w=s.clientWidth-(s.clientWidth<=620?16:24),h=s.clientHeight-(s.clientWidth<=620?70:66),n=Math.max(ids.length,o.n||0),best=null,gp=s.clientWidth<=620?6:9;
 for(var c=1;c<=Math.min(n,8);c++){var r=Math.ceil(n/c),cw=(w-gp*(c-1))/c,ch=(h-gp*(r-1))/r;[0,1].forEach(function(hz){var aw,ah,tw,th;if(hz){aw=Math.min(cw*.4,ch*1.35);tw=cw-aw;th=ch}else{ah=Math.min(cw*.64,ch*.52);tw=cw;th=ch-ah;aw=ah*1.5}var v=Math.min(tw/11.5,th/6.200,28)*Math.min(1,(n/(c*r))+.12)+Math.min(aw,120)*.02;if(!best||v>best.v)best={v:v,c:c,r:r,hz:hz,ah:ah,aw:aw,cw:cw,ch:ch,tw:tw,th:th}})}
 var fs=Math.max(10,Math.min(21,Math.min(best.tw/11.5,best.th/6.200)));
 return'<div class="gr" style="grid-template-columns:repeat('+best.c+",minmax(0,1fr));grid-template-rows:repeat("+best.r+",minmax(0,1fr));--fs:"+fs.toFixed(1)+"px;--ah:"+(best.ah||0).toFixed(0)+"px;--aw:"+best.aw.toFixed(0)+'px">'+ids.map(function(id){return U.card(g,id,{h:best.hz,wide:!best.hz&&best.cw/best.ah>1.75,used:o.used&&o.used(id),off:o.off})}).join("")+"</div>"};
/* shrink the words on any card that is still too full */
U.fit=function(root){[].forEach.call((root||d).querySelectorAll(".mc"),function(c){var t=c.querySelector(".tx"),b=c.querySelector("b"),f=parseFloat(getComputedStyle(c).fontSize);for(var i=0;i<12&&f>8.500&&(t.scrollHeight>t.clientHeight+1||b.scrollWidth>b.clientWidth+1);i++){f*=.95;c.style.setProperty("--fs",f+"px")}})};
/* ---------- players along the bottom ---------- */
U.strip=function(g,d0){d0=d0||U.d0||{who:-1};U.d0=d0;var box=$("opps"),n=g.n,live=g.rc&&(g.ph==="race"||U.busy||U.hold),s=live&&T.s;box.style.setProperty("--pn",n);box.classList.toggle("six",n>4);box.style.setProperty("--pp",n>4?3:n);
 var h=g.P.map(function(P,p){var sc=W.MA.total(g,p),tk=[],sb="";if(live){sc=g.rc.bank[p];g.rc.ow.forEach(function(o,i){if(o!==p)return;tk.push(i);if(s){sc+=s.br[i];s.fin.forEach(function(x,k){if(x===i)sc+=k?W.MA.SILVER[g.rc.r]:W.MA.GOLD[g.rc.r]});}});sb=tk.map(function(i){return W.MA.RX[g.rc.ids[i]].n}).join(" + ")}
  var turn=live?s&&tk.indexOf(s.cur)>=0:d0.who===p&&g.ph!=="over"&&g.ph!=="res",here=U.dot?U.dot(P):"";
  return'<button class="maPl'+(turn?" turn":"")+'" data-p="'+p+'" style="--pc:'+PC[p]+'">'+(live?tk.map(function(i){return Z.racer(g.rc.ids[i])}).join(""):"")+'<span class="in"><span class="nm" data-gnuid="'+esc(P.bot?"":P.id||"")+'">'+here+esc(n>3?P.name.replace(/ team$/,""):P.name)+(P.bot&&n<5?" 🤖":"")+(P.coach?" 🎓":"")+"</span>"+(live?'<span class="sb">'+esc(sb)+"</span>":'<span class="tm">'+P.team.map(function(id){return'<span class="'+(P.used.indexOf(id)>=0?"u":"")+'" style="display:contents">'+Z.racer(id,P.used.indexOf(id)>=0?"u":"")+"</span>"}).join("")+"</span>")+'</span><span class="sc">'+sc+"</span></button>"}).join("");
 if(box.__h!==h){box.__h=h;box.innerHTML=h;[].forEach.call(box.querySelectorAll("[data-p]"),function(b){b.onclick=function(){U.team&&U.team(+b.dataset.p)}})}};
U.vars=vars;U.nowCard=nowCard;U.fitNow=fitNow;U.rt=rt;U.geo=function(){return B};
/* each color team keeps its own color */
var HX={Red:"#ff5a5f",Blue:"#3aa0ff",Green:"#6fd65a",Yellow:"#ffd23f",Orange:"#ff9f1c",Purple:"#c77dff",Pink:"#ff86b0",Teal:"#2ed0c4"},P0=PC.slice();U.colors=function(g){var c=g.P.map(function(P){var m=/^(\w+) team$/.exec(P.name);return m&&HX[m[1]]});for(var i=0;i<6;i++)PC[i]=i<g.n&&c.every(Boolean)?c[i]:P0[i]};
W.MAU=U})(window);
