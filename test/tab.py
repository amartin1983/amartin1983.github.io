import asyncio,sys
from playwright.async_api import async_playwright as P
async def m():
  async with P() as p:
    b=await p.chromium.launch()
    for g in sys.argv[1].split(','):
      c=await b.new_context(viewport={'width':1000,'height':760},service_workers='block');pg=await c.new_page();er=[];bad=[];pg.on('pageerror',lambda e:er.append(str(e)[:150]));pg.on('response',lambda r:bad.append(r.url) if r.status>=400 and 'localhost' in r.url else None)
      await pg.goto(f'http://localhost:8123/{g}/tablet/');await pg.wait_for_timeout(1500);print(g,er,bad,(await pg.evaluate("document.body.innerText"))[:90].replace('\n',' / '));await pg.screenshot(path=f'/tmp/tab_{g}.png');await c.close()
asyncio.run(m())
