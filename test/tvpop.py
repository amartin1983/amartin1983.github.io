"""TV + phones room test. usage: tvroom.py game[,game] [phones=3] [mode: calm|drop|dead]"""
import asyncio,json,sys,random,time,copy,os
from playwright.async_api import async_playwright
GAMES=sys.argv[1].split(','); N=int(sys.argv[2]) if len(sys.argv)>2 else 3; MODE=sys.argv[3] if len(sys.argv)>3 else 'drop'; LIM=int(os.environ.get('LIM','150')); LAG=float(os.environ.get('LAG','.05')); SHOT=os.environ.get('SHOT')
_T=set()
def fut(c):
  t=asyncio.get_event_loop().create_task(c); _T.add(t); t.add_done_callback(_T.discard); return t
def prune(v):
  if isinstance(v,dict):
    d={k:prune(x) for k,x in v.items()}; d={k:x for k,x in d.items() if x is not None}; return d or None
  if isinstance(v,list):
    d=[prune(x) for x in v]; return d if any(x is not None for x in d) else None
  return v
class DB:
  def __init__(s): s.t={};s.subs=[];s.od={};s.off=set();s.q={}
  def get(s,p):
    n=s.t
    for k in [x for x in p.split('/') if x]:
      if isinstance(n,list): n=n[int(k)] if k.isdigit() and int(k)<len(n) else None
      elif isinstance(n,dict): n=n.get(k)
      else: return None
    return n
  def put(s,p,v):
    ks=[x for x in p.split('/') if x]; n=s.t
    for k in ks[:-1]:
      if not isinstance(n.get(k),dict): n[k]={}
      n=n[k]
    v=prune(v)
    if v is None: n.pop(ks[-1],None)
    else: n[ks[-1]]=v
  async def fire(s,p):
    for (dev,q) in list(set(s.subs)):
      if q==p or q.startswith(p+'/') or p.startswith(q+'/'): fut(s.push(dev,q))
  async def push(s,dev,q):
    if dev.off: dev.miss.add(q); return
    await asyncio.sleep(LAG*random.uniform(.3,1.7))
    try: await dev.pg.evaluate("([p,v])=>window.__push&&__push(p,v)",[q,s.get(q)])
    except Exception as e:
      if os.environ.get('DBG'): print('push fail',dev.name,q,repr(e)[:200])
  async def op(s,dev,o):
    while dev.off: await asyncio.sleep(.2)
    await asyncio.sleep(LAG*random.uniform(.3,1.7)); k,p,v=o['o'],o['p'],o['v']
    if k in('get','getv'):
      x=s.get(p); return x if k=='get' else {'v':copy.deepcopy(x),'r':json.dumps(x,sort_keys=True)}
    if k=='set': s.put(p,v)
    elif k=='update':
      for a,b in (v or {}).items(): s.put((p+'/'+a).strip('/'),b)
    elif k=='cas':
      if json.dumps(s.get(p),sort_keys=True)!=v['r']: return False
      s.put(p,v['n'])
    elif k=='sub': s.subs.append((dev,p)); fut(s.push(dev,p)); return True
    elif k=='od': dev.od[p]=v['t']; return True
    elif k=='odc': dev.od.pop(p,None); return True
    await s.fire(p); return True
  async def gone(s,dev):
    for p,v in list(dev.od.items()): s.put(p,v); await s.fire(p)
    dev.od={}; 
class Dev:
  def __init__(s,name): s.name=name;s.off=False;s.miss=set();s.od={};s.err={};s.pg=None
async def open_(b,db,name,url,vp,init=''):
  d=Dev(name); d.c=await b.new_context(viewport=vp,service_workers='block',is_mobile=vp['width']<600,has_touch=vp['width']<600)
  async def r(rt):
    u=rt.request.url
    if '?' not in u and u.endswith('/__fb.js'): await rt.fulfill(path='/home/claude/test/fb.js',content_type='text/javascript')
    elif 'localhost' in u: await rt.continue_()
    else: await rt.abort()
  await d.c.route('**/*',r)
  async def bind(src,js): return json.dumps(await db.op(d,json.loads(js)))
  await d.c.expose_binding('__db',bind); await d.c.add_init_script(init);await d.c.add_init_script(INI)
  d.pg=await d.c.new_page(); d.pg.on('pageerror',lambda e:d.err.__setitem__(str(e)[:160],d.err.get(str(e)[:160],0)+1)); d.pg.on('dialog',lambda x:asyncio.ensure_future(x.accept()))
  await d.pg.goto(url,wait_until='domcontentloaded'); return d
ACT="""()=>{const v2=b=>b.getClientRects().length>0;const v=b=>b.offsetParent!==null&&!b.disabled;const P=document.getElementById('panel');try{if(!G||G.ph==='over')return 0}catch(e){}if(!P)return 0;try{const Z=window.__gnsim;if(Z&&Math.random()<.5&&NET.me>=0&&Z.E.dec(G).who===NET.me){const c=JSON.parse(JSON.stringify(G));Z.focus(c,NET.me);let m=Z.E.bot(c,1);if(m&&m.id)m=m.id;choose(m);return 1}}catch(e){}P.querySelectorAll('input').forEach(i=>{if(!i.value){i.value=(i.type==='number'||i.inputMode==='decimal')?String(1+Math.floor(Math.random()*999)):['pizza','dog','music','school'][Math.floor(Math.random()*4)];i.dispatchEvent(new Event('input',{bubbles:true}))}});
 {const p=document.getElementById('pad');if(p&&v2(p)){const r=p.getBoundingClientRect(),e=(t,x,y)=>p.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,clientX:r.left+r.width*x,clientY:r.top+r.height*y}));const n=1+Math.floor(Math.random()*3);for(let k=0;k<n;k++){let x=.2+Math.random()*.6,y=.2+Math.random()*.6;e('pointerdown',x,y);for(let i=0;i<14;i++){x+=(Math.random()-.5)*.12;y+=(Math.random()-.5)*.12;e('pointermove',x,y)}e('pointerup',x,y)}const b=document.getElementById('pOk');if(b&&!b.disabled){b.click();return 1}}}
 let B=[...document.querySelectorAll('#panel [data-act]:not([data-act=coff]):not([data-act=cshow]),#table [data-act],#panel button:not([data-act]),#table .can,#table button')].filter(b=>v(b)&&!/nudge|remind|📲|share/i.test(b.textContent+b.id+b.outerHTML.slice(0,120)));if(!B.length)return 0;B[Math.floor(Math.random()*B.length)].click();return 1}"""
ST="()=>{try{return {ph:G&&G.ph,v:NET.v,who:G?G.P.map(P=>P.name+':'+(P.bot||0)):null,mode:MODE,me:NET.me,here:Object.keys(NET.here||{}).length}}catch(e){return {e:String(e)}}}"
INI='localStorage.setItem('+repr(os.environ.get("OKEY","pop_opts"))+',JSON.stringify('+os.environ.get('OPT','{}')+'))'
async def run(b,g):
  db=DB(); Q='fbmock=/__fb.js'; t0=time.time(); note=[]
  tv=await open_(b,db,'TV',f'http://localhost:8123/{g}/?tvauto=1&tnight=1&away=8&{Q}',{'width':int(os.environ.get('TW','1920')),'height':int(os.environ.get('TW','1920'))*9//16})
  url=None
  for _ in range(60):
    await asyncio.sleep(.25)
    u=tv.pg.url
    if '?g=' in u or '&g=' in u: url=u.split('&tv=1')[0].split('&fbmock')[0]; break
  if not url: print('!!',g,'no room',tv.pg.url,tv.err); return
  names=['Angel','Mom','Nacho','Gigi','Ricardo','Julian','Abuela'][:N]; ph=[]
  for n in names:
    d=await open_(b,db,n,url+'&gnauto=1&'+Q,{'width':390,'height':780},"localStorage.setItem('gn_me',JSON.stringify({name:'%s'}))"%n); ph.append(d); await asyncio.sleep(.3)
  for _ in range(60):
    if await tv.pg.evaluate("Object.keys(NET.seats||{}).length")==N: break
    await asyncio.sleep(.25)
  else: note.append('seats '+str(await tv.pg.evaluate("Object.keys(NET.seats||{}).length")))
  if SHOT: await tv.pg.screenshot(path=f'{SHOT}/{g}_lobby.png')
  await tv.pg.evaluate("document.getElementById('rmStart').click()"); 
  lastv=-1;lt=time.time();worst=0;did=set();killed=None;res='TIMEOUT'
  while time.time()-t0<LIM:
    s=await tv.pg.evaluate(ST)
    if s.get('ph')=='over': res='finished'; break
    if s.get('v')!=lastv: worst=max(worst,time.time()-lt); lastv=s.get('v'); lt=time.time()
    if MODE!='calm' and (lastv or 0)>=4:
      if 'reload' not in did: did.add('reload'); d=ph[0]; db.subs=[x for x in db.subs if x[0] is not d]; await db.gone(d); await d.pg.reload(wait_until='domcontentloaded')
      elif 'off' not in did and lastv>=7:
        did.add('off'); d=ph[1]; d.off=True; await db.gone(d)
        async def back(d=d):
          await asyncio.sleep(7); d.off=False
          for q in list(d.miss): await db.push(d,q)
          d.miss=set(); note.append('back@%d'%(time.time()-t0))
        fut(back())
      elif 'tv' not in did and lastv>=10: did.add('tv'); db.subs=[x for x in db.subs if x[0] is not tv]; await tv.pg.reload(wait_until='domcontentloaded'); await asyncio.sleep(1)
      elif MODE=='dead' and killed is None and lastv>=13: killed=ph[-1]; db.subs=[x for x in db.subs if x[0] is not killed]; await db.gone(killed); await killed.c.close()
    for d in ph:
      if d is killed or d.off: continue
      try: await d.pg.evaluate(ACT)
      except Exception: pass
    if SHOT and int(time.time()*2)%16==0: await tv.pg.screenshot(path=f'{SHOT}/{g}_tv{int(time.time())%1000}.png'); await ph[0].pg.screenshot(path=f'{SHOT}/{g}_ph.png')
    if MODE=='dead' and killed and time.time()-lt>75: res='WAITING on dead phone'; break
    if time.time()-lt>75: res='STUCK'; break
    await asyncio.sleep(.12)
  fin=await tv.pg.evaluate(ST); await asyncio.sleep(1); ps=[]
  for d in ph:
    if d is not killed: ps.append((await d.pg.evaluate(ST)).get('ph'))
  if SHOT: await tv.pg.screenshot(path=f'{SHOT}/{g}_end.png')
  if res!='finished':
    for d in ph:
      if d is not killed: print('   ',d.name,(await d.pg.evaluate("document.getElementById('panel').innerText.slice(0,260)+' || '+(document.getElementById('tip')||{}).innerText")).replace('\n',' / '))
    print('   dec',await tv.pg.evaluate("(()=>{for(const k in window)if(k.startsWith('__'))for(const n in window[k]||{}){const x=window[k][n];if(x&&x.newGame&&x.dec){let b='';try{b=x.bot(x.clone(G),1)}catch(e){b=String(e)}return JSON.stringify([x.dec(G),b,G.shown])}}})()"))
  er={d.name:d.err for d in [tv]+ph if d.err}
  print('ok' if res=='finished' and not er and all(x=='over' for x in ps) else '!!',g,res,'%ds'%(time.time()-t0),'moves',lastv,'longest wait %.0fs'%worst,'phones',ps,sorted(did),note,er,fin if res!='finished' else '',flush=True)
  for d in [tv]+ph:
    try: await d.c.close()
    except Exception: pass
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); sem=asyncio.Semaphore(2)
    async def one(g):
      async with sem:
        try: await run(b,g)
        except Exception as e: print('!!',g,'HARNESS',repr(e)[:300],flush=True)
    await asyncio.gather(*[one(g) for g in GAMES]); await b.close()
asyncio.run(m())
