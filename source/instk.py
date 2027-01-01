from PIL import Image
import os,re
o='/home/claude/site/art/kingoftokyo';os.makedirs(o,exist_ok=True)
for i in range(6):Image.open(f'p_kot_m{i}.png').resize((520,520),Image.LANCZOS).save(f'{o}/m{i}.webp',quality=85,method=6)
p='/home/claude/site/kingoftokyo/index.html';s=open(p,encoding='utf8').read()
i=s.index('MS("mon0",');j=s.index('OV.sym("kbolt"',i)
s=s[:i]+'/* painted monsters (Jan 1, 2027): our own drawings, art/kingoftokyo */\n[0,1,2,3,4,5].map(i=>`<symbol id="o-mon${i}" viewBox="0 0 100 100"><image href="../art/kingoftokyo/m${i}.webp?v=1" width="100" height="100"/></symbol>`).join("")+\n'+s[j:]
open(p,'w',encoding='utf8').write(s)
s=open(p,encoding='utf8').read()
css='''
/* Jan 1, 2027: painted monsters, big enough to see */
@media(orientation:portrait) and (max-width:600px){body:not(.pc) .pls .pl .av{font-size:0;line-height:0;height:auto}body:not(.pc) .pls .pl .av .ovm{width:min(100%,84px);height:auto;aspect-ratio:1}body:not(.pc) .pls.n2 .pl .av .ovm{width:92px}body:not(.pc) .pls.n5 .pl .av .ovm,body:not(.pc) .pls.n6 .pl .av .ovm{width:58px}body:not(.pc) .kci{height:clamp(130px,21vh,190px)}body:not(.pc) .kmn{width:clamp(112px,18vh,164px);height:clamp(112px,18vh,164px);margin-left:calc(clamp(112px,18vh,164px)/-2)}body:not(.pc) .kturn .mm .ovm{width:64px;height:64px}}
'''
k=s.index('.pls.n4 .pl .st{font-size:12px;gap:2px}');j=s.index('</style>',k)
s=s[:j]+css+s[j:]
open(p,'w',encoding='utf8').write(s)
