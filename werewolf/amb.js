/* Werewolf's background sounds (wind, forest, crypt, village and the other editions'), made in the browser. Used by the moderator's page and by the TV page (Dec 30, 2026).
   sndLoud() = should this device be heard right now; castAu() = tell the TV what to play. Both are set in cast.js; on its own the page is simply loud. */
var sndLoud=()=>{try{return window.GNW&&GNW.loud?GNW.loud():true}catch(e){return true}},castAu=m=>{try{window.GNW&&GNW.au&&GNW.au(m)}catch(e){}};
let amb=null;
const AMB_KINDS=[['off','Off'],['wind','Wind & howls'],['forest','Dark forest'],['crypt','Old crypt']];
const ambChoice=()=>lsGet('uw-moderator-amb','wind');
function noiseBuf(ctx,sec,brown){const len=ctx.sampleRate*sec,b=ctx.createBuffer(1,len,ctx.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;if(brown){last=(last+.02*w)/1.02;d[i]=last*3.5}else d[i]=w}return b}
function ambWind(ctx,out,timers){
  const src=ctx.createBufferSource();src.buffer=noiseBuf(ctx,3,true);src.loop=true;
  const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=480;f.Q.value=.7;
  const g=ctx.createGain();g.gain.value=.22;
  const l1=ctx.createOscillator();l1.frequency.value=.07;const lg1=ctx.createGain();lg1.gain.value=.14;l1.connect(lg1).connect(g.gain);
  const l2=ctx.createOscillator();l2.frequency.value=.045;const lg2=ctx.createGain();lg2.gain.value=240;l2.connect(lg2).connect(f.frequency);
  src.connect(f).connect(g).connect(out);src.start();l1.start();l2.start();
  const howl=()=>{const t=ctx.currentTime,o=ctx.createOscillator(),hg=ctx.createGain(),lp=ctx.createBiquadFilter(),vib=ctx.createOscillator(),vg=ctx.createGain();
    lp.type='lowpass';lp.frequency.value=900;o.type='sawtooth';
    o.frequency.setValueAtTime(300,t);o.frequency.linearRampToValueAtTime(560,t+1.2);o.frequency.linearRampToValueAtTime(520,t+2.6);o.frequency.linearRampToValueAtTime(380,t+3.6);
    hg.gain.setValueAtTime(0,t);hg.gain.linearRampToValueAtTime(.045,t+.6);hg.gain.linearRampToValueAtTime(.035,t+2.8);hg.gain.linearRampToValueAtTime(0,t+3.8);
    vib.frequency.value=5;vg.gain.value=8;vib.connect(vg).connect(o.frequency);o.connect(lp).connect(hg).connect(out);
    o.start(t);vib.start(t);o.stop(t+4);vib.stop(t+4)};
  timers.push(setInterval(()=>{if(Math.random()<.45)howl()},15000));timers.push(setTimeout(howl,1800));
}
function ambForest(ctx,out,timers){
  // soft leaf rustle
  const src=ctx.createBufferSource();src.buffer=noiseBuf(ctx,2,false);src.loop=true;
  const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;const rg=ctx.createGain();rg.gain.value=.012;
  const lfo=ctx.createOscillator();lfo.frequency.value=.11;const lg=ctx.createGain();lg.gain.value=.01;lfo.connect(lg).connect(rg.gain);
  src.connect(hp).connect(rg).connect(out);src.start();lfo.start();
  // crickets
  const cricket=(freq,pan)=>{const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null;
    o.type='sine';o.frequency.value=freq;g.gain.value=0;
    for(let k=0;k<3;k++){const s0=t+k*.06;g.gain.setValueAtTime(0,s0);g.gain.linearRampToValueAtTime(.02,s0+.01);g.gain.linearRampToValueAtTime(0,s0+.035)}
    if(p){p.pan.value=pan;o.connect(g).connect(p).connect(out)}else o.connect(g).connect(out);o.start(t);o.stop(t+.25)};
  [[4300,-.6,900],[4620,.5,1300],[3980,.1,1700]].forEach(([f,pn,ms])=>timers.push(setInterval(()=>{if(Math.random()<.85)cricket(f+Math.random()*60,pn)},ms)));
  // owl: hoo... hoo-hoo
  const hoo=(t,f,len)=>{const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;o.type='triangle';
    o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.9,t+len);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.08);g.gain.linearRampToValueAtTime(.06,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);
    o.connect(lp).connect(g).connect(out);o.start(t);o.stop(t+len+.05)};
  const owl=()=>{const t=ctx.currentTime+.05;hoo(t,390,.55);hoo(t+.9,370,.3);hoo(t+1.3,360,.7)};
  timers.push(setInterval(()=>{if(Math.random()<.5)owl()},13000));timers.push(setTimeout(owl,2500));
  // twig snap
  const snap=()=>{const t=ctx.currentTime,b=ctx.createBufferSource(),g=ctx.createGain(),bp=ctx.createBiquadFilter();b.buffer=noiseBuf(ctx,.05,false);bp.type='bandpass';bp.frequency.value=1800;
    g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);b.connect(bp).connect(g).connect(out);b.start(t)};
  timers.push(setInterval(()=>{if(Math.random()<.3)snap()},7000));
}
function ambCrypt(ctx,out,timers){
  // low drone
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=260;const dg=ctx.createGain();dg.gain.value=.05;
  [55,55.6,82.6].forEach(f=>{const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);o.start()});
  const lfo=ctx.createOscillator();lfo.frequency.value=.05;const lg=ctx.createGain();lg.gain.value=120;lfo.connect(lg).connect(lp.frequency);lfo.start();
  lp.connect(dg).connect(out);
  // echo bus
  const dl=ctx.createDelay(2);dl.delayTime.value=.42;const fb=ctx.createGain();fb.gain.value=.38;const wet=ctx.createGain();wet.gain.value=.5;dl.connect(fb).connect(dl);dl.connect(wet).connect(out);
  // distant bell toll
  const bell=()=>{const t=ctx.currentTime,base=196;[[1,.06,5],[2.76,.03,3.5],[5.4,.018,2.2],[8.93,.01,1.4],[.5,.04,6]].forEach(([m,a,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=base*m;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+d+.1)})};
  timers.push(setInterval(()=>{if(Math.random()<.55)bell()},16000));timers.push(setTimeout(bell,1500));
  // water drips
  const drip=()=>{const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';const f=900+Math.random()*700;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+.09);
    g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0005,t+.12);o.connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+.15)};
  timers.push(setInterval(()=>{if(Math.random()<.6)drip()},2300));
  // slow heartbeat
  const beat=()=>{const t=ctx.currentTime;[0,.28].forEach((o2,k)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(70,t+o2);o.frequency.exponentialRampToValueAtTime(40,t+o2+.15);
    g.gain.setValueAtTime(0,t+o2);g.gain.linearRampToValueAtTime(k?.09:.13,t+o2+.01);g.gain.exponentialRampToValueAtTime(.001,t+o2+.2);o.connect(g).connect(out);o.start(t+o2);o.stop(t+o2+.25)})};
  timers.push(setInterval(beat,1500));
}
function ambVillage(ctx,out,timers){
  // light breeze
  const br=ctx.createBufferSource();br.buffer=noiseBuf(ctx,3,true);br.loop=true;const bl=ctx.createBiquadFilter();bl.type='lowpass';bl.frequency.value=700;const bg=ctx.createGain();bg.gain.value=.05;br.connect(bl).connect(bg).connect(out);br.start();
  // distant village chatter: a few murmuring voices
  [[340,-.5],[520,.3],[700,.6],[440,-.1]].forEach(([fc,pan])=>{const src=ctx.createBufferSource();src.buffer=noiseBuf(ctx,2,true);src.loop=true;
    const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fc;bp.Q.value=3;const g=ctx.createGain();g.gain.value=0;
    const p=ctx.createStereoPanner?ctx.createStereoPanner():null;if(p){p.pan.value=pan;src.connect(bp).connect(g).connect(p).connect(out)}else src.connect(bp).connect(g).connect(out);src.start();
    let talking=Math.random()<.6;
    const syl=()=>{const t=ctx.currentTime;if(Math.random()<.04)talking=!talking;if(!talking){g.gain.setTargetAtTime(0,t,.2);return}
      const a=.05+Math.random()*.09,d=.08+Math.random()*.14;g.gain.setTargetAtTime(a,t,.03);g.gain.setTargetAtTime(.01,t+d,.05);bp.frequency.setTargetAtTime(fc*(.8+Math.random()*.5),t,.05)};
    timers.push(setInterval(syl,170+Math.random()*90))});
  // birds
  const chirp=(t,f0,f1,len,v,pan)=>{const o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null;o.type='sine';
    o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+len*.2);g.gain.linearRampToValueAtTime(0,t+len);
    if(p){p.pan.value=pan;o.connect(g).connect(p).connect(out)}else o.connect(g).connect(out);o.start(t);o.stop(t+len+.02)};
  const song=()=>{const t=ctx.currentTime+.05,pan=Math.random()*1.6-.8,base=2600+Math.random()*1400,n=2+Math.floor(Math.random()*5);
    for(let i=0;i<n;i++)chirp(t+i*(.09+Math.random()*.05),base*(1+Math.random()*.25),base*(1.3+Math.random()*.4),.06+Math.random()*.04,.035,pan)};
  const whistle=()=>{const t=ctx.currentTime+.05,pan=Math.random()*1.6-.8;chirp(t,1900,2500,.28,.04,pan);chirp(t+.38,2500,1700,.32,.04,pan)};
  timers.push(setInterval(()=>{if(Math.random()<.7)song()},2300));timers.push(setInterval(()=>{if(Math.random()<.35)whistle()},6100));timers.push(setTimeout(song,600));
}
/* ---------- Deep Space sounds ---------- */
function spNoise(ctx,out,type,freq,q,gain,brown){const src=ctx.createBufferSource();src.buffer=noiseBuf(ctx,3,brown!==false);src.loop=true;const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=freq;if(q)f.Q.value=q;const g=ctx.createGain();g.gain.value=gain;src.connect(f).connect(g).connect(out);src.start();return {f,g}}
function spEcho(ctx,out,time,fbk,wetv){const dl=ctx.createDelay(2);dl.delayTime.value=time;const fb=ctx.createGain();fb.gain.value=fbk;const wet=ctx.createGain();wet.gain.value=wetv;dl.connect(fb).connect(dl);dl.connect(wet).connect(out);return dl}
function spBlip(ctx,dest,f,len,vol,when){const t=(when||ctx.currentTime),o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g);dest.forEach(d=>g.connect(d));o.start(t);o.stop(t+len+.05)}
// Station hum: reactor drone, air vents, the odd console blip
function ambHum(ctx,out,timers){
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=220;const dg=ctx.createGain();dg.gain.value=.11;
  [50,50.4,75.2,100.6].forEach((f,i)=>{const o=ctx.createOscillator();o.type=i<2?'sawtooth':'sine';o.frequency.value=f;o.connect(lp);o.start()});
  const lfo=ctx.createOscillator();lfo.frequency.value=.07;const lg=ctx.createGain();lg.gain.value=.035;lfo.connect(lg).connect(dg.gain);lfo.start();lp.connect(dg).connect(out);
  const vent=spNoise(ctx,out,'lowpass',520,0,.11);const vl=ctx.createOscillator();vl.frequency.value=.04;const vg=ctx.createGain();vg.gain.value=160;vl.connect(vg).connect(vent.f.frequency);vl.start();
  const dl=spEcho(ctx,out,.33,.3,.35);
  const console_=()=>{const t=ctx.currentTime+.05,base=[880,1046,1318,1568][Math.floor(Math.random()*4)],n=1+Math.floor(Math.random()*3);for(let i=0;i<n;i++)spBlip(ctx,[out,dl],base*(i%2?1.25:1),.12,.012,t+i*.16)};
  timers.push(setInterval(()=>{if(Math.random()<.5)console_()},9000));timers.push(setTimeout(console_,2500));
}
// Life support: slow breathing air pumps, a steady monitor beep, coolant bubbles
function ambLife(ctx,out,timers){
  const air=spNoise(ctx,out,'bandpass',700,.7,0);
  const breathe=()=>{const t=ctx.currentTime;air.g.gain.cancelScheduledValues(t);air.g.gain.setTargetAtTime(.16,t,.7);air.f.frequency.setTargetAtTime(900,t,.8);air.g.gain.setTargetAtTime(.03,t+2.1,.8);air.f.frequency.setTargetAtTime(520,t+2.1,.9)};
  timers.push(setInterval(breathe,4600));breathe();
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=180;const dg=ctx.createGain();dg.gain.value=.07;[62,93.3].forEach(f=>{const o=ctx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(lp);o.start()});lp.connect(dg).connect(out);
  const dl=spEcho(ctx,out,.28,.25,.3);
  timers.push(setInterval(()=>spBlip(ctx,[out,dl],988,.18,.014),2300));
  const bubble=()=>{const t=ctx.currentTime+.02,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++){const o=ctx.createOscillator(),g=ctx.createGain(),t0=t+i*(.07+Math.random()*.06),f=260+Math.random()*260;o.type='sine';o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(f*1.9,t0+.07);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.02,t0+.01);g.gain.exponentialRampToValueAtTime(.0005,t0+.09);o.connect(g).connect(out);o.start(t0);o.stop(t0+.12)}};
  timers.push(setInterval(()=>{if(Math.random()<.6)bubble()},3100));
}
// Hull creaks: deep void rumble, groaning metal, distant clangs
function ambHull(ctx,out,timers){
  spNoise(ctx,out,'lowpass',110,0,.42);
  const sub=ctx.createOscillator();sub.type='sine';sub.frequency.value=38;const sg=ctx.createGain();sg.gain.value=.12;sub.connect(sg).connect(out);sub.start();
  const dl=spEcho(ctx,out,.47,.45,.55);
  const creak=()=>{const t=ctx.currentTime+.05,len=1.2+Math.random()*1.8,f0=70+Math.random()*90,up=Math.random()<.5;
    const o=ctx.createOscillator(),bp=ctx.createBiquadFilter(),g=ctx.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*(up?1.6:.62),t+len);
    bp.type='bandpass';bp.frequency.setValueAtTime(f0*5,t);bp.frequency.linearRampToValueAtTime(f0*(up?9:3.2),t+len);bp.Q.value=9;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+len*.3);g.gain.linearRampToValueAtTime(.02,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);
    const tr=ctx.createOscillator(),tg=ctx.createGain();tr.frequency.value=11+Math.random()*9;tg.gain.value=.04;tr.connect(tg).connect(g.gain);tr.start(t);tr.stop(t+len);
    o.connect(bp).connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+len+.05)};
  const clang=()=>{const t=ctx.currentTime+.05,base=140+Math.random()*120;[[1,.05,2.2],[2.32,.03,1.6],[3.9,.02,1.1],[6.1,.012,.7]].forEach(([m,a,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=base*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.005);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+d+.1)})};
  timers.push(setInterval(()=>{if(Math.random()<.65)creak()},7000));timers.push(setInterval(()=>{if(Math.random()<.4)clang()},13000));timers.push(setTimeout(creak,1800));
}
// Crew deck (daytime): soft hum, crew chatter, door hisses, a PA chime now and then
function ambDeck(ctx,out,timers){
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=200;const dg=ctx.createGain();dg.gain.value=.05;[60,90.5].forEach(f=>{const o=ctx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(lp);o.start()});lp.connect(dg).connect(out);
  spNoise(ctx,out,'lowpass',600,0,.05);
  [[330,-.6],[500,.2],[680,.6],[420,-.2],[560,.4]].forEach(([fc,pan])=>{const src=ctx.createBufferSource();src.buffer=noiseBuf(ctx,2,true);src.loop=true;
    const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fc;bp.Q.value=3;const g=ctx.createGain();g.gain.value=0;
    const p=ctx.createStereoPanner?ctx.createStereoPanner():null;if(p){p.pan.value=pan;src.connect(bp).connect(g).connect(p).connect(out)}else src.connect(bp).connect(g).connect(out);src.start();
    let talking=Math.random()<.6;
    const syl=()=>{const t=ctx.currentTime;if(Math.random()<.04)talking=!talking;if(!talking){g.gain.setTargetAtTime(0,t,.2);return}
      const a=.05+Math.random()*.08,d=.08+Math.random()*.14;g.gain.setTargetAtTime(a,t,.03);g.gain.setTargetAtTime(.01,t+d,.05);bp.frequency.setTargetAtTime(fc*(.8+Math.random()*.5),t,.05)};
    timers.push(setInterval(syl,170+Math.random()*90))});
  const hiss=()=>{const t=ctx.currentTime+.05,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=noiseBuf(ctx,1,false);f.type='highpass';f.frequency.setValueAtTime(1800,t);f.frequency.linearRampToValueAtTime(4200,t+.6);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.08);g.gain.exponentialRampToValueAtTime(.0005,t+.75);src.connect(f).connect(g).connect(out);src.start(t);src.stop(t+.9)};
  const dl=spEcho(ctx,out,.3,.3,.4);
  const pa=()=>{const t=ctx.currentTime+.05;spBlip(ctx,[out,dl],784,.7,.02,t);spBlip(ctx,[out,dl],988,.9,.02,t+.35)};
  timers.push(setInterval(()=>{if(Math.random()<.5)hiss()},8000));timers.push(setInterval(()=>{if(Math.random()<.35)pa()},21000));timers.push(setTimeout(hiss,3000));
}
/* ---------- Outbreak and High Seas sounds ---------- */
function edPan(ctx,out,pan){const p=ctx.createStereoPanner?ctx.createStereoPanner():null;if(!p)return out;p.pan.value=pan;p.connect(out);return p}
function edChatter(ctx,out,timers,voices,vol){voices.forEach(([fc,pan])=>{const src=ctx.createBufferSource();src.buffer=noiseBuf(ctx,2,true);src.loop=true;
  const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fc;bp.Q.value=3;const g=ctx.createGain();g.gain.value=0;src.connect(bp).connect(g).connect(edPan(ctx,out,pan));src.start();
  let talking=Math.random()<.6;
  const syl=()=>{const t=ctx.currentTime;if(Math.random()<.04)talking=!talking;if(!talking){g.gain.setTargetAtTime(0,t,.2);return}
    const a=(.05+Math.random()*.08)*vol,d=.08+Math.random()*.14;g.gain.setTargetAtTime(a,t,.03);g.gain.setTargetAtTime(.01*vol,t+d,.05);bp.frequency.setTargetAtTime(fc*(.8+Math.random()*.5),t,.05)};
  timers.push(setInterval(syl,170+Math.random()*90))})}
function edWave(ctx,out,vol,len,lo,hi){const t=ctx.currentTime+.02,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=noiseBuf(ctx,len+.5,true);
  f.type='lowpass';f.frequency.setValueAtTime(lo,t);f.frequency.linearRampToValueAtTime(hi,t+len*.4);f.frequency.linearRampToValueAtTime(lo,t+len);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+len*.4);g.gain.linearRampToValueAtTime(vol*.35,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);
  src.connect(f).connect(g).connect(out);src.start(t);src.stop(t+len+.4)}
function edWaves(ctx,out,timers,vol,lo,hi){const go=()=>edWave(ctx,out,vol*(.7+Math.random()*.5),4.5+Math.random()*3,lo,hi);go();timers.push(setTimeout(go,2600));timers.push(setInterval(()=>{go();if(Math.random()<.4)setTimeout(go,1800+Math.random()*1500)},5200))}
function edBell(ctx,out,dl,base,vol){const t=ctx.currentTime+.05;[[1,vol,3],[2.76,vol*.5,2.2],[5.4,vol*.3,1.4],[.5,vol*.6,3.6]].forEach(([m,a,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=base*m;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(out);if(dl)g.connect(dl);o.start(t);o.stop(t+d+.1)})}
// a zombie groan: buzzy voice through two mouth formants, sliding and wobbling
function zGroan(ctx,out,vol,pan){const t=ctx.currentTime+.05,len=1.6+Math.random()*1.8,f0=78+Math.random()*55,o=ctx.createOscillator(),g=ctx.createGain(),dest=edPan(ctx,out,pan);
  o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*(1.15+Math.random()*.2),t+len*.35);o.frequency.linearRampToValueAtTime(f0*.78,t+len);
  const vib=ctx.createOscillator(),vg=ctx.createGain();vib.frequency.value=4+Math.random()*3;vg.gain.value=f0*.05;vib.connect(vg).connect(o.frequency);
  const mix=ctx.createGain();mix.gain.value=1;[[520,6,1],[880,7,.55],[260,4,.6]].forEach(([fc,q,a])=>{const bp=ctx.createBiquadFilter(),bg=ctx.createGain();bp.type='bandpass';bp.frequency.setValueAtTime(fc,t);bp.frequency.linearRampToValueAtTime(fc*.8,t+len);bp.Q.value=q;bg.gain.value=a;o.connect(bp).connect(bg).connect(mix)});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.35);g.gain.linearRampToValueAtTime(vol*.75,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);
  mix.connect(g).connect(dest);o.start(t);vib.start(t);o.stop(t+len+.05);vib.stop(t+len+.05)}
function zShuffle(ctx,out,vol){const t0=ctx.currentTime+.05,n=3+Math.floor(Math.random()*4),pan=Math.random()*1.6-.8,dest=edPan(ctx,out,pan);
  for(let i=0;i<n;i++){const t=t0+i*(.55+Math.random()*.25),b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=noiseBuf(ctx,.4,true);f.type='lowpass';f.frequency.value=380;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.05);g.gain.linearRampToValueAtTime(0,t+.32);b.connect(f).connect(g).connect(dest);b.start(t);b.stop(t+.4)}}
// Outbreak night 1: horde moans
function zMoans(ctx,out,timers){
  const w=spNoise(ctx,out,'bandpass',360,.6,.12);const l=ctx.createOscillator();l.frequency.value=.06;const lg=ctx.createGain();lg.gain.value=180;l.connect(lg).connect(w.f.frequency);l.start();
  spNoise(ctx,out,'lowpass',120,0,.18);
  timers.push(setInterval(()=>{if(Math.random()<.75)zGroan(ctx,out,.05+Math.random()*.05,Math.random()*1.6-.8)},2600));
  timers.push(setInterval(()=>{if(Math.random()<.45)zShuffle(ctx,out,.07)},6000));
  timers.push(setTimeout(()=>zGroan(ctx,out,.08,-.3),900));timers.push(setTimeout(()=>zGroan(ctx,out,.06,.5),2200));
}
// Outbreak night 2: the fence line
function zFence(ctx,out,timers){
  spNoise(ctx,out,'bandpass',420,.6,.15);spNoise(ctx,out,'lowpass',120,0,.12);
  const dl=spEcho(ctx,out,.38,.35,.45);
  const rattle=()=>{const t0=ctx.currentTime+.05,n=8+Math.floor(Math.random()*8),pan=Math.random()*1.4-.7,dest=edPan(ctx,out,pan);
    for(let i=0;i<n;i++){const t=t0+i*(.025+Math.random()*.04),b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=noiseBuf(ctx,.04,false);f.type='bandpass';f.frequency.value=2600+Math.random()*2200;f.Q.value=6;
      g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.035);b.connect(f).connect(g).connect(dest);b.start(t)}
    [2150,3320].forEach(fr=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=fr*(.97+Math.random()*.06);g.gain.setValueAtTime(.008,t0);g.gain.exponentialRampToValueAtTime(.0004,t0+.9);o.connect(g).connect(dest);o.start(t0);o.stop(t0+1)})};
  const shot=()=>{const t=ctx.currentTime+.05,b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=noiseBuf(ctx,.5,false);f.type='lowpass';f.frequency.value=900;
    g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);b.connect(f).connect(g);g.connect(out);g.connect(dl);b.start(t)};
  timers.push(setInterval(()=>{if(Math.random()<.65)rattle()},3800));timers.push(setTimeout(rattle,1200));
  timers.push(setInterval(()=>{if(Math.random()<.6)zGroan(ctx,out,.045,Math.random()*1.6-.8)},4600));
  timers.push(setInterval(()=>{if(Math.random()<.3)shot()},19000));
}
// Outbreak night 3: a siren far across town, radio static
function zSiren(ctx,out,timers){
  spNoise(ctx,out,'lowpass',160,0,.2);
  const dl=spEcho(ctx,out,.55,.45,.6);
  const siren=()=>{const t=ctx.currentTime+.05,len=9,o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type='triangle';
    for(let k=0;k<3;k++){o.frequency.setValueAtTime(560,t+k*3);o.frequency.linearRampToValueAtTime(880,t+k*3+1.5);o.frequency.linearRampToValueAtTime(560,t+k*3+3)}
    f.type='lowpass';f.frequency.value=1300;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.03,t+1.5);g.gain.linearRampToValueAtTime(.025,t+len-1.5);g.gain.linearRampToValueAtTime(0,t+len);
    o.connect(f).connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+len+.1)};
  const radio=()=>{const t=ctx.currentTime+.05,len=.8+Math.random()*1.2,b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=noiseBuf(ctx,len+.2,false);f.type='bandpass';f.frequency.value=1900;f.Q.value=1.5;
    g.gain.setValueAtTime(0,t);for(let x=0;x<len;x+=.08)g.gain.setValueAtTime(Math.random()<.6?.025:.004,t+x);g.gain.setValueAtTime(0,t+len);b.connect(f).connect(g).connect(out);b.start(t);b.stop(t+len+.1)};
  const bark=()=>{const t0=ctx.currentTime+.05;[0,.32].forEach(d=>{const t=t0+d,o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type='sawtooth';o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(260,t+.16);
    f.type='bandpass';f.frequency.value=900;f.Q.value=2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.03,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+.18);o.connect(f).connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+.2)})};
  timers.push(setTimeout(siren,1500));timers.push(setInterval(()=>{if(Math.random()<.7)siren()},24000));
  timers.push(setInterval(()=>{if(Math.random()<.45)radio()},8000));timers.push(setInterval(()=>{if(Math.random()<.3)bark()},14000));
  timers.push(setInterval(()=>{if(Math.random()<.35)zGroan(ctx,out,.025,Math.random()*1.6-.8)},9000));
}
// Outbreak day: the camp at work (generator, voices, hammering)
function zCamp(ctx,out,timers){
  const gen=spNoise(ctx,out,'lowpass',170,0,.0);const am=ctx.createOscillator();am.frequency.value=9;const ag=ctx.createGain();ag.gain.value=.09;am.connect(ag).connect(gen.g.gain);am.start();gen.g.gain.value=.1;
  spNoise(ctx,out,'lowpass',700,0,.04);
  edChatter(ctx,out,timers,[[330,-.6],[500,.2],[680,.6],[430,-.2]],1);
  const hammer=()=>{const t0=ctx.currentTime+.05,n=3+Math.floor(Math.random()*3),dest=edPan(ctx,out,Math.random()*1.4-.7);for(let i=0;i<n;i++){const t=t0+i*.42,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(120,t+.08);
    g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0005,t+.12);o.connect(g).connect(dest);o.start(t);o.stop(t+.15);
    const b=ctx.createBufferSource(),f=ctx.createBiquadFilter(),bg=ctx.createGain();b.buffer=noiseBuf(ctx,.03,false);f.type='highpass';f.frequency.value=2500;bg.gain.setValueAtTime(.05,t);bg.gain.exponentialRampToValueAtTime(.001,t+.03);b.connect(f).connect(bg).connect(dest);b.start(t)}};
  timers.push(setInterval(()=>{if(Math.random()<.5)hammer()},7000));timers.push(setTimeout(hammer,2000));
}
// a seagull call
function pGull(ctx,out,pan){const t0=ctx.currentTime+.05,n=2+Math.floor(Math.random()*3),dest=edPan(ctx,out,pan);for(let i=0;i<n;i++){const t=t0+i*.32,o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain(),f0=1500+Math.random()*300;
  o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*1.12,t+.05);o.frequency.exponentialRampToValueAtTime(f0*.62,t+.24);f.type='bandpass';f.frequency.value=2200;f.Q.value=3;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+.26);o.connect(f).connect(g).connect(dest);o.start(t);o.stop(t+.28)}}
// a wooden creak
function pCreak(ctx,out,dl,vol,high){const t=ctx.currentTime+.05,len=(high?.4:.8)+Math.random()*(high?.4:1),f0=(high?260:60)+Math.random()*(high?120:60),o=ctx.createOscillator(),bp=ctx.createBiquadFilter(),g=ctx.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*(Math.random()<.5?1.35:.75),t+len);bp.type='bandpass';bp.frequency.setValueAtTime(f0*6,t);bp.frequency.linearRampToValueAtTime(f0*9,t+len);bp.Q.value=8;
  const tr=ctx.createOscillator(),tg=ctx.createGain();tr.frequency.value=22+Math.random()*20;tg.gain.value=vol*.6;tr.connect(tg).connect(g.gain);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+len*.25);g.gain.linearRampToValueAtTime(vol*.4,t+len*.75);g.gain.linearRampToValueAtTime(0,t+len);
  o.connect(bp).connect(g);g.connect(out);if(dl)g.connect(dl);o.start(t);tr.start(t);o.stop(t+len+.05);tr.stop(t+len+.05)}
// High Seas night 1: sea wind
function pWind(ctx,out,timers){
  const w=spNoise(ctx,out,'bandpass',520,.7,.13);const l=ctx.createOscillator();l.frequency.value=.05;const lg=ctx.createGain();lg.gain.value=260;l.connect(lg).connect(w.f.frequency);l.start();
  const l2=ctx.createOscillator();l2.frequency.value=.08;const lg2=ctx.createGain();lg2.gain.value=.07;l2.connect(lg2).connect(w.g.gain);l2.start();
  edWaves(ctx,out,timers,.22,300,1100);
  const whistle=()=>{const t=ctx.currentTime+.05,len=2.5+Math.random()*2,o=ctx.createOscillator(),g=ctx.createGain(),f0=1100+Math.random()*400;o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*1.2,t+len*.5);o.frequency.linearRampToValueAtTime(f0*.95,t+len);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.012,t+len*.4);g.gain.linearRampToValueAtTime(0,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)};
  timers.push(setInterval(()=>{if(Math.random()<.45)whistle()},9000));timers.push(setTimeout(whistle,3000));
}
// High Seas night 2: the creaking hull
function pHull(ctx,out,timers){
  spNoise(ctx,out,'lowpass',140,0,.12);
  edWaves(ctx,out,timers,.14,250,700);
  const dl=spEcho(ctx,out,.3,.25,.3);
  timers.push(setInterval(()=>{if(Math.random()<.75)pCreak(ctx,out,dl,.08,false)},4200));timers.push(setTimeout(()=>pCreak(ctx,out,dl,.09,false),1000));
  timers.push(setInterval(()=>{if(Math.random()<.5)pCreak(ctx,out,dl,.04,true)},6500));
}
// High Seas night 3: below decks (muffled sea, sloshing bilge, drips, a far bell, rats)
function pBelow(ctx,out,timers){
  edWaves(ctx,out,timers,.25,140,320);
  spNoise(ctx,out,'lowpass',90,0,.2);
  const dl=spEcho(ctx,out,.4,.4,.5);
  const drip=()=>{const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';const f=900+Math.random()*700;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+.09);
    g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0005,t+.12);o.connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+.15)};
  const squeak=()=>{const t0=ctx.currentTime+.05,n=2+Math.floor(Math.random()*3),dest=edPan(ctx,out,Math.random()*1.6-.8);for(let i=0;i<n;i++){const t=t0+i*.11,o=ctx.createOscillator(),g=ctx.createGain(),f=3200+Math.random()*900;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*1.25,t+.05);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.012,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+.07);o.connect(g).connect(dest);o.start(t);o.stop(t+.09)}};
  timers.push(setInterval(()=>{if(Math.random()<.6)drip()},2600));
  timers.push(setInterval(()=>{if(Math.random()<.55){edBell(ctx,out,dl,520,.02);setTimeout(()=>edBell(ctx,out,dl,520,.018),650)}},20000));timers.push(setTimeout(()=>edBell(ctx,out,dl,520,.02),1800));
  timers.push(setInterval(()=>{if(Math.random()<.35)squeak()},8000));
  timers.push(setInterval(()=>{if(Math.random()<.4)pCreak(ctx,out,dl,.05,false)},9000));
}
// High Seas day: on deck (waves, gulls, crew voices, the ship's bell)
function pDeck(ctx,out,timers){
  edWaves(ctx,out,timers,.16,300,1000);
  spNoise(ctx,out,'bandpass',600,.7,.04);
  edChatter(ctx,out,timers,[[320,-.6],[480,.2],[650,.6],[410,-.2]],.9);
  timers.push(setInterval(()=>{if(Math.random()<.55)pGull(ctx,out,Math.random()*1.6-.8)},5000));timers.push(setTimeout(()=>pGull(ctx,out,.4),1400));
  timers.push(setInterval(()=>{if(Math.random()<.3)edBell(ctx,out,null,700,.025)},22000));
}
function startAmb(kind){
  kind=kind||ambChoice();stopAmb();if(kind==='off'||(S&&S.sim))return;
  try{
    ensureMedia();const C=window.AudioContext||window.webkitAudioContext;const ctx=new C();try{if(ctx.state==='suspended')ctx.resume()}catch(e){}const out=ctx.createGain();out.gain.value=1;const vol=ctx.createGain();vol.gain.value=sndLoud()?1:0;out.connect(vol);vol.connect(ctx.destination);
    const timers=[];const set={space:{wind:ambHum,forest:ambLife,crypt:ambHull,village:ambDeck},zombie:{wind:zMoans,forest:zFence,crypt:zSiren,village:zCamp},pirate:{wind:pWind,forest:pHull,crypt:pBelow,village:pDeck}}[ui.themeApplied]||{wind:ambWind,forest:ambForest,crypt:ambCrypt,village:ambVillage};(set[kind]||set.wind)(ctx,out,timers);
    amb={ctx,timers,kind,out,vol};castAu({au:'amb',kind,tid:ui.themeApplied||'classic'});
  }catch(e){amb=null;toast('Sound isn\'t available here')}
}
function stopAmb(){if(amb){castAu({au:'amb',kind:'off'});(amb.timers||[]).forEach(t=>{clearInterval(t);clearTimeout(t)});try{amb.ctx.close()}catch(e){}amb=null}}
