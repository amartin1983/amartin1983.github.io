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
  if(ent.length>Math.max(14,B.length*.55))ent=[]; /* a new screen, not a move */
  if(mvs.length>10)mvs=[];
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
   stats.entered++})}
 function scores(A,B){var made=0;for(var k in B){var a=A[k],b=B[k];if(!a||a.length!==b.length)continue;for(var i=0;i<b.length&&made<6;i++){var v=b[i].v-a[i].v;if(!v||!isFinite(v)||Math.abs(v)>1e6)continue;var r=b[i].e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;made++;stats.scores++;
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
