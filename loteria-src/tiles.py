import subprocess,json,base64,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
js="const c=require('./cards.js');let o=[];for(let i=0;i<54;i++)o.push(c.card(i));o.push(c.back());console.log(JSON.stringify(o))"
o=json.loads(subprocess.check_output(["node","-e",js]));f=base64.b64encode(open("/home/claude/site/lib/fonts/caprasimo.woff2","rb").read()).decode()
out="/home/claude/site/art/loteria"
js="const c=require('./cards.js');let o=[];for(let i=0;i<54;i++)o.push(c.tile(i));console.log(JSON.stringify(o))"
o=json.loads(subprocess.check_output(["node","-e",js]));S=Image.new("RGB",(9*130,6*154),"#fff4d8")
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":400,"height":472},device_scale_factor=2)
    for i,s in enumerate(o):
        g.set_content("<style>@font-face{font-family:Caprasimo;src:url(data:font/woff2;base64,"+f+")}body{margin:0;background:transparent}svg{width:400px;height:472px;display:block}</style>"+s);g.evaluate("()=>document.fonts.load('20px Caprasimo','Lotería').then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))")
        im=Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert("RGBA");im.resize((280,330),Image.LANCZOS).save(f"{out}/t{i}.webp",quality=80,method=6);q=im.resize((130,154),Image.LANCZOS);S.paste(q,(i%9*130,i//9*154),q)
    b.close()
S.save(out+"/all.webp",quality=76,method=6)
