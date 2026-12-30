/* ovkit v4 (Dec 30, 2026): shared parts for the overhauled board games (24 of them so far).
   Drawn icons, sounds made in code, animation timing (computers wait for an animation to finish; any press hurries it along),
   and the one-screen layout for an upright phone. Nothing here changes game state. */
(function(){"use strict";if(window.OV)return;
var d=document,W=window,till=0,run=[],FAST=/[?&]fast/.test(location.search);
function on(){try{if(FAST||localStorage.getItem("gn_fx")==="0")return false;if(typeof S!=="undefined"&&S.anim===false)return false;return !matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return true}}
/* these games move their own pieces: the site-wide "drop in whatever changed" effect would fight with them */
W.GNFX=Object.assign({},W.GNFX,{moves:false});
var OV=W.OV={on:on,
 busy:function(){return Math.max(0,till-performance.now())},
 hold:function(ms){if(on())till=Math.max(till,performance.now()+ms)},
 /* animate one element (also inside an SVG). o: {d:delay, t:time, e:easing, keep:1} */
 an:function(el,fr,o){o=o||{};if(!el||!el.animate||!on())return null;try{var a=el.animate(fr,{duration:o.t||500,delay:o.d||0,easing:o.e||"cubic-bezier(.3,.8,.3,1)",fill:o.keep?"both":"backwards",iterations:o.n||1});run.push(a);a.onfinish=a.oncancel=function(){run=run.filter(function(x){return x!==a})};return a}catch(e){return null}},
 q:[],later:function(ms,fn){if(!on()){return}var t={at:performance.now()+ms,fn:fn};OV.q.push(t)},
 hurry:function(){var n=performance.now();if(till-n<140)return;run.forEach(function(a){try{a.playbackRate=5}catch(e){}});OV.q.forEach(function(t){t.at=n+(t.at-n)/5});till=n+(till-n)/5},
 clear:function(){OV.q=[];run.forEach(function(a){try{a.cancel()}catch(e){}});run=[];till=0}
};
setInterval(function(){if(!OV.q.length)return;var n=performance.now(),r=OV.q.filter(function(t){return t.at<=n});if(!r.length)return;OV.q=OV.q.filter(function(t){return t.at>n});r.forEach(function(t){try{t.fn()}catch(e){}})},25);
addEventListener("pointerdown",function(){OV.hurry()},true);addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" ")OV.hurry()},true);
/* move a piece from (x0,y0) to where it now stands (x1,y1) in n little hops; the element must sit in a group already placed at x1,y1 */
OV.hop=function(el,x0,y0,x1,y1,o){o=o||{};var n=o.n||1,h=o.h==null?14:o.h,t=o.t||(200+n*170),f=[],i;for(i=0;i<=n;i++){f.push({transform:"translate("+(x0-x1)*(1-i/n)+"px,"+(y0-y1)*(1-i/n)+"px)",offset:i/n});if(i<n)f.push({transform:"translate("+(x0-x1)*(1-(i+.5)/n)+"px,"+((y0-y1)*(1-(i+.5)/n)-h)+"px)",offset:(i+.5)/n})}
 OV.an(el,f,{t:t,d:o.d||0,e:"linear"});if(!o.quiet)for(i=1;i<=n;i++)OV.later((o.d||0)+t*i/n-50,function(){OV.snd.step()});OV.hold((o.d||0)+t+60);return (o.d||0)+t};
/* along a list of points ending where the piece stands */
OV.walk=function(el,P,o){o=o||{};var n=P.length-1;if(n<1)return 0;var E=P[n],t=o.t||Math.min(1500,200+n*(o.per||150)),h=o.h==null?10:o.h,f=[],i;for(i=0;i<=n;i++){f.push({transform:"translate("+(P[i][0]-E[0])+"px,"+(P[i][1]-E[1])+"px)",offset:i/n});if(i<n&&h)f.push({transform:"translate("+((P[i][0]+P[i+1][0])/2-E[0])+"px,"+((P[i][1]+P[i+1][1])/2-E[1]-h)+"px)",offset:(i+.5)/n})}
 OV.an(el,f,{t:t,d:o.d||0,e:"linear"});if(!o.quiet)for(i=1;i<=n;i++)OV.later((o.d||0)+t*i/n-50,function(){OV.snd.step()});OV.hold((o.d||0)+t+60);return (o.d||0)+t};
/* drop something in from above */
OV.drop=function(el,o){o=o||{};var h=o.h||40;OV.an(el,[{transform:"translateY(-"+h+"px)",opacity:0},{transform:"translateY("+h*.05+"px)",opacity:1,offset:.72},{transform:"translateY(-"+h*.06+"px)",offset:.86},{transform:"none"}],{t:o.t||380,d:o.d||0});if(o.s)OV.later((o.d||0)+(o.t||380)*.65,o.s);OV.hold((o.d||0)+(o.t||380)+30)};
/* a little badge that rises from x,y inside an SVG layer: list of [icon id or "", text] */
OV.rise=function(layer,x,y,L,o){o=o||{};if(!layer||!on())return;var k=o.k||1;L.forEach(function(q,i){var n=d.createElementNS("http://www.w3.org/2000/svg","g"),w=(q[0]?26:8)+String(q[1]).length*11+8;n.setAttribute("opacity","0");n.innerHTML='<g transform="scale('+k+')"><rect x="'+-w/2+'" y="-14" width="'+w+'" height="28" rx="14" fill="#1c1420" opacity=".88"/>'+(q[0]?'<use href="#o-'+q[0]+'" x="'+(-w/2+3)+'" y="-12" width="24" height="24"/>':"")+'<text x="'+(q[0]?13:0)+'" y="6.500" text-anchor="middle" font-size="18" font-weight="900" fill="'+(q[2]||"#fff")+'" font-family="system-ui">'+q[1]+"</text></g>";layer.appendChild(n);var Y=y-i*32*k;OV.an(n,[{transform:"translate("+x+"px,"+(Y+8*k)+"px) scale(.4)",opacity:0},{transform:"translate("+x+"px,"+(Y-10*k)+"px)",opacity:1,offset:.22},{transform:"translate("+x+"px,"+(Y-16*k)+"px)",opacity:1,offset:.8},{transform:"translate("+x+"px,"+(Y-34*k)+"px)",opacity:0}],{d:o.d||0,t:o.t||1000})})};
/* fly a drawing across the page, from one element (or [x,y]) to another. o: w width, h height, d delay, t time, arc height, r turns in degrees, s end size, done() */
OV.fly=function(html,f,g,o){o=o||{};if(!on()||!f||!g)return 0;var P=function(e){if(e.length===2&&!e.nodeType)return e;var r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]},a=P(f),b=P(g),w=o.w||b[2]||40,h=o.h||(o.w?o.w*(o.k||1):b[3]||w),q=d.createElement("div"),t=o.t||520,D=o.d||0,X=o.arc==null?50:o.arc,s=o.s||1,s0=o.s0||1,r=o.r||0;
 q.className="ovFly"+(o.c?" "+o.c:"");q.style.cssText="position:fixed;z-index:60;pointer-events:none;left:"+(b[0]-w/2)+"px;top:"+(b[1]-h/2)+"px;width:"+w+"px;height:"+h+"px";q.innerHTML=html;d.body.appendChild(q);var x=a[0]-b[0],y=a[1]-b[1];
 OV.an(q,[{transform:"translate("+x+"px,"+y+"px) scale("+s0+")",opacity:1},{transform:"translate("+x*.5+"px,"+(y*.5-X)+"px) scale("+Math.max(s0,s)*1.08+") rotate("+r*.5+"deg)",opacity:1,offset:.5},{transform:"translate(0,0) scale("+s+") rotate("+r+"deg)",opacity:1}],{t:t,d:D,keep:1,e:"cubic-bezier(.4,.1,.4,1)"});
 q.style.visibility="hidden";OV.later(D,function(){q.style.visibility=""});OV.later(D+t+(o.stay||0),function(){q.remove();if(o.done)o.done()});setTimeout(function(){q.remove()},D+t+(o.stay||0)+3000);OV.hold(D+t+40);return D+t};
/* a small wooden house, centre at 0,0, about .6 wide */
OV.house=function(c,k,l){return'<ellipse cx=".06" cy=".17" rx=".3" ry=".09" fill="rgba(0,0,0,.35)"/><path d="M.02 .18V-.06L.18-.2.32-.06V.12z" fill="'+k+'"/><path d="M-.24.18V-.06L-.11-.24.02-.06V.18z" fill="'+c+'"/><path d="M-.11-.24L.06-.33.18-.2.02-.06z" fill="'+l+'"/><path d="M-.24.18V-.06L-.11-.24.06-.33.18-.2.32-.06V.12L.02.18z" fill="none" stroke="#1a120a" stroke-width=".035" stroke-linejoin="round"/>'};
OV.newLog=function(a,g){return a&&g.log.length>=a.log.length?g.log.slice(a.log.length):[]};
/* is the picture of the last render close enough to animate from? */
OV.can=function(a,g,m){return !!(a&&on()&&g.log.length>=a.log.length&&g.log.length-a.log.length<=(m||10)&&a.P.length===g.P.length)};
/* ---------- drawings kept once in the page ---------- */
var box=null,wait="";
OV.defs=function(h){wait+=h;if(d.body)flush();else d.addEventListener("DOMContentLoaded",flush)};
function flush(){if(!wait||!d.body)return;if(!box){box=d.createElement("div");box.setAttribute("aria-hidden","true");box.style.cssText="position:absolute;width:0;height:0;overflow:hidden";d.body.appendChild(box)}var x=d.createElement("div");x.innerHTML='<svg width="0" height="0" xmlns="http://www.w3.org/2000/svg"><defs>'+wait+"</defs></svg>";wait="";box.appendChild(x.firstChild)}
OV.ic=function(id,cls){return'<svg class="ovi'+(cls?" "+cls:"")+'" viewBox="0 0 40 40" aria-hidden="true"><use href="#o-'+id+'"/></svg>'};
/* OV.em({emoji: icon id}) gives a function that swaps those emoji for drawings in a piece of HTML (never inside a tag) */
OV.em=function(M){var k=Object.keys(M).sort(function(a,b){return b.length-a.length}),R=new RegExp("<[^>]*>|"+k.join("|"),"g"),c={};k.forEach(function(e){c[e]=M[e]?OV.ic(M[e]):""});return function(h){return String(h).replace(R,function(m){return m[0]==="<"?m:c[m]})}};
/* OV.sym(id, drawing, view box, line colour, line width) */
OV.sym=function(id,b,v,k,w){return'<symbol id="o-'+id+'" viewBox="'+(v||"0 0 40 40")+'"><g stroke="'+(k||"#2e1c0e")+'" stroke-width="'+(w||1.8)+'" stroke-linejoin="round" stroke-linecap="round">'+b+"</g></symbol>"};
OV.defs(
'<symbol id="o-coin" viewBox="0 0 40 40"><circle cx="20" cy="21.5" r="15" fill="#8a5a10"/><circle cx="20" cy="19" r="15" fill="#f2c230"/><circle cx="20" cy="19" r="11.5" fill="none" stroke="#b8821a" stroke-width="2"/><path d="M20 11.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z" fill="#c8901e"/><path d="M9 14a12 12 0 0 1 9-6.4" stroke="#fff6c8" stroke-width="2.4" fill="none" stroke-linecap="round"/></symbol>'+
'<symbol id="o-star" viewBox="0 0 40 40"><path d="M20 3l5.2 10.9 12 1.6-8.8 8.3 2.2 11.9L20 29.9 9.400 35.700l2.200-11.900L2.800 15.500l12-1.600z" fill="#ffd24a" stroke="#9a6a10" stroke-width="2" stroke-linejoin="round"/></symbol>'+
'<symbol id="o-card" viewBox="0 0 40 40"><rect x="6" y="6" width="20" height="28" rx="3" fill="#b8763a" stroke="#4a2a10" stroke-width="2" transform="rotate(-9 16 20)"/><rect x="13" y="6" width="20" height="28" rx="3" fill="#f0c878" stroke="#4a2a10" stroke-width="2" transform="rotate(7 23 20)"/><path d="M18 20l5-6 5 6-5 6z" fill="#b8763a" transform="rotate(7 23 20)"/></symbol>'+
'<symbol id="o-scroll" viewBox="0 0 40 40"><path d="M9 7h20v24a4 4 0 0 1-4 4H12a4 4 0 0 0 4-4V11a4 4 0 0 0-7-4z" fill="#f6e6bc" stroke="#5a3a18" stroke-width="2"/><path d="M12 35a4 4 0 0 0 4-4h18a4 4 0 0 1-4 4z" fill="#dcc48a" stroke="#5a3a18" stroke-width="2"/><path d="M19 14h7M19 19h7M19 24h5" stroke="#a8804a" stroke-width="2"/></symbol>'+
'<symbol id="o-sword" viewBox="0 0 40 40"><path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#e6edf4" stroke="#3a4656" stroke-width="2" stroke-linejoin="round"/><path d="M10 20l10 10" stroke="#b8862b" stroke-width="4" stroke-linecap="round"/><path d="M14 26l-7 7" stroke="#6a3a1a" stroke-width="5" stroke-linecap="round"/></symbol>'+
'<symbol id="o-crown" viewBox="0 0 40 40"><path d="M5 12l8 8 7-13 7 13 8-8-3 20H8z" fill="#ffd24a" stroke="#8a5a10" stroke-width="2" stroke-linejoin="round"/><path d="M8 32h24v4H8z" fill="#c83a30" stroke="#8a5a10" stroke-width="2"/></symbol>'+
'<symbol id="o-anchor" viewBox="0 0 40 40"><g fill="none" stroke-linecap="round" stroke="#1f3a5a" stroke-width="7"><circle cx="20" cy="8" r="4"/><path d="M20 12v23M11 18h18M6 24c1 7 7 11 14 11s13-4 14-11"/></g><g fill="none" stroke-linecap="round" stroke="#a8d8f8" stroke-width="3.2"><circle cx="20" cy="8" r="4"/><path d="M20 12v23M11 18h18M6 24c1 7 7 11 14 11s13-4 14-11"/></g></symbol>');
OV.defs(OV.sym("cpu",'<rect x="5" y="7" width="30" height="21" rx="3" fill="#4a5a7a"/><rect x="9" y="11" width="22" height="13" fill="#9ae0ff"/><path d="M14 34h12M20 28v6" stroke-width="3"/>')+
OV.sym("die",'<rect x="5" y="7" width="27" height="27" rx="6" fill="#fff" transform="rotate(-10 20 20)"/><g fill="#1b1530" stroke="none"><circle cx="13" cy="16" r="2.600"/><circle cx="19" cy="21" r="2.600"/><circle cx="25" cy="26" r="2.600"/></g>')+
OV.sym("flag",'<path d="M9 37V4" stroke-width="3.500"/><path d="M10 6h24v18H10z" fill="#fff"/><path d="M10 6h6v6h-6zM22 6h6v6h-6zM16 12h6v6h-6zM28 12h6v6h-6zM10 18h6v6h-6zM22 18h6v6h-6z" fill="#1c1c22" stroke="none"/>'));
/* ---------- sounds ---------- */
var ac=null,nb=null;function C(){try{if(FAST||(typeof S!=="undefined"&&S.sound===false)||(W.__gnq&&W.__gnq()))return null;if(!ac)ac=new(W.AudioContext||W.webkitAudioContext)();if(ac.state==="suspended")ac.resume();if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);var a=nb.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}return ac}catch(e){return null}}
function env(g,t,a,p,r){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+r)}
function N(at,len,f,q,vol,type,f2){var c=C();if(!c)return;var t=c.currentTime+at,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=nb;s.loop=true;b.type=type||"bandpass";b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+len);b.Q.value=q||1;env(g,t,.006,vol,len);s.connect(b);b.connect(g);g.connect(c.destination);s.start(t,Math.random()*.5);s.stop(t+len+.1)}
function T(at,len,f,vol,type,f2){var c=C();if(!c)return;var t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+len);env(g,t,.006,vol,len);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+len+.1)}
OV.N=N;OV.T=T;
OV.snd={
 dice:function(){for(var i=0;i<9;i++){var t=i*.055+Math.random()*.03;N(t,.035,1700+Math.random()*1800,5,.22*(1-i*.07));T(t,.03,340+Math.random()*260,.05,"triangle")}},
 wood:function(){N(0,.05,900,3,.3);T(0,.09,210,.2,"triangle",120)},
 knock:function(){N(0,.04,1400,4,.18);T(0,.06,420,.12,"triangle",260)},
 hammer:function(){[0,.13,.26].forEach(function(t){N(t,.05,1200,4,.22);T(t,.08,300,.12,"triangle",170)})},
 coin:function(n){for(var i=0;i<Math.min(n||2,5);i++){T(i*.075,.22,2100+i*120,.045,"sine");T(i*.075,.12,3300+i*90,.03,"triangle")}},
 step:function(){N(0,.05,300,1.2,.24,"lowpass");N(.015,.03,1900,2,.03)},
 card:function(){N(0,.09,2600,.8,.1,"highpass",5200)},
 pop:function(i){T(0,.12,480+(i||0)*70,.09,"sine",900+(i||0)*70)},
 splash:function(){N(0,.35,1400,.7,.16,"bandpass",420);T(.03,.12,500,.04,"sine",220)},
 water:function(){N(0,.6,900,.8,.1,"bandpass",500);T(.1,.12,700,.03,"sine",1000);T(.26,.12,620,.03,"sine",930)},
 rustle:function(){N(0,.12,3800,.7,.09);N(.1,.14,3000,.7,.08);N(.22,.1,4200,.7,.05)},
 bamboo:function(i){T((i||0)*.09,.14,620+(i||0)*110,.13,"triangle",560+(i||0)*110);N((i||0)*.09,.03,1800,4,.1)},
 munch:function(){[0,.13,.26].forEach(function(t,i){N(t,.06,1300-i*200,2,.24);N(t+.03,.04,2600,3,.1)})},
 bell:function(f){f=f||520;T(0,1.5,f,.13);T(0,1.1,f*2.02,.05);T(0,.7,f*2.98,.03)},
 gong:function(){T(0,2.2,130,.18);T(0,1.8,196,.08);T(.02,1.4,277,.05);N(0,.3,500,.6,.06)},
 pluck:function(a){(a||[587,659,784]).forEach(function(f,i){T(i*.11,.55,f,.1,"triangle");T(i*.11,.3,f*2,.025)})},
 horn:function(){T(0,.7,147,.12,"sawtooth");T(.02,.7,220,.05,"sawtooth");T(0,.7,110,.1)},
 dark:function(){T(0,.5,150,.12,"sawtooth",90);N(0,.4,260,1,.12,"lowpass")},
 whoosh:function(){N(0,.28,700,1,.14,"bandpass",2600)},
 good:function(){[523,659,784].forEach(function(f,i){T(i*.09,.35,f,.09,"triangle")})},
 win:function(){[523,659,784,1046,784,1046,1318].forEach(function(f,i){T(i*.13,.5,f,.1,"triangle");T(i*.13,.5,f/2,.05)})},
 turn:function(){T(0,.3,784,.07);T(.12,.4,1046,.07)}
};
/* ---------- upright phones: the whole game on one screen ---------- */
var st=d.createElement("style");st.textContent=".ovi{width:1.25em;height:1.25em;vertical-align:-.28em;display:inline-block;flex:none;overflow:visible}"+
".opt .ovi{pointer-events:none}"+
"body.ovUp #game .gridtv{display:flex!important;flex-direction:column;gap:5px}body.ovUp #game .gridtv>div{display:contents}"+
"body.ovUp #opps{order:0;display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px}/* five or more others: two or three rows you can read instead of one row of slivers */body.ovUp #opps:has(>:nth-child(5)){grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:repeat(3,minmax(0,1fr))!important}body.ovUp #opps:has(>:nth-child(7)){grid-template-columns:repeat(4,minmax(0,1fr))!important}body.ovUp #opps .op{margin:0;padding:4px 6px;border-radius:10px;min-width:0;overflow:hidden}body.ovUp #opps .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-size:13px}body.ovUp #opps .hd{gap:4px}body.ovUp #opps .pts{font-size:15px}body.ovUp #opps .pts small{display:none}body.ovUp #opps .mini{gap:3px;margin-top:2px;font-size:11.5px}body.ovUp #opps .mini>span{padding:0 4px;white-space:nowrap}"+
"body.ovUp #table{order:1;margin:0!important;max-width:none!important;padding:3px;border-width:2px}body.ovUp #status{display:none}body.ovUp #panel{order:2}body.ovUp #meBox{order:3}body.ovUp #tvQR{order:5}body.ovUp #log{max-height:120px}body.ovUp #game .gridtv>div>.card{order:4;margin:0}"+
"body.ovUp #panel .panel,body.ovUp .me{margin:0;padding:7px 9px;border-radius:12px}body.ovUp #panel h3{font-size:16.5px;margin:0 0 2px}body.ovUp #panel .help{font-size:13px;margin-bottom:4px;line-height:1.25}body.ovUp #panel .opt{padding:8px 6px;font-size:13.5px;min-width:64px}body.ovUp .wrap{padding-bottom:calc(env(safe-area-inset-bottom) + 14px)}body.ovUp #game>.top{margin-bottom:4px}"+
"body.ovUp .sw2{flex:none}"+
"body.ovUp.gnUpF #panel{bottom:calc(env(safe-area-inset-bottom,0px) + 4px)}";
d.head.appendChild(st);
function up(){if(!d.body)return;var w=d.documentElement.clientWidth||innerWidth,v=w<=520&&innerHeight>w&&!d.body.classList.contains("tv")&&!OV.noUp;if(d.body.classList.contains("ovUp")!==v)d.body.classList.toggle("ovUp",v)}
up();d.addEventListener("DOMContentLoaded",up);addEventListener("resize",function(){up();setTimeout(function(){try{if(typeof G!=="undefined"&&G)render()}catch(e){}},60)});
})();
