import asyncio,json
from playwright.async_api import async_playwright
JS="""([nm,mode])=>{const E=window[nm[0]][nm[1]];const R={g:0,over:0,err:{},max:0};const bad=m=>R.err[m]=(R.err[m]||0)+1;const t0=performance.now();let i=0;
while(performance.now()-t0<15000){const n=nm[2]+(i%(nm[3]-nm[2]+1));i++;let g;try{const pl=Array.from({length:n},(_,k)=>({name:'P'+k,bot:1+(k+i)%2}));g=E.newGame({players:pl,opts:{},seed:(Math.random()*2**31)|0})}catch(e){bad('new '+n+' '+e);if(i>20)break;continue}
 R.g++;let s=0;try{while(g.ph!=='over'&&s<4000){s++;if(mode==='multi'){const w=[].concat(E.waiting(g));if(!w.length||w[0]==null||w[0]<0){bad('nobody waiting ph='+g.ph);break}const q=w[Math.floor(Math.random()*w.length)];const a=JSON.stringify(g);const m=E.bot(E.clone(g),q);E.act(g,q,m);if(JSON.stringify(g)===a){bad('refused '+g.ph+' '+JSON.stringify(m));break}}
  else{const d=E.dec(g);const a=JSON.stringify(g);let m;if(d&&d.kind==='round'||g.ph==='round'||g.ph==='roundEnd')m='nr';else m=E.bot(E.clone(g));E.act(g,m);if(JSON.stringify(g)===a){if(m!=='nr'){bad('refused '+g.ph+' '+m);break}E.act(g,'next');if(JSON.stringify(g)===a){bad('round stuck '+g.ph+' '+JSON.stringify(E.dec(g)).slice(0,120));break}}}}
  if(s>=4000)bad('stuck '+g.ph);if(g.ph==='over')R.over++;R.max=Math.max(R.max,s);if(/null|NaN/.test(JSON.stringify(g.final||0)))R.nul=JSON.stringify(g.final).slice(0,120)}catch(e){bad('crash '+g.ph+' '+e+' '+String(e.stack).split('\\n')[1])}}return R}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for g,nm,mode in [('7wonders',['__w7','SW',3,7],'multi'),('clever',['__cl','CL',1,4],'multi'),('sushigo',['__sg','SG',2,8],'multi'),('welcometo',['__wt','WT',1,6],'multi'),('jaipur',['__jp','JP',2,2],'single')]:
      pg=await b.new_page(); await pg.route(lambda u:'localhost' not in u,lambda r:r.abort()); await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
      try: print(g,json.dumps(await pg.evaluate(JS,[nm,mode]))[:700],flush=True)
      except Exception as e: print(g,repr(e)[:300])
      await pg.close()
    await b.close()
asyncio.run(m())
