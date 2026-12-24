/* Lotería TV add-on (Dec 23, 2026): the caller says each card out loud in Spanish (speech, follows the sound switch),
   the called card flips in, ¡LOTERÍA! callout and a bean rain for the winner. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const st=document.createElement("style");st.textContent=`.lcall .lc,.lcall>*:first-child{animation:ltflip .6s cubic-bezier(.2,.8,.3,1.2)}@keyframes ltflip{0%{transform:rotateY(90deg) scale(.8)}100%{transform:none}}`;document.head.appendChild(st);
let V=null;function voice(){if(V||!window.speechSynthesis)return V;const vs=speechSynthesis.getVoices();V=vs.find(v=>/es[-_]MX/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null;return V}
function say(t){try{if(!window.speechSynthesis||(window.S&&S.sound===false)||localStorage.getItem("lot_voice")==="0")return;const u=new SpeechSynthesisUtterance(t);const v=voice();if(v)u.voice=v;u.lang=v?v.lang:"es-MX";u.rate=.95;u.pitch=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/^🗣 /.test(tx)){const nm=tx.replace("🗣 ","").replace(/\s*\S+$/u,"").trim();say(nm)}
  else if(/¡LOTERÍA!/.test(tx)){say("¡Lotería!");K.call(`¡LOTERÍA!<small>${esc(tx.replace(/^\W+/,"").replace("¡LOTERÍA! ",""))}</small>`,"#ff5fa2",300,"#table .felt");K.sting("big");
   K.rain(i=>`<div style="width:${14+i%3*3}px;height:${10+i%3*2}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f3d9c0,#b97a56 55%,#6b3d24);transform:rotate(${i*37}deg)"></div>`,60)}
 })}
K.hook(fx)})();
