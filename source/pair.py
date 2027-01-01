import sys
from PIL import Image
f=sys.argv[1:];I=[]
for k in f:
    for t in("before","after"):I.append(Image.open(f"/home/claude/ba/{k}-{t}.png").convert("RGB"))
H=900;I=[i.resize((int(i.width*H/i.height),H)) for i in I];W=Image.new("RGB",(sum(i.width+8 for i in I),H),"#777");x=0
for i in I:W.paste(i,(x,0));x+=i.width+8
W.save("/tmp/v.png")
