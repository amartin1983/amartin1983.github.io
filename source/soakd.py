import ba
from playwright.sync_api import sync_playwright
RC=open('soak.py').read().split('RC="""')[1].split('"""')[0]
with sync_playwright() as p:
    b=p.chromium.launch()
    for port,t in((8124,"before"),(8123,"after")):
      for w,h,n in((390,844,"p"),(960,540,"w")):
        c=b.new_context(viewport={"width":w,"height":h},has_touch=True,device_scale_factor=2 if w<700 else 1.5);c.add_init_script(ba.SEED%5);q=c.new_page();er=[];bad=[]
        q.on("pageerror",lambda e:er.append(str(e)[:120]));q.on("response",lambda r:bad.append(r.url) if r.status>=400 and '127.0.0.1' in r.url else 0)
        q.goto(f"http://127.0.0.1:{port}/sevenwonders/?nolog=1");q.wait_for_timeout(1200);q.evaluate(ba.CK,"Vs computer");q.wait_for_timeout(300);q.evaluate(ba.CK,"Found your civ");q.wait_for_timeout(1200);q.evaluate(ba.CK,"Stop lessons");k=0
        for i in range(90):
            try:k+=q.evaluate("()=>{const L=[...document.querySelectorAll('[data-act]')].filter(x=>x.getClientRects().length&&!x.disabled&&!/rules|menu|quit|home|log|back|helper|cancel/i.test(x.dataset.act+x.textContent)&&!x.closest('header,.top'));if(!L.length)return 0;const o=L.filter(x=>x.dataset.act!='pick');const M=o.length&&Math.random()<.8?o:L;M[Math.floor(Math.random()*M.length)].click();return 1}")
            except Exception as e:pass
            q.wait_for_timeout(250)
            if i==32:q.screenshot(path=f"/home/claude/ba/sevenwonders-{n}-{t}.png")
        print(t,w,k,er[:2],bad[:3]);c.close()
