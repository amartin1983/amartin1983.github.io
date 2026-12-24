import asyncio,sys,json,time
from playwright.async_api import async_playwright
exec(open('/home/claude/test/api.py').read().split('JS=')[0])
L=sys.argv[2:] or G; BUD=int(sys.argv[1]) if len(sys.argv)>1 else 6000
JS="""(BUD)=>{let E=null;for(const k of Object.keys(window))try{const v=window[k];if(k.startsWith('__')&&v&&typeof v=='object')for(const n of Object.keys(v))if(v[n]&&v[n].newGame&&v[n].dec)E=v[n]}catch(e){}
 if(!E)return{err:'no engine'};
 const mx=[...document.querySelectorAll('#gMax option')].map(o=>+o.value||parseInt(o.textContent)).filter(Boolean);let NS=mx.length?mx:[2,3,4,5,6,7,8].filter(n=>{try{const g=E.newGame({players:Array.from({length:n},(_,k)=>({name:'P'+k,bot:1})),opts:(()=>{try{return JSON.parse(JSON.stringify(GO))}catch(e){return{}}})(),seed:1});return g&&(!g.P||g.P.length===n)}catch(e){return false}});const st=[...document.querySelectorAll('#setup .small, #setup p')].map(x=>x.textContent).join(' ').match(/(\d)\s*[–-]\s*(\d+)\s*(?:seats|players)/i);if(st)NS=Array.from({length:st[2]-st[1]+1},(_,i)=>i+ +st[1]);else if(/2 (seats|players)/i.test((document.querySelector('#setup')||{}).textContent||''))NS=[2];
 const R={ns:NS,games:0,over:0,steps:0,maxSteps:0,errs:{},n:{}};const bad=(m)=>{R.errs[m]=(R.errs[m]||0)+1};
 let opts={};try{opts=JSON.parse(JSON.stringify(GO))}catch(e){}
 const nan=(o,p,d)=>{if(d>6)return null;if(typeof o=='number'&&!Number.isFinite(o))return p;if(o&&typeof o=='object')for(const k in o){const r=nan(o[k],p+'.'+k,d+1);if(r)return r}return null};
 const t0=performance.now();let i=0;R.loops=0;
 while(performance.now()-t0<BUD){const n=NS[i%NS.length];i++;let g;const mode=i%4,pr=[.95,.6,.3,.1][mode];
  /* vary setup options too */
  const o2=JSON.parse(JSON.stringify(opts));if(i%3==0)for(const k in o2)if(typeof o2[k]=='boolean'&&Math.random()<.5)o2[k]=!o2[k];
  try{g=E.newGame({players:Array.from({length:n},(_,k)=>({name:'P'+k,bot:(i%5==0?0:1+(k%2)),coach:false})),opts:o2,seed:(Math.random()*2**31)|0})}catch(e){bad('new n='+n+' '+JSON.stringify(o2)+': '+String(e).slice(0,90));if(i>40)break;continue}
  R.games++;let s=0,ph='',last='';try{while(g.ph!=='over'&&s<9000){const d=E.dec(g);if(!d){bad('no decision ph='+g.ph+' n='+n);break}ph=g.ph+'/'+d.kind;
    let m;const op=d.opts;const rnd=s<4500&&Array.isArray(op)&&op.length&&Math.random()<pr;
    if(rnd){let o=op[Math.floor(Math.random()*op.length)];m=o&&typeof o=='object'&&'id'in o?o.id:o;if(/^(back|undo)/.test(m)&&Math.random()<.7){o=op[0];m=o&&typeof o=='object'&&'id'in o?o.id:o}}else m=E.bot(g,Math.random()<.5?1:0);
    if(m==null){bad('bot null '+ph+' opts='+JSON.stringify(op||null).slice(0,60));break}
    const j0=JSON.stringify(g);const r=E.act(g,m);
    if((r===false||r==null||typeof r=='string')&&j0===JSON.stringify(g)){bad((rnd?'LISTED move refused ':'bot move refused ')+ph+' '+JSON.stringify(m).replace(/\\d+/g,'#').slice(0,50)+' '+(typeof r=='string'?r:''));break}
    s++;last=m;if(Math.random()<.01)g=JSON.parse(JSON.stringify(g));
    if(s%40==0){const x=nan(g,'g',0);if(x){bad('NaN '+x.replace(/\\d+/g,'#')+' after '+ph);break}if(performance.now()-t0>BUD*2.5){s=-1;break}}}
   if(s==9000)bad('stuck '+ph+' n='+n+' last '+last);if(s>4500)R.loops++;
   if(g.ph==='over'){R.over++;const x=nan(g,'g',0);if(x)bad('NaN end '+x.replace(/\\d+/g,'#'));R.n[n]=(R.n[n]||0)+1}
  }catch(e){bad('crash '+ph+(''+last).replace(/\\d+/g,'#')+': '+String(e.message||e).slice(0,110)+' '+String(e.stack||'').split('\\n')[1].replace(/http.*\\//,''))}
  R.steps+=Math.max(0,s);R.maxSteps=Math.max(R.maxSteps,s);if(Object.values(R.errs).reduce((a,b)=>a+b,0)>25)break}
 return R}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':800},service_workers='block')
    await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); sem=asyncio.Semaphore(2)
    async def one(g):
      async with sem:
        pg=await c.new_page()
        try:
          await pg.goto('http://localhost:8123/%s/'%g,wait_until='domcontentloaded'); await pg.wait_for_timeout(200)
          r=await asyncio.wait_for(pg.evaluate(JS,BUD),BUD/1000*4+30)
          print(('!! ' if r.get('errs') or r.get('err') else 'ok ')+g,'games',r.get('games'),'finished',r.get('over'),'by seats',r.get('n'),'long',r.get('loops'),'max steps',r.get('maxSteps'),json.dumps(r.get('errs') or r.get('err') or '')[:900],flush=True)
        except Exception as e: print('!! '+g,'HARNESS',repr(e)[:200],flush=True)
        await pg.close()
    await asyncio.gather(*[one(g) for g in L]); await b.close()
asyncio.run(m())
