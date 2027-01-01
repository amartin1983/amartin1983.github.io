import re,os,glob
from PIL import Image
p='/home/claude/site/splendor/index.html';s=open(p).read();o='/home/claude/site/art/splendor';os.makedirs(o,exist_ok=True)
for f in glob.glob('p_spl_*.png'):
    im=Image.open(f).convert('RGB');k=os.path.basename(f)[6:-4]
    if k[0]=='n':im=im.crop((84,110,516,680)) # 300x340 @2
    im.resize((330,374) if k[0]!='n' else (240,317),Image.LANCZOS).save(f'{o}/{k}.webp',quality=82,method=6)
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('<g stroke="${SPX}" stroke-width="1.100" stroke-linejoin="round" stroke-linecap="round">${SPS[C.l][ci%3](c)}</g><path d="M0 0h63v19.500H0z" fill="#fffaf0" opacity=".82"/>','<image href="../art/splendor/l${C.l}-${ci%3}${c}.webp?v=1" x="0" y="17" width="63" height="71.400" preserveAspectRatio="none"/><path d="M0 0h63v19.500H0z" fill="#fff6e4"/>')
i=s.index('<path d="M17 0h45v62H17z" fill="${["#3a5a4a"');j=s.index('<path d="M0 0h17v62H0z" fill="#f6e7c2"/>',i)
s=s[:i]+'<image href="../art/splendor/n${i%10}.webp?v=1" x="16" y="0" width="47" height="62" preserveAspectRatio="xMidYMid slice"/>'+s[j:]
open(p,'w').write(s)
