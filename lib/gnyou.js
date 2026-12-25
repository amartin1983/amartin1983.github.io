/* gnyou v1 (Dec 25, 2026): "You takes 2 gold" -> "You take 2 gold", "You's turn" -> "Your turn".
   The games build sentences from a player's name, and in Just me that name is You. This corrects the text as it lands, before it's drawn.
   Only words in the list are touched, so labels like "You 3 cards" are safe. New verb? Add it to V. */
(function(){"use strict";try{var W=window,d=document;if(W.__gnyou)return;W.__gnyou=1;
var V="accepts banks blesses bribes builds busts charges convinces crafts digs equips examines explodes fails fishes guards heals inspects marries mines sails scouts seizes settles smuggles sneaks sows spots strikes tests unlocks wagers accuses achieves adds allies announces answers arrives asks attacks avoids becomes begins bets bids blocks boosts bumps buries burns buys calls captures carries casts catches challenges chooses claims clears climbs closes collects comes completes continues converts copies counts covers crosses crowns cures cuts deals decides declines defeats delivers destroys dies disagrees discards discounts discovers doubles drafts draws drinks drops earns eats embezzles empties ends enters escapes exchanges expands explores faces fades falls feeds fights fills finds finishes fires flees flies flips folds forces gains gets gives goes grabs grows guesses harvests helps hides hits holds hunts intercepts invests joins jumps keeps kills knocks knows lands launches lays leads learns leaves lets levels lies lifts likes locks looks loses makes marks matches meets misses moves needs offers opens orders passes pays peeks picks places plants plays prepares protects pulls punches pushes puts questions raises reaches reads receives recruits recycles refreshes refuses reinforces relaxes removes repeats rerolls reserves resigns rests resumes returns reveals robs rolls runs says scores sees sells sends serves sets shoots shouts shows shuffles sinks sits skips slides slips slipstreams solves spends spies spins stacks stands starts stays steals steps sticks stops stumbles succeeds survives swaps swings switches takes taps teaches tells thinks threatens throws ties tosses trades trains trashes travels tries triggers trips tucks turns upgrades uses visits votes waits wakes wants watches wins wires wishes withdraws works writes".split(" "),S={is:"are",was:"were",has:"have",does:"do",goes:"go",isn:"aren",wasn:"weren",hasn:"haven",doesn:"don",dies:"die",lies:"lie",ties:"tie"};
function base(v){return S[v]||(/ies$/.test(v)?v.slice(0,-3)+"y":/(ch|sh|ss|x|zz)es$/.test(v)?v.slice(0,-2):v.slice(0,-1))}
V.forEach(function(v){S[v]=base(v)});
var K=Object.keys(S).join("|"),A=new RegExp("\\bYou((?: just| also| now| still| never| only| secretly| quietly)?) ("+K+")(?![a-z])","g"),
/* "points" and "cards"-like words are also nouns, so they need a clue */
P=/\bYou points (?=an?\b|at\b|to\b)/g,H=new RegExp("^(\\s+)("+K+")(?![a-z])"),C=new RegExp("( and| then| or| but|,) ((?:then |also )?)("+K+")(?![a-z])","g");
function rest(s){/* the rest of that sentence: "takes a card and pays 2" */var m=/[.!?;:(“"]/.exec(s),n=m?m.index:s.length,a=s.slice(0,n),b=s.slice(n);
 a=a.replace(C,function(x,j,t,v,at){return /[A-Z][a-z]+( 🤖)?$/.test(a.slice(0,at))&&j===","?x:j+" "+t+S[v]});return a.replace(/\bhalf their\b/,"half your").replace(/\btheir (own|turn|hand)\b/g,"your $1")+b}
function fix(s,prevYou){var o=s;
 if(prevYou){s=s.replace(H,function(x,g,v){return g+S[v]});if(s!==o)s=rest(s);s=s.replace(/^['’]s\b/,"r")}
 if(s.indexOf("You")<0)return s;
 var out="",i=0,m;A.lastIndex=0;while((m=A.exec(s))){out+=s.slice(i,m.index)+"You"+m[1]+" "+S[m[2]];i=A.lastIndex;var r=s.slice(i),q=rest(r);s=s.slice(0,i)+q}
 s=out+s.slice(i);
 s=s.replace(P,"You point ").replace(/(^|[^A-Za-z])You['’]s\b/g,function(x,b,at){var pre=s.slice(0,at+b.length).trim();return b+(!pre||/[.!?:·—…]$/.test(pre)||!/[a-z,]$/i.test(pre)?"Your":"your")});return s}
W.gnYou=fix;
function you(n){var p=n.previousSibling;return !!(p&&p.nodeType===1&&/^\s*You\s*$/.test(p.textContent||""))}
function text(n){var s=n.nodeValue;if(!s||s.length<2)return;var y=/^(\s+[a-z]|['’]s)/.test(s)&&you(n);if(!y&&s.indexOf("You")<0)return;var p=n.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;var t=fix(s,y);if(t!==s)n.nodeValue=t}
function walk(e){if(e.nodeType===3){text(e);return}if(e.nodeType!==1||(e.textContent||"").indexOf("You")<0)return;var w=d.createTreeWalker(e,4),n;while((n=w.nextNode()))text(n)}
function go(){walk(d.body);new MutationObserver(function(L){for(var i=0;i<L.length;i++){var m=L[i];if(m.type==="characterData")text(m.target);else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j])}}).observe(d.body,{childList:true,subtree:true,characterData:true})}
if(d.body)go();else d.addEventListener("DOMContentLoaded",go);
}catch(e){}})();
