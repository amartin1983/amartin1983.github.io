from PIL import Image
import os,re,json,subprocess
o='/home/claude/site/art/citadels';os.makedirs(o,exist_ok=True)
K=json.loads(subprocess.check_output(['node','-p','JSON.stringify(Object.keys(require("./cit.js")))']))
for i in K:
    im=Image.open(f'p_cit_{i}.png').convert('RGB')
    im.resize((450,510),Image.LANCZOS).save(f'{o}/{i}.webp',quality=83,method=6)
    w,h=im.size;k=w/300
    im.crop((int(66*k),int(46*k),int(234*k),int(214*k))).resize((132,132),Image.LANCZOS).save(f'{o}/s-{i}.webp',quality=82,method=6)
p='/home/claude/site/citadels/index.html';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
i=s.index('/* people: [clothes, trim');j=s.index('OV.defs(Object.keys(CHA)',i)
s=s[:i]+'/* painted characters (Jan 1, 2027): our own drawings, art/citadels. s- = head only */\nconst CHA='+json.dumps(K)+';\n'+s[j:]
r('OV.defs(Object.keys(CHA).map(c=>`<symbol id="o-ch_${c}" viewBox="8 -2 48 58">${chBody(c)}</symbol><symbol id="o-cp_${c}" viewBox="0 -2 64 84">${chBody(c)}</symbol>`)','OV.defs(CHA.map(c=>`<symbol id="o-ch_${c}" viewBox="0 0 48 48"><image href="../art/citadels/s-${c}.webp?v=1" width="48" height="48" style="clip-path:circle(50%)"/></symbol>`)')
i=s.index('const chPic=c=>{');j=s.index('/* buildings:',i)
s=s[:i]+'const chPic=(c,m)=>m?`<img class="chI" src="../art/citadels/s-${c}.webp?v=1" alt="" draggable="false">`:`<img class="chI big" src="../art/citadels/${c}.webp?v=1" alt="" draggable="false">`;\n'+s[j:]
r('<span class="e">${chPic(c)}</span>','<span class="e">${chPic(c,1)}</span>')
r('<span class="dhp">${chPic(c.dataset.ch)}</span>','<span class="dhp">${chPic(c.dataset.ch,1)}</span>')
css='''
/* Jan 1, 2027: painted characters */
.chI{display:block;width:100%;object-fit:cover;object-position:50% 50%}.rk .e .chI{height:54px}.chc{display:flex!important;flex-direction:column;align-items:stretch;justify-content:flex-start}.chc .e{height:var(--chh,136px)!important}.chc .e .chI{height:100%;object-position:50% 40%}#gnWd.ph .chc{--chh:84px}.dhp .chI{width:100%;height:100%;border-radius:inherit}
@media(min-width:700px){.chc{--chh:150px}}@media(min-width:700px) and (max-height:620px){.chc{--chh:112px}}@media(max-width:520px) and (orientation:portrait){.chars{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px}.chc{--chh:128px}.chc h4{font-size:15px;margin:5px 7px 1px}.chc p{font-size:11.5px;margin:0 7px}.rk .e .chI{height:44px}}
'''
j=s.rindex('</style>',0,s.index('const CHA='))
s=s[:j]+css+s[j:]
open(p,'w',encoding='utf8').write(s)
