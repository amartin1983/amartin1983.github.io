import re,os,glob
from PIL import Image
p='/home/claude/site/everdell/index.html';s=open(p).read();o='/home/claude/site/art/everdell';os.makedirs(o,exist_ok=True)
for f in glob.glob('p_ever_*.png'):
    im=Image.open(f).convert('RGB').crop((0,120,600,560));k=os.path.basename(f)[7:-4].lower()
    im.resize((420,308),Image.LANCZOS).save(f'{o}/{k}.webp',quality=82,method=6);im.crop((90,0,510,420)).resize((84,84),Image.LANCZOS).save(f'{o}/s-{k}.webp',quality=82,method=6)
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('<div class="ic">${OV.ic("e"+k)}</div>','<div class="ic"><svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="../art/everdell/${k.toLowerCase()}.webp?v=1" width="300" height="220" preserveAspectRatio="none"/></svg></div>')
r('const EMO={};Object.keys(EV.CD).forEach(k=>{EMO[k]=OV.ic("e"+k)});','''/* small square pictures for lists (Jan 1, 2027) */
OV.defs(Object.keys(EV.CD).map(k=>{const o=document.getElementById("o-e"+k);if(o)o.remove();return`<symbol id="o-e${k}" viewBox="0 0 84 84"><image href="../art/everdell/s-${k.toLowerCase()}.webp?v=1" width="84" height="84" style="clip-path:inset(0 round 16px)"/></symbol>`}).join(""));
const EMO={};Object.keys(EV.CD).forEach(k=>{EMO[k]=OV.ic("e"+k)});''')
open(p,'w').write(s)
