/* Codenames clue checker for the phone remote (Dec 24, 2026). Copied from CK in codenames/index.html: change both together. */
(function(){"use strict";const strip=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
window.CK=(()=>{
 const A=s=>strip(s).replace(/[^A-Z]/g,"");
 /* local lemmas: CATS→CAT, BOXES→BOX, CITIES→CITY, RUNNING→RUN, BAKED→BAKE, BIGGER→BIG */
 function lemmas(w){w=A(w);const o=new Set([w]);const add=x=>{if(x&&x.length>=2)o.add(x)};
  if(/IES$/.test(w))add(w.slice(0,-3)+"Y");if(/ES$/.test(w))add(w.slice(0,-2));if(/S$/.test(w)&&!/SS$/.test(w))add(w.slice(0,-1));
  for(const suf of["ING","ED","ER","EST"]){if(w.endsWith(suf)&&w.length>suf.length+2){const b=w.slice(0,-suf.length);add(b);add(b+"E");if(/(.)\1$/.test(b))add(b.slice(0,-1));if(/I$/.test(b))add(b.slice(0,-1)+"Y")}}
  if(/IED$/.test(w))add(w.slice(0,-3)+"Y");if(/LY$/.test(w)&&w.length>5)add(w.slice(0,-2));if(/NESS$/.test(w)&&w.length>6){add(w.slice(0,-4));if(/INESS$/.test(w))add(w.slice(0,-5)+"Y")}
  return[...o]}
 function formMatch(clue,board){const c=A(clue),b=A(board);if(!c||!b)return null;if(c===b)return"same";const lc=lemmas(c),lb=lemmas(b);if(lc.some(x=>lb.includes(x)))return"form";return null}
 const J=async(u,ms)=>{const ac=new AbortController();const t=setTimeout(()=>ac.abort(),ms||6000);try{const r=await fetch(u,{signal:ac.signal});if(!r.ok)return r.status===404?{_404:1}:null;return await r.json()}catch(e){return null}finally{clearTimeout(t)}};
 const txt=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/&[a-z]+;/g," ").trim();
 /* Wiktionary: languages, parts of speech, form-of lemma, short meaning */
 async function dict(w){const k=w.toLowerCase();let r=await J("https://en.wiktionary.org/api/rest_v1/page/definition/"+encodeURIComponent(k));
  if((!r||r._404)&&w!==k){const r2=await J("https://en.wiktionary.org/api/rest_v1/page/definition/"+encodeURIComponent(w));if(r2&&!r2._404)r=r2}
  if(!r)return{fail:1};if(r._404)return{none:1};const out={langs:{},en:null};
  for(const code of Object.keys(r)){for(const sec of r[code]||[]){const L=out.langs[code]=out.langs[code]||{name:sec.language,pos:[],defs:[]};L.pos.push(sec.partOfSpeech);(sec.definitions||[]).slice(0,4).forEach(d=>L.defs.push(txt(d.definition)))}}
  out.en=out.langs.en||null;const lem=new Set();
  if(out.en)out.en.defs.forEach(d=>{const m=d.match(/(?:plural|past participle|past tense|simple past|present participle|third-person singular(?: simple present indicative)?(?: form)?|comparative(?: degree)?|superlative(?: degree)?|inflection|alternative (?:form|spelling)|obsolete (?:form|spelling)|nonstandard (?:form|spelling)|misspelling|gerund|archaic form)(?: and past participle)?(?: form)? of ([A-Za-z][A-Za-z\-' ]*)/i);if(m)lem.add(A(m[1].split(/[;,.(]/)[0]))});
  out.lemmas=[...lem];return out}
 /* Wiktionary etymology: the parts a word is built from (compounds, prefixes, suffixes) */
 async function parts(w){const p=new Set();let found=false;for(const t of [w.toLowerCase(),w]){const r=await J("https://en.wiktionary.org/w/api.php?action=parse&format=json&formatversion=2&origin=*&prop=wikitext&page="+encodeURIComponent(t));if(!r||r._404||!r.parse)continue;
   let s=typeof r.parse.wikitext==="string"?r.parse.wikitext:(r.parse.wikitext&&r.parse.wikitext["*"])||"";const i=s.indexOf("==English==");if(i<0)continue;found=true;s=s.slice(i+11);const j=s.search(/\n==[^=]/);if(j>0)s=s.slice(0,j);
   const ety=(s.match(/===\s*Etymology[^=]*===([\s\S]*?)(?=\n===)/g)||[]).join("\n");
   ety.replace(/\{\{(?:compound|com|af|affix|prefix|pre|suffix|suf|confix|con|blend|univerbation|univ|surf|surface analysis)\|en\|([^}]*)\}\}/g,(m,a)=>{a.split("|").filter(x=>x&&!x.includes("=")).forEach(x=>{if(!/^-|-$/.test(x.trim())&&x.trim().length>=2)p.add(A(x))});return m});
   const plus=ety.match(/(?:\{\{[ml]\|en\|[^}|]+[^}]*\}\}\s*\+\s*)+\{\{[ml]\|en\|[^}|]+[^}]*\}\}/);if(plus)plus[0].replace(/\{\{[ml]\|en\|([^}|]+)/g,(m,x)=>{if(!/^-|-$/.test(x))p.add(A(x));return m});
   if(p.size)break}
  const out=[...p].filter(Boolean);out.found=found;return out}
 async function homophones(w){const r=await J("https://api.datamuse.com/words?max=20&rel_hom="+encodeURIComponent(w.toLowerCase()));return Array.isArray(r)?r.map(x=>A(x.word)):null}
 async function wiki(w){const r=await J("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(w.replace(/ /g,"_")));if(!r||r._404)return r&&r._404?{none:1}:null;return{title:r.title,desc:r.description||"",dis:r.type==="disambiguation"}}
 const V={legal:"✅ Legal",gray:"⚠️ Gray area",illegal:"❌ Illegal"};
 /* main check: returns {v:legal|gray|illegal, conf, why:[...], notes:[...], online} */
 async function check(raw,board){raw=String(raw||"").trim();const clue=A(raw);const R={v:"legal",conf:95,why:[],notes:[],online:true,clue:raw.toUpperCase()};
  const bad=(c,t)=>{R.conf=R.v==="illegal"?Math.max(R.conf,c):c;R.v="illegal";R.why.push("❌ "+t)};
  const meh=(c,t)=>{if(R.v==="legal"){R.v="gray";R.conf=c}else if(R.v==="gray")R.conf=Math.min(R.conf,c);R.why.push("⚠️ "+t)};
  if(!clue){R.label=V.gray;R.v="gray";R.conf=0;if(!raw){R.why.push("Type a clue first.");return R}
   if(/^\d+$/.test(raw)){R.v="legal";R.label=V.legal;R.conf=85;R.why.push("✅ A number is allowed when it's about meaning (8 for OCTOPUS).");R.notes.push("It can't be a hint about spelling, position, or how many words to find.")}
   else{R.v="illegal";R.label=V.illegal;R.conf=85;R.why.push("❌ A clue has to be one word. "+R.clue+" uses a symbol"+(/%/.test(raw)?", and it's said as more than one word (\"percent\" adds one). Try a single word that means the same, like QUARTER for 25%":"")+".")}
   return R}
  const B=board.map(w=>({w,a:A(w)})).filter(x=>x.a);
  const words=raw.split(/\s+/).filter(Boolean);
  if(words.length>1){bad(90,`"${raw}" is ${words.length} words. Clues must be one word. Groups can agree to allow real two-word names and compounds like NEW YORK or ICE CREAM.`)}
  if(/-/.test(raw))meh(60,"Hyphenated words (like MOTHER-IN-LAW) are up to your group.");
  if(/\d/.test(raw)&&!/^\d+$/.test(raw))meh(60,"Mixing letters and numbers is unusual. Make sure it's a real word.");
  /* 1. same word or a form of it (local) */
  for(const b of B){const m=formMatch(clue,b.a);if(m)bad(99,m==="same"?`${b.w} is showing on the board.`:`${R.clue} is a form of ${b.w}, which is showing. Any form of a visible word is out.`)}
  /* 2. letters inside letters: compound part or coincidence? */
  const inside=B.filter(b=>!formMatch(clue,b.a)&&((b.a.length>=3&&clue.includes(b.a))||(clue.length>=3&&b.a.includes(clue))));
  const d=await dict(raw.replace(/\s+/g," "));if(d.fail)R.online=false;
  let pc=words.length>1?words.map(A).filter(Boolean):[];if(!pc.length&&R.online)pc=await parts(raw.replace(/\s+/g,"_"));
  /* lemma from the dictionary: BROKEN → BREAK, MICE → MOUSE */
  if(d.lemmas)d.lemmas.forEach(l=>B.forEach(b=>{if(l&&formMatch(l,b.a)&&!R.why.some(x=>x.includes(b.w+", which is showing")))bad(96,`${R.clue} is a form of ${l} — and ${b.w} is showing. Any form of a visible word is out.`)}));
  const pcL=pc.flatMap(lemmas);
  for(const b of B){if(formMatch(clue,b.a))continue;
   const bl=lemmas(b.a);
   if(pcL.some(x=>bl.includes(x))){bad(93,`${R.clue} is built from ${pc.join(" + ")} — and ${b.w} is showing. A clue can't contain part of a compound word on the board.`);continue}
   const isIn=inside.includes(b);if(!isIn&&!pc.length)continue;
   let bp=/[\s-]/.test(b.w.trim())?b.w.trim().split(/[\s-]+/).map(A).filter(Boolean):[];if(!bp.length&&R.online&&(isIn||pc.some(x=>b.a.includes(x)||x.includes(b.a))))bp=await parts(b.w.replace(/\s+/g,"_"));
   const bpL=bp.flatMap(lemmas);
   if(bpL.some(x=>lemmas(clue).includes(x))){bad(93,`${b.w} is built from ${bp.join(" + ")}, so ${R.clue} is part of it. While ${b.w} is showing, you can't say its parts.`);continue}
   if(pcL.length&&bpL.length&&pcL.some(x=>bpL.includes(x))){const sh=pcL.find(x=>bpL.includes(x));bad(92,`${R.clue} (${pc.join(" + ")}) and ${b.w} (${bp.join(" + ")}) share the part ${sh}. Like SNOWSHOE while HORSESHOE is showing, that's out.`);continue}
   if(isIn){const big=clue.includes(b.a)?R.clue:b.w,small=clue.includes(b.a)?b.w:R.clue;const rest=A(big).replace(A(small),"");
    if(!R.online){meh(55,`${big} contains the letters ${small}. Fine if that's a coincidence (SPARROW / ROW), illegal if it's a real part of a compound (SNOWMAN / SNOW). The dictionary couldn't be reached to tell which.`)}
    else if(big!==R.clue){meh(70,`${R.clue} is spelled inside ${b.w}. That's legal only if your clue is about meaning, not a spelling hint. The rulebook's own example: GLAND is illegal for ENGLAND.`)}
    else if((pc.length||bp.length)||(big===R.clue?pc.found:bp.found)){if(R.v==="legal")R.conf=Math.min(R.conf,88);R.notes.push(`${big} contains the letters ${small}, but ${(big===R.clue?pc:bp).length?"the dictionary says "+big+" comes from "+(big===R.clue?pc:bp).join(" + "):"the dictionary doesn't list "+big+" as a compound"}. The overlap is a coincidence, which is allowed (like SPARROW while ROW is showing).`)}
    else if(rest.length>=3&&A(big).startsWith(A(small))||A(big).endsWith(A(small))&&rest.length>=3){const rd=await dict(rest.toLowerCase());if(rd.en)meh(65,`${big} looks like ${A(big).startsWith(A(small))?small+" + "+rest:rest+" + "+small}, a compound with ${small} in it. If that's what it means, it's illegal while ${b.w} is showing. If the letters are a coincidence (SPARROW / ROW), it's fine. Ask the other spymaster.`);else R.notes.push(`${big} contains the letters ${small}, but "${rest}" isn't a word, so it isn't a compound of ${small}. A coincidence like that is allowed.`);if(R.v==="legal")R.conf=Math.min(R.conf,88)}
    else R.notes.push(`${big} contains the letters ${small}, which looks like a coincidence, not a compound part. That's allowed (like ISLAND for ENGLAND).`);if(R.v==="legal")R.conf=Math.min(R.conf,85)}
  }
  /* 3. is it a real English word, a name, or a foreign word? */
  if(R.online&&words.length===1){
   if(d.en){const pos=d.en.pos.map(x=>x.toLowerCase());
    if(pos.some(p=>/proper noun/.test(p))&&!pos.some(p=>/^(noun|verb|adjective|adverb)$/.test(p)))R.notes.push(`🏷️ ${R.clue} is a proper noun (a name). Names of real people, places and things are legal if they follow the other rules. Be ready to say which ${R.clue} you mean.`);
    if(pos.some(p=>/initialism|acronym|abbreviation/.test(p))&&!pos.some(p=>/^(noun|verb|adjective)$/.test(p)))meh(60,`${R.clue} is an acronym or abbreviation. Those are a house rule: allowed only if your group agrees (LASER and RADAR are always fine).`);
    if(d.en.defs[0])R.notes.push(`📖 ${R.clue}: ${d.en.defs[0].slice(0,140)}`)}
   else{const w=await wiki(raw);const foreign=d.langs?Object.values(d.langs):[];
    if(w&&!w.none){R.notes.push(`🏷️ ${w.title}${w.desc?": "+w.desc:""}. A real name or title is legal if it follows the other rules.`)}
    else if(foreign.length){const f=foreign[0];const tr=f.defs.map(A);const hit=B.find(b=>f.defs.some(df=>new RegExp("\\b"+b.a.toLowerCase()+"\\b","i").test(df)));
     if(hit)bad(92,`${R.clue} is ${f.name} for "${f.defs[0].slice(0,60)}" — a translation of ${hit.w}, which is showing. Translations are out.`);
     else meh(70,`${R.clue} isn't an English word; it's ${f.name} ("${(f.defs[0]||"").slice(0,60)}"). Clues must be in English, except foreign words English speakers commonly use (TACO, STRUDEL).`)}
    else if(d.none&&(!w||w.none)&&R.v!=="illegal")meh(75,`${R.clue} isn't in the dictionary or on Wikipedia. Made-up words and names aren't allowed. Check the spelling.`)}
  }
  /* 4. sound-alikes */
  if(R.online){const hs=await homophones(raw);if(hs){B.forEach(b=>{if(hs.includes(b.a)&&!formMatch(clue,b.a)){R.notes.push(`🔊 ${R.clue} sounds like ${b.w}. Saying it is legal (they're different words), but it has to be about ${R.clue.toLowerCase()} itself, not a hint at ${b.w}.`);if(R.v==="legal")R.conf=Math.min(R.conf,85)}})}}
  if(/^[A-Z]$/i.test(raw)||/^\d+$/.test(raw))R.notes.push("A single letter or number is fine only if it's about meaning (X: 1 for RAY), never about spelling or the board.");
  if(!R.online){R.conf=Math.min(R.conf,R.v==="illegal"?99:70);R.notes.push("📶 The dictionary couldn't be reached, so only the board was checked. Compound words and spelling weren't looked up.")}
  if(R.v==="legal"&&!R.why.length)R.why.push(`✅ ${R.clue} doesn't match, contain, or form part of any word showing on the board.`);
  R.label=V[R.v];return R}
 return{check,formMatch,lemmas,V}})();
/* quick look before sending: null = fine, "SOFT" = needs a closer look, text = the TV would refuse it */
CK.quick=(w,board)=>{const c=strip(w).replace(/[^A-Z]/g,"");if(!c)return "SOFT";if(/\s/.test(String(w).trim()))return "SOFT";
 for(const b of board){const hit=CK.formMatch(c,b);if(hit)return b+" is on the board"+(hit==="same"?".":", and "+String(w).trim().toUpperCase()+" is a form of it.")+" Pick a different clue."}
 for(const b of board){const ps=strip(b).split(/[^A-Z]+/).filter(Boolean);if(ps.length>1&&ps.some(p=>CK.formMatch(c,p)))return b+" is on the board, and "+String(w).trim().toUpperCase()+" is part of it. Pick a different clue."}
 for(const b of board){const p=strip(b).replace(/[^A-Z]/g,"");if((p.length>=3&&c.includes(p))||(c.length>=3&&p.includes(c)))return "SOFT"}
 return /[^A-Za-z\u00C0-\u024F'’]/.test(String(w).trim())?"SOFT":null};
})();
