import os,re
from PIL import Image
S="/home/claude/site/";L="/home/claude/ll/";t=0
def sv(i,f,q=84):
    global t;i.save(f,quality=q,method=6);t+=os.path.getsize(f)
import glob
for g in glob.glob(L+"w_do2_*.png"):
    f=S+"art/dominion/"+g.split("w_do2_")[1][:-4]+".webp";assert os.path.exists(f);sv(Image.open(g).convert("RGB").resize((490,420),3),f)
os.makedirs(S+"art/zoo",exist_ok=True)
for g in glob.glob(L+"w_zo2_*.png"):
    k=g.split("w_zo2_")[1][:-4];i=Image.open(g)
    if k[:2] in("t-","s-"):i=i.convert("RGB").resize((260,260),3)
    else:
        i=i.convert("RGBA");i.thumbnail((240,240),3)
    sv(i,S+"art/zoo/"+k+".webp")
print(t//1024,"KB")
p=S+"dominion/index.html";s=open(p,encoding="utf8").read()
if "art/dominion/${k}.webp?v=1" in s:open(p,"w",encoding="utf8").write(s.replace("art/dominion/${k}.webp?v=1","art/dominion/${k}.webp?v=2"))
p=S+"zooloretto/index.html";s=open(p,encoding="utf8").read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
if "art/zoo" not in s:
    i=s.index("const ZBG={");j=s.index("OV.defs(Object.keys(ZAN).map");e=s.index(" OV.sym(\"ztruck\"",j);e2=s.index(' OV.sym("zemp"',j)
    s=s[:i]+'''/* cartoon animals, stalls and trucks (Jan 1, 2027): our own drawings, art/zoo */
const ZIM=(k,x,y,w,h,m)=>`<image href="../art/zoo/${k}.webp?v=1" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${m||"xMidYMid meet"}"/>`;
const ZSY=(id,k)=>`<symbol id="o-${id}" viewBox="0 0 40 40">${ZIM(k,0,0,40,40)}</symbol>`;
OV.defs('<clipPath id="ztA"><rect x="2.500" y="2.500" width="55" height="55" rx="8"/></clipPath><clipPath id="ztB"><rect x="2.500" y="2.500" width="55" height="55" rx="25"/></clipPath>'+["flamingo","camel","leopard","elephant","panda","chimp","zebra","kangaroo"].map(k=>ZSY("za_"+k,"i-"+k)).join("")+["icecream","drinks","hotdog","candy"].map(k=>ZSY("za_"+k,"j-"+k)).join("")+ZSY("ztruck","truck")+ZSY("zbarn","barn")+ZSY("zbank","bank")+
'''+s[e2:]
    i=s.index('const ZCAB=`');j=s.index('\n',i);s=s[:i]+'const ZCAB=`<span class="cab"><svg viewBox="0 0 42 62" preserveAspectRatio="none">${ZIM("cab",0,0,42,62,"none")}</svg></span>`;'+s[j:]
    i=s.index(' const f=(k,b,x)=>`<svg viewBox="0 0 60 60"');j=s.index('\n',i)
    s=s[:i]+' const f=k=>`<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="1" y="1" width="58" height="58" rx="${t.o?27:10}" fill="#fff"/><g clip-path="url(#zt${t.o?"B":"A"})">${ZIM(k,2.5,2.5,55,55,"xMidYMid slice")}</g></svg>`;'+s[j:]
    i=s.index('${f(t.s,["#fff2c8","#f0c860"]');j=s.index('</div>`;',i);s=s[:i]+'${f("s-"+t.s)}'+s[j:]
    r('${f(t.s,ZBG[t.s])}','${f("t-"+t.s+"-"+(t.o?"b":t.g==="m"||t.g==="f"?t.g:"n"))}')
    open(p,"w",encoding="utf8").write(s)
