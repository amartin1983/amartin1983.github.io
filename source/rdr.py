import json,subprocess,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
m,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);only=sys.argv[4].split(",") if len(sys.argv)>4 else None
J=json.loads(subprocess.check_output(["node","-e",'const W=require("./%s.js");const o={};for(const k in W)o[k]=W[k]();process.stdout.write(JSON.stringify(o))'%m],cwd="/home/claude/ll").decode())
I=[]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":w*2,"height":h*2},device_scale_factor=1)
    for k,s in J.items():
        if only and k not in only:continue
        g.set_content(f"<style>body{{margin:0;background:transparent}}svg{{width:{w*2}px;height:{h*2}px;display:block}}</style>"+s);g.wait_for_timeout(60)
        im=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert("RGBA");im.save(f"p_{m}_{k.replace(' ','_')}.png");I.append(im.resize((w*6//10,h*6//10),Image.LANCZOS))
    b.close()
w,h=w*6//10,h*6//10;n=min(len(I),14);r=-(-len(I)//n);W=Image.new("RGB",((w+6)*n,(h+6)*r),"#333")
for k,i in enumerate(I):W.paste(i,(k%n*(w+6),k//n*(h+6)),i)
W.save("sheet.png")
