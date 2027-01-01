from PIL import Image
import os
o='/home/claude/site/art/dreamtales';os.makedirs(o,exist_ok=True)
for i in range(84):Image.open(f'p_dream_d{i}.png').convert('RGB').resize((440,660),Image.LANCZOS).save(f'{o}/d{i}.webp',quality=82,method=6)
p='/home/claude/site/dreamtales/index.html';s=open(p,encoding='utf8').read()
a='pcHTML=function(i,cls,extra,inner){';assert s.count(a)==1
s=s.replace(a,'''/* painted dream cards (Jan 1, 2027): our own drawings, art/dreamtales. Same subjects, skies and grounds as before, so clues still fit. */
cardSVG=i=>`<svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><image href="../art/dreamtales/d${i}.webp?v=1" width="100" height="150" preserveAspectRatio="xMidYMid slice"/></svg>`;
'''+a)
open(p,'w',encoding='utf8').write(s)
