import asyncio,os,sys,json
from playwright.async_api import async_playwright
import os as _o
VW,VH=map(int,_o.environ.get('VP','390x800').split('x'))
SEC=float(sys.argv[1]); SKIP={'tv','remote','me','players','league','testnight','trivianight'}
L=sys.argv[2:] or [d for d in sorted(os.listdir('/home/claude/site')) if os.path.exists(f'/home/claude/site/{d}/index.html') and d not in SKIP]
INIT="""(()=>{const s=window.setTimeout;window.setTimeout=(f,d,...a)=>s(f,(d||0)/12,...a);const i=window.setInterval;window.setInterval=(f,d,...a)=>i(f,Math.max(30,(d||0)/6),...a);localStorage.setItem('gn_fx','0');localStorage.setItem('gn_sound','0');window.open=()=>null;window.alert=()=>{};window.confirm=()=>true;window.prompt=()=>'Test'})()"""
MON="""()=>{if(window.__m)return;const M=window.__m={clicks:0,bad:{},last:'',same:0,maxSame:0,screens:{},stuck:null};
 const NO=/quit|leave|exit|home|remove|delete|reset|erase|clear|^[✕×‹←]|online|show on a tv|📺|rules|how to|settings|☰|full screen|share|copy|sign|account|stats|undo|history|log$|join|create|my phone|everyone's phone|phones|qr|voice|mute|🔊|download|install|write|custom|add card/i;
 const vis=b=>{const r=b.getBoundingClientRect();return r.width>5&&r.height>5&&getComputedStyle(b).visibility!=='hidden'&&getComputedStyle(b).pointerEvents!=='none'};
 setInterval(()=>{try{const top=[...document.querySelectorAll('dialog[open],#sheet:not(.hidden),.modal,.sheet,.ov,.overlay')].filter(vis).pop();const R=top&&top.querySelector('button')?top:document;
  let B=[...R.querySelectorAll('button,[data-act],[data-a],[data-o],[data-c],[data-i],[role=button],.can,.legal,.hit,.playable,.tap,.card[data-id],svg [data-v],svg [data-k]')].filter(b=>vis(b)&&!b.disabled&&!b.closest('#gnc,#gncS,#gnGo,#gnGoS,#gnTip,#gnTipB,.gnLrn,#gnLgOffer')&&!NO.test(((b.textContent||'').trim().slice(0,40)+' '+(b.title||'')+' '+(b.getAttribute('aria-label')||'')+' '+(b.id||''))));
  document.querySelectorAll('input[type=text]:not([data-m]),textarea:not([data-m])').forEach(i=>{if(vis(i)&&!i.value){i.value=['apple','river','ghost','tiger','music'][Math.floor(Math.random()*5)]+Math.floor(Math.random()*9);i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}});
  document.querySelectorAll('input[type=number]').forEach(i=>{if(vis(i)&&!i.value){i.value=1+Math.floor(Math.random()*20);i.dispatchEvent(new Event('input',{bubbles:true}))}});
  const t=document.body.innerText;if(/play again|rematch|\\bwins?\\b|you won|game over|new game/i.test(t)&&M.clicks>25)M.end=(M.end||0)+1;const m=/\\bundefined\\b|\\bNaN\\b|\\[object Object\\]|\\bInfinity\\b/.exec(t);if(m){const k=t.slice(Math.max(0,m.index-50),m.index+40).replace(/\\n/g,' ');if(Object.keys(M.bad).length<4)M.bad[k]=1}
  const h=t.length+'|'+t.slice(0,3000);if(h===M.last){M.same++;if(M.same>M.maxSame){M.maxSame=M.same;if(M.same===160)M.stuck=t.replace(/\\s+/g,' ').slice(0,260)+' || buttons: '+B.slice(0,8).map(b=>b.textContent.trim().slice(0,18)).join(',')}}else{M.same=0;M.last=h}
  if(!B.length||M.same>40&&M.same%25===0){const k=[...document.querySelectorAll('button,a.btn')].filter(b=>vis(b)&&/^[‹←✕×]|back|close|cancel/i.test(b.textContent.trim())&&!b.closest('#gnc,#gncS'));if(k.length)k[Math.floor(Math.random()*k.length)].click();if(!B.length)return}const go=B.filter(b=>/^\\W*(play|start|new game|deal|next|continue|got it|ready|done|ok|vs|begin|roll|pass|end|reveal|show|i'm|keep|confirm|yes|again|rematch)/i.test(b.textContent.trim()));
  const b=(go.length&&Math.random()<.35?go:B)[Math.floor(Math.random()*(go.length&&0?1:1)*0)]||null;const pool=go.length&&Math.random()<.35?go:B;const x=pool[Math.floor(Math.random()*pool.length)];M.clicks++;
  const o={bubbles:true,cancelable:true,view:window,clientX:x.getBoundingClientRect().x+x.getBoundingClientRect().width/2,clientY:x.getBoundingClientRect().y+x.getBoundingClientRect().height/2,pointerId:1};x.dispatchEvent(new PointerEvent('pointerdown',o));x.dispatchEvent(new PointerEvent('pointerup',o));x.dispatchEvent(new MouseEvent('click',o))}catch(e){M.err=String(e)}},40)}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); sem=asyncio.Semaphore(2)
    async def one(g):
      async with sem:
        c=await b.new_context(viewport={'width':VW,'height':VH},service_workers='block',has_touch=VW<1000,is_mobile=VW<1000); await c.route(lambda u:'localhost' not in u,lambda r:r.abort()); await c.add_init_script(INIT)
        pg=await c.new_page(); e={}
        def er(x):
          k=(str(x)+' @ '+(str(getattr(x,'stack','') or '').split('\n')+['',''])[1].strip())[:230]; e[k]=e.get(k,0)+1
        pg.on('pageerror',er); pg.on('dialog',lambda x:asyncio.ensure_future(x.accept()))
        try:
          await pg.goto(f'http://localhost:8123/{g}/',wait_until='domcontentloaded',timeout=40000); await pg.wait_for_timeout(300); cl=0;bad={};stuck=None;ox=0;en=0
          t=0
          while t<SEC:
            await pg.evaluate(MON); await pg.wait_for_timeout(1500); t+=1.5
            r=await pg.evaluate("()=>({m:window.__m,ox:document.documentElement.scrollWidth-innerWidth,who:document.documentElement.scrollWidth>innerWidth+2?[...document.querySelectorAll('body *')].filter(x=>x.getBoundingClientRect().right>innerWidth+3&&x.getBoundingClientRect().width<innerWidth*1.5).slice(0,2).map(x=>x.tagName+'.'+(x.getAttribute('class')||'')+'#'+x.id):null})"); M=r['m'] or {}; cl=max(cl,M.get('clicks',0)); bad.update(M.get('bad') or {}); stuck=M.get('stuck') or stuck; en=max(en,M.get('end') or 0)
            if r['ox']>2: ox=(r['ox'],r['who'])
          print(('!! ' if e or bad or ox else 'st ' if stuck else 'ok '),g,'clicks',cl,'end' if en else 'NOEND',json.dumps(dict(errors=e,text=list(bad),overflow=ox,stuck=stuck),ensure_ascii=False) if (e or bad or ox or stuck) else '',flush=True)
        except Exception as x: print('!! ',g,'HARNESS',repr(x)[:200],flush=True)
        await c.close()
    await asyncio.gather(*[one(g) for g in L]); await b.close()
asyncio.run(m())
