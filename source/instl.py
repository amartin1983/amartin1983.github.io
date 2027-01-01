from PIL import Image
import os
o='/home/claude/site/art/lostcities';os.makedirs(o,exist_ok=True)
for i in "ybwgrp":Image.open(f'p_lost_{i}.png').convert('RGB').resize((360,511),Image.LANCZOS).save(f'{o}/{i}.webp',quality=83,method=6)
p='/home/claude/site/lostcities/index.html';s=open(p,encoding='utf8').read()
i=s.index('const LSC={\n');j=s.index('OV.defs(COLS.map',i)
s=s[:i]+'/* painted expeditions (Jan 1, 2027): our own drawings, art/lostcities */\n'+s[j:]
a=s.index('<symbol id="o-lc${c}"');b=s.index('</symbol>`',a)
s=s[:a]+'<symbol id="o-lc${c}" viewBox="0 0 62 88" preserveAspectRatio="xMidYMid slice"><image href="../art/lostcities/${c}.webp?v=1" width="62" height="88" preserveAspectRatio="xMidYMid slice"/>'+s[b:]
open(p,'w',encoding='utf8').write(s)
s=open(p,encoding='utf8').read()
a='width:100%;height:100%;opacity:.5}.ld em';assert s.count(a)==1
s=s.replace(a,'width:100%;height:100%;opacity:.78}.ld em')
open(p,'w',encoding='utf8').write(s)
