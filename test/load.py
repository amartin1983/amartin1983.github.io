import asyncio,os
from playwright.async_api import async_playwright
L=[d for d in sorted(os.listdir('/home/claude/site')) if os.path.exists(f'/home/claude/site/{d}/index.html')]
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':800},service_workers='block',has_touch=True,is_mobile=True); await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); sem=asyncio.Semaphore(3); bad=[]
    async def one(g):
      async with sem:
        pg=await c.new_page(); e=[]; pg.on('pageerror',lambda x:e.append(str(x)[:140])); pg.on('dialog',lambda x:asyncio.ensure_future(x.accept()))
        try:
          await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded',timeout=40000); await pg.wait_for_timeout(500)
          # tap through a few likely buttons to get into play
          for i in range(7):
            await pg.evaluate("""()=>{const B=[...document.querySelectorAll('button,.btn')].filter(b=>b.offsetParent&&!b.disabled&&!/quit|leave|home|remove|delete|reset|✕|×|online|tv|rules|how to|settings|☰|menu|back|full|share|link|sign/i.test(b.textContent+(b.title||'')+(b.id||'')));const pri=B.find(b=>/^(▶|play|start|new game|deal|begin|ready|next|continue|got it|let's|vs)/i.test(b.textContent.trim().replace(/^\\W+/,'')));const t=pri||B[Math.floor(Math.random()*B.length)];if(t)t.click()}"""); await pg.wait_for_timeout(350)
          r=await pg.evaluate("()=>({fx:window.__gnfx?Object.assign({e:__gnfx.err},__gnfx.stats):null,ox:document.documentElement.scrollWidth-innerWidth})")
          f=r['fx']; site=g in('tv','remote','me','players','league','testnight','trivianight')
          if e or r['ox']>1 or (f and f.get('e')) or (not f and not site) or (f and f['ms']>40): bad.append(g); print('!!',g,e[:2],r,flush=True)
          else: print('ok',g,(f or {}).get('moved'),(f or {}).get('entered'),(f or {}).get('scores'),round((f or {}).get('ms',0)),flush=True)
        except Exception as x: print('!!',g,repr(x)[:120],flush=True)
        await pg.close()
    await asyncio.gather(*[one(g) for g in L]); await b.close()
asyncio.run(m())
