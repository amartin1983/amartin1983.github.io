/* Lotería's caller (Jan 1, 2027): the recorded voice in art/voice/loteria, called by card number.
   v5: clips are loaded ahead and decoded, so the voice and the picture come together; a new call cuts off the last one;
   with a TV in the room only the TV talks. (Before, one file held two cards, so 22 calls were off by one.) */
(function(){var K=window.GNFXK,BASE="../art/voice/loteria/",V="?v=2",buf={},AC=null,cur=null,q=[],busy=0;
function ctx(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}return AC}
["pointerdown","keydown"].forEach(function(n){addEventListener(n,ctx,{passive:true})});
function load(n){if(buf[n]||!ctx())return;buf[n]=fetch(BASE+n+".mp3"+V).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(y,x){AC.decodeAudioData(b,y,x)})}).then(function(b){buf[n]=b;return b}).catch(function(){buf[n]=null})}
function next(){if(busy>=3||!q.length)return;busy++;var n=q.shift();load(n);Promise.resolve(buf[n]).then(function(){busy--;next()});next()}
function tvRoom(){try{if(NET.cfg&&NET.cfg.tv)return true}catch(e){}try{return !!sessionStorage.getItem("gn_tv")}catch(e){return false}}
function speaks(){try{if(S.sound===false||FAST)return false}catch(e){}var v=null;try{v=localStorage.getItem("lot_voice")}catch(e){}if(v==="0")return false;if(v==="1")return true;try{if(MODE==="online")return !tvRoom()}catch(e){}return true}
function stop(){if(!cur)return;try{cur.stop?cur.stop():cur.pause()}catch(e){}cur=null}
function play(n,t){if(!speaks())return;stop();var b=buf[n];window.__lotSaid=(window.__lotSaid||[]).concat(n);
 if(b&&b.duration&&AC&&AC.state==="running"){var s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(AC.currentTime+(t||0));cur=s;return}
 var a=new Audio(BASE+n+".mp3"+V);cur=a;setTimeout(function(){if(cur!==a)return;var p=a.play();if(p&&p.catch)p.catch(function(){})},(t||0)*1000)}
var late=0;window.LOTV={card:function(i){clearTimeout(late);play("c"+i)},go:function(){play("corre")},
 win:function(k){clearTimeout(late);play("loteria");late=setTimeout(function(){play("ganador")},1500);if(K&&K.on()&&!document.getElementById("gnLiteC"))K.rain(function(i){return'<svg width="'+(20+i%3*5)+'" viewBox="0 0 60 60"><path d="M13 37C8 22 20 9 34 11C48 13 55 26 49 37C46 43 40 41 35 38C29 35 27 42 25 47C21 54 16 47 13 37Z" fill="#7a2a1c" stroke="#2b0d08" stroke-width="3"/></svg>'},40)},said:function(){return window.__lotSaid||[]}};
var t=setInterval(function(){try{if(!MODE||!G)return}catch(e){return}if(!speaks())return;clearInterval(t);q=["corre","loteria","ganador"];
 /* the coming cards first: the order is in the deck */try{G.deck.slice().reverse().forEach(function(c){q.push("c"+c)})}catch(e){}for(var i=0;i<54;i++)if(q.indexOf("c"+i)<0)q.push("c"+i);next()},400)})();
