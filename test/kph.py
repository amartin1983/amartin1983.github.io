"""phone screens for kit games: slug ns key kinds(kind:ph:who?)"""
import asyncio,sys,json
from playwright.async_api import async_playwright as P
J=json.loads(sys.argv[1])
async def m():
  async with P() as p:
    b=await p.chromium.launch()
    for slug,ns,opts,shots in J:
      c=await b.new_context(viewport={'width':390,'height':844},service_workers='block',is_mobile=True,has_touch=True);await c.route(lambda u:'localhost' not in u,lambda r:r.abort());pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',slug,str(e)[:200]))
      await pg.goto(f'http://localhost:8123/{slug}/');await pg.wait_for_timeout(1300);await pg.screenshot(path=f'/tmp/kp_{slug}_0menu.png')
      for i,s in enumerate(shots):
        kind,ex=s[0],s[1] if len(s)>1 else ''
        r=await pg.evaluate("""([ns,opts,kind,ex])=>{const E=window[ns];let g,ok=0;for(let t=0;t<300&&!ok;t++){g=E.newGame({players:['Angel','Mom','Nacho','Gigi','Julian','Ricardo','Abuela'].slice(0,opts.__n||6).map((x,i)=>({name:x,id:'u'+(i+1)})),opts,live:1});for(let j=0;j<160;j++){const d=E.dec(g);if(d.who<0)break;if(d.kind===kind&&d.who===0&&j>(ex==='late'?25:-1)){ok=1;break}let m=E.bot(E.clone(g),1);if(d.kind==='buzz')m=Math.random()<.4?'buzz':'pass';if(!E.act(g,m))break}}
          MODE='online';NET.on=false;NET.me=0;NET.uid='u1';NET.cfg={host:'u1',timer:0};NET.here={};for(let i=1;i<8;i++)NET.here['u'+i]=Date.now();netSchedule=()=>{};G=g;PREV=null;show('game');render();return ok}""",[ns,opts,kind,ex]);await pg.wait_for_timeout(900);await pg.evaluate("{const l=document.getElementById('gnLrn');l&&l.remove()}")
        if len(s)>2: await pg.evaluate(s[2]);await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'/tmp/kp_{slug}_{i+1}{kind}.png');print(slug,kind,r)
      await c.close()
asyncio.run(m())
