import asyncio
from playwright.async_api import async_playwright
SZ=[(1920,1080,'tv'),(390,844,'ph')]
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for g,ns in(('blokus','BK'),('istanbul','IS')):
      for w,h,t in SZ:
        c=await b.new_context(viewport={'width':w,'height':h},service_workers='block');await c.route(lambda u:'localhost' not in u,lambda r:r.abort())
        pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.on('console',lambda m:er.append(m.text) if m.type in('warning','error') and 'ERR_' not in m.text else None)
        await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded');await pg.wait_for_timeout(900)
        r=await pg.evaluate("""([ns,tv])=>{const E=eval(ns);G=E.newGame({players:[0,1,2,3].map(i=>({name:['Angel','Maria','Ben','Sofia'][i],bot:1,coach:false})),opts:GO,seed:77});MODE='local';lastHuman=-1;PREV=null;VIEW=0;show('game');render();
         window.__n=0;window.__c={};new MutationObserver(l=>l.forEach(x=>x.addedNodes.forEach(n=>{if(n.className&&/^gx/.test(n.className))__c[n.className]=(__c[n.className]||0)+1}))).observe(document.body,{childList:true});
         return [typeof GNFXK,VIEW]}""",[ns,t=='tv'])
        shot=False
        for i in range(400):
          await pg.wait_for_timeout(60)
          s=await pg.evaluate("()=>[document.querySelectorAll('.gxbk,.gxmc,.gxgd').length,G.log.length,G.ph]")
          if s[0] and s[1]>14 and not shot:
            await pg.wait_for_timeout(120);await pg.screenshot(path=f'/tmp/fx_{g}_{t}.png');shot=True
          if s[2]=='over':break
          if i>250 and shot:break
        # fast finish: drive engine to the end with renders
        r2=await pg.evaluate("""async ns=>{const E=eval(ns);let k=0;while(G.ph!=='over'&&k<3000){const d=E.dec(G);const b=E.bot(G,1);const id=b&&b.id||b||d.opts[0];if(E.act(G,id,d.who)===false)return 'refused '+id;k++;if(k%9===0){render();await new Promise(r=>setTimeout(r,30))}}render();await new Promise(r=>setTimeout(r,2600));return [k,G.ph,__c,document.querySelectorAll('.gxrain').length+':'+!!(window.GNFXK&&GNFXK.on())+':'+document.body.className,[...document.querySelectorAll('#table [style*=hidden]')].length]}""",ns)
        await pg.screenshot(path=f'/tmp/fx_{g}_{t}_end.png')
        print(g,t,r,shot,r2,[x for x in er if 'gnfx' in x][:4]);await c.close()
    await b.close()
asyncio.run(m())
