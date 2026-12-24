const DEF={tgt:20,off:[]};const TT="Wise & Otherwise",D=WO_DECK;
const nrm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o);const seen=cfg.seen||[],all=D.map((x,i)=>i);g.deck=shuf(g,all.filter(i=>!seen.includes(i))).concat(shuf(g,all.filter(i=>seen.includes(i)))).slice(0,150);g.dk=0;g.rd=Math.floor(rnd(g)*g.n);g.P.forEach(P=>{P.fool=0;P.ten=0});L(g,"🦉 "+TT+"! First to "+o.tgt+" points triggers the last round.");round(g);return g}
function three(g){const c=[];for(let k=0;k<3;k++){if(g.dk>=g.deck.length){g.dk=0;shuf(g,g.deck)}c.push(g.deck[g.dk++])}return c}
function round(g){g.rn++;g.ph="pick";g.ch=three(g);g.card=null;g.list=[];g.res=null;g.q=[];g.qi=0;g.P.forEach(P=>{P.a=null;P.w=""})}
const others=g=>{const a=[];for(let k=1;k<g.n;k++)a.push((g.rd+k)%g.n);return a};
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="pick")return{who:g.rd,kind:"pick",opts:["s:0","s:1","s:2","skip"]};if(g.ph==="write")return{who:g.q[g.qi],kind:"write",opts:["w","w2"]};
 if(g.ph==="vote")return{who:g.q[g.qi],kind:"vote",opts:votes(g,g.q[g.qi])};return nxt(g)}
function votes(g,p){const o=g.list.map((x,i)=>i).filter(i=>!(g.list[i].by.length===1&&g.list[i].by[0]===p&&!g.list[i].real)).map(i=>"v:"+i);if(o.length<2)o.push(o[0]);return o}
function build(g){const c=D[g.card],rn=nrm(c[2]),it=[{t:c[2],real:1,by:[]}];others(g).forEach(p=>{const t=g.P[p].w;if(!t)return;if(nrm(t)===rn){it[0].by.push(p);return}const s=it.find(x=>!x.real&&nrm(x.t)===nrm(t));if(s)s.by.push(p);else it.push({t,real:0,by:[p]})});g.list=shuf(g,it);g.ph="vote";g.bz++;g.q=others(g);g.qi=0}
function score(g,quiet){const gain=g.P.map(()=>0),why=g.P.map(()=>[]);let found=0;others(g).forEach(p=>{const x=g.list[g.P[p].a];if(x.real){found++;gain[p]+=2;why[p].push("found it +2");g.P[p].right++;return}x.by.forEach(a=>{if(a===p)return;gain[a]+=2;g.P[a].fool++;why[a].push("fooled "+g.P[p].name+" +2")})});
 if(!found){gain[g.rd]+=3;why[g.rd].push("nobody found it +3")}
 g.P.forEach((P,i)=>{const b=P.sc;P.sc+=gain[i];if(!P.ten&&b<10&&P.sc===10){P.ten=1;P.sc+=3;gain[i]+=3;why[i].push("landed on 10, +3 bonus")}});
 g.res={gain,why,found,W:gain.map((x,i)=>x>0?i:-1).filter(i=>i>=0)};g.hist.push({c:g.card,rd:g.rd,f:found});g.ph="rev";g.q=[];g.qi=0;g.end=g.last;if(g.P.some(P=>P.sc>=g.o.tgt))g.nx=1;
 if(!quiet)L(g,"✔ The real ending: "+D[g.card][2]+" "+(found?found+" found it.":"Nobody found it!"))}
function clean(t){return String(t||"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,140)}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who,P=g.P[p];id=String(id);
 if(g.ph==="pick"){if(id==="skip"){g.turn++;g.ch=three(g);return true}const m=/^s:([012])$/.exec(id);if(!m)return false;g.turn++;g.card=g.ch[+m[1]];g.ph="write";g.bz++;g.q=others(g);g.qi=0;if(!quiet)L(g,"📖 "+P.name+" picked an old "+D[g.card][0]+" saying.",p);return true}
 if(g.ph==="write"){if(id.slice(0,2)!=="w:")return false;const t=clean(id.slice(2));if(t.length<2)return false;P.w=t;g.turn++;if(!quiet)L(g,"🪶 "+P.name+" finished writing.",p);g.qi++;if(g.qi>=g.q.length)build(g);return true}
 if(g.ph==="vote"){if(!d.opts.includes(id))return false;P.a=+id.slice(2);g.turn++;if(!quiet)L(g,P.name+" "+VB(P,"votes","vote")+".",p);g.qi++;if(g.qi>=g.q.length)score(g,quiet);return true}
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.end){finish(g,quiet,null,TT);return true}if(g.nx&&!g.last){g.last=1;if(!quiet)L(g,"🔔 Last round!")}g.rd=(g.rd+1)%g.n;round(g);return true}return false}
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";if(d.kind==="pick")return"s:"+Math.floor(rnd(g)*3);
 if(d.kind==="write"){for(let k=0;k<20;k++){const i=Math.floor(rnd(g)*D.length);if(i!==g.card&&nrm(D[i][2])!==nrm(D[g.card][2]))return"w:"+D[i][2]}return"w:and so it goes."}
 const r=g.list.findIndex(x=>x.real);if(rnd(g)<(lvl?.42:.25)&&d.opts.includes("v:"+r))return"v:"+r;return d.opts[Math.floor(rnd(g)*d.opts.length)]}
function coach(g){const d=dec(g);const T={pick:["s:0","Pick one you don't know",["If you've heard it before, others may have too."]],write:[null,"Keep it short and serious",["Real sayings are plain and a bit bossy. Jokes get spotted.","Match the first half: same rhythm, same kind of words."]],vote:[null,"Trust the odd one",["The real ending is often stranger than the fakes."]]};const t=T[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,D};
