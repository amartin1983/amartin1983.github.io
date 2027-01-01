import ba
from playwright.sync_api import sync_playwright
RC="""()=>{const L=[...document.querySelectorAll('button,[data-act],[data-r]')].filter(x=>{const r=x.getBoundingClientRect();return !x.disabled&&r.width>8&&r.height>8&&r.top<innerHeight&&r.bottom>0&&!/^(✕|×|☰|🔊|⛶|📜)|menu|quit|leave|rules|home|close/i.test(x.textContent.trim())&&!x.closest('.top')&&!x.closest('#opps')&&!/gnlr|lesson|stop/i.test(x.className+x.textContent)});if(!L.length)return 0;L[Math.random()*L.length|0].click();return 1}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for port,t in((8124,"before"),(8123,"after")):
        for w,h,n in((390,844,"ph"),(960,540,"tv"),(1180,820,"ip"),(1920,1080,"hd")):
            c=b.new_context(viewport={"width":w,"height":h},device_scale_factor=2 if w<700 else 1);c.add_init_script(ba.SEED%7);q=c.new_page();er=[];bad=[];q.on("pageerror",lambda e:er.append(str(e)[:150]));q.on("response",lambda r:bad.append(r.url) if r.status>=400 and '127.0.0.1' in r.url else 0)
            q.goto(f"http://127.0.0.1:{port}/magicalathlete/?nolog=1");q.wait_for_timeout(1500)
            if n=="ph":q.screenshot(path=f"/tmp/ma-{t}-{n}-0.png")
            q.evaluate("document.getElementById('mLocal').click();document.getElementById('startLocal').click()");q.wait_for_timeout(1200);q.evaluate("[...document.querySelectorAll('button')].filter(x=>/stop lessons/i.test(x.textContent)).forEach(x=>x.click())");q.wait_for_timeout(1500);q.screenshot(path=f"/tmp/ma-{t}-{n}-1.png")
            race=0;k=0
            for i in range(700):
                k+=q.evaluate(RC);q.wait_for_timeout(110 if i<60 else 60)
                if not race and q.evaluate("document.querySelectorAll('.tok').length>2"):
                    race=i
                    for _ in range(14):q.evaluate(RC);q.wait_for_timeout(350)
                    q.screenshot(path=f"/tmp/ma-{t}-{n}-2.png")
                if q.evaluate("!!document.querySelector('.maPd')"):break
            q.wait_for_timeout(900);q.screenshot(path=f"/tmp/ma-{t}-{n}-3.png")
            print(t,n,"race at",race,"clicks",k,"podium",q.evaluate("!!document.querySelector('.maPd')"),er[:2],list(set(bad))[:3],"broken",q.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth).length"),"wide",q.evaluate("document.documentElement.scrollWidth-innerWidth"),"tall",q.evaluate("document.documentElement.scrollHeight"),flush=True);c.close()
