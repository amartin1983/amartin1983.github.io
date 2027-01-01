import sys;sys.path.insert(0,'/home/claude/ll')
import ba,re
from playwright.sync_api import sync_playwright
G="loveletter coup avalon cockroachpoker hanamikoji kingoftokyo citadels lostcities sushigo barnyard spyfall dreamtales".split()
RC="""()=>{const L=[...document.querySelectorAll('button,[data-act],[data-o],[data-c],[data-i],.card,.pc,.sc,.lcd,.ld.can,.die')].filter(x=>{const r=x.getBoundingClientRect();return !x.disabled&&r.width>8&&r.height>8&&r.top<innerHeight&&r.bottom>0&&!/^(✕|×|☰|menu|back|leave|home|quit|‹|rules|settings|join|more)/i.test((x.textContent||'').trim())&&!x.closest('header,.top,#gnBar,.sheet')});if(!L.length)return 0;L[Math.floor(Math.random()*L.length)].click();return 1}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for g in G:
        for w,h in((390,844),(960,540)):
            c=b.new_context(viewport={"width":w,"height":h},has_touch=True);c.add_init_script(ba.SEED%7);q=c.new_page();er=[];bad=[]
            q.on("pageerror",lambda e:er.append(str(e)[:120]));q.on("response",lambda r:bad.append(r.url) if r.status>=400 and '127.0.0.1' in r.url else 0)
            q.goto(f"http://127.0.0.1:8123/{g}/?nolog=1");q.wait_for_timeout(900)
            if g=="spyfall":q.evaluate("document.getElementById('mLocal').click();document.getElementById('startLocal').click()")
            elif g=="barnyard":q.evaluate("document.querySelector('[data-a=pass]').click();document.querySelector('[data-a=passgo]').click()")
            else:
                q.evaluate(ba.CK,"computer|^.{0,3}one phone");q.wait_for_timeout(300)
                if g=="coup":q.evaluate("(()=>{const n=document.querySelector('#names');if(n){n.value='Ana\\nBen\\nCy';n.dispatchEvent(new Event('input',{bubbles:true}))}})()");q.evaluate(ba.CK,"pass the screen")
                q.evaluate(ba.CK,"^.{0,3}(start|play|deal|seize)")
            q.wait_for_timeout(800);n=0;wide=0
            for i in range(60):
                try:n+=q.evaluate(RC)
                except Exception:pass
                q.wait_for_timeout(120)
                try:wide=max(wide,q.evaluate("document.documentElement.scrollWidth-innerWidth"))
                except Exception:pass
            im=q.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)")
            print(g,w,"clicks",n,"errors",er[:2],"missing",list(set(bad))[:3],im[:2],"overflow",wide,flush=True);c.close()
