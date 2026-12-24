import asyncio,sys
from playwright.async_api import async_playwright
MS=int(sys.argv[1])
P={
'friday':"""const E=__fri.FR;return{n:()=>E.newGame({lvl:ri(5),seed:rs()}),over:g=>g.over,step:g=>{const o=E.opts(g);if(!o.length)return 'NOOPTS '+g.ph;let id,arg;if(Math.random()<.4){id=o[ri(o.length)];if(id==='sortdone')({id,arg}=E.bot(g)||{id})}else({id,arg}=E.bot(g)||{});if(!id)return 'BOTNULL '+g.ph;const r=E.act(g,id,arg);if(!r&&id.startsWith('kill')){E.act(g,'done');return 0}return r?0:'refused '+id.split(':')[0]+' '+g.ph}}""",
'gentlerain':"""const E=__agr.GR;return{n:()=>E.newGame({seed:rs()}),over:g=>g.over,step:g=>{const o=E.opts(g);if(!o.length)return 'NOOPTS '+g.ph;const id=Math.random()<.6?o[ri(o.length)]:E.bot(g).id;const r=E.act(g,id);return r===false?'refused '+id.split(':')[0]:0},end:g=>{const u=new Set(Object.values(g.board).map(x=>x.t));return u.size!==Object.keys(g.board).length?'dup tile':0}}""",
'onirim':"""const E=__oni.ON;const M=['classic','gentle'];return{n:()=>E.newGame({seed:rs(),mode:M[ri(2)]}),over:g=>g.over,step:g=>{const o=E.opts(g);if(!o.length)return 'NOOPTS '+(g.pend&&g.pend.k)+' hand'+g.hand.length;let id,arg;if(Math.random()<.4)id=o[ri(o.length)];else({id,arg}=E.botMove(g));if(id==='pdone'&&!arg)({id,arg}=E.botMove(g));const r=E.act(g,id,arg);return r===false?'refused '+id:0}}""",
'cascadia':"""const E=__ca.CA;return{n:()=>E.newGame({seed:rs(),cardSet:ri(2)?'A':''}),over:g=>g.ph==='over',step:g=>{const o=E.legal(g);if(!o.length)return 'NOOPTS '+g.ph;const id=o[ri(o.length)];return E.act(g,id)===false?'refused '+id+' '+g.ph:0},end:g=>isFinite(E.score(g).total)?0:'score'}""",
'dorfromantik':"""const E=__df.DF;return{n:()=>E.newGame({seed:rs(),unl:ri(2)?['b2']:[]}),over:g=>g.ph==='over',step:g=>{if(g.ph==='heart'||(g.ph!=='place'))return 'phase '+g.ph;const o=E.legal(g);if(!o.length)return 'NOLEGAL left '+g.land.length;let m;if(Math.random()<.9)m=o[ri(o.length)];else{const a=E.advice(g);if(!a)return 'NOADV';m=a.k?a:o[0]}return E.place(g,m.k,m.rot)===false?'refused':0},end:g=>isFinite(E.score(g).total)?0:'score '+JSON.stringify(E.score(g))}""",
'pandemic':"""const E=__pan.PAN;return{n:()=>E.newGame({seed:rs(),n:2+ri(3),epi:4+ri(3)}),over:g=>g.ph==='over',step:g=>{if(g.pending){if(g.pending.t==='discard'){return E.discardDown(g,E.autoDiscard(g))===false?'discard refused':0}if(g.pending.t==='forecast')return E.forecastDone(g,g.pending.cards||g.pending.order)===false?'forecast':0;if(g.pending.t==='intensify')return E.intensify(g)?0:'int';return 'pending '+g.pending.t}
 if(g.ph==='actions'){if(g.actions<=0)return E.endActions(g)?0:'endA';const a=E.legalActions(g);if(!a.length)return 'NOACT';const x=a[ri(a.length)];return E.act(g,x)?0:'refused '+x.t}if(g.ph==='draw')return E.drawOne(g)?0:'draw';if(g.ph==='infect')return E.infectOne(g)?0:'infect';return 'ph '+g.ph},
 chk:g=>{for(const c of ['b','y','k','r']){const t=g.cubes.reduce((a,x)=>a+x[c],0)+g.supply[c];if(t!==24&&g.ph!=='over')return 'cubes '+c+' '+t}return 0}}""",
'sevenwonders':"""const D=__swd.D;return{n:()=>{const g={mode:'pp',level:'normal',names:['a','b'],coach:[0,0],first:ri(2),log:[],t0:0};D.setup(g,!!ri(2));return g},over:g=>g.phase==='over',step:g=>{const X=D.decision(g);if(!X)return 'NODEC '+g.phase;if(!X.list.length)return 'EMPTY '+X.kind;const k=X.list[ri(X.list.length)].k;return D.act(g,X.who,k)?0:'refused '+X.kind+' '+k}}""",
'hive':"""const E=__hv;return{n:()=>E.newGame({x:{M:!!ri(2),L:!!ri(2),P:!!ri(2)},tq:!!ri(2)}),max:400,cap:1,over:g=>E.outcome(g)!=null,step:g=>{const ms=E.legalOrPass(g);const m=Math.random()<.5?ms[ri(ms.length)]:E.aiPick(g,'easy');const a=JSON.stringify([g.b,g.hand,g.cur,g.turns]);const u=E.doMove(g,m);E.undoMove(g,u);if(JSON.stringify([g.b,g.hand,g.cur,g.turns]).length!==a.length)return 'UNDO differs '+m.k;E.doMove(g,m);
  let c=0;for(const k in g.b)c+=g.b[k].length;for(const h of g.hand)for(const t in h)c+=h[t];if(g.__c==null)g.__c=c;return c!==g.__c?'pieces lost':0}}""",
}
L=sys.argv[2:] or list(P)
JS="""([src,ms])=>{const ri=n=>Math.floor(Math.random()*n),rs=()=>1+ri(2147483000);const X=new Function('ri','rs',src)(ri,rs);const t0=performance.now(),R={games:0,steps:0,max:0,err:{},stuck:0};
 while(performance.now()-t0<ms){let g,k=0,q=0;try{g=X.n();while(!X.over(g)&&k<(X.max||5000)){q=X.step(g);k++;if(typeof q==='string')break;if(X.chk&&(q=X.chk(g)))break;if(ri(60)===0)g=JSON.parse(JSON.stringify(g));if(performance.now()-t0>ms*2)break}if(!q&&X.end&&X.over(g))q=X.end(g);if(typeof q!=='string'&&k>=(X.max||5000)&&!X.cap)q='STUCK';if(/NaN/.test(JSON.stringify(g)))q='NaN'}catch(e){q='THROW '+e+String(e.stack).split('\\n')[1]}
  if(typeof q==='string'){q=q.replace(/\\d+/g,'#');R.err[q]=(R.err[q]||0)+1}R.games++;R.steps+=k;R.max=Math.max(R.max,k)}return R}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); c=await b.new_context(service_workers='block'); await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); sem=asyncio.Semaphore(2)
    async def one(g):
      async with sem:
        pg=await c.new_page(); await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
        try: r=await pg.evaluate(JS,[P[g],MS]); print('!!' if r['err'] else 'ok',g,str(r)[:700],flush=True)
        except Exception as e: print('!!',g,str(e)[:300],flush=True)
        await pg.close()
    await asyncio.gather(*[one(g) for g in L]); await b.close()
asyncio.run(m())
