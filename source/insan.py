from PIL import Image
import glob,sys,os
C=8;S=245;L=(sys.argv+[""])[1].split(",")
def fit(p,Z=440,pad=5):
    i=Image.open(p).convert("RGBA");b=i.getchannel("A").point(lambda v:255 if v>24 else 0).getbbox();i=i.crop(b);k=min((Z-2*pad)/i.width,(Z-2*pad)/i.height);i=i.resize((round(i.width*k),round(i.height*k)),3);c=Image.new("RGBA",(Z,Z));c.paste(i,((Z-i.width)//2,Z-pad-i.height));return c
if __name__=="__main__":
    G=sum([sorted(glob.glob(f"/home/claude/ll/w_{m}_*.png")) for m in L],[]);W=Image.new("RGB",(C*S,(len(G)+C-1)//C*S),"#a8cc98")
    for i,g in enumerate(G):
        im=fit(g).resize((S-4,S-4),3);W.paste(im,(i%C*S,i//C*S),im)
    W.save("/tmp/v.png");print(len(G),[os.path.basename(g)[6:-4] for g in G])
