/* gnthm v1 (Dec 25, 2026): sounds that fit each game. All made in code, no downloads. Two parts:
   RULES: when a new line lands in a game's log, the first matching word picks a sound (a train whistle for a claimed route, a hammer for a building).
   NAMES: games without a log get their own versions of the sounds they already call.
   Follows the site's sound switch. In a TV room only the TV plays them, so five phones don't all whistle at once. */
(function(){try{
var W=window,S0=W.__gnsnd;if(!S0||W.__gnthm)return;var SEG=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean).pop()||'';
var P=S0.P,R=P.R,M=1;/* M evens out the loudness, see LEV */
function n(c,t,d,ty,a,b,q,v){P.noise(c,t,d,ty,a,b,q,v*M)}function o(c,t,d,a,b,ty,v){P.osc(c,t,d,a,b,ty,v*M)}
function mar(c,t,f,v,d){P.mar(c,t,f,v*M,d)}function bell(c,t,f,v,d){P.bell(c,t,f,v*M,d)}function wood(c,t,f,v){P.wood(c,t,f,v*M)}function swish(c,t,v){P.swish(c,t,v*M)}function clink(c,t,v){P.clink(c,t,v*M)}
/* held notes and held noise: full strength for most of their length, then a short fade (the ones above fade from the start) */
var NB=null;function env(c,t,d,v){var g=c.createGain(),a=Math.min(.04,d*.2);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*M,t+a);g.gain.setValueAtTime(v*M,t+d*.6);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(S0.out(c));return g}
function O(c,t,d,a,b,ty,v){var x=c.createOscillator();x.type=ty;x.frequency.setValueAtTime(a,t);if(a!==b)x.frequency.exponentialRampToValueAtTime(b,t+d);x.connect(env(c,t,d,v));x.start(t);x.stop(t+d+.03)}
function N(c,t,d,ty,a,b,q,v){if(!NB||NB.sampleRate!==c.sampleRate){NB=c.createBuffer(1,c.sampleRate*2,c.sampleRate);var y=NB.getChannelData(0);for(var i=0;i<y.length;i++)y[i]=Math.random()*2-1}var s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=NB;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+d);s.connect(f);f.connect(env(c,t,d,v));s.start(t,Math.random()*.6,d+.05)}
function rep(k,g,f){for(var i=0;i<k;i++)f(i*g,i)}
function tri(c,t,a,g,d,v,ty){a.forEach(function(f,i){o(c,t+i*g,d,f,f,ty||'triangle',v)})}
var X={
 /* building and travel */
 whistle:function(c,t){[[0,.22],[.28,.55]].forEach(function(b){[622,740,932].forEach(function(f){O(c,t+b[0],b[1],f*.985,f,'triangle',.075)});N(c,t+b[0],b[1],'bandpass',2400,2200,2,.05)});rep(5,.13,function(x){n(c,t+.75+x,.09,'lowpass',900,300,.8,.26)})},
 hammer:function(c,t){rep(3,.15,function(x,i){wood(c,t+x,190+i*12,.26);n(c,t+x,.03,'bandpass',2600,1800,1.5,.2)})},
 saw:function(c,t){rep(3,.17,function(x,i){N(c,t+x,.14,'bandpass',i%2?2400:1500,i%2?1500:2400,1.6,.26)})},
 stone:function(c,t){n(c,t,.22,'lowpass',700,260,1,.5);o(c,t+.16,.1,120,70,'sine',.4);n(c,t+.16,.04,'lowpass',1800,600,.8,.4)},
 horn:function(c,t){[196,294].forEach(function(f){O(c,t,.7,f*.97,f,'sawtooth',.045);O(c,t,.7,f,f,'triangle',.1)})},
 ship:function(c,t){[98,147].forEach(function(f){O(c,t,1,f,f*.99,'sawtooth',.06);O(c,t,1,f,f,'triangle',.16)});N(c,t+.5,.7,'lowpass',500,900,.7,.16)},
 hooves:function(c,t){[0,.11,.3,.41,.6,.71].forEach(function(x,i){wood(c,t+x,i%2?330:270,.2)})},
 camel:function(c,t){O(c,t,.16,150,190,'sawtooth',.09);O(c,t+.15,.34,185,105,'sawtooth',.1);N(c,t,.45,'bandpass',500,380,1,.12)},
 engine:function(c,t){O(c,t,.35,85,230,'sawtooth',.11);O(c,t+.33,.45,150,310,'sawtooth',.1);N(c,t,.75,'lowpass',500,1400,.8,.16)},
 skid:function(c,t){N(c,t,.55,'bandpass',3000,1700,5,.42);O(c,t,.45,1500,950,'triangle',.05);O(c,t+.5,.2,130,45,'sine',.35)},
 boost:function(c,t){N(c,t,.5,'bandpass',400,4200,1.2,.34);O(c,t,.45,180,620,'sawtooth',.05)},
 steps:function(c,t){rep(3,.14,function(x,i){n(c,t+x,.06,'lowpass',i%2?900:700,300,1,.36)})},
 door:function(c,t){o(c,t,.35,170,230,'sawtooth',.04);n(c,t,.35,'bandpass',900,1300,6,.16);wood(c,t+.38,130,.34)},
 lock:function(c,t){n(c,t,.02,'bandpass',3200,2600,3,.6);wood(c,t+.09,210,.32);bell(c,t+.09,1900,.03,.2)},
 /* fights and trouble */
 sword:function(c,t){[2093,2960,4310].forEach(function(f,i){o(c,t,.4-.08*i,f,f*.995,'triangle',.06/(1+i*.4))});n(c,t,.05,'highpass',4200,3200,.8,.3)},
 punch:function(c,t){o(c,t,.13,170,55,'sine',.5);n(c,t,.05,'lowpass',2200,500,.8,.4)},
 shot:function(c,t){n(c,t,.05,'highpass',1800,900,.7,.55);n(c,t,.3,'lowpass',1500,180,.8,.5);o(c,t,.12,190,50,'sine',.35)},
 boom:function(c,t){n(c,t,.95,'lowpass',950,70,.8,.7);o(c,t,.6,85,28,'sine',.55);n(c,t+.05,.35,'bandpass',1800,400,.7,.2)},
 thud:function(c,t){o(c,t,.18,120,45,'sine',.5);n(c,t,.08,'lowpass',500,160,.8,.4)},
 roar:function(c,t){O(c,t,.8,95,150,'sawtooth',.12);O(c,t+.1,.7,140,62,'sawtooth',.13);N(c,t,.85,'bandpass',420,240,1.1,.42)},
 laser:function(c,t){o(c,t,.2,1900,220,'sawtooth',.07);o(c,t+.12,.2,1700,180,'square',.03)},
 clank:function(c,t){[310,523,871,1290].forEach(function(f,i){o(c,t,.3-.05*i,f,f,'triangle',.11/(1+i*.4))});n(c,t,.03,'bandpass',2600,1900,1,.35)},
 alarm:function(c,t){rep(3,.22,function(x){O(c,t+x,.1,880,880,'square',.045);O(c,t+x+.1,.1,660,660,'square',.045)})},
 tick:function(c,t){wood(c,t,900,.12);wood(c,t+.24,720,.12);wood(c,t+.48,900,.12)},
 snip:function(c,t){n(c,t,.05,'highpass',3200,5200,.8,.36);n(c,t+.09,.03,'highpass',5200,4200,.8,.42);wood(c,t+.1,700,.08)},
 dun:function(c,t){O(c,t,.28,147,147,'sawtooth',.07);O(c,t,.28,147,147,'triangle',.18);O(c,t+.3,.85,110,108,'sawtooth',.08);O(c,t+.3,.85,110,110,'triangle',.22)},
 spooky:function(c,t){O(c,t,1.1,440,330,'sine',.11);O(c,t,1.1,447,322,'sine',.11);N(c,t,1.1,'bandpass',700,420,5,.16)},
 heart:function(c,t){[0,.18,.72,.9].forEach(function(x,i){o(c,t+x,.13,i%2?58:70,42,'sine',i%2?.4:.55)})},
 trombone:function(c,t){[311,294,277].forEach(function(f,i){O(c,t+i*.24,.22,f,f,'sawtooth',.06)});O(c,t+.72,.6,262,240,'sawtooth',.065)},
 rattle:function(c,t){rep(14,.032,function(x,i){n(c,t+x,.022,'highpass',4200,3800,.8,.1+.12*Math.sin(i/14*3.1))})},
 thunder:function(c,t){n(c,t,.09,'highpass',1200,600,.7,.3);n(c,t+.05,1.2,'lowpass',420,60,.9,.65)},
 /* water, weather, plants */
 splash:function(c,t){N(c,t,.4,'bandpass',900,2600,.7,.4);N(c,t+.08,.5,'lowpass',1600,400,.7,.22);rep(4,.09,function(x){o(c,t+.2+x,.06,R(400,700),R(900,1300),'sine',.07)})},
 wave:function(c,t){N(c,t,.6,'lowpass',300,1300,.7,.34);N(c,t+.45,.9,'lowpass',1300,260,.7,.34)},
 drip:function(c,t){o(c,t,.07,520,1250,'sine',.2);o(c,t+.17,.07,440,1050,'sine',.13)},
 bubbles:function(c,t){rep(6,.07,function(x){o(c,t+x+R(0,.03),.07,R(240,480),R(700,1200),'sine',.15)})},
 rain:function(c,t){N(c,t,1,'highpass',3200,3800,.6,.13);rep(6,.13,function(x){o(c,t+x+R(0,.07),.04,R(900,1500),R(1500,2100),'sine',.06)})},
 leaves:function(c,t){rep(4,.09,function(x){n(c,t+x+R(0,.02),.08,'highpass',R(2600,3600),R(3800,5200),.7,.2)})},
 grow:function(c,t){[392,494,587,784].forEach(function(f,i){o(c,t+i*.07,.2,f*.94,f,'sine',.15)});n(c,t,.3,'highpass',3000,4600,.7,.08)},
 fire:function(c,t){N(c,t,.55,'lowpass',500,1700,.8,.34);rep(6,.08,function(x){n(c,t+x+R(0,.04),.015,'highpass',3000,3000,.8,.34)})},
 snow:function(c,t){[1568,1976,2349].forEach(function(f,i){bell(c,t+i*.12,f,.045,.7)})},
 /* animals */
 bird:function(c,t){[0,.1,.2,.42,.5].forEach(function(x,i){o(c,t+x,.07,i<3?2700:3300,i<3?3500:2600,'sine',.1)})},
 meow:function(c,t){O(c,t,.18,520,860,'triangle',.13);O(c,t+.17,.32,850,430,'triangle',.13);O(c,t,.45,1050,900,'sine',.035)},
 baa:function(c,t){rep(7,.065,function(x,i){o(c,t+x,.062,415-i*7,395-i*7,'sawtooth',.07)})},
 moo:function(c,t){O(c,t,.35,150,185,'sawtooth',.09);O(c,t+.32,.6,185,128,'sawtooth',.09);O(c,t,.9,300,270,'triangle',.05)},
 bug:function(c,t){rep(9,.036,function(x){n(c,t+x,.014,'bandpass',R(3200,5200),R(3000,4400),4,.42)})},
 cluck:function(c,t){[0,.13,.26].forEach(function(x,i){o(c,t+x,.07,i<2?620:560,i<2?430:980,'triangle',.16)});n(c,t+.26,.1,'bandpass',1600,1900,3,.12)},
 hoot:function(c,t){O(c,t,.2,390,360,'sine',.24);O(c,t+.3,.45,400,350,'sine',.26)},
 squish:function(c,t){n(c,t,.12,'lowpass',1300,320,3,.42);o(c,t+.02,.1,300,140,'sine',.2)},
 munch:function(c,t){rep(3,.13,function(x){n(c,t+x,.05,'bandpass',R(1300,1900),900,1.4,.46)})},
 trumpet:function(c,t){O(c,t,.14,420,620,'sawtooth',.07);O(c,t+.13,.4,640,520,'sawtooth',.08);N(c,t+.1,.4,'bandpass',1500,1100,3,.12)},
 /* money, tools, paper */
 cash:function(c,t){n(c,t,.03,'bandpass',2200,1800,2,.5);bell(c,t+.07,2093,.085,.7);clink(c,t+.16,.06);clink(c,t+.24,.06);clink(c,t+.32,.05)},
 gems:function(c,t){[2637,3136,3520].forEach(function(f,i){bell(c,t+i*.07,f+R(-60,60),.05,.35)})},
 stamp:function(c,t){o(c,t,.09,150,75,'sine',.45);n(c,t,.05,'lowpass',1500,500,.9,.4)},
 pencil:function(c,t){rep(4,.09,function(x,i){n(c,t+x,.07,'bandpass',i%2?3900:2900,i%2?2900:3900,1.6,.2)})},
 brush:function(c,t){N(c,t,.24,'bandpass',900,1900,1,.26);N(c,t+.27,.28,'bandpass',1900,800,1,.24)},
 gavel:function(c,t){wood(c,t,165,.42);wood(c,t+.2,165,.36)},
 bid:function(c,t){wood(c,t,430,.16);mar(c,t+.06,880,.13,.25)},
 chime2:function(c,t){bell(c,t,880,.1,.8);bell(c,t+.16,1174.7,.09,1)},
 page2:function(c,t){n(c,t,.2,'bandpass',900,4200,.7,.42)},
 radio:function(c,t){N(c,t,.14,'bandpass',1800,2100,1.5,.26);o(c,t+.13,.09,1250,1250,'square',.035);N(c,t+.23,.1,'bandpass',2100,1600,1.5,.2)},
 fuse:function(c,t){N(c,t,.7,'highpass',4200,2600,.7,.17);rep(5,.12,function(x){n(c,t+x+R(0,.05),.012,'highpass',5000,5000,.7,.36)})},
 firework:function(c,t){o(c,t,.38,480,2100,'sine',.075);n(c,t+.4,.6,'lowpass',2600,220,.8,.48);rep(9,.05,function(x){n(c,t+.48+x+R(0,.03),.014,'highpass',4200,5200,.7,.36)})},
 /* music and big moments */
 fanfare:function(c,t){[[392,0,.12],[392,.13,.12],[523,.26,.14],[659,.42,.5]].forEach(function(a){O(c,t+a[1],a[2],a[0],a[0],'sawtooth',.05);O(c,t+a[1],a[2],a[0],a[0],'triangle',.13)});O(c,t+.42,.5,523,523,'triangle',.08)},
 church:function(c,t){bell(c,t,392,.15,1.6);bell(c,t+.5,330,.14,1.7)},
 gong:function(c,t){[98,147,203,291,410].forEach(function(f,i){o(c,t,1.6/(1+i*.3),f*1.01,f,'sine',.2/(1+i*.5))});n(c,t,.5,'lowpass',900,300,.8,.1)},
 koto:function(c,t){[587,659,880].forEach(function(f,i){o(c,t+i*.12,.5,f*1.012,f,'triangle',.13);n(c,t+i*.12,.012,'bandpass',f*4,f*4,2,.24)})},
 lute:function(c,t){[294,440,587,740].forEach(function(f,i){o(c,t+i*.055,.5,f,f,'triangle',.11);o(c,t+i*.055,.2,f*2,f*2,'sine',.05)})},
 guitar:function(c,t){[165,247,330,415,494,659].forEach(function(f,i){o(c,t+i*.022,.6,f,f,'triangle',.075)});n(c,t,.14,'bandpass',1800,2600,1,.12)},
 harp:function(c,t){[523,587,659,784,880,1047,1175,1319].forEach(function(f,i){o(c,t+i*.05,.55,f,f,'sine',.09);o(c,t+i*.05,.16,f*2,f*2,'triangle',.03)})},
 magic:function(c,t){rep(8,.055,function(x,i){bell(c,t+x,1200+i*190+R(-50,50),.032,.4)})},
 drum:function(c,t){[0,.2,.3].forEach(function(x,i){o(c,t+x,.2,i?120:105,i?70:52,'sine',i?.34:.5);n(c,t+x,.03,'lowpass',900,400,.8,.28)})},
 drumroll:function(c,t){rep(16,.04,function(x,i){n(c,t+x,.035,'bandpass',420,320,1,.18+i*.016);o(c,t+x,.03,190,160,'sine',.08+i*.007)})},
 cheer:function(c,t){N(c,t,1.1,'bandpass',800,1500,.6,.34);rep(9,.09,function(x){n(c,t+x+R(0,.05),.03,'bandpass',R(1100,1900),1200,1.4,.34)});[523,659,784].forEach(function(f,i){mar(c,t+i*.09,f,.13,.4)})},
 bump:function(c,t){o(c,t,.12,330,120,'triangle',.24);o(c,t+.11,.16,180,540,'sine',.18)},
 mind:function(c,t){O(c,t,.8,330,332,'sine',.15);O(c,t,.8,495,497,'sine',.1);O(c,t+.08,.7,660,663,'sine',.07)},
 glass:function(c,t){bell(c,t,R(1500,1720),.055,.45)},
 potion:function(c,t){o(c,t,.08,280,620,'sine',.2);o(c,t+.09,.08,230,820,'sine',.16);n(c,t+.05,.12,'lowpass',700,400,1,.14)},
 cauldron:function(c,t){X.boom(c,t);X.bubbles(c,t+.25);n(c,t+.3,.6,'highpass',3000,4200,.7,.14)},
 crunch:function(c,t){n(c,t,.06,'bandpass',2100,1300,1.2,.4);n(c,t+.05,.05,'bandpass',1500,900,1.2,.3)},
 goose:function(c,t){[0,.24].forEach(function(x){O(c,t+x,.16,330,290,'sawtooth',.08);N(c,t+x,.15,'bandpass',1100,900,3,.2)})}
};
var WIN='🏆|🏁.*\\bwins?\\b|\\bwins? with|\\bwins!|wins the race';
/* [words, sound]: first match wins. A word starting a rule with '-' means: stay quiet for that line */
var RULES={
 catan:[['builds a road','saw'],['settlement|city','hammer'],['robber|steals','dun'],['Knight','sword'],['accepts|trades','cash'],['Rolled .*\\+|collects','grow']],
 tickettoride:[['🚂','whistle'],['trains left','church'],['kept','page2']],
 kingoftokyo:[['💀','boom'],['takes Tokyo|starts in','roar'],['leaves','steps'],['stays','drum'],['bought','cash'],['closes','wave']],
 camelup:[['🏁|🏆','cheer'],['rolled','camel'],['🎫|🃏','page2'],['🌴','leaves']],
 carcassonne:[['🏰','fanfare'],['🛣️','hooves'],['⛪','church'],['🌾','grow']],
 azul:[['took','glass'],['Wall','stone']],
 kingdomino:[['placed','thud'],['chose','horn'],['Kings','fanfare'],['couldn','trombone']],
 lostcities:[['played','steps'],['Round','gong']],
 loveletter:[['💔|is out','trombone'],['Correct','sword'],['protected','lock'],['👑','fanfare'],['compared','drum'],['guessed','bid'],['📜','page2'],['⛪','church']],
 hanabi:[['🎆.*played','firework'],['💥','fuse'],['🃏','drumroll']],
 thecrew:[['💥','alarm'],['🎉','fanfare'],['📡','radio'],['🏆','chime2'],['🚀 All','boost']],
 forbiddenisland:[['sinks','boom'],['Waters Rise','wave'],['floods','splash'],['shored|sandbag','stone'],['captured','harp'],['flew|🚁','boost'],['swam','splash'],['moved|guided','steps']],
 skull:[['💀 .*hit|☠','dun'],['🌹','harp'],['bids','bid'],['adds','wood2'],['must flip','drumroll']],
 thegame:[['played','thud']],
 themind:[['💔|💀','dun'],['⭐','magic'],['cleared|🏆','harp'],['🧘','mind']],
 qwixx:[['🔒','lock'],['❌','trombone']],
 coup:[['💥|launches','sword'],['💰|🪙','cash'],['claims|claiming','bid'],['🛡','clank'],['🤝','cash']],
 airlandsea:[['🚢','ship'],['🪂','boost'],['🏳','trombone'],['🏁','fanfare'],['💥','boom'],['🔄','page2'],['➕','drum']],
 cartographers:[['👹','roar'],['🏛','stone'],['begins','bird'],['🏆','harp']],
 hive:[['no legal','trombone']],
 patchwork:[['7×7','fanfare'],['income','cash'],['leather','snip'],['sewed','snip'],['moved ahead','steps']],
 sevenwonders:[['⚔️','sword'],['💥','boom'],['🧪','magic'],['builds the|Wonder','stone'],['💹|💰','cash'],['Age','horn'],['🏗','hammer']],
 skyteam:[['Landing gear|Brakes','clank'],['Flaps','engine'],['radio','radio'],['coffee','drip'],['Speed|speed','boost']],
 roborally:[['rebooted','trombone'],['laser','laser'],['shot','laser'],['checkpoint','fanfare'],['bought','cash'],['Worm|Virus','bug'],['Shield','clank']],
 pandemic:[['🏆','cheer'],['EPIDEMIC','alarm'],['Outbreak','boom'],['🏥','hammer'],['clears','drip'],['🦠','bug'],['🌙','mind']],
 'under-falling-skies':[['💥','boom'],['mothership|Mothership','dun'],['⛏','stone']],
 friday:[['pirate|Pirate','sword'],['Won','fanfare'],['Lost','punch'],['older','gong'],['faces','drum']],
 'hostage-negotiator':[['🚔|captured','alarm'],['eliminated','shot'],['Threat \\+','dun'],['Discarded','page2']],
 cascadia:[['Wiped|wiped','leaves'],['🌲','bird']],
 gentlerain:[['rain begins','rain'],['drifts','wave'],['blossom','grow']],
 onirim:[['nightmare','spooky'],['fades','spooky'],['doors are open','harp'],['Prophecy','magic'],['Three','door']],
 finalgirl:[['Saved','harp'],['Found','lock'],['Ultimate','magic'],['smashes','boom']],
 avalon:[['💀','dun'],['✔','chime2'],['✗','gavel'],['🛡️','sword'],['👑','horn'],['⚜','fanfare']],
 deception:[['🩸|🔪','dun'],['✗','gavel'],['📍','page2'],['🔎','spooky']],
 battleship:[['💥|sunk|sinks','boom'],['miss','splash']],
 bomb:[['🎉','cheer'],['❌','alarm'],['✂️|cuts','snip'],['skull','boom'],['ticking','tick']],
 boop:[['become cats|cats','meow'],['pushed','bump'],['kitten','meow']],
 blokus:[['plays','thud'],["can't",'trombone']],
 cantstop:[['Bust','boom'],['climbs','steps'],['locks','lock']],
 burgundy:[['Castle','fanfare'],['sold|bought','cash'],['loaded','ship'],['Phase','horn'],['placed','stone'],['workers','hammer']],
 checkers:[['King|king','horn'],['×|x','sword']],
 chess:[['#|mate','fanfare'],['\\+','sword'],['x','sword']],
 citadels:[['nobody',''],['🗡','sword'],['takes the crown|👑','fanfare'],['gold','cash'],['Warlord|destroys','boom'],['builds','hammer'],['🎩','magic'],['Thief|steals','dun']],
 cockroachpoker:[['💀','trombone'],['🤫','bug'],['👉','bump'],['👀','page2']],
 colt:[['shoots|🔫','shot'],['punches','punch'],['grabs','gems'],['Marshal','hooves'],['Stealin','whistle'],['climbs|roof|floor','steps'],['moves|drops','steps']],
 concordia:[['house','hammer'],['sestertii','cash'],['colonist','ship'],['sells|buys','cash'],['Diplomat|Prefect|Senator','gavel']],
 connect4:[['draw','trombone']],
 decrypto:[['📡','radio'],['🔒','lock'],['🔐','page2'],['Intercept|💥','alarm'],['The code','drumroll']],
 diamant:[['💎|gems','gems'],['Snakes','rattle'],['Rockfall','boom'],['Spiders','bug'],['Mummy','spooky'],['Fire','fire'],['🏕','steps'],['🗿','gong'],['everyone enters|deeper','steps'],['round ends','trombone']],
 dominion:[['buys a Province','fanfare'],['buys','cash'],['Moat|plays .*(Militia|Witch|Bandit)','sword']],
 dominoes:[['🎉','cheer'],['🧱','stone'],["can't",'trombone']],
 dreamtales:[['tells','harp'],['storyteller\'s','magic'],['Nobody|Everyone found','trombone']],
 everdell:[['Winter|winter','snow'],['Spring|spring','bird'],['Summer|summer','grow'],['Autumn|autumn','leaves'],['worker','steps'],['plays','leaves']],
 fakeartist:[['🖌','brush'],['🎭','dun'],['🎯','drumroll'],['🖼','page2'],['🎨 The real','cheer']],
 fivetribes:[['🏰','fanfare'],['🌴','leaves'],['Assassin','sword'],['camel','camel'],['✨|🧞','magic'],['coins|sold|bought','cash'],['Builders','hammer'],['moved','steps'],['bids','gavel']],
 forsale:[['Sold|sold','cash'],['wins house','gavel'],['bids','bid'],['passes','door']],
 frontline44:[['hit','boom'],['rolls|fires','shot'],['takes the ground','drum'],['Overrun','engine'],['Artillery|Barrage|Air','boom'],['plays','radio'],['reaches','fanfare']],
 hanamikoji:[['Gift|takes','koto'],['Secret|hides','page2'],['scored','gong']],
 heat:[['spins out','skid'],['wins the race','cheer'],['Lights out','engine'],['slipstream|boosts','boost'],['corner','skid'],['gear','engine']],
 herdmentality:[['🐮','moo'],['🐑','baa'],['🤷','trombone']],
 huesandcues:[['📍','bump'],['🎯','drumroll'],['🤫','mind']],
 insider:[['✅','cheer'],['🕵','dun'],['😎','spooky'],['⏱','alarm'],['🎤','chime2']],
 istanbul:[['ruby|💎','gems'],['Police','alarm'],['Mosque','church'],['Fountain','splash'],['bought|paid|sold','cash'],['wheelbarrow','hammer'],['filled','cash'],['→','steps']],
 ito:[['🎉','cheer'],['done','chime2'],['✘|✗|💔','dun'],['✔','mind']],
 kingdom:[['Farm|Oasis|Harbor|Paddock|Tavern|Barn|Oracle|Tower','horn'],['builds','hammer'],['all .*settlements','church']],
 jaipur:[['camel','camel'],['sold','cash'],['Diamond|Gold|Silver','gems'],['took|swapped','page2']],
 liarsdice:[['Liar','dun'],['out of dice','trombone'],['rolls again','rollx'],['bids','bid']],
 loteria:[['LOTERÍA','guitar']],
 machikoro:[['opens|landmark','fanfare'],['builds','hammer'],['\\+','cash'],['Radio','radio']],
 magicalathlete:[['wins|🏁|finish','cheer'],['🐆|🐎|🦄|gallop','hooves'],['🐉|🦍|👹|🧟|🦖','roar'],['🧚|🧙|🔥|✨','magic'],['🐙|🐟|💧|🦈','splash'],['🏴|🥷','sword'],['trip|back','bump'],['rolls','steps']],
 mancala:[['captur','gems'],['again','chime2']],
 medium:[['🔮','magic'],['connect','mind'],['links','mind']],
 monikers:[['⏰','alarm'],['🎉','cheer'],['🎬','drum']],
 mooki:[['Spider|🕷','bug'],['keeps','grow']],
 nana:[['trio','cheer'],['no match','bump']],
 nimmt:[['takes row','moo'],['Revealed','page2'],['End of round','gong']],
 nothanks:[['No thanks','bump'],['takes','cash']],
 lasvegas:[['Payout|💰','cash'],['🎰','chime2']],
 puertorico:[['ships','ship'],['sells|doubloon','cash'],['colonist','ship'],['builds','hammer'],['plantation','grow'],['makes','leaves'],['governor','gavel']],
 qwirkle:[['their last tile','cheer'],['plays 6|\\+12|Qwirkle','fanfare'],['plays','thud']],
 rebirth:[['⛪|Cathedral','church'],['Castle|castle','horn'],['Settlement','hammer'],['Energy','boost'],['Food','grow']],
 santorini:[['dome','stone'],['builds','stone'],['Climbed','harp']],
 scattergories:[['⏱','alarm'],['is done','pencil']],
 schottentotten:[['claims','stone'],['plays','thud']],
 scout:[['shows','drum'],['scouts','page2'],['Scout & Show','trumpet'],['ends','cheer'],['Everyone may','fanfare']],
 sheriff:[['waves','door'],['caught|confiscat|inspect|opens','gavel'],['coins','cash'],['Sheriff\\.','hooves'],['Chicken','cluck'],['market','page2'],['"','lute']],
 shotinthedark:[['🎯','drumroll'],['locks','lock']],
 railroadink:[['Round','whistle']],
 skyjo:[['clears','cheer'],['last turn','church']],
 snakeoil:[['💰','cash'],['customer','door'],['product ready','potion']],
 soclover:[['🍀 Perfect','cheer'],['✏','pencil'],['🍃','leaves'],['🍀','grow']],
 sorry:[['SORRY|bumps','bump'],['home','fanfare'],['slides','boost'],['swaps','magic'],['Start','spring']],
 splendor:[['👑','fanfare'],['buys','cash'],['reserves','page2'],['takes','gems']],
 spyfall:[['📍','spooky'],['❓','bid'],['caught|guess','dun']],
 spiceroad:[['claims','fanfare'],['trades','cash'],['gains','rattle'],['takes a card','page2'],['rests','mind']],
 telestrations:[['is done','pencil'],['books!|open','page2'],['⭐','drumroll']],
 tokaido:[['hot spring','splash'],['temple','gong'],['farm','cash'],['inn','door'],['eats','munch'],['souvenir|buys','cash'],['panorama|paint|Panorama','brush'],['meets','koto'],['begins','koto']],
 tworooms:[['💥|boom','boom'],['💣','tick'],['🚪','door'],['⏱','tick']],
 takenoko:[['eats','munch'],['Rain|☔','rain'],['Storm|⛈','thunder'],['irrigation','splash'],['grow','grow'],['objective','koto'],['plot|places','leaves'],['gardener','steps']],
 uno:[['skipped|Skip','bump'],['reversed|Reverse','boost'],['Wild','magic'],['draws [24]','trombone'],['UNO|Uno','alarm']],
 waterdeep:[['completes','fanfare'],['Cliffwatch','door'],['🪙','cash'],['agent','steps'],['intrigue|Intrigue','dun'],['visits|takes','sword']],
 werewords:[['🌙','spooky'],['🎩','gavel'],['☀️','bird'],['🐺|Werewol','roar']],
 witsandwagers:[['places bets','cash'],['✔','cheer'],['🎯','drumroll'],['locks','lock']],
 wingspan:[['egg','drip'],['plays','bird'],['food|takes','munch'],['birdfeeder','rattle'],['caches|tucks','leaves']],
 zooloretto:[['baby','cheer'],['Elephant|elephant','trumpet'],['Flamingo|flamingo','goose'],['coin','cash'],['expands','hammer'],['truck','engine'],['fills','cheer']],
 yacht:[['Yacht','fanfare'],['straight|Full house|Four of','chime2']],
 backgammon:[['bar/|\\*','bump'],['off','chime2']],
 chameleon:[['🦎','spooky'],['👉','drumroll'],['🗳','stamp'],['caught|🏃','dun']],
 firsttoworst:[['🔒|🔐','lock'],['🎯','drumroll']],
 poorlyexplained:[['💡','magic'],['hint','bid']],
 wise:[['🪶','pencil'],['✔','drumroll'],['📖','page2']],
 surveysays:[['top answer','cheer'],['on the board','chime2'],['❌|strike|Strike','trombone']],linkee:[['🎉','cheer'],['🔗','page2']],popcorn:[['🎬','stamp']],disneytrivia:[['Next up','magic']],lightningtrivia:[['⚡','thunder'],['Next up','boost']],boggle:[['new letters','rollx']],
 triviamurder:[['Killing Floor|🔪','dun'],['💀|dies|dead','spooky'],['escap','door'],['×|✗','trombone'],['ghost|👻','spooky']],
 timeline:[['✗|Wrong','bump'],['✓','stamp']],
 outfoxed:[],dito:[['JINX','bump'],['Everyone has','drumroll']],
 '7wonders':[['Age','horn'],['military|war|battle','sword'],['wonder|Wonder','stone']],
 cascadiajr:[],clever:[['Round','rollx']],sushigo:[['Miso','bubbles'],['Round','gong']],welcometo:[['reshuffled','rattle']],
 flip7:[['Bust','trombone'],['Flip seven','fanfare'],['frozen','snow'],['Second chance','heart'],['flip three','drumroll']]
};
/* games whose own beeps get a sound that fits */
var NAMES={quacks:{plop:'potion',boom:'cauldron',buy:'cash'},sagrada:{tap:'glass'},pointsalad:{tap:'crunch'},cascadia:{cone:'leaves',tok:'bird'},dorfromantik:{place:'thud',rot:'swish2'},gentlerain:{drift:'wave'},onirim:{door:'door',night:'spooky',proph:'magic'},
 toppcake:{pop:'squish',step:'squish'},snailrace:{step:'squish'},chickens:{step:'cluck'},hootowl:{pop:'hoot'},squirrel:{pop:'crunch'},stacking:{pop:'thud'},dragomino:{pop:'stone',flip:'fire'},firstorchard:{pop:'crunch'},snakes:{bad:'rattle'},outfoxed:{step:'steps'},gofish:{pop:'bubbles'},woozle:{step:'steps'},
 heat:{},patchwork:{stitch:'snip'},camelup:{roll:'rollx'},kingoftokyo:{smash:'punch'},thecrew:{sig:'radio',fail:'alarm'},skyteam:{radio:'radio'},friday:{horn:'ship'},cartographers:{monster:'roar',draw:'pencil'},forbiddenisland:{sink:'boom',water:'splash'},citadels:{build:'hammer'},jaipur:{camel:'camel',seal:'stamp'},zooloretto:{truck:'engine',baby:'cheer'},welcometo:{pen:'pencil'},clever:{mark:'pencil'},qwixx:{cross:'pencil',lock:'lock'},skull:{rose:'harp',skull:'dun'},coup:{stab:'sword',chal:'gavel'},airlandsea:{bugle:'horn'},pandemic:{ob:'boom',epi:'alarm',cure:'harp'}};
X.rollx=function(c,t){S0.K.roll(c,t)};X.wood2=function(c,t){wood(c,t,220,.28)};X.swish2=function(c,t){swish(c,t,.16)};X.spring=function(c,t){o(c,t,.22,240,720,'triangle',.18)};
var LEV={whistle:1.01,hammer:0.6,saw:1.49,stone:0.66,horn:0.62,ship:0.35,hooves:0.76,camel:1.16,engine:1.09,skid:0.25,boost:1.05,steps:3.0,door:0.48,lock:0.6,sword:3.41,punch:1.35,shot:1.38,boom:0.66,thud:0.71,roar:0.6,laser:5.8,clank:3.41,alarm:1.61,tick:0.77,snip:1.29,dun:0.49,spooky:0.4,heart:0.48,trombone:1.87,rattle:0.78,thunder:1.45,splash:0.62,wave:1.0,drip:1.38,bubbles:1.81,rain:0.78,leaves:1.06,grow:1.16,fire:1.04,snow:2.07,bird:2.64,meow:0.75,baa:5.8,moo:1.12,bug:4.55,cluck:2.07,hoot:0.32,squish:1.57,munch:2.12,trumpet:1.49,cash:1.0,gems:2.32,stamp:1.2,pencil:3.27,brush:0.86,gavel:0.44,bid:1.09,chime2:1.14,page2:3.0,radio:1.87,fuse:0.6,firework:0.84,fanfare:0.72,church:0.89,gong:0.62,koto:1.12,lute:1.18,guitar:1.21,harp:1.04,magic:3.05,drum:0.51,drumroll:1.87,cheer:0.8,bump:0.78,mind:0.43,glass:3.0,potion:1.16,cauldron:0.61,crunch:4.5,goose:1.38,rollx:1.93,wood2:1.16,swish2:3.0,spring:3.22};
Object.keys(X).forEach(function(k){S0.K['x_'+k]=function(c,t){M=LEV[k]||1;try{X[k](c,t)}finally{M=1}}});
function names(){var T=NAMES[SEG],F=null;if(!T)return;try{F=SFX}catch(e){}if(!F||typeof F!=='object'||Object.isFrozen(F))return;Object.keys(T).forEach(function(k){if(typeof F[k]==='function'&&X[T[k]])F[k]=function(){S0.play('x_'+T[k])}})}
/* who plays: this device, unless a TV is showing the game too */
function mine(){try{if(W.GNDuo&&GNDuo.info&&GNDuo.info.room&&!GNDuo.info.tv)return false}catch(e){}try{if(NET&&NET.gid&&NET.cfg&&NET.cfg.tv&&!NET.tv)return false}catch(e){}return true}
var L=(RULES[SEG]||[]).map(function(r){return[new RegExp(r[0]),r[1]]}),any=new RegExp(WIN),prev=null,pg=0,nextAt=0,q=[],played=[];
function txt(l){return l==null?'':typeof l==='string'?l:l.t!=null?String(l.t):l.m!=null?String(l.m):l.txt!=null?String(l.txt):''}
function fresh(a,b){var k=Math.min(a.length,b.length);for(;k>0;k--){var ok=true;for(var i=0;i<k;i++)if(a[a.length-k+i]!==b[i]){ok=false;break}if(ok)return b.slice(k)}return null}
function pick(s){for(var i=0;i<L.length;i++)if(L[i][0].test(s))return L[i][1];return null}
function look(){var g=null;try{g=W.__gnG?W.__gnG():G}catch(e){}if(!g||!Array.isArray(g.log)){prev=null;return}
 var b=g.log.slice(-40).map(txt),a=prev;prev=b;if(!a||!b.length)return;if(a.length===b.length&&a[a.length-1]===b[b.length-1]&&a[0]===b[0])return;
 var f=fresh(a,b);if(!f||!f.length||f.length>9||d.hidden||!mine())return;/* a new game, a resumed game or a big jump stays quiet */
 var out=[];f.forEach(function(s){if(any.test(s))return;var k=pick(s);if(k&&out.indexOf(k)<0)out.push(k)});
 /* rules are listed most important first: keep the two biggest moments */
 var rank=function(k){for(var i=0;i<L.length;i++)if(L[i][1]===k)return i;return 99};out.sort(function(x,y){return rank(x)-rank(y)});q=out.slice(0,2)}
var d=document;function go(){var t=performance.now();if(!q.length||t<nextAt)return;var k=q.shift();if(!X[k])return;nextAt=t+620;S0.play('x_'+k);played.push(k);if(played.length>400)played.shift()}
names();if(L.length)setInterval(function(){try{look();go()}catch(e){}},180);
W.__gnthm={X:X,RULES:RULES,NAMES:NAMES,played:played,look:look,pick:pick};
}catch(e){}})();
