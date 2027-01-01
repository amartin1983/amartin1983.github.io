import os
from PIL import Image
p='/home/claude/site/camelup/index.html';s=open(p).read();o='/home/claude/site/art/camelup';os.makedirs(o,exist_ok=True)
for k in "BGRYPKW":Image.open(f'cam_{k}.png').resize((328,232),Image.LANCZOS).save(f'{o}/{k}.webp',quality=86,method=6)
Image.open('cam_board.png').convert('RGB').save(f'{o}/board.webp',quality=84,method=6)
i=s.index('const camG=c=>{');j=s.index('\n',i)
s=s[:i]+'const camG=c=>`<image href="../art/camelup/${c}.webp?v=1" x="-34" y="-56" width="82" height="58"/>`;'+s[j:]
i=s.index('const BGR=(()=>{');j=s.index('function trackH(pick)',i)
print(s[i:j][-900:])
s=s[:i]+'const BGR=`<image href="../art/camelup/board.webp?v=1" width="640" height="420"/>`;\n'+s[j:]
open(p,'w').write(s)
