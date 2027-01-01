import json,sys,subprocess,io
from playwright.sync_api import sync_playwright
from PIL import Image
ids=[int(x) if x.isdigit() else x for x in sys.argv[1].split(",")]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":600,"height":680},device_scale_factor=2);I=[]
    for i in ids:
        s=subprocess.check_output(["node","-e",'require("./who2.js");process.stdout.write(require("./who.js").W[%s]())'%json.dumps(i)]).decode()
        g.set_content("<style>body{margin:0}svg{width:600px;height:680px;display:block}</style>"+s);g.wait_for_timeout(200)
        im=Image.open(io.BytesIO(g.screenshot())).convert("RGB").resize((720,816),Image.LANCZOS);im.save(f"p{i}.png");I.append(im)
    W=Image.new("RGB",(730*len(I),816),"#222")
    for k,i in enumerate(I):W.paste(i,(k*730,0))
    W.save("sheet.png");b.close()
