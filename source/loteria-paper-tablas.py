# printable tablas: 40 different ones, two to a page, from the same 54 drawings
import random,json,re,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
S="/home/claude/site/";h=open(S+"loteria/index.html").read()
C=re.search(r"const CARDS=(\[.*?\]);",h,re.S).group(1)
def uri(i):
    b=io.BytesIO();im=Image.open(S+f"art/loteria/b{i}.webp").convert("RGB");im.thumbnail((330,470),Image.LANCZOS);im.save(b,"JPEG",quality=80);return"data:image/jpeg;base64,"+base64.b64encode(b.getvalue()).decode()
random.seed(2027);T=[];
while len(T)<40:
    t=random.sample(range(54),16)
    if all(len(set(t)&set(x))<=9 for x in T):T.append(t)
F=base64.b64encode(open(S+"lib/fonts/caprasimo.woff2","rb").read()).decode()
H="<style>@font-face{font-family:C;src:url(data:font/woff2;base64,"+F+")}</style>"+"""<style>@page{size:11in 8.5in;margin:0}*{box-sizing:border-box}body{margin:0;-webkit-print-color-adjust:exact}.p{width:11in;height:8.5in;display:grid;grid-template-columns:1fr 1fr;page-break-after:always;padding:.3in .2in}.p:last-child{page-break-after:auto}.t{display:flex;flex-direction:column;align-items:center;justify-content:center;border-right:1px dashed #aaa}.t+.t{border:0}.h{display:flex;justify-content:space-between;align-items:baseline;width:4.72in;font:22px C;color:#8e1045;margin-bottom:.06in}.h small{font:600 12px sans-serif;color:#555}.g{display:grid;grid-template-columns:repeat(4,1.15in);gap:.04in;background:#8e1045;padding:.05in;border-radius:.08in}.g img{width:1.15in;display:block;border-radius:.05in}</style>"""
im="".join(f".c{i}{{content:url({uri(i)})}}" for i in range(54));H+=f"<style>{im}</style>"
for k in range(0,40,2):
    H+='<div class="p">'+"".join(f'<div class="t"><div class="h"><span>¡Lotería!</span><small>amartin1983.github.io</small><span>No. {k+j+1}</span></div><div class="g">'+"".join(f'<img class="c{c}">' for c in T[k+j])+"</div></div>" for j in(0,1))+"</div>"
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.set_content(H);g.wait_for_timeout(2500);g.pdf(path=S+"loteria/tablas.pdf",prefer_css_page_size=True,print_background=True);b.close()
