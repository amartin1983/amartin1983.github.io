import asyncio,sys
from playwright.async_api import async_playwright
MS=int(sys.argv[1]); 
D={
'azul':('__az',[2,4],"g=>g.phase==='over'","g=>{if(g.phase==='tiled')return E.doNextRound(g);const p=g.cur,m=E.botMove(g,p);if(!m)return 'NOMOVE';return E.doTake(g,p,m.s,m.c,m.r)}"),
'camelup':('__cu',[2,8],"g=>g.over","g=>{const p=g.cur,m=E.botMove(g,p);if(Math.random()<.12){for(const s of [3,5,7,9,11,12,14])if(!E.doTile(g,p,s,Math.random()<.5?1:-1))return}return m.a==='leg'?E.doLegBet(g,p,m.c):m.a==='fin'?E.doFin(g,p,m.c,m.k):E.doRoll(g,p)}"),
'carcassonne':('__cc',[2,5],"g=>g.over","g=>{const p=g.cur;if(g.phase==='place'){const m=E.botPlan(g);g.__plan=m;return E.doPlace(g,p,m.x,m.y,m.r)}const m=g.__plan;delete g.__plan;return E.doMeeple(g,p,m&&E.meepleOpts(g,p).includes(m.fi)?m.fi:-1)}"),
'kingdomino':('__kd',[2,4],"g=>g.over","g=>{const p=E.curP(g);if(g.step==='place'){const m=E.botPlace(g,p);return m?E.doPlace(g,p,m.r,m.c,m.o):E.doPlace(g,p,null)}return E.doPick(g,p,E.botPick(g,p))}"),
'kingoftokyo':('__kt',[2,6],"g=>g.over","g=>{const b=E.botStep(g);if(!b)return 'NOMOVE';return b.a==='roll'?E.doRoll(g,g.cur,b.keep):b.a==='resolve'?E.doResolve(g,g.cur):b.a==='yield'?E.doYield(g,g.yieldBy,b.leave):b.a==='buy'?E.doBuy(g,g.cur,b.s):E.doEnd(g,g.cur)}"),
'lostcities':('__lc',[2,2],"g=>g.phase==='over'","g=>{if(g.phase==='roundEnd')return E.doNext(g);const p=g.cur;if(g.step==='play'){const m=E.botPlay(g,p);return E.doPlay(g,p,m.card,m.where)}return E.doDraw(g,p,E.botDraw(g,p))}"),
'pointsalad':('__ps',[2,6],"g=>g.over","g=>{const b=E.botMove(g);if(b.flip!=null){const e=E.doFlip(g,g.cur,b.flip);if(e)return 'flip '+e}const m=b.move;return m.t==='card'?E.doTakeCard(g,g.cur,m.col):E.doTakeVeg(g,g.cur,m.slots)}"),
'quacks':('__qk',[2,4],"g=>g.over","g=>{if(g.phase==='brew'){const b=g.players.findIndex(P=>!P.done);if(b<0)return 'NOBODY brew';const m=E.botBrew(g.players[b]);return m==='flask'?E.doFlask(g,b):m==='stop'?E.doStop(g,b):E.doDraw(g,b)}const b=g.players.findIndex(P=>!P.shopDone);if(b<0)return 'NOBODY shop';const m=E.botShop(g,g.players[b],b);return m[0]==='choose'?E.doChoose(g,b,m[1]):m[0]==='buy'?E.doBuy(g,b,m[1],m[2]):m[0]==='ruby'?E.doRuby(g,b,m[1]):E.doShopDone(g,b)}"),
'qwixx':('__qx',[2,5],"g=>g.over","g=>{if(g.phase==='roll')return E.doRoll(g,g.active);const b=g.players.findIndex((_,i)=>!g.subs[i]);return b<0?'NOBODY':E.doChoose(g,b,E.botChoice(g,b))}"),
'sagrada':('__sg',[2,4],"g=>g.over","g=>{if(g.phase==='pattern'){const p=g.players.findIndex(x=>!x.win);return E.doPattern(g,p,E.botPattern(g.players[p]))}const cp=E.curP(g),m=E.botMove(g);return m?E.doPlace(g,cp,m.di,m.i):E.doPass(g,cp)}"),
'tickettoride':('__tr',[2,5],"g=>g.over","g=>{if(g.phase==='setup'){const b=g.players.findIndex(P=>P.pending.length);return b<0?'NOBODY':E.doKeep(g,b,E.botTickets(g,b))}const b=E.botStep(g),p=g.cur;return b.a==='keep'?E.doKeep(g,p,b.keep):b.a==='claim'?E.doClaim(g,p,b.r,b.c):b.a==='face'?E.doFace(g,p,b.i):b.a==='deck'?E.doDeck(g,p):b.a==='tickets'?E.doTickets(g,p):E.doPass(g,p)}"),
}
L=sys.argv[2:] or list(D)
JS="""([h,rng,ov,st,ms])=>{const E=window[h],over=eval(ov),step=eval(st),t0=performance.now();const R={games:0,steps:0,max:0,err:{},stuck:0,wins:{}};
const opts=[undefined,{},{big:true,harmony:true,middle:true,six:true,rounds:3,seven:true},{rounds:1}];
while(performance.now()-t0<ms){const n=rng[0]+Math.floor(Math.random()*(rng[1]-rng[0]+1)),ps=Array.from({length:n},(_,i)=>({name:'P'+i,bot:true}));let g,k=0;
 try{g=E.newGame(ps,opts[R.games%4]||{})}catch(e){R.err['new '+e]=(R.err['new '+e]||0)+1;R.games++;if(R.games>50)break;continue}
 try{while(!over(g)&&k<4000){const e=step(g);k++;if(e&&typeof e==='string'){const q=g.phase+'/'+(g.step||'')+': '+e;R.err[q]=(R.err[q]||0)+1;if(!R.sample)R.sample=JSON.stringify(g).slice(0,1500);break}}
  if(k>=4000)R.stuck++;const j=JSON.stringify(g);if(/NaN|undefined/.test(j))R.err.NaN=(R.err.NaN||0)+1;if(/:null/.test(j))R.nul=(R.nul||0)+1}catch(e){const q='THROW '+e+' '+String(e.stack).split('\\n')[1];R.err[q]=(R.err[q]||0)+1}
 R.games++;R.steps+=k;R.max=Math.max(R.max,k)}return R}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(service_workers='block'); await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); sem=asyncio.Semaphore(2)
    async def one(g):
      async with sem:
        pg=await c.new_page(); await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
        h,rng,ov,st=D[g]
        try: r=await pg.evaluate(JS,[h,rng,ov,st,MS]); print('!!' if r['err'] or r['stuck'] else 'ok',g,r,flush=True)
        except Exception as e: print('!!',g,str(e)[:300],flush=True)
        await pg.close()
    await asyncio.gather(*[one(g) for g in L]); await b.close()
asyncio.run(m())
