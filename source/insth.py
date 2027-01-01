from PIL import Image
import os,re
o='/home/claude/site/art/hanamikoji';os.makedirs(o,exist_ok=True)
N="fan flute parasol teacup scroll shamisen kimono".split()
for i in range(7):
    Image.open(f'p_hana_g{i}.png').convert('RGB').resize((420,689),Image.LANCZOS).save(f'{o}/g{i}.webp',quality=84,method=6)
    Image.open(f'p_hana_i_{N[i]}.png').resize((260,260),Image.LANCZOS).save(f'{o}/i{i}.webp',quality=84,method=6)
p='/home/claude/site/hanamikoji/index.html';s=open(p,encoding='utf8').read()
i=s.index('const JIT=[\n');j=s.index('OV.defs(JIT.map',i)
s=s[:i]+'/* painted geisha and gifts (Jan 1, 2027): our own drawings, art/hanamikoji */\nconst JIT=[0,1,2,3,4,5,6].map(i=>`<image href="../art/hanamikoji/i${i}.webp?v=1" width="40" height="40"/>`);\n'+s[j:]
i=s.index('const jGei=i=>{');j=s.index('const JBG=',i)
s=s[:i]+'const jGei=i=>`<image href="../art/hanamikoji/g${i}.webp?v=1" width="88" height="144.3" preserveAspectRatio="xMidYMid slice" style="clip-path:inset(0 round 9px)"/>`;\n'+s[j:]
def r(a,b):
    global s
    assert s.count(a)==1,a;s=s.replace(a,b)
r('<use href="#o-ji${c}" x="11" y="18" width="38" height="38"/>','<use href="#o-ji${c}" x="8" y="19" width="44" height="44"/>')
r('<use href="#o-ji${i}" x="11" y="8" width="28" height="28"/>','<use href="#o-ji${i}" x="7" y="5" width="36" height="36"/>')
open(p,'w',encoding='utf8').write(s)
