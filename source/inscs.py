import os,glob
from PIL import Image
S="/home/claude/site/";L="/home/claude/ll/";t=0
def sv(i,f,q=84):
    global t;i.save(f,quality=q,method=6);t+=os.path.getsize(f)
o=S+"art/citadels/"
for g in glob.glob(L+"w_ci2_*.png"):
    k=g.split("w_ci2_")[1][:-4];i=Image.open(g).convert("RGB");assert os.path.exists(o+k+".webp");sv(i.resize((450,510),3),o+k+".webp")
    u=i.width/300;sv(i.crop((int(56*u),int(66*u),int(244*u),int(254*u))).resize((144,144),3),o+"s-"+k+".webp")
for g in glob.glob(L+"w_cd2_*.png"):
    k="d-"+g.split("w_cd2_")[1][:-4];i=Image.open(g).convert("RGB");assert os.path.exists(o+k+".webp");sv(i.resize((330,374),3),o+k+".webp",82);sv(i.resize((132,150),3),o+"s-"+k+".webp",82)
o=S+"art/sheriff/";os.makedirs(o,exist_ok=True)
for g in glob.glob(L+"w_sh2_*.png"):
    k=g.split("w_sh2_")[1][:-4];i=Image.open(g)
    if k=="scene":i=i.convert("RGB").resize((1280,744),3)
    else:i=i.convert("RGBA");n=420 if k=="sheriff" else 300 if k[0]=="p" else 200;i=i.resize((n,n),3)
    sv(i,o+k+".webp")
print(t//1024,"KB")
p=S+"citadels/index.html";s=open(p,encoding="utf8").read();s=s.replace('${c}.webp?v=1"','${c}.webp?v=2"').replace('"-")}.webp?v=1"','"-")}.webp?v=2"');print("left v1:",s.count("webp?v=1"));open(p,"w",encoding="utf8").write(s)
p=S+"sheriff/index.html";s=open(p,encoding="utf8").read()
if "art/sheriff" not in s:
    i=s.index("const SGD={");j=s.index("const sE=OV.em(",i)
    s=s[:i]+'''/* cartoon goods, people and town gate (Jan 1, 2027): our own drawings, art/sheriff */
const SHI=(k,x,y,w,h)=>`<image href="../art/sheriff/${k}.webp?v=1" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
OV.defs([["g_ap","g-ap"],["g_ch","g-ch"],["g_br","g-br"],["g_ck","g-ck"],["g_pe","g-pe"],["g_me","g-me"],["g_si","g-si"],["g_cb","g-cb"],["sbag","bag"],["sbadge","badge"],["schest","chest"],["sscale","scale"],["sglass","glass"],["shand","hand"],["sdeck","deck"],["scart","cart"],["sgate","gate"]].map(([id,k])=>`<symbol id="o-${id}" viewBox="0 0 40 40">${SHI(k,0,0,40,40)}</symbol>`).join(""));
'''+s[j:]
    i=s.index("/* people: feet at 0,0");j=s.index("const sCard=",i)
    s=s[:i]+'''/* people: feet at 0,0, about 92 tall */
const SCO=["#d8443a","#3a7ad8","#3f9a4a","#c88a1a","#8a4ac0","#2a9a9a"];
const sPer=p=>SHI("p"+p%6,-51,-99,102,102);
const sSher=SHI("sheriff",-66,-132,138,138);
const SBG=SHI("scene",0,0,640,372);
'''+s[j:]
    open(p,"w",encoding="utf8").write(s)
