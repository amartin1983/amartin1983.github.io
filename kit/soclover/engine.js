const DEF={deck:"c",dec:1};const TT="So Clover!",RT=typeof window!=="undefined"?window:root;
/* a card is 4 words: top, right, bottom, left. Slots: 0 top left, 1 top right, 2 bottom right, 3 bottom left. Leaf k sits between two slots */
const PR=[[[0,0],[1,0]],[[1,1],[2,1]],[[2,2],[3,2]],[[3,3],[0,3]]];
const all=g=>g.P.map((P,i)=>i),wAt=(w,r,s)=>w[(((s-r)%4)+4)%4],pair=(c,k)=>PR[k].map(x=>c[x[0]][x[1]]);
function newGame(cfg){const o=Object.assign({},DEF,cfg.opts||{});const g=base(cfg,o),w=shuf(g,(o.deck==="k"?RT.SC_WORDS.k:RT.SC_WORDS.c).slice());let p=0;const tk=()=>{p+=4;return w.slice(p-4,p)};const dn=Math.max(1,Math.min(3,+o.dec||1));
 g.bd=g.P.map(()=>({c:[tk(),tk(),tk(),tk()],x:Array.from({length:dn},tk),cl:null}));g.sc=0;g.r=-1;g.ord=shuf(g,all(g));g.ph="clue";g.bz++;g.q=all(g).filter(i=>!g.P[i].bot).concat(all(g).filter(i=>g.P[i].bot));g.qi=0;L(g,"🍀 So Clover! Everyone writes four clues.");return g}
function start(g){g.r++;const b=g.bd[g.ord[g.r]];g.pool=shuf(g,b.c.map((w,i)=>({w,id:i})).concat(b.x.map(w=>({w,id:-1})))).map(x=>({w:x.w,id:x.id,r:Math.floor(rnd(g)*4)}));g.pl=[-1,-1,-1,-1];g.lk=[0,0,0,0];g.tr=1;g.res=null;g.ph="solve";g.bz++;g.q=[];g.qi=0;L(g,"🔎 Rebuild "+g.P[g.ord[g.r]].name+"'s clover.")}
const spec=g=>g.r<0?-1:g.ord[g.r];
function dec(g){if(g.ph==="over")return{who:-1,kind:"over",opts:[]};if(g.ph==="clue")return{who:g.q[g.qi],kind:"clue",opts:["c","c2"]};if(g.ph==="solve"){const s=spec(g),h=g.P.findIndex((P,i)=>!P.bot&&i!==s);if(h>=0)return{who:h,kind:"solve",free:1,opts:["s","chk"]};return{who:g.P.findIndex((P,i)=>i!==s),kind:"solve",opts:["s","chk"]}}return nxt(g)}
const okS=(g,k)=>{const i=g.pl[k];return i>=0&&g.pool[i].id===k&&((g.pool[i].r%4)+4)%4===0};
/* any teammate may move a card. s:card:slot:turn, t:card (turn), b:card (back), chk */
function mv(g,p,id){if(g.ph!=="solve"||p===spec(g)||!g.P[p])return false;const a=String(id).split(":"),i=+a[1];
 if(a[0]==="chk"){if(g.pl.some(x=>x<0))return false;g.turn++;const y=[0,1,2,3].map(k=>okS(g,k)),n=y.filter(Boolean).length;
  if(g.tr===1&&n<4){g.lk=y.map(x=>x?1:0);g.bad=g.pl.filter((x,k)=>!y[k]);g.pl=g.pl.map((x,k)=>y[k]?x:-1);g.tr=2;L(g,"🍃 "+n+" right. The other "+(4-n)+" came off. One more try!");return true}
  const pts=g.tr===1?6:n;g.res={pts,ok:y,pl:g.pl.slice(),tr:g.tr};g.P[spec(g)].sc=pts;g.sc+=pts;g.hist.push({p:spec(g),pts,tr:g.tr});g.ph="rev";g.q=[];g.qi=0;L(g,pts===6?"🍀 Perfect! 6 points.":"🍃 "+pts+" point"+(pts===1?"":"s")+" for "+g.P[spec(g)].name+"'s clover.");return true}
 if(!(i>=0&&i<g.pool.length))return false;const at=g.pl.indexOf(i);if(at>=0&&g.lk[at])return false;
 if(a[0]==="t"){g.turn++;g.pool[i].r=(g.pool[i].r+1)%4;return true}
 if(a[0]==="b"){if(at<0)return false;g.turn++;g.pl[at]=-1;return true}
 if(a[0]==="s"){const k=+a[2];if(!(k>=0&&k<4)||g.lk[k])return false;g.turn++;const o=g.pl[k];if(at>=0)g.pl[at]=o===i?-1:o;g.pl[k]=i;if(a[3]!=null&&a[3]!=="")g.pool[i].r=((+a[3]%4)+4)%4;return true}return false}
function act(g,id,quiet){const d=dec(g);if(d.who<0)return false;const p=d.who;id=String(id);
 if(g.ph==="clue"){if(id.slice(0,2)!=="c:")return false;const a=id.slice(2).split("|").map(x=>x.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,22));if(a.length!==4||a.some(x=>!x))return false;g.turn++;g.bd[p].cl=a;if(!quiet)L(g,"✏️ "+g.P[p].name+" finished their clues.",p);g.qi++;if(g.qi>=g.q.length)start(g);return true}
 if(g.ph==="solve")return mv(g,p,id);
 if(g.ph==="rev"&&id==="next"){g.turn++;if(g.r+1>=g.n){const W=all(g);g.ph="over";g.q=[];g.final={winner:0,winners:W,sc:g.P.map(P=>P.sc)};if(!quiet)L(g,"🏁 The team scored "+g.sc+" of "+6*g.n+".")}else start(g);return true}return false}
/* a computer's clue gives the first letters, so people can still work it out */
function bot(g,lvl){const d=dec(g);g.rs=(Math.random()*2**31)|0;if(d.kind==="rev")return"next";if(d.kind==="clue"){const c=g.bd[d.who].c;return"c:"+[0,1,2,3].map(k=>{const w=pair(c,k).map(x=>x[0].toUpperCase()+x.length);return w.join("+")}).join("|")}
 const e=g.pl.findIndex(x=>x<0);if(e<0)return"chk";const f=g.pool.map((x,i)=>i).filter(i=>!g.pl.includes(i)),r=f.find(i=>g.pool[i].id===e);if(r!=null&&rnd(g)<(lvl?.9:.75))return"s:"+r+":"+e+":0";return"s:"+f[Math.floor(rnd(g)*f.length)]+":"+e+":"+Math.floor(rnd(g)*4)}
const norm=w=>w.toLowerCase().replace(/[^a-z0-9ñáéíóúü]/g,"");
function clueErr(c,pr){const x=norm(c);if(!c.trim())return"Write a clue for every leaf.";if(/\s/.test(c.trim()))return"“"+c.trim()+"” is more than one word.";for(const w of pr){const k=norm(w);if(x===k||(k.length>=3&&x.includes(k))||(x.length>=4&&k.includes(x))||(k.length>=4&&x.slice(0,4)===k.slice(0,4)&&Math.abs(x.length-k.length)<=3))return"“"+c.trim()+"” is too close to “"+w+"”."}return""}
function coach(g){const d=dec(g);const X={clue:[null,"Start with the hardest pair",["Think of a place, a movie or a food where both words fit."]],solve:[null,"Place the surest card first",["Only the two outer words have to fit the clue.","One card is a fake and fits nowhere."]]};const t=X[d.kind]||["next","Keep going",["Tap when everyone has seen it."]];return{best:{id:t[0],t:t[1],why:t[2]}}}
const API={newGame,dec,act,bot,coach,clone,DEF,mv,pair,wAt,spec,clueErr};
