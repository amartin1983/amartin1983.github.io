/* gnrapid v1 (Dec 24, 2026): 🔥 Rapid fire on the TV, for every trivia game. A question comes up, the room yells, the host shows the answer, next.
   No phones. One big button does everything (Show the answer, then Next), so the host only keeps pressing OK on the remote.
   Optional: two to four teams keep score (after each answer, click who got it), and a clock that shows the answer and moves on by itself.
   Each game only supplies a function that returns its questions: {cat, q, big, list, opts, ask, a, more, hints:[...], note}. */
(function(){"use strict";if(window.GNRF)return;
var W=window,d=document,SEG=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"";
function ls(k,v){try{if(v===undefined){var x=localStorage.getItem(k);return x==null?null:JSON.parse(x)}localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function R(n){return Math.floor(Math.random()*n)}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function num(x,u){return u==="yr"?String(x):Number(x).toLocaleString("en-US")+(u?" "+u:"")}
/* some questions make no sense without their choices ("Which of these..."); the rest keep them as a hint */
function need(q){return /\b(of these|of the following|which one|odd or even|true or false)\b/i.test(q)}
function mc(cat,q,a,w,f){var o=sh([a].concat(w));return{cat:cat,q:q,opts:o,hide:!need(q),a:String(a),more:f}}
function fromQ(G,q){if(q.k==="herd")return null;var c=G?G.e+" "+G.n:"";
 if(q.k==="num")return{cat:c,q:q.t,big:q.big,a:q.yr?String(q.a):num(q.a,q.u),more:q.f,note:q.big||q.yr?"Closest year wins":"Closest guess wins"};
 var o=q.o.map(String),A=o[q.c],survey=/survey/i.test(q.sub||"");return{cat:c,q:q.t,ask:survey?"What was the #1 answer?":q.sub,big:q.big,list:q.list,opts:o,hide:o.length>2&&!need(q.t),a:A,more:q.f}}
function games(ns,o){var E=W[ns],g=E.newGame({players:[{name:"A",bot:0},{name:"B",bot:0}],opts:o,seed:R(2147483647)}),out=[];g.seq.forEach(function(s){var G=E.GAMES.filter(function(x){return x.k===s.k})[0];s.qs.forEach(function(q){out.push(fromQ(G,q))})});return out.filter(Boolean)}
var SRC={
 smart10:function(){return W.ST.C.map(function(c){var it=c[2][R(c[2].length)];return{cat:"🔟 Smart 10",q:c[0],big:it[0],opts:c[1].slice(),a:c[1][it[1]],more:it[2]||""}})},
 timeline:function(){return W.TL.C.map(function(c){return{cat:W.TL.CATS[c[0]],q:"What year?",big:c[1],a:String(c[2]),note:"Closest year wins"}})},
 linkee:function(){return W.LK.C.map(function(c){var a=c[1].map(function(x){return x[1]});return{cat:"🔗 Linkee",q:"What links these?",list:a.slice(0,2),grow:a.slice(2),a:c[0]}})},
 triviamurder:function(){return W.TM.Q.map(function(q){return mc("🔪 Trivia",q[0],q[1],q.slice(2,5))})},
 disneytrivia:function(){var l=1;try{l=GO.lvl||1}catch(e){}return games("DT",{per:5,laps:3,lvl:l})},
 lightningtrivia:function(){return games("LT",{per:5,laps:3})},
 shotinthedark:function(){return W.SD.Q.map(function(q){return{cat:W.SD.CATS[q[0]],q:q[1],a:num(q[2],q[3]),more:q[4],note:q[3]==="yr"?"Closest year wins":"Closest guess wins"}})},
 witsandwagers:function(){return WW_Q.map(function(q){var c=WW_CATS[q[0]]||{};return{cat:(c.emo||"")+" "+(c.name||""),q:q[2],a:num(q[3],q[4]),more:q[5],note:q[4]==="yr"?"Closest year wins":"Closest guess wins"}})},
 surveysays:function(){return W.SY.Q.map(function(q){return{cat:"📋 Survey Says",q:q[0],ask:"What was the #1 answer?",a:q[1][0][0],board:q[1].map(function(x){return[x[0],x[1]]})}})},
 wise:function(){return WO_DECK.map(function(x){return{cat:"🦉 "+x[0]+" saying",q:"Finish the saying",big:x[1]+" …",a:x[2],note:"Closest ending wins"}})},
 popcorn:function(){var P=W.PP;return P.pool(Object.assign({},GO,{ret:[]})).map(function(i){var m=P.DECK[i];return{cat:"🍿 "+m.g,q:"Name the movie",big:m.s,a:m.a,hints:["👥 "+m.c,"💬 "+m.q,"🎭 "+m.ch]}})},
 poorlyexplained:function(){return PE_CARDS.map(function(c){var k=W.PX.CATS[c[0]];return{cat:k.emo+" "+k.name,q:"What is it?",big:c[2],a:c[3],hints:["💡 "+c[4],"🔤 "+W.PX.letters(c[3])]}})}
};
var css=d.createElement("style");css.textContent=
"#gnRF{position:fixed;inset:0;z-index:99980;color:#fff;font:700 20px/1.3 system-ui,-apple-system,sans-serif;background:radial-gradient(ellipse at 50% 0,#7a1fd0 0,#3a0f86 45%,#160638 100%);display:flex;flex-direction:column;overflow:hidden}#gnRF *{box-sizing:border-box}"+
"#gnRF .tp{flex:none;display:flex;align-items:center;gap:12px;padding:12px 18px}#gnRF .ct{background:rgba(255,255,255,.16);border-radius:99px;padding:8px 18px;font-size:clamp(16px,1.9vw,34px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#gnRF .gr{flex:1}#gnRF .sc{border-radius:99px;padding:8px 18px;font-size:clamp(17px,2vw,36px);font-weight:900;white-space:nowrap}#gnRF .n{opacity:.8;font-size:clamp(15px,1.6vw,28px);white-space:nowrap}"+
"#gnRF .x{border:2px solid rgba(255,255,255,.4);background:none;color:#fff;border-radius:99px;font:800 clamp(15px,1.5vw,26px) system-ui;padding:8px 18px;cursor:pointer}"+
"#gnRF .md{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 5vw;overflow:hidden}#gnRF .in{width:100%;display:flex;flex-direction:column;align-items:center;gap:.32em;font-size:var(--z)}"+
"#gnRF .q{font-size:1em;font-weight:900;line-height:1.16;text-wrap:balance}#gnRF .q.s{font-size:.52em;color:#ffd23f}#gnRF .bg{font-size:1em;font-weight:900;line-height:1.16;text-wrap:balance}#gnRF .ak{font-size:.46em;color:#ffd23f;font-weight:800}#gnRF .nt{font-size:.38em;opacity:.85}"+
"#gnRF .ls{display:flex;flex-wrap:wrap;gap:.35em;justify-content:center;font-size:.6em}#gnRF .ls b{background:#fff;color:#2a0f5c;border-radius:.5em;padding:.2em .7em;animation:rfin .3s cubic-bezier(.3,1.6,.5,1)}#gnRF .rop{display:flex;flex-wrap:wrap;gap:.4em;justify-content:center;font-size:.5em}#gnRF .rop span{border:.09em solid rgba(255,255,255,.55);border-radius:.6em;padding:.25em .9em;font-weight:800}#gnRF .rop.dn span{opacity:.35}#gnRF .rop.dn .r{opacity:1;background:#1fa55a;border-color:#1fa55a}"+
"#gnRF .hn{font-size:.46em;font-weight:700;background:rgba(0,0,0,.28);border-radius:.6em;padding:.3em .9em}#gnRF .an{font-size:1.2em;font-weight:900;line-height:1.08;color:#1c0a40;background:#ffd23f;border-radius:.35em;padding:.16em .6em;animation:rfin .35s cubic-bezier(.3,1.7,.5,1);text-wrap:balance}@keyframes rfin{from{transform:scale(.5);opacity:0}}#gnRF .mo{font-size:.4em;font-weight:600;opacity:.95;max-width:44em}"+
"#gnRF .bd{display:grid;grid-template-columns:1fr 1fr;gap:.25em .7em;font-size:.44em;width:min(100%,24em)}#gnRF .bd div{display:flex;justify-content:space-between;gap:1em;background:rgba(255,255,255,.14);border-radius:.4em;padding:.18em .7em}"+
"#gnRF .bt{flex:none;display:flex;gap:14px;justify-content:center;align-items:stretch;padding:12px 24px 22px;flex-wrap:wrap}#gnRF .bt button{border:0;border-radius:18px;padding:15px 30px;font:900 clamp(20px,2.4vw,42px) system-ui;color:#fff;background:rgba(255,255,255,.18);cursor:pointer}#gnRF .bt .go{background:#ffd23f;color:#2a1d0a;min-width:36vw}#gnRF button:focus,#gnRF .bt button:hover{outline:5px solid #fff;outline-offset:2px}"+
"#gnRF .ck{position:absolute;left:0;top:0;height:7px;background:#ffd23f;width:100%}#gnRF .ck.lo{background:#ff5a4a}#gnRF .tm{font-size:clamp(22px,2.8vw,50px);font-weight:900;min-width:1.6em;text-align:center}";
d.head.appendChild(css);
var o=null,Q=[],q=null,st="ask",hn=0,N=0,T=[],SC=[],clk=0,iv=0,t0=0,late=0,AC=null,lead=null;
function tone(f,l,at){try{if(typeof S!=="undefined"&&S&&S.sound===false)return}catch(e){}try{AC=AC||new(W.AudioContext||W.webkitAudioContext)();var s=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(at||0);s.type="triangle";s.frequency.value=f;g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+l)}catch(e){}}
var kid=function(x){var s=(x.big||"")+x.q+x.a,h=0,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h};
function more(){var seen=ls("gnrf_"+SEG)||[],all=sh(SRC[SEG]()),fresh=all.filter(function(x){return seen.indexOf(kid(x))<0});if(fresh.length<10){ls("gnrf_"+SEG,seen.slice(-Math.floor(all.length/3)));fresh=all}Q=fresh}
function next(){if(!Q.length)more();q=Q.pop();var seen=ls("gnrf_"+SEG)||[];seen.push(kid(q));ls("gnrf_"+SEG,seen.slice(-900));st="ask";hn=0;N++;tone(520,.12);tone(780,.14,.08);draw();tick()}
function hints(){return(q.hide?1:0)+(q.grow?q.grow.length:0)+(q.hints?q.hints.length:0)}
function show(){st="ans";[523,659,784].forEach(function(f,i){tone(f,.25,i*.07)});draw();tick()}
function award(i){if(i>=0){SC[i]++;tone(1047,.3)}next()}
function team(i){return T[i]+" team"}
function col(n){return W.gnTeamCol?W.gnTeamCol(n):""}
function body(){var s=hn,L=(q.list||[]).slice(),op="",h="",dn=st==="ans";if(q.grow)L=L.concat(dn?q.grow:q.grow.slice(0,s));
 if(q.opts&&(dn?(!q.hide||s):!q.hide||s))op='<div class="rop'+(dn?" dn":"")+'">'+q.opts.map(function(x){return"<span"+(dn&&x===q.a?' class="r"':"")+">"+esc(x)+"</span>"}).join("")+"</div>";
 if(q.hints&&!dn)h=q.hints.slice(0,s).map(function(x){return'<div class="hn">'+esc(x)+"</div>"}).join("");
 var sub=!!(q.big||L.length);
 return'<div class="q'+(sub?" s":"")+'">'+esc(q.q)+"</div>"+(q.big?'<div class="bg">'+esc(q.big)+"</div>":"")+(L.length?'<div class="ls">'+L.map(function(x){return"<b>"+esc(x)+"</b>"}).join("")+"</div>":"")+(q.ask&&!dn?'<div class="ak">'+esc(q.ask)+"</div>":"")+op+h+(q.note&&!dn?'<div class="nt">'+esc(q.note)+"</div>":"")+
  (dn?'<div class="an">'+esc(q.a)+"</div>"+(q.board?'<div class="bd">'+q.board.map(function(x,i){return"<div><span>"+(i+1)+". "+esc(x[0])+"</span><b>"+x[1]+"</b></div>"}).join("")+"</div>":q.more?'<div class="mo">'+esc(q.more)+"</div>":""):"")}
function draw(){if(!o){o=d.createElement("div");o.id="gnRF";o.addEventListener("click",hit);d.body.appendChild(o)}late=Date.now();var b;
 if(st==="ask")b='<button type="button" class="go" data-r="show">👀 Show the answer</button>'+(hn<hints()?'<button type="button" data-r="hint">💡 '+(q.hide&&!q.hints?"Show the choices":"Hint")+"</button>":"");
 else if(st==="ans"&&T.length)b=T.map(function(t,i){return'<button type="button" data-r="t'+i+'" style="'+col(team(i))+'">✔ '+esc(team(i))+"</button>"}).join("")+'<button type="button" data-r="t-1">Nobody</button>';
 else if(st==="ans")b='<button type="button" class="go" data-r="next">➡️ Next question</button>';
 else b='<button type="button" class="go" data-r="again">🔄 Play again</button><button type="button" data-r="quit">Done</button>';
 var end=st==="end",mx=Math.max.apply(null,SC.concat(0)),W1=T.filter(function(t,i){return SC[i]===mx});
 o.innerHTML='<div class="ck" style="display:none"></div><div class="tp"><span class="ct">'+(end?"🔥 Rapid fire":esc(q.cat))+'</span><span class="n">#'+N+'</span><span class="gr"></span>'+(clk&&!end?'<span class="tm"></span>':"")+T.map(function(t,i){return'<span class="sc" style="'+col(team(i))+'">'+esc(t)+" "+SC[i]+"</span>"}).join("")+(end?"":'<button type="button" class="x" data-r="end">Stop</button>')+'</div><div class="md"><div class="in">'+(end?'<div class="q">'+(T.length?(mx?"🏆 "+W1.map(function(t){return esc(t)+" team"}).join(" & ")+(W1.length>1?" tie!":" wins!"):"No points yet!"):"🔥 That was "+N+" question"+(N===1?"":"s")+"!")+"</div>":body())+'</div></div><div class="bt">'+b+"</div>";
 var m=o.querySelector(".md"),n=o.querySelector(".in"),z=Math.min(innerHeight*.105,innerWidth*.06);do{n.style.setProperty("--z",z+"px");z*=.94}while(z>15&&(n.scrollHeight>m.clientHeight-4||n.scrollWidth>m.clientWidth));
 var f=o.querySelector(st==="ans"&&T.length?".bt button":".go");if(f)f.focus()}
/* the clock: time to answer, then (when nobody keeps score) five seconds to read the answer */
function tick(){clearInterval(iv);if(!clk||st==="end")return;var s=st==="ask"?clk:T.length?0:5;if(!s){var e=o.querySelector(".tm");if(e)e.textContent="";return}t0=Date.now()+s*1000;var was=99;var f=function(){if(!o){clearInterval(iv);return}var l=Math.max(0,t0-Date.now()),n=Math.ceil(l/1000),b=o.querySelector(".ck"),m=o.querySelector(".tm");b.style.display="block";b.style.width=l/s/10+"%";b.classList.toggle("lo",st==="ask"&&n<=3);if(m)m.textContent=st==="ask"?n:"";if(n!==was){was=n;if(st==="ask"&&n<=3&&n>0)tone(700,.08)}if(l<=0){clearInterval(iv);st==="ask"?show():next()}};f();iv=setInterval(f,100)}
function hit(e){e.stopPropagation();var b=e.target.closest("[data-r]");if(!b||Date.now()-late<300)return;var r=b.dataset.r;if(r==="show")show();else if(r==="hint"){hn++;tone(620,.12);var k=t0;draw();if(clk)tick()}else if(r==="next")next();else if(r[0]==="t")award(+r.slice(1));else if(r==="end"){clearInterval(iv);if(st==="ask")N--;st="end";draw()}else if(r==="again"){N=0;SC=T.map(function(){return 0});next()}else quit()}
function quit(){clearInterval(iv);if(o)o.remove();o=null;try{lead&&lead.release()}catch(e){}lead=null}
W.addEventListener("keydown",function(e){if(!o)return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();if(st==="end")quit();else{clearInterval(iv);st="end";draw()}return}var D={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];if(!D){if(e.key==="Enter"||e.key===" ")e.stopPropagation();return}e.preventDefault();e.stopImmediatePropagation();var A=[].slice.call(o.querySelectorAll(".bt button")).concat([].slice.call(o.querySelectorAll(".x"))),i=A.indexOf(d.activeElement);A[(i+D+A.length)%A.length].focus()},true);
W.addEventListener("resize",function(){if(o)draw()});
W.GNRF={has:!!SRC[SEG],src:SRC,clock:function(){return ls("gnrf_clk")||0},setClock:function(c){ls("gnrf_clk",c)},start:function(teams){T=teams||[];SC=T.map(function(){return 0});clk=this.clock();N=0;Q=[];try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(function(l){lead=l},function(){})}catch(e){}next()},get q(){return q},get st(){return st},get sc(){return SC},quit:quit}
})();
