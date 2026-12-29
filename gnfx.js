/* gnfx v1 (Dec 23, 2026): shared motion for every game. Loaded by gnnight.js on game pages.
   It watches the table; whenever a game redraws, it compares the pieces before and after:
     - a piece that changed place glides from the old spot          - a new card or piece pops in
     - dice tumble when their face changes                          - scores pulse and float "+3"
     - a win throws confetti (games with their own confetti are left alone)
   Nothing here touches game state. Off when the device asks for reduced motion, or with the Motion switch in ☰ (gn_fx = "0").
   Per-game tweaks: window.GNFX = {off:true} | {moves:false} | {skip:"css selector"} set by the game page. */
(function(){try{
 var W=window,d=document;if(W.__gnfx)return;
 var SEG=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean).pop()||'';
 /* these already move their own pieces: keep only score pops and confetti */
 var OWN=' dominion diamant heat lcr splendor jaipur skull welcometo zooloretto cartographers forbiddenisland cascadiajr chickens dragomino firstorchard gofish hootowl memory oldmaid outfoxed snailrace snakes spotmatch squirrel stacking toppcake woozle wavelength telestrations fakeartist roborally finalgirl under-falling-skies pandemic werewolf ';
 var NEW=!!(W.CSS&&CSS.supports&&CSS.supports('translate','1px 1px'))&&!!Element.prototype.animate;
 var rm=W.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
 function cfg(){return W.GNFX||{}}
 function on(){var v=null;try{v=localStorage.getItem('gn_fx')}catch(e){}return v!=='0'&&!rm.matches&&!cfg().off&&!d.hidden}
 function moves(){return NEW&&cfg().moves!==false&&OWN.indexOf(' '+SEG+' ')<0}
 function root(){var g=d.getElementById('game');if(g)return g.classList.contains('hidden')||!g.getClientRects().length?null:g;return d.getElementById('app')}
 var BAN='.btn,.ib,.gncH,#gnc,#gncS,#gnGo,#gnGoS,#sheet,.sheet,.toast,#toast,.modal,.gnta,.menu,.homepill,input,select,textarea,label,h1,h2,h3,canvas,.timer,[data-nofx]';
 var HINT=/\b(cl|vt|tgt|target|spot|drop|hit|hint|glow|sel|can|ok|legal|opt|ghost|prev|preview|halo|shadow)\b/i,DICE=/(^|\s|-)(die|dice|\w*die)(\s|$|\d)/i;
 /* does this class look like a physical piece? (cached per class) */
 var look={},LBL=/(^|\s)(btn|opt|tab|cnt|pill|badge|tag|chips?|pbar|nm|ic|bn|small|seg|sw|act)(\s|$)/i;
 function piece(e){var k=e.tagName+'|'+(e.getAttribute('class')||'');if(k in look)return look[k];
  var s=getComputedStyle(e),r=false;
  if(s.display!=='inline'&&s.visibility!=='hidden'){
   var bg=s.backgroundImage!=='none'||(s.backgroundColor!=='rgba(0, 0, 0, 0)'&&s.backgroundColor!=='transparent'),sh=s.boxShadow!=='none',bd=parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=='none',ra=parseFloat(s.borderTopLeftRadius)>0;
   r=(bg&&(sh||bd||ra))||(sh&&ra)||/card|tile|die|coin|token|meep|pawn/i.test((e.getAttribute('class')||''))&&bg}
  return look[k]=r}
 var POSATTR=/\s(?:x|y|cx|cy|x1|x2|y1|y2|transform|style|data-[\w-]+|id|tabindex|aria-[\w-]+|title)="[^"]*"/g;
 function sig(e){var h=e.outerHTML;if(h.length>6000)h=e.tagName+(e.getAttribute('class')||'')+h.length+h.slice(0,200);
  return h.replace(POSATTR,'').replace(/\b(sel|on|can|dim|ok|glow|legal|last|new|pop|hot|cur|turn|pick|play|playable|disabled|deal|in|up|flash|no|off|me|act|live|yes|fresh|now|hit|lst|lit|mine|turnnow)\b(?=[^<>]*>)/g,'').replace(/\s+/g,' ')}
 function collect(R){var rr=R.getBoundingClientRect(),out=[],n=0,skip=cfg().skip;
  var pc=new Map();
  function add(e,b,svg,cell){var p=cell?e.parentNode.parentNode:e.parentNode,q=pc.get(p);if(!q){q=p.getBoundingClientRect();q={x:q.left,y:q.top,k:p.tagName+(p.getAttribute('class')||'')+(p.id||'')};pc.set(p,q)}
   out.push({e:e,s:(svg?'s':'h')+sig(e),x:b.left-rr.left,y:b.top-rr.top,w:b.width,h:b.height,svg:svg,board:svg||cell,px:b.left-q.x,py:b.top-q.y,pk:q.k})}
  (function walk(p,cell){for(var e=p.firstElementChild;e&&n<900;e=e.nextElementSibling){
   if(e.matches(BAN)||(skip&&e.matches(skip)))continue;
   if(e.tagName.toLowerCase()==='svg'){svgWalk(e);continue}
   n++;var b=e.getBoundingClientRect();if(!b.width&&!b.height&&getComputedStyle(e).display!=='contents')continue;
   var ok=b.width>=12&&b.width<=230&&b.height>=12&&b.height<=230;
   var c=e.getAttribute('class')||'',f=c.split(' ')[0],q=0;
   /* a cell of a board (many equal neighbours): what matters is what stands on it */
   if(ok&&!cell&&f&&p.childElementCount>=6){for(var z=p.firstElementChild;z&&q<17;z=z.nextElementSibling)if((z.getAttribute('class')||'').split(' ')[0]===f)q++;
    if(q>=16||(q>=6&&p.previousElementSibling&&p.className&&p.previousElementSibling.className===p.className&&p.parentNode.childElementCount>=6)){walk(e,true);continue}}
   if(ok&&(cell?(piece(e)||e.childElementCount===0&&e.textContent.trim().length<4||!!e.querySelector('svg,img')):piece(e))){
    if(!cell&&(b.height<22||LBL.test(c)))continue;add(e,b,false,cell);continue}
   walk(e,false)}})(R,false);
  function svgWalk(s){var sb=s.getBoundingClientRect();if(sb.width<120||sb.height<80)return;
   (function w(p,dep){for(var e=p.firstElementChild;e&&n<900;e=e.nextElementSibling){var t=e.tagName.toLowerCase();if(t==='defs'||t==='text'||t==='title'||t==='line'||t==='style')continue;n++;
    if(HINT.test(e.getAttribute('class')||''))continue;
    var b=e.getBoundingClientRect();if(b.width<7||b.height<7)continue;
    if(b.width<=Math.min(130,sb.width*.3)&&b.height<=Math.min(130,sb.height*.3)){add(e,b,true);continue}
    if(t==='g'&&dep<4)w(e,dep+1)}})(s,0)}
  return out}
 function nums(R){var o={};R.querySelectorAll('.pts,.score,.sc,.coins,.vp,.points,.total,[class*="score"],[class*="Score"]').forEach(function(e){if(e.childElementCount>1)return;var t='';for(var c=e.firstChild;c;c=c.nextSibling)if(c.nodeType===3)t+=c.nodeValue;t=t||e.textContent;
   var m=/^\s*\D{0,3}(-?[\d,]{1,8})/.exec(t);if(!m||t.length>14||/:/.test(t))return;var k=(e.getAttribute('class')||'').split(' ')[0];(o[k]=o[k]||[]).push({e:e,v:+m[1].replace(/,/g,'')})});return o}
 function busy(e){try{return e.getAnimations&&e.getAnimations().length>0||getComputedStyle(e).animationName!=='none'}catch(x){return false}}
 var last=null,lastR=null,lastN=null,lastW=0,stats={moved:0,entered:0,dice:0,scores:0,runs:0,ms:0};
 function key(o){return Math.round(o.x/3)+','+Math.round(o.y/3)}
 function diff(){var R=root();if(!R){last=null;lastN=null;return}
  if(!on()){last=null;lastN=null;return}
  var t0=performance.now(),mv=moves(),now=mv?collect(R):[],N=nums(R);
  if(lastR===R&&lastW===innerWidth){if(last&&mv)animate(last,now);if(lastN)scores(lastN,N)}
  last=now;lastR=R;lastN=N;lastW=innerWidth;stats.runs++;stats.ms=Math.max(stats.ms,performance.now()-t0);
  /* a page too heavy to compare quickly (old TVs): stop comparing pieces, keep the rest */
  slow=performance.now()-t0>45?slow+1:0;if(slow>=3)W.GNFX=Object.assign({},cfg(),{moves:false})}
 var slow=0;
 function cls(s){var m=/class="([^"]*)"/.exec(s);return m?m[1].trim():''}
 function lift(e,cell){[e].concat(cell?[e.parentNode]:[]).forEach(function(x){var o=x.style.zIndex,p=x.style.position;if(getComputedStyle(x).position==='static')x.style.position='relative';x.style.zIndex=50;setTimeout(function(){x.style.zIndex=o;x.style.position=p},560)})}
 function nocls(s){return s.replace(/ class="[^"]*"/g,'')}
 function group(a){var m=new Map();a.forEach(function(o){var g=m.get(o.s);if(g)g.push(o);else m.set(o.s,[o])});return m}
 function animate(A,B){if(!B.length)return;var ga=group(A),gb=group(B),mvs=[],ent=[],common={},same=0;
  /* the whole table slid because a line of text came or went: ignore that much */
  gb.forEach(function(bs,s){var as=ga.get(s);if(as&&as.length===1&&bs.length===1){var k=Math.round(bs[0].x-as[0].x)+','+Math.round(bs[0].y-as[0].y);common[k]=(common[k]||0)+1;same++}});
  var ck=Object.keys(common).sort(function(a,b){return common[b]-common[a]})[0],sx=0,sy=0;if(ck&&same>=3&&common[ck]>same*.5){sx=+ck.split(',')[0];sy=+ck.split(',')[1]}
  var gone=[],aPos={};A.forEach(function(o){aPos[key({x:o.x+sx,y:o.y+sy})]=o});
  gb.forEach(function(bs,s){var as=(ga.get(s)||[]).slice(),rest=[],more=bs.length-as.length,one=as.length===1&&bs.length===1;
   bs.forEach(function(b){for(var i=0;i<as.length;i++)if((Math.abs(as[i].x+sx-b.x)<4&&Math.abs(as[i].y+sy-b.y)<4)||(as[i].pk===b.pk&&Math.abs(as[i].px-b.px)<4&&Math.abs(as[i].py-b.py)<4)){as.splice(i,1);return}rest.push(b)});
   if(!rest.length)return;
   /* a move: the only one of its kind, or one or two board pieces that left one spot and appeared on another */
   if(one||(rest[0].board&&more===0&&rest.length<=2&&as.length===rest.length)){rest.forEach(function(b){var bi=0,bd=1e9;as.forEach(function(a,i){var q=Math.hypot(a.x+sx-b.x,a.y+sy-b.y);if(q<bd){bd=q;bi=i}});var a=as.splice(bi,1)[0];if(a)mvs.push([b,a.x+sx-b.x,a.y+sy-b.y,a])});return}
   /* really new: there are more of them than before */
   if(more>0&&!(bs[0].svg&&more>6))rest.slice(-more).forEach(function(b){ent.push(b)})});
  var fresh=ent.length>Math.max(14,B.length*.55);if(fresh)ent=[]; /* a new screen, not a move */
  if(mvs.length>10)mvs=[];
  var d0=stats.dice,e0=stats.entered,m0=stats.moved;
  mvs.forEach(function(m,i){var b=m[0],dx=m[1],dy=m[2],far=Math.hypot(dx,dy);if(far<5||busy(b.e))return;
   if(b.svg){var c=b.e.parentNode.getScreenCTM&&b.e.parentNode.getScreenCTM();if(!c)return;var q=c.a*c.d-c.b*c.c;if(!q)return;var ux=(c.d*dx-c.c*dy)/q,uy=(c.a*dy-c.b*dx)/q;dx=ux;dy=uy}
   if(!b.svg)lift(b.e,b.board);
   b.e.animate([{translate:dx+'px '+dy+'px'},{translate:'0px 0px'}],{duration:Math.min(520,240+far*.5),easing:'cubic-bezier(.2,.8,.25,1)'});stats.moved++});
  ent.slice(0,14).forEach(function(b,i){if(busy(b.e))return;var o=aPos[key(b)],c=b.e.getAttribute('class')||'';
   if(DICE.test(c)){b.e.animate([{rotate:'-300deg',scale:'.6'},{rotate:'20deg',scale:'1.12',offset:.75},{rotate:'0deg',scale:'1'}],{duration:480,delay:i*45,fill:'backwards',easing:'ease-out'});stats.dice++;return}
   if(b.svg)b.e.style.transformBox='fill-box',b.e.style.transformOrigin='50% 50%';
   if(o&&Math.abs(o.w-b.w)<4&&nocls(o.s)===nocls(b.s))return; /* only its highlight changed */
   if(o&&!b.svg&&Math.abs(o.w-b.w)<4){ /* same spot, new face: quick flip */
    if(/\d/.test(b.s)&&o.s.replace(/\d+/g,'')===b.s.replace(/\d+/g,'')||cls(o.s)===cls(b.s))b.e.animate([{scale:'1'},{scale:'1.07',offset:.4},{scale:'1'}],{duration:260,easing:'ease-out'});
    else b.e.animate([{scale:'.12 1'},{scale:'1 1'}],{duration:200,easing:'ease-out'})}
   else b.e.animate([{scale:'.55',opacity:0},{scale:'1.06',opacity:1,offset:.7},{scale:'1',opacity:1}],{duration:280,delay:Math.min(i*35,240),fill:'backwards',easing:'ease-out'});
   stats.entered++});
  fill(stats.dice>d0?'roll':stats.moved>m0?(mvs[0][0].board?'place':'slide'):stats.entered>e0?'card':'')}
 /* a soft sound for a move the game itself left silent */
 function fill(k){if(k&&W.__gnsnd)W.__gnsnd.fill(k)}
 function scores(A,B){var made=0;for(var k in B){var a=A[k],b=B[k];if(!a||a.length!==b.length)continue;for(var i=0;i<b.length&&made<6;i++){var v=b[i].v-a[i].v;if(!v||!isFinite(v)||Math.abs(v)>1e6)continue;var r=b[i].e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;made++;stats.scores++;if(v>0)fill('ding');
   if(Element.prototype.animate)b[i].e.animate([{transform:'scale(1)'},{transform:'scale(1.35)',offset:.35},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});
   var f=d.createElement('div');f.className='gnfxN';f.textContent=(v>0?'+':'−')+Math.abs(v).toLocaleString();f.style.cssText='position:fixed;z-index:9000;pointer-events:none;left:'+(r.left+r.width/2)+'px;top:'+(r.top-4)+'px;font:900 '+(innerWidth>1500?30:19)+'px system-ui,sans-serif;color:'+(v>0?'#7CF29A':'#FF9B8F')+';text-shadow:0 2px 6px #000,0 0 3px #000;transform:translate(-50%,-50%)';d.body.appendChild(f);
   if(f.animate)f.animate([{transform:'translate(-50%,-20%) scale(.6)',opacity:0},{transform:'translate(-50%,-90%) scale(1.15)',opacity:1,offset:.25},{transform:'translate(-50%,-210%) scale(1)',opacity:0}],{duration:1100,easing:'ease-out',fill:'forwards'});
   setTimeout(function(x){x.remove()},1120,f)}}}
 function confetti(){if(!on()||d.getElementById('gnfxC'))return;var own=[].some.call(d.scripts,function(s){return !s.src&&/confetti/i.test(s.textContent)});if(own&&!cfg().confetti)return;
  var c=d.createElement('canvas');c.id='gnfxC';c.width=innerWidth;c.height=innerHeight;c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:9001;pointer-events:none';d.body.appendChild(c);
  var x=c.getContext('2d'),col=['#f4c24a','#e5484d','#3fbf6f','#4aa3f0','#c77dff','#fff6e4'],P=[];for(var i=0;i<110;i++)P.push({x:innerWidth*(i%2?.12:.88),y:innerHeight*.75,u:(i%2?1:-1)*(2+Math.random()*7)*innerWidth/700,v:-(8+Math.random()*9)*innerHeight/800,r:Math.random()*6,w:5+Math.random()*7,c:col[i%6],s:(Math.random()-.5)*.4});
  var t0=performance.now(),lt=t0;(function f(t){var k=Math.min(3,(t-lt)/16.7);lt=t;x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.x+=p.u*k;p.y+=p.v*k;p.v+=.28*k*innerHeight/800;p.u*=Math.pow(.985,k);p.r+=p.s*k;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-(t-t0)/2600);x.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);x.restore()});if(t-t0<2600)requestAnimationFrame(f);else c.remove()})(t0)}
 d.addEventListener('gn:over',function(e){if(e.detail&&e.detail.won===false)return;setTimeout(confetti,250)});
 /* buttons give a little when pressed */
 var st=d.createElement('style');st.textContent='@media (prefers-reduced-motion:no-preference){.btn:active,button.btn:active{scale:.97}}';d.head.appendChild(st);
 /* Motion switch in the ☰ sheet */
 function sw(){var P=d.querySelector('#gncS .p');if(!P||P.querySelector('[data-gnfx]'))return;var s=P.querySelector('[data-k="snd"]');if(!s)return;var b=d.createElement('button');b.className='i';b.setAttribute('data-gnfx','1');
  function draw(){var v=null;try{v=localStorage.getItem('gn_fx')}catch(e){}b.innerHTML='<span class="e">✨</span>Motion<span class="sw'+(v!=='0'?' on':'')+'"></span>'}draw();
  b.onclick=function(e){e.stopPropagation();try{localStorage.setItem('gn_fx',localStorage.getItem('gn_fx')==='0'?'1':'0')}catch(x){}last=null;draw()};s.insertAdjacentElement('afterend',b)}
 var ig=/^(gn|toast|sheet)/i;
 function boot(){new MutationObserver(function(ms){var go=false,sh=false;for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t===d.body){sh=true;continue}if(ig.test(t.id||'')||(t.closest&&t.closest('#gncS,#gnGoS,#sheet,.toast,#toast,#gnTip,.gnLrn')))continue;go=true;break}if(sh)sw();if(go)try{diff()}catch(e){W.__gnfx.err=String(e)}}).observe(d.body,{childList:true,subtree:true});try{diff()}catch(e){}}
 W.__gnfx={stats:stats,confetti:confetti,diff:diff,on:on};
 if(d.body)boot();else d.addEventListener('DOMContentLoaded',boot);
}catch(e){}})();

/* gnsnd v1 (Dec 23, 2026): richer shared sounds. Games call SFX.card(), SFX.coin(n), SFX.win()…; the plain beeps behind the common
   names are swapped for synthesized card, wood, coin, dice and bell sounds. Sounds a game made specially are kept. Nothing is downloaded.
   Obeys the game's own sound setting and the ☰ Sound switch (which mutes every AudioContext). window.GNFX={sounds:false} keeps a game's originals. */
(function(){try{
 var W=window,SEG=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean).pop()||'';if(W.__gnsnd||SEG==='lcr'||SEG==='werewolf')return;
 var C=null,NB=null;
 function ctx(){if(!C||C.__gndead||C.state==='closed'){var A=W.AudioContext||W.webkitAudioContext;if(!A)return null;C=new A()}if(C.state!=='running')C.resume();return C}/* 'interrupted' is what an iPhone says after leaving the app */
 function quiet(){try{if(W.__gnq&&W.__gnq())return true}catch(e){}try{if(S&&(S.sound===false||S.snd===false||S.sound===0))return true}catch(e){}try{if(FAST)return true}catch(e){}return (W.GNFX||{}).sounds===false}
 var soft=1;function out(c){if(!c.__g){var g=c.createGain();g.gain.value=.9;var k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;g.connect(k);k.connect(c.destination);c.__g=g}return c.__g}
 function nbuf(c){if(!NB||NB.sampleRate!==c.sampleRate){NB=c.createBuffer(1,c.sampleRate,c.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB}
 var R=function(a,b){return a+Math.random()*(b-a)};
 function noise(c,t,dur,type,f0,f1,q,v){var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=nbuf(c);f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*soft,t+Math.min(.012,dur*.25));g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(out(c));s.start(t,Math.random()*.4,dur+.05)}
 function osc(c,t,dur,f0,f1,type,v){var o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*soft,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(out(c));o.start(t);o.stop(t+dur+.03)}
 /* building blocks */
 function mar(c,t,f,v,d){osc(c,t,d||.45,f,f,'sine',v);osc(c,t,(d||.45)*.3,f*3.93,f*3.93,'sine',v*.28);noise(c,t,.012,'bandpass',f*2,f*2,1,v*.25)} /* marimba */
 function bell(c,t,f,v,d){[1,2.01,2.76,5.4].forEach(function(m,i){osc(c,t,d/(1+i*.7),f*m,f*m,'sine',v/(1+i*1.3))})}
 function wood(c,t,f,v){v*=1.7;osc(c,t,.085,f*1.5,f,'sine',v);noise(c,t,.02,'bandpass',f*6,f*5,1.2,v*.5)}
 function swish(c,t,v){v*=2.4;noise(c,t,.11,'bandpass',R(1500,1900),R(4600,5600),.8,v);noise(c,t+.07,.035,'lowpass',900,500,.7,v*1.1)}
 function clink(c,t,v){var f=R(2450,2800);[1,1.63,2.33].forEach(function(m,i){osc(c,t,.24-.05*i,f*m,f*m,'sine',v/(1+i*.6))});noise(c,t,.008,'highpass',5000,5000,.7,v*.6)}
 var K={
  tap:function(c,t){wood(c,t,R(300,340),.24)},
  card:function(c,t){swish(c,t,.24)},
  draw:function(c,t){swish(c,t,.22)},
  slide:function(c,t){swish(c,t,.2)},
  page:function(c,t){noise(c,t,.2,'bandpass',900,4200,.7,.42);noise(c,t+.16,.05,'lowpass',1200,600,.7,.34)},
  flip:function(c,t){swish(c,t,.2);noise(c,t+.09,.03,'highpass',2600,2600,.7,.16)},
  deal:function(c,t){for(var i=0;i<4;i++)swish(c,t+i*.09,.2)},
  shuffle:function(c,t){for(var i=0;i<11;i++)noise(c,t+i*.034+R(0,.008),.03,'bandpass',R(2200,3600),R(1800,2600),1,.24+.08*Math.sin(i/3));noise(c,t+.44,.12,'lowpass',1100,500,.7,.24)},
  coin:function(c,t,n){n=Math.max(1,Math.min(+n||1,5));for(var i=0;i<n;i++)clink(c,t+i*.075+R(0,.012),.075)},
  chip:function(c,t){noise(c,t,.02,'bandpass',2600,2300,3,.7);osc(c,t,.05,1500,1350,'sine',.1);noise(c,t+.05,.018,'bandpass',2900,2600,3,.5)},
  clink:function(c,t){clink(c,t,.085);clink(c,t+.06,.05)},
  place:function(c,t){wood(c,t,R(180,210),.3)},
  tile:function(c,t){wood(c,t,R(230,270),.24);noise(c,t,.02,'bandpass',3000,2600,2,.12)},
  disc:function(c,t){wood(c,t,R(200,240),.24);wood(c,t+.07,R(210,250),.1)},
  step:function(c,t){wood(c,t,R(260,320),.18)},
  pick:function(c,t){wood(c,t,R(330,370),.16)},
  take:function(c,t){wood(c,t,R(280,320),.18)},
  clack:function(c,t){wood(c,t,R(240,280),.28)},
  roll:function(c,t){var x=0;for(var i=0;i<9;i++){var v=.7*(1-i/12);noise(c,t+x,.03,'bandpass',R(900,2400),R(700,1500),2.2,v);osc(c,t+x,.03,R(240,420),180,'sine',v*.4);x+=R(.028,.05)+i*.007}},
  turn:function(c,t){mar(c,t,784,.17);mar(c,t+.11,1046.5,.17)},
  good:function(c,t){mar(c,t,659,.18);mar(c,t+.08,784,.18);mar(c,t+.16,1046.5,.19)},
  yes:function(c,t){mar(c,t,784,.18);mar(c,t+.09,1174.7,.18)},
  ding:function(c,t){bell(c,t,1318.5,.11,1.1)},
  buy:function(c,t){clink(c,t,.07);clink(c,t+.07,.06);mar(c,t+.1,523,.15);mar(c,t+.17,784,.16)},
  bad:function(c,t){mar(c,t,233,.24,.3);mar(c,t+.13,185,.24,.4)},
  no:function(c,t){mar(c,t,208,.24,.25);mar(c,t+.1,196,.22,.3)},
  attack:function(c,t){osc(c,t,.22,150,55,'sine',.42);noise(c,t,.09,'lowpass',1600,300,.8,.3)},
  pop:function(c,t){osc(c,t,.09,320,980,'sine',.3)},
  reveal:function(c,t){noise(c,t,.42,'bandpass',350,3600,1.4,.16);bell(c,t+.38,1046.5,.1,.9);mar(c,t+.38,1568,.1)},
  lose:function(c,t){[440,415.3,349.2,261.6].forEach(function(f,i){mar(c,t+i*.2,f,.18,.55)})},
  win:function(c,t){[523.3,659.3,784,1046.5].forEach(function(f,i){mar(c,t+i*.1,f,.18,.5)});var u=t+.44;[523.3,659.3,784,1046.5].forEach(function(f){osc(c,u,1.1,f,f,'triangle',.055);osc(c,u,1.1,f*1.004,f*1.004,'sine',.045)});bell(c,u,1568,.07,1.4);for(var i=0;i<6;i++)bell(c,u+.12+i*.085,R(2000,3600),.022,.5)}
 };
 K.dice=K.roll;K.done=K.good;K.ok=K.yes;K.chime=K.ding;
 var last={},swapped=[];
 /* fill(): a quiet sound for a visible move, only when the game played nothing around it */
 var heard=0,filled=0,has=false,fills=0;
 try{var P=AudioScheduledSourceNode.prototype,o0=P.start;P.start=function(){heard=performance.now();return o0.apply(this,arguments)}}catch(e){}
 try{var p0=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){heard=performance.now()+1500;return p0.apply(this,arguments)}}catch(e){}
 function fill(n){if(!has||(W.GNFX||{}).fill===false||performance.now()-filled<650)return;filled=performance.now();setTimeout(function(){if(performance.now()-heard<520||quiet())return;var ua=navigator.userActivation;if(ua&&!ua.hasBeenActive)return;fills++;soft=.55;play(n);soft=1},110)}
 function play(n,arg){if(quiet())return;var c=ctx();if(!c)return;var now=c.currentTime;if(last[n]&&now-last[n]<.03)return;last[n]=now;try{K[n](c,now+.004,arg)}catch(e){}}
 function plain(f,n){var s=String(f);if(f.length&&n!=='coin')return false; /* pitch depends on play: keep */ if(n==='yes'&&(s.match(/\d{3,4}/g)||[]).length>3)return false;return s.length<330&&/tone\(|beep\(|note\(|blip\(/.test(s)&&!/createBuffer|noise|Audio\(/.test(s)}
 function install(){var X=null;try{X=SFX}catch(e){}if(!X||typeof X!=='object'||Object.isFrozen(X))return;has=true;Object.keys(K).forEach(function(n){if(typeof X[n]==='function'&&plain(X[n],n)){X[n]=function(a){play(n,a)};swapped.push(n)}})}
 W.__gnsnd={K:K,play:play,P:{noise:noise,osc:osc,mar:mar,bell:bell,wood:wood,swish:swish,clink:clink,R:R},fill:fill,get fills(){return fills},swapped:swapped,out:out};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
}catch(e){}})();

/* gnsafe v1 (Dec 23, 2026): a computer player can never freeze a game. Every computer move is tried on a copy first; if the rules refuse it
   (or the computer's thinking fails), another legal move is used instead, so the turn always goes on. */
(function(){try{
 function wrap(E){if(E.__safe)return;var bot=E.bot;function cp(g){return E.clone?E.clone(g):JSON.parse(JSON.stringify(g))}
  function works(g,m){try{var c=cp(g),a=JSON.stringify(c),r=E.act(c,m);return !((r===false||r==null||typeof r==='string')&&JSON.stringify(c)===a)}catch(e){return false}}
  try{E.bot=function(g){var m=null,bad=null;try{m=bot.apply(this,arguments)}catch(e){bad=e}
   if(m!=null&&typeof m!=='string'&&typeof m!=='number')return m;
   if(m!=null&&works(g,m))return m;
   var o;try{o=E.dec(g).opts}catch(e){}if(!Array.isArray(o)||!o.length){if(bad)throw bad;return m}
   o=o.map(function(x){return x&&typeof x==='object'?x.id:x}).filter(function(x){return x!=null&&x!==m}).sort(function(a,b){return (/^(back|undo|cancel)/.test(a)?1:0)-(/^(back|undo|cancel)/.test(b)?1:0)});
   for(var i=0;i<o.length&&i<80;i++)if(works(g,o[i])){(window.__gnsafe=window.__gnsafe||[]).push([String(m),String(o[i])]);return o[i]}
   if(bad)throw bad;return m};E.__safe=bot}catch(e){}}
 function find(){Object.keys(window).forEach(function(k){if(k.slice(0,2)!=='__')return;var v;try{v=window[k]}catch(e){return}if(!v||typeof v!=='object'||v.nodeType)return;
  Object.keys(v).forEach(function(n){var E;try{E=v[n]}catch(e){return}if(E&&typeof E==='object'&&typeof E.newGame==='function'&&typeof E.dec==='function'&&typeof E.act==='function'&&typeof E.bot==='function'&&E.bot.length<3&&!Object.isFrozen(E))wrap(E)})})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',find);else find();
}catch(e){}})();
