# measure every phones+TV game at the TV's page size: tvfit.py <out dir> [games]
import asyncio,sys,os,json
from playwright.async_api import async_playwright
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True); L=sys.argv[2:] or open('/tmp/fw.txt').read().split()
JS="""async(frac)=>{let E=null;for(const k in window)if(k.startsWith('__')){const o=window[k];if(!o||typeof o!=='object')continue;for(const n in o){const x=o[n];if(x&&x.newGame&&x.act){E=x;break}}if(E)break}
 if(!E)return {e:'no engine'};const mk=n=>E.newGame({players:Array.from({length:n},(_,i)=>({name:['Angel','Mom','Nacho','Gigi'][i],bot:1,id:null})),opts:typeof GO==='undefined'?{}:GO,seed:7});
 let g=null,err='';for(const n of [4,3,2]){try{g=mk(n);if(g&&(!E.dec||E.waiting||E.dec(g))){break}}catch(e){err=String(e);g=null}}if(!g)return {e:'new '+err};
 const st=n=>{let k=0;if(!E.bot)return 0;while(k<n&&g.ph!=='over'){if(!E.dec||E.waiting){const W=E.waiting(g);if(!W.length)break;for(const i of W.slice(0,1)){let b=E.bot(E.clone(g),i);if(b&&b.id!==undefined)b=b.id;E.act(g,i,b)}k++;continue;if(E.runBots)E.runBots(g);let any=0;for(let q=0;q<g.P.length;q++){let b=null;try{b=E.bot(g,q,1)}catch(e){}if(b&&b.id!==undefined)b=b.id;if(b!=null){try{if(E.act(g,q,b)!==false)any=1}catch(e){}}}if(!any)break;k++;continue}const d=E.dec(g);let b=E.bot&&!window.__rnd?E.bot(g,1):d.opts[Math.floor(Math.random()*d.opts.length)];b=b&&b.id!==undefined?b.id:b;if(b&&b.id!==undefined)b=b.id;if(E.act(g,b,d.who)===false)break;k++}return k};
 let tot=0;{const s=JSON.stringify(g);tot=st(4000);g=JSON.parse(s)}const k=st(Math.floor(tot*frac));
 try{netSchedule=()=>{}}catch(e){}try{schedule=()=>{}}catch(e){}
 G=g;MODE='tv';VIEW=-1;try{NET.isHost=true;NET.cfg=NET.cfg||{};NET.seats=NET.seats||{}}catch(e){}document.body.classList.add('tv');show('game');try{render()}catch(e){err='render '+e}
 await new Promise(r=>setTimeout(r,2300));window.scrollTo(0,0);const t=document.getElementById('table')||document.getElementById('game'),r=t.getBoundingClientRect();
 return {k,tot,top:Math.round(r.top),bot:Math.round(r.bottom),w:Math.round(r.width),sw:document.documentElement.scrollWidth,ph:G.ph,z:t.style.zoom||'',sideBot:(()=>{const o=document.getElementById('opps')||document.getElementById('oppBox');return o?Math.round(o.getBoundingClientRect().bottom):null})(),log:(()=>{const l=document.getElementById('log');return l?Math.round(l.getBoundingClientRect().top):null})(),e:err}}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':960,'height':540},service_workers='block');await c.route(lambda u:'localhost' not in u,lambda r:r.abort());sem=asyncio.Semaphore(2);R=[]
    async def one(g):
      async with sem:
        pg=await c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:120]))
        try:
          await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded');await pg.wait_for_timeout(700);await pg.evaluate('window.__rnd=%d'%(g in('chess','checkers','dito')));r=await asyncio.wait_for(pg.evaluate(('()=>{window.__rnd=1}' if 0 else JS),float(os.environ.get('FR','.7'))),50);await pg.screenshot(path=f'{OUT}/{g}.png');R.append((r.get('bot',0),g,r,er[:1]))
        except Exception as e: R.append((9999,g,str(e)[:160],er[:1]))
        await pg.close()
    await asyncio.gather(*[one(g) for g in L]);await b.close()
    for x in sorted(R,key=lambda x:-x[0]):print(x[0],x[1],x[2] if x[0]==9999 or (isinstance(x[2],dict) and x[2].get('e')) else f"top {x[2]['top']} w {x[2]['w']} sw {x[2]['sw']} ph {x[2]['ph']} z {x[2]['z']} log {x[2].get('log')} side {x[2].get('sideBot')} {x[2]['k']}/{x[2]['tot']}",x[3] or '')
asyncio.run(m())
