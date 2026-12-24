import asyncio,sys,json
from playwright.async_api import async_playwright
exec(open('/home/claude/test/api.py').read().split('JS=')[0])
SEC=float(sys.argv[1]); L=sys.argv[2:] or G
PLAY="""()=>{let E=null;for(const k of Object.keys(window))try{const v=window[k];if(k.startsWith('__')&&v&&typeof v=='object')for(const n of Object.keys(v))if(v[n]&&v[n].newGame&&v[n].dec){E=v[n]}}catch(e){}
 window.__t={n:0,err:[]};window.__iv=setInterval(()=>{try{if(!G||G.ph==='over'){__t.over=!!G;return}const d=E.dec(G);if(!d)return;const w=d.who||0;if(G.P[w]&&!G.P[w].bot){const r=document.querySelector('#passOk,#handOk,#coverOk');if(r&&r.offsetParent)r.click();const m=E.bot(G,0);__t.n++;choose(m)}}catch(e){if(__t.err.length<3)__t.err.push(String(e))}},260)}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':800},service_workers='block',has_touch=True,is_mobile=True); await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); sem=asyncio.Semaphore(2)
    async def one(g):
      async with sem:
        pg=await c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:140])); pg.on('dialog',lambda x:asyncio.ensure_future(x.accept()))
        try:
          await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded'); await pg.wait_for_timeout(400)
          await pg.evaluate("document.getElementById('mLocal').click();const i=document.getElementById('gnLrnSw');if(i&&i.checked)i.click();document.getElementById('startLocal').click()")
          await pg.evaluate(PLAY); await pg.wait_for_timeout(int(SEC*1000))
          r=await pg.evaluate("()=>({t:window.__t&&{n:__t.n,over:__t.over,err:__t.err},fx:window.__gnfx&&Object.assign({e:__gnfx.err},__gnfx.stats,{fills:__gnsnd.fills}),ox:document.documentElement.scrollWidth-innerWidth})")
          await pg.screenshot(path=f'/tmp/ui_{g}.png')
          f=r['fx'] or {}; print(('!! ' if errs or f.get('e') or r['ox']>1 or (r['t'] or {}).get('err') else 'ok '),g,'human moves',(r['t'] or {}).get('n'),'over' if (r['t'] or {}).get('over') else '','| moved',f.get('moved'),'entered',f.get('entered'),'dice',f.get('dice'),'scores',f.get('scores'),'redraws',f.get('runs'),'fills',f.get('fills'),'slowest ms',round(f.get('ms') or 0),'|',errs[:2],f.get('e') or '',(r['t'] or {}).get('err'),'ox',r['ox'],flush=True)
        except Exception as e: print('!! ',g,repr(e)[:160],flush=True)
        await pg.close()
    await asyncio.gather(*[one(g) for g in L]); await b.close()
asyncio.run(m())
