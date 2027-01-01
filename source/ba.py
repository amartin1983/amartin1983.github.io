# before/after: same shuffle on the old (8124) and the new (8123) site. ba.py game "click1|click2|..." [w h name]
import sys,time
from playwright.sync_api import sync_playwright
SEED="(()=>{let s=%d;Math.random=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),s|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}})();localStorage.setItem('gn_log','0');localStorage.setItem('gn_holiday','0')"
CK="""s=>{const R=new RegExp(s,'i');const L=[...document.querySelectorAll('button,a,[data-act],[onclick],.card,label,[role=button]')].filter(x=>{if(x.disabled||!x.getClientRects().length||!R.test((x.textContent||x.ariaLabel||'').trim()))return 0;const r=x.getBoundingClientRect();return r.width>8});if(!L.length)return 0;L.sort((a,b)=>a.textContent.length-b.textContent.length);L[0].click();return L[0].textContent.trim().slice(0,40)||1}"""
def shots(game,steps,w=390,h=844,name="p",seed=5,js=None,wait=900,ports=((8124,"before"),(8123,"after"))):
    with sync_playwright() as p:
        b=p.chromium.launch()
        for port,t in ports:
            c=b.new_context(viewport={"width":w,"height":h},has_touch=True,device_scale_factor=2 if w<700 else 1.5);c.add_init_script(SEED%seed);g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)[:160]))
            g.goto(f"http://127.0.0.1:{port}/{game}/?nolog=1");g.wait_for_timeout(1500);done=[]
            for s in steps:
                if s.startswith("js:"):done.append(g.evaluate(s[3:]))
                elif s.startswith("w:"):g.wait_for_timeout(int(s[2:]));continue
                else:done.append(g.evaluate(CK,s))
                g.wait_for_timeout(wait)
            g.screenshot(path=f"/home/claude/ba/{game}-{name}-{t}.png");print(game,name,t,done,er)
        b.close()
if __name__=="__main__":
    a=sys.argv;shots(a[1],a[2].split("|") if a[2] else [],*( [int(a[3]),int(a[4]),a[5]] if len(a)>3 else []))
