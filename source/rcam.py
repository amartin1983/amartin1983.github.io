import json,subprocess,io
from playwright.sync_api import sync_playwright
from PIL import Image
J=json.loads(subprocess.check_output(["node","camel.js"],cwd="/home/claude/ll"))
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":1280,"height":840})
    for k,(w,h,s) in J.items():
        g.set_content("<style>body{margin:0;background:transparent}svg{display:block}</style>"+s);g.wait_for_timeout(150)
        im=Image.open(io.BytesIO(g.screenshot(omit_background=True,clip=dict(x=0,y=0,width=820 if k!="board" else 1280,height=580 if k!="board" else 840)))).convert("RGBA").resize((w,h),Image.LANCZOS);im.save(f"cam_{k}.png")
W=Image.new("RGB",(1280+420,1180),"#e8c890");W.paste(Image.open("cam_board.png").convert("RGB"),(0,0))
for i,k in enumerate("BGRYPKW"):
    im=Image.open(f"cam_{k}.png");W.paste(im,(1285,i*290) if i<4 else ((i-4)*420,850),im)
W.save("/tmp/v.png")
