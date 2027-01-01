import re,os,json,subprocess
from PIL import Image
p='/home/claude/site/snakeoil/index.html';s=open(p).read()
i=s.index('const C=[[')+8;d=0
for j in range(i,len(s)):
    d+=(s[j]=='[')-(s[j]==']')
    if d==0:break
j+=1
C=[c[0] for c in json.loads(subprocess.check_output(['node','-e','process.stdout.write(JSON.stringify(eval('+json.dumps(s[i:j])+').slice(0,84)))']))]
import glob
names={os.path.basename(f)[8:-4]:f for f in glob.glob('/home/claude/ll/p_snake_*.png')}
o='/home/claude/site/art/snakeoil';os.makedirs(o,exist_ok=True)
for k,n in enumerate(C):
    f=names.get(n) or names.get(n.replace(' ','_')) ;assert f,n
    im=Image.open(f).convert('RGB');im.resize((450,510),Image.LANCZOS).save(f'{o}/c{k}.webp',quality=84,method=6);im.resize((120,136),Image.LANCZOS).save(f'{o}/s-c{k}.webp',quality=80,method=6)
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a; s=s.replace(a,b)
r('''.cust{display:flex;align-items:center;gap:12px;background:#fff6e0;color:#3a2408;border:3px solid #3a2408;border-radius:16px;padding:10px 14px;max-width:440px;''','''.cust{display:flex;align-items:center;gap:14px;background:#fff6e0;color:#3a2408;border:3px solid #3a2408;border-radius:16px;padding:10px 14px 10px 10px;max-width:440px;''')
r('.cust .e{font-size:40px}','''.cust img{width:clamp(104px,17vh,190px);height:auto;aspect-ratio:15/17;object-fit:cover;border-radius:10px;border:2px solid #3a2408;flex:none;display:block;background:#d8c49a}.ci{width:22px;height:25px;object-fit:cover;border-radius:4px;border:1px solid rgba(58,36,8,.7);vertical-align:-6px;margin-right:2px}.custs{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.custs div{text-align:center;font:700 12px/1.2 system-ui}.custs img{width:100%;height:auto;aspect-ratio:15/17;object-fit:cover;border-radius:10px;border:2px solid #3a2408;display:block;margin-bottom:3px;background:#d8c49a}@media (max-height:600px){.cust img{width:84px}}''')
r('''<span class="e">${CE[x[0]]||"🧑"}</span>''','''<img src="../art/snakeoil/c${c}.webp?v=1" alt="" width="450" height="510">''')
r('''<div style="display:flex;flex-wrap:wrap;gap:5px">${SO.C.map(c=>`<span class="chipsel">${CE[c[0]]||""} ${esc(c[0])}</span>`).join("")}</div>''','''<div class="custs">${SO.C.map((c,i)=>`<div><img loading="lazy" src="../art/snakeoil/s-c${i}.webp?v=1" alt="" width="120" height="136">${esc(c[0])}</div>`).join("")}</div>''')
# small pictures wherever a sold customer was an emoji
r('P.won.map(c=>CE[SO.C[c][0]]||"🧑").join("")','P.won.map(CI).join("")')
s=re.sub(r'\nconst CE=\{[^\n]*\};','',s,count=1)
r('function custHTML(c)','function CI(c){return`<img class="ci" src="../art/snakeoil/s-c${c}.webp?v=1" alt="${esc(SO.C[c][0])}" title="${esc(SO.C[c][0])}">`}\nfunction custHTML(c)')
open(p,'w').write(s)
