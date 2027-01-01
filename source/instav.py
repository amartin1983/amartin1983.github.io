from PIL import Image
import os
o='/home/claude/site/art/avalon';os.makedirs(o,exist_ok=True)
R="merlin percival servant assassin morgana mordred oberon minion".split()
for i in R:
    im=Image.open(f'/home/claude/ll/p_avalon_{i}.png').convert('RGB')
    im.resize((480,544),Image.LANCZOS).save(f'{o}/{i}.webp',quality=84,method=6)
    im.crop((270,220,930,880)).resize((96,96),Image.LANCZOS).save(f'{o}/s-{i}.webp',quality=82,method=6)
p='/home/claude/site/avalon/index.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:60]);s=s.replace(a,b)
r('const avR=r=>`<svg class="avP" viewBox="0 0 40 40"><use href="#o-av_${r}"/></svg>`;','''/* painted roles (Jan 1, 2027): our own drawings, art/avalon. s- = small */
const avR=(r,big)=>`<img class="avP${big?" avB":""}" src="../art/avalon/${big?"":"s-"}${r}.webp?v=1" alt="" draggable="false">`;''')
r('<div class="ic">${avR(r)}</div><b>','<div class="ic">${avR(r,1)}</div><b>')
i=s.index('.avP{width:92px');j=s.index('</style>',i)
s=s[:j]+'''
/* Jan 1, 2027 */
.avP{overflow:hidden;border-radius:6px;box-shadow:0 0 0 1.5px #d9a441;filter:none;object-fit:cover}.bk .ic .avB{width:min(176px,48vw);height:auto;border-radius:12px;background:none;box-shadow:0 0 0 3px #d9a441,0 8px 18px #0008;margin-bottom:6px}
'''+s[j:]
open(p,'w',encoding='utf8').write(s)
