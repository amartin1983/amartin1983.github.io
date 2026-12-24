"""TV hosts a gn-duo room, phones scan. usage: tvduo.py game[,game] [phones=4]  env SECS SHOT"""
import asyncio,sys,os,random
sys.argv=[sys.argv[0]]+sys.argv[1:]
src=open('/home/claude/test/tvroom.py').read().split("async def run(b,g):")[0]
exec(src)
SECS=int(os.environ.get('SECS','25'));SH=os.environ.get('SHOT','/tmp')
TAP="""()=>{try{if(!GNDuo.on)return 0}catch(e){return 0}const a=document.getElementById('app');const v=[...a.querySelectorAll('button,[data-act],[onclick],.can,.hl')].filter(b=>b.getClientRects().length&&!b.disabled&&!b.closest('.top,#gnc,footer')&&!/menu|leave|quit|home|rules|undo|back/i.test(b.textContent+(b.dataset.act||'')));if(!v.length)return 0;a.querySelectorAll('input:not([type=checkbox])').forEach(i=>{if(!i.value){i.value=['pizza','dog','music'][Math.random()*3|0];i.dispatchEvent(new Event('input',{bubbles:true}))}});v[Math.random()*v.length|0].click();return 1}"""
async def one(b,g):
  db=DB();Q='fbmock=/__fb.js';out=[]
  tv=await open_(b,db,'TV',f'http://localhost:8123/{g}/?tvauto=1&{Q}',{'width':960,'height':540})
  code=''
  for i in range(60):
    await asyncio.sleep(.3);code=await tv.pg.evaluate("(document.querySelector('.gd-tv .gd-code')||{}).textContent||''")
    if code:break
  mx=await tv.pg.evaluate("+((document.querySelector('.gd-tvr h2 small')||{}).textContent||'0 of 0').split(' of ')[1]")
  ph=[]
  for n in ['Angel','Mom','Nacho','Gigi','Julian'][:min(N,mx or 2)]:
    d=await open_(b,db,n,f'http://localhost:8123/{g}/?g={code}&j=1&{Q}',{'width':390,'height':780},"localStorage.setItem('gn_name','%s')"%n);ph.append(d);await asyncio.sleep(.5)
    if len(ph)==1:await asyncio.sleep(.6)
  await asyncio.sleep(1);await tv.pg.screenshot(path=f'{SH}/td_{g}_lobby.png')
  await tv.pg.evaluate("{const b=document.getElementById('gdGo');b&&b.click()}");await asyncio.sleep(2)
  st=await tv.pg.evaluate("[GNDuo.on,GNDuo.seat,document.body.className]");seats=[await d.pg.evaluate("GNDuo.seat") for d in ph]
  t=0;t0=asyncio.get_event_loop().time();mxh=0;half=0
  while asyncio.get_event_loop().time()-t0<SECS:
    for d in ph:
      try:t+=await d.pg.evaluate(TAP)
      except Exception as e:pass
    await asyncio.sleep(.12);mxh=max(mxh,await tv.pg.evaluate("Math.round(document.getElementById('app').getBoundingClientRect().height)"))
    if not half and asyncio.get_event_loop().time()-t0>SECS*.6:
      half=1;await tv.pg.wait_for_timeout(600);await tv.pg.screenshot(path=f'{SH}/td_{g}_tv.png');print(g,await tv.pg.evaluate("(()=>{const a=document.getElementById('app'),w=[...a.querySelectorAll('*')].filter(e=>e.getClientRects().length).map(e=>[Math.round(e.getBoundingClientRect().right),e.className&&e.className.baseVal===undefined?e.className:e.tagName]).sort((x,y)=>y[0]-x[0]).slice(0,3);return JSON.stringify([a.style.zoom,a.style.width,a.style.marginLeft,innerWidth,a.scrollWidth,a.clientWidth,getComputedStyle(a).width,w])})()"));await ph[0].pg.screenshot(path=f'{SH}/td_{g}_ph.png');await tv.pg.reload();await asyncio.sleep(2)
  await asyncio.sleep(.5);v=await tv.pg.evaluate("[GNDuo.on,GNDuo.seat,GNDuo.version]")
  bad=[(d.name,d.err) for d in [tv]+ph if d.err]
  print(('ok ' if st[0] and st[1]==-1 and all(s>=0 for s in seats) and v[0] and v[1]==-1 and not bad else '!! ')+g,'code',code,'max',mx,'seats',seats,'moves v',v[2],'taps',t,'tallest',mxh,bad,flush=True)
  for d in [tv]+ph:await d.c.close()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();sem=asyncio.Semaphore(2)
    async def go(g):
      async with sem:
        try:await one(b,g)
        except Exception as e:print('!!',g,repr(e)[:300],flush=True)
    await asyncio.gather(*[go(g) for g in GAMES])
asyncio.run(main())
