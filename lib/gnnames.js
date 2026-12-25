/* gnnames v1 (Dec 25, 2026): the names people get when nobody types one.
   GNPN(i, list) = player name for seat i. The order is shuffled once a day, the same on every device, and it skips a name already in list
   (strings, or objects with name / n). GNTN(i) = team name. GNPN.fix(i) = same, but the order never changes. GNDEF(name) = is this a default?
   Loaded in the page head, before the game's own code. All names fit the shortest name box (12 letters). */
(function(){"use strict";var W=window,
L=["Taco Titan","Dice Goblin","Disco Dino","Nacho Ninja","Lucky Llama","Waffle Wolf","Cosmic Cobra","Turbo Turtle","Salsa Shark","Pixel Panda","Rad Raccoon","Captain Dice","Mango Mamba","Funky Falcon","Sir Snacks","Rocket Raven","Banana Boss","Neon Newt","Pirate Pug","Wild Card","Moon Moose","Thunder Toad","Churro Champ","Sneaky Fox","Queen Quokka","Jumbo Shrimp","Storm Sloth","Doctor Dice","Comet Koala","Hot Sauce","Bingo Bandit","Ruby Rhino","Zippy Zebra","Night Owl","Burrito Bear","Electric Eel","Agent Mango","Golden Goose","Tiki Tiger","Ninja Noodle","Big Cheese","Magic Mole","Pogo Penguin","Chili Chimp","Karma Kiwi","Lady Luck","Duke Dragon","Jelly Jaguar","Iron Iguana","Slick Salmon","Ace Avocado","Bold Badger","Speedy Snail","Shadow Crab","Radar Robin","Wizard Wally","Mystic Moth","Major Mayhem","Count Cocoa","Vortex Vole"],
N=L.length,T=["Blue team","Red team","Green team","Yellow team","Orange team","Purple team","Pink team","Teal team"],
OLD=/^(Player|Astronaut|Adventurer|Cartographer) ?\d+$/i,D=L.slice();
(function(){var t=new Date(),s=(t.getFullYear()*372+t.getMonth()*31+t.getDate())>>>0;function r(){s=s+0x6D2B79F5|0;var x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}for(var i=N-1;i>0;i--){var j=Math.floor(r()*(i+1)),q=D[i];D[i]=D[j];D[j]=q}})();
function nm(x){return String(x&&typeof x==="object"?x.name||x.n||"":x||"").trim().toLowerCase()}
function at(A,i){return A[i%N]+(i>=N?" "+(Math.floor(i/N)+1):"")}
function pick(A,i,list){i=Math.max(0,i|0);var used={};(list||[]).forEach(function(x,k){if(k!==i)used[nm(x)]=1});if(!used[at(A,i).toLowerCase()])return at(A,i);
 /* taken: jump half the list away, so it can't land on the next seat's name */
 for(var k=0;k<N;k++){var n=at(A,i%N+N/2+k);n=n.replace(/ \d+$/,"");if(!used[n.toLowerCase()])return n}return"Player "+(i+1)}
W.GNPN=function(i,list){return pick(D,i,list)};W.GNPN.fix=function(i,list){return pick(L,i,list)};
W.GNPN.any=function(){return L[Math.floor(Math.random()*N)]};
W.GNTN=function(i){return T[i]||"Team "+(i+1)};
W.GNDEF=function(n){n=String(n||"").trim();return OLD.test(n)||/^(Team|Guest|Person) ?\d+$/i.test(n)||L.indexOf(n.replace(/ \d+$/,""))>=0};
/* seats saved on this device: old "Player 2" and yesterday's names turn into today's */
W.GNPN.fresh=function(A){A.forEach(function(s,i){if(s&&!s.bot&&typeof s.name==="string"&&W.GNDEF(s.name)){s.name="";s.name=W.GNPN(i,A)}});return A};
try{var K=[],i,k;for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(/_seats$/.test(k))K.push(k)}K.forEach(function(k){try{var v=localStorage.getItem(k),a=JSON.parse(v);if(!Array.isArray(a))return;var n=JSON.stringify(W.GNPN.fresh(a));if(n!==v)localStorage.setItem(k,n)}catch(e){}})}catch(e){}
/* tapping a box that still has a default name selects it, so typing replaces it */
document.addEventListener("focusin",function(e){var t=e.target;if(t&&t.tagName==="INPUT"&&t.type==="text"&&W.GNDEF(t.value))setTimeout(function(){try{t.select()}catch(x){}},0)});
})();
