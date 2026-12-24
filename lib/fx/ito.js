/* Ito TV add-on (Dec 23, 2026): each played card lands with a chime that rises with the number, lives shown as hearts,
   callouts (Level N theme, Oops! −life, Level done, Out of lives, team win) and a heart rain. */
(function(){const K=window.GNFXK;if(!K)return;const LS={};
function fx(){if(typeof G==="undefined"||!G||!G.P)return;
 K.newLog(LS,G).forEach(e=>{const tx=e.t||"";let m;
  if((m=tx.match(/plays? (\d+) \(/))){K.tn(300+(+m[1])*9,0,.25,"sine",.07)}
  if(/oops!/.test(tx)){K.call(`💔 Oops!<small>${esc(tx.split("oops! ")[1]||"")}</small>`,"#ff5a4f",300,"#table .felt");K.sting("bad")}
  else if(/^Level \d+: /.test(tx)){K.call(`Level ${esc(String(G.lvl))}<small>${esc(tx.replace(/^Level \d+: /,""))}</small>`,"#9ec5ff",300,"#table .felt")}
  else if(/^Level \d+ done/.test(tx)){K.call(`✨ Level ${esc(String(G.lvl))} done!<small>${"❤️".repeat(Math.max(0,G.lives||0))}</small>`,"#7ee08a",300,"#table .felt");K.sting("good")}
  else if(/Out of lives/.test(tx)){K.call(`💔 Out of lives<small>Try again together</small>`,"#ff5a4f",300,"#table .felt");K.sting("bad")}
  else if(/beat all/.test(tx)){K.call(`🎉 You did it!<small>${esc(tx.replace(/^\W+/,""))}</small>`,"#ffd23f",400,"#table .felt");K.sting("big");K.rain(i=>`<span style="font-size:${26+i%3*8}px">${["❤️","💛","💚","💙"][i%4]}</span>`,36)}
 })}
K.hook(fx)})();
