/* Lotería TV add-on (Dec 23, 2026): the caller says each card out loud in Spanish (recorded caller voice in art/voice/loteria,
   falls back to the device's speech; follows the sound switch and lot_voice),
   the called card flips in, ¡LOTERÍA! callout and a bean rain for the winner. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
const st=document.createElement("style");st.textContent=`.lcall .lc,.lcall>*:first-child{animation:ltflip .6s cubic-bezier(.2,.8,.3,1.2)}@keyframes ltflip{0%{transform:rotateY(90deg) scale(.8)}100%{transform:none}}`;document.head.appendChild(st);
let V=null;function voice(){if(V||!window.speechSynthesis)return V;const vs=speechSynthesis.getVoices();V=vs.find(v=>/es[-_]MX/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null;return V}
const NAMES=["El Gallo", "El Diablito", "La Dama", "El Catrín", "El Paraguas", "La Sirena", "La Escalera", "La Botella", "El Barril", "El Árbol", "El Melón", "El Valiente", "El Gorrito", "La Muerte", "La Pera", "La Bandera", "El Bandolón", "El Violoncello", "La Garza", "El Pájaro", "La Mano", "La Bota", "La Luna", "El Cotorro", "El Sombrero", "El Elote", "El Corazón", "La Sandía", "El Tambor", "El Camarón", "Las Jaras", "El Músico", "La Araña", "El Soldado", "La Estrella", "El Cazo", "El Mundo", "La Piñata", "El Nopal", "El Alacrán", "La Rosa", "La Calavera", "La Campana", "El Cantarito", "El Venado", "El Sol", "La Corona", "La Chalupa", "El Pino", "El Pescado", "La Palma", "La Maceta", "El Arpa", "La Rana"];const BASE="../art/voice/loteria/";let cur=null;
function clip(n){try{const a=new Audio(BASE+n+".mp3");if(cur)cur.pause();cur=a;return a.play()}catch(e){return Promise.reject(e)}}
function quiet(){try{return (window.S&&S.sound===false)||localStorage.getItem("lot_voice")==="0"}catch(e){return false}}
function call(t){if(quiet())return;const i=NAMES.indexOf(t);const n=t==="¡Lotería!"?"loteria":t==="corre"?"corre":i>=0?"c"+i:null;if(!n){say(t);return}
 const p=clip(n);if(p&&p.catch)p.catch(()=>{if(n!=="corre")say(t==="¡Lotería!"?t:t)})}
function say(t){try{if(!window.speechSynthesis||quiet())return;const u=new SpeechSynthesisUtterance(t);const v=voice();if(v)u.voice=v;u.lang=v?v.lang:"es-MX";u.rate=.95;u.pitch=1.05;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
let lastRs=null;function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 const f0=G.log.length?JSON.stringify(G.log[0]):"";if(f0!==lastRs){lastRs=f0;if(G.ph!=="over"&&G.log.length<=3)call("corre")}
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";
  if(/^🗣 /.test(tx)){const nm=tx.replace("🗣 ","").replace(/\s*\S+$/u,"").trim();call(nm)}
  else if(/¡LOTERÍA!/.test(tx)){call("¡Lotería!");K.call(`¡LOTERÍA!<small>${esc(tx.replace(/^\W+/,"").replace("¡LOTERÍA! ",""))}</small>`,"#ff5fa2",300,"#table .felt");K.sting("big");
   K.rain(i=>`<div style="width:${14+i%3*3}px;height:${10+i%3*2}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f3d9c0,#b97a56 55%,#6b3d24);transform:rotate(${i*37}deg)"></div>`,60)}
 })}
K.hook(fx)})();
