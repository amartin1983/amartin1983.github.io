import glob,os,re
from PIL import Image
S="/home/claude/site/art/athlete/";os.makedirs(S,exist_ok=True);t=[0,0]
for p in sorted(glob.glob("w_mas_f-*.png")):
    a=re.search("f-(.*).png",p)[1];i=Image.open(p).convert("RGBA");b=i.getchannel("A").point(lambda v:255 if v>90 else 0).getbbox();i=i.crop(b)
    W,H=348,336;k=min(W*.99/i.width,H*.955/i.height);i=i.resize((int(i.width*k),int(i.height*k)),3);c=Image.new("RGBA",(W,H));c.paste(i,((W-i.width)//2,int(H*.965)-i.height));c.save(S+a+".webp",quality=86,method=6);t[0]+=os.path.getsize(S+a+".webp")
    n=Image.open(f"w_mas_n-{a}.png").convert("RGB");n.resize((1170,int(n.height*1170/n.width)),3).save(S+"s-"+a+".webp",quality=80,method=6);c=n.crop((int((165-32)*1.5),int(6*1.5),int((165+512)*1.5),int(300*1.5)));c.resize((760,int(c.height*760/c.width)),3).save(S+"c-"+a+".webp",quality=82,method=6);t[1]+=os.path.getsize(S+"c-"+a+".webp")+os.path.getsize(S+"s-"+a+".webp")
print(c.size,[x//1024 for x in t],"KB",n.size)
G=sorted(x for x in glob.glob(S+"*.webp") if "/s-" not in x and "/c-" not in x);M=Image.new("RGB",(12*140,3*138+50),"#4a9a5a")
for k,g in enumerate(G):
    i=Image.open(g);j=i.resize((136,131),3);M.paste(j,(k%12*140,k//12*138),j);j=i.resize((36,35),3);M.paste(j,(k*42,416),j)
M.save("/tmp/tok.png")
