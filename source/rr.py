# rr.py module ids... -> p_<module>_<id>.png and sheet
import json,sys,subprocess,io
from playwright.sync_api import sync_playwright
from PIL import Image
m=sys.argv[1];ids=sys.argv[2].split(",");vw,vh=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (300,340)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":vw*2,"height":vh*2},device_scale_factor=2);I=[]
    for i in ids:
        s=subprocess.check_output(["node","-e",'process.stdout.write(require("./%s.js")[%s]())'%(m,json.dumps(i))]).decode()
        g.set_content(f"<style>body{{margin:0;background:transparent}}svg{{width:{vw*2}px;height:{vh*2}px;display:block}}</style>"+s);g.wait_for_timeout(150)
        im=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert("RGBA");im.save(f"p_{m}_{i}.png");I.append(im.resize((int(vw*1.6),int(vh*1.6)),Image.LANCZOS))
    n=min(len(I),6);r=-(-len(I)//n);w,h=I[0].size;W=Image.new("RGB",((w+8)*n,(h+8)*r),"#333")
    for k,i in enumerate(I):W.paste(i,(k%n*(w+8),k//n*(h+8)),i)
    W.save("sheet.png");b.close()
