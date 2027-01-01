import json,subprocess,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
m=sys.argv[1];only=sys.argv[2].split(",") if len(sys.argv)>2 and sys.argv[2] else None;z=float(sys.argv[3]) if len(sys.argv)>3 else 2
J=json.loads(subprocess.check_output(["node","-e",'const W=require("./%s.js");const o={},f=%s;for(const k in W)if(!f||f.includes(k))o[k]=W[k]();process.stdout.write(JSON.stringify(o))'%(m,json.dumps(only))],cwd="/home/claude/ll").decode())
import re
with sync_playwright() as p:
    b=p.chromium.launch()
    for k,s in J.items():
        w,h=map(float,re.search(r'viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"',s).groups());g=b.new_page(viewport={"width":int(w*z),"height":int(h*z)})
        g.set_content(f"<style>body{{margin:0;background:transparent}}svg{{width:{int(w*z)}px;height:{int(h*z)}px;display:block}}</style>"+s);g.wait_for_timeout(80);g.screenshot(path=f"w_{m}_{k}.png",omit_background=True);g.close()
    b.close()
