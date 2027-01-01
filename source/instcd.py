import re,os,glob
from PIL import Image
p='/home/claude/site/citadels/index.html';s=open(p).read();o='/home/claude/site/art/citadels'
for f in glob.glob('p_citd_*.png'):
    k='d-'+re.sub('[^a-z0-9]+','-',os.path.basename(f)[7:-4].lower());im=Image.open(f).convert('RGB')
    im.resize((330,374),Image.LANCZOS).save(f'{o}/{k}.webp',quality=82,method=6);im.resize((120,136),Image.LANCZOS).save(f'{o}/s-{k}.webp',quality=80,method=6)
i=s.index('const dPic=(n,h)=>{');j=s.index('\n',i)
s=s[:i]+'''const dPic=(n,h)=>`<svg viewBox="0 ${h?-6:0} 64 ${h?66:58}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><image href="../art/citadels/${h?"":"s-"}d-${n.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.webp?v=1" x="0" y="${h?-10:-8.5}" width="64" height="72.6" preserveAspectRatio="none"/></svg>`;'''+s[j:]
# the old drawn buildings are no longer used
a=s.find('const DPIC=');print('DPIC at',a,s[a-200:a+100] if a>0 else '')
open(p,'w').write(s)
