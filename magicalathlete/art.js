/* Magical Athlete art: small board drawings in code, racers as pictures. All original. */
(function(root){"use strict";
var K="#2b1738",SK="#f2b48c",SK2="#a9683f",W="#fffaf0";
var st=function(w){return' stroke="'+K+'" stroke-width="'+(w||3)+'" stroke-linejoin="round" stroke-linecap="round"'};
function p(d,f,w){return'<path d="'+d+'" fill="'+(f||"none")+'"'+st(w)+'/>'}
function n(d,f){return'<path d="'+d+'" fill="'+f+'"/>'}
function c(x,y,r,f,w){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w===0?"":st(w))+'/>'}
function e(x,y,a,b,f,rot,w){return'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(w===0?"":st(w))+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':"")+'/>'}
function r(x,y,w,h,q,f,rot){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'"'+st()+(rot?' transform="rotate('+rot+' '+(x+w/2)+' '+(y+h/2)+')"':"")+'/>'}
/* a limb: dark outline first, then the color on top */
function l(d,col,w){w=w||6;return'<path d="'+d+'" fill="none" stroke="'+K+'" stroke-width="'+(w+5)+'" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>'}
function shoe(x,y,col,rot){return'<g transform="translate('+x+' '+y+') rotate('+(rot||0)+')"><path d="M-6 -5 L2 -6 Q5 -1 11 0 Q13 5 9 5 L-6 5 Z" fill="'+col+'"'+st(2.6)+'/><path d="M-5 5 L10 5" stroke="'+W+'" stroke-width="2.4" stroke-linecap="round"/></g>'}
function star(x,y,R,f,w){var s="";for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;s+=(i?"L":"M")+(x+q*Math.cos(a)).toFixed(1)+" "+(y+q*Math.sin(a)).toFixed(1)}return p(s+"Z",f,w||2.4)}
/* the 36 racers are pictures in art/athlete (Jan 1, 2027): <id>.webp the racer alone, c-<id>.webp on a card, s-<id>.webp on a wide card.
   Drawn by us: branch card-art-source, toon.js and ma1.js to ma5.js. The older drawings are in old-athlete-art.js there. */
var IDS="alch baba banana blimp centaur cheer coach copy dice duel egg flip genius gunk hare heckler baby hypno inch lackey toad legs loser magic master mouth party rocket roman scooch sisy skip stick sucker wheel twin".split(" "),AT="../art/athlete/",VV=".webp?v=1";
function racer(id,cls){return'<img class="mar '+(cls||"")+'" src="'+AT+id+VV+'" width="348" height="336" alt="" draggable="false">'}
function scene(id,wide){return'<img class="mas" src="'+AT+(wide?"s-":"c-")+id+VV+'" width="'+(wide?1215:760)+'" height="'+(wide?468:411)+'" alt="" draggable="false">'}
/* fetch the racers ahead, so none pops in late on a slow TV */
root.addEventListener("load",function(){setTimeout(function(){var i=0;(function n(){if(i>=IDS.length)return;var m=new Image();m.onload=m.onerror=function(){setTimeout(n,20)};m.src=AT+IDS[i++]+VV})()},600)});
root.MAA={racer:racer,scene:scene,p:p,c:c,star:star,K:K};
})(window);
