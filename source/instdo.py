import re,os,glob
from PIL import Image
p='/home/claude/site/dominion/index.html';s=open(p).read();o='/home/claude/site/art/dominion';os.makedirs(o,exist_ok=True)
for f in glob.glob('p_dom_*.png'):
    Image.open(f).convert('RGB').crop((0,140,600,654)).resize((420,360),Image.LANCZOS).save(f'{o}/{os.path.basename(f)[6:-4]}.webp',quality=82,method=6)
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('preserveAspectRatio="xMidYMid slice">${dG(DART[k])}</symbol>`','preserveAspectRatio="xMidYMid slice"><image href="../art/dominion/${k}.webp?v=1" width="70" height="60" preserveAspectRatio="none"/></symbol>`')
open(p,'w').write(s)
