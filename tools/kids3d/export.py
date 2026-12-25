# export sprites + scenes to art/kids, add the class list to the css
import cv2,os,glob,numpy as np,re
from PIL import Image
O='/home/claude/kids3d/out/';D='/home/claude/site/art/kids/';os.makedirs(D,exist_ok=True)
N=[os.path.basename(f)[:-4] for f in sorted(glob.glob(O+'*.png'))]
skip={'h0','h3','h4'};cl=[];tot=0
for n in N:
    if n in skip:continue
    im=Image.open(O+n+'.png').convert('RGBA')
    if n.startswith('bg_'):
        a=np.array(im);im=Image.fromarray(a);im.save(D+n+'.webp',quality=84,method=6,alpha_quality=80);
    else:
        if n.startswith('st_') or n=='log' or n=='cloud':
            a=np.array(im)[:,:,3];ys,xs=np.where(a>24);im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
        im.save(D+n+'.webp',quality=86,method=6)
        cl.append(n)
    tot+=os.path.getsize(D+n+'.webp')
p='/home/claude/site/lib/gnkids.css';t=open(p).read().split('/* art */')[0].rstrip()+'\n'
t+='/* art */\n'+'\n'.join(f'.kNew .k-{n}{{background-image:url(../art/kids/{n}.webp)}}' for n in cl)+'\n'
t+='\n'.join(f'.kNew .T{i}{{background-image:url(../art/kids/t{i}.webp)!important}}' for i in range(6))+'\n'
for n in N:
    if n.startswith('bg_'):t+=f'.kS-{n[3:]} .kLand{{background-image:url(../art/kids/{n}.webp)}}\n'
t=t.replace('.kNew .tcg span{width:25px;height:17px;background:center/27px no-repeat;','.kNew .tcg span{width:25px;height:17px;background-position:center;background-size:27px;background-repeat:no-repeat;background-color:transparent;')
open(p,'w').write(t);print(len(N),'files',tot//1024,'KB')
