import re,os,glob
from PIL import Image
b='/home/claude/site/';o=b+'art/wonders';os.makedirs(o,exist_ok=True)
for f in glob.glob('p_wond_*.png'):
    Image.open(f).convert('RGB').crop((0,60,600,660)).resize((340,340),Image.LANCZOS).save(f'{o}/{os.path.basename(f)[7:-4]}.webp',quality=82,method=6)
s=open(b+'lib/ovanc.js').read()
keys=set(x[1] for x in re.findall(r'\[/(.*?)/i?,"([^"]+)"\]',s));miss=[k for k in keys if not os.path.exists(f'{o}/{"lab" if k=="g:sci2" else k.replace(":","-")}.webp')];print('missing',miss)
i=s.index(' svg:function(n,t){');j=s.index('};\n})();',i)
s=s[:i]+''' svg:function(n,t){var q=ANC.key(n);return'<image href="../art/wonders/'+(q==="g:sci2"?"lab":q.replace(":","-"))+'.webp?v=1" width="60" height="60"/>'}'''+s[j:]
s=s.replace('/* ovanc v1 (Dec 30, 2026): drawings','/* ovanc v2 (Jan 1, 2027: painted pictures in art/wonders; the older line drawings below are kept but not shown): drawings',1)
open(b+'lib/ovanc.js','w').write(s)
