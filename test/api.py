import asyncio,sys,json
from playwright.async_api import async_playwright
G="7wonders backgammon battleship blokus boggle bomb boop burgundy cantstop catan checkers chess citadels colt concordia connect4 diamant dito dominion dominoes dreamtales everdell firsttoworst fivetribes forsale frontline44 hanamikoji heat herdmentality insider istanbul ito jaipur kingdom lasvegas lcr liarsdice linkee loteria machikoro magicalathlete mancala medium mooki nana nimmt nothanks puertorico qwirkle railroadink rebirth santorini scattergories schottentotten scout sheriff shotinthedark skyjo smart10 snakeoil sorry spiceroad splendor surveysays takenoko timeline tokaido triviamurder uno waterdeep welcometo wingspan yacht zooloretto clever sushigo".split()
JS="""()=>{const r={};for(const n of ['ST','E','EN','GAME','CT','S10','J','DOM'])try{const v=eval(n);if(v&&typeof v=='object'&&v.newGame)r.eng=n+':'+Object.keys(v).join(',')}catch(e){}
 for(const k of Object.keys(window))try{const v=window[k];if(k.startsWith('__')&&v&&typeof v=='object')r[k]=Object.keys(v).slice(0,30).join(',')}catch(e){}
 for(const n of ['G','seats','render','bump','apply','doAct','GO','MODE','botStep','tick'])try{r[n]=typeof eval(n)}catch(e){}
 return r}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    c=await b.new_context(viewport={'width':390,'height':800},service_workers='block')
    await c.route(lambda u:'localhost' not in u,lambda r:r.abort())
    for g in G:
      pg=await c.new_page()
      await pg.goto('http://localhost:8123/%s/'%g,wait_until='domcontentloaded'); await pg.wait_for_timeout(150)
      try: r=await pg.evaluate(JS)
      except Exception as e: r=str(e)[:100]
      print(g,json.dumps(r)[:430]); await pg.close()
    await b.close()
asyncio.run(m())
