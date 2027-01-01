import subprocess,json,base64,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
js="const c=require('./cards.js');let o=[];for(let i=0;i<54;i++)o.push(c.card(i));o.push(c.back());console.log(JSON.stringify(o))"
o=json.loads(subprocess.check_output(["node","-e",js]));f=base64.b64encode(open("/home/claude/site/lib/fonts/caprasimo.woff2","rb").read()).decode()
out="/home/claude/site/art/loteria";os.makedirs(out,exist_ok=True);S=Image.new("RGBA",(9*90,6*126))
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":400,"height":560},device_scale_factor=3)
    for i,s in enumerate(o):
        g.set_content("<style>@font-face{font-family:Caprasimo;src:url(data:font/woff2;base64,"+f+")}body{margin:0;background:transparent}svg{width:400px;height:560px;display:block}</style>"+s);g.evaluate("()=>document.fonts.load('20px Caprasimo','Lotería').then(()=>document.fonts.ready).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))")
        im=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert("RGBA");n="back" if i==54 else str(i)
        im.resize((560,784),Image.LANCZOS).save(f"{out}/b{n}.webp",quality=82,method=6)
        im.resize((240,336),Image.LANCZOS).save(f"{out}/m{n}.webp",quality=80,method=6)
        if i<54:S.paste(im.resize((90,126),Image.LANCZOS),(i%9*90,i//9*126))
    b.close()
S.save(out+"/all.webp",quality=78,method=6)
