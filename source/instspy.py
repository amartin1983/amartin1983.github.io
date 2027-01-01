from PIL import Image
import os,re,json,subprocess,sys
o='/home/claude/site/art/places';os.makedirs(o,exist_ok=True)
if len(sys.argv)<2:
  for m in('spy','spy2'):
    for k in json.loads(subprocess.check_output(['node','-p',f'JSON.stringify(Object.keys(require("./{m}.js")))'])):
        im=Image.open(f"p_{m}_{k.replace(' ','_')}.png").convert('RGB');n=re.sub(r'[^a-z]+','-',k.lower()).strip('-')
        im.resize((540,396),Image.LANCZOS).save(f'{o}/{n}.webp',quality=82,method=6);im.resize((210,154),Image.LANCZOS).save(f'{o}/s-{n}.webp',quality=78,method=6)
p='/home/claude/site/spyfall/index.html';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r('const PL=i=>SP_LOCS[i];','''const PL=i=>SP_LOCS[i];
/* painted places (Jan 1, 2027): our own drawings, art/places. s- = small */
const plP=(i,big)=>`<img class="plP" src="../art/places/${big?"":"s-"}${PL(i)[1].toLowerCase().replace(/[^a-z]+/g,"-")}.webp?v=1" alt="" draggable="false">`;''')
r('`<div class="ic">${l[0]}</div><b>${esc(l[1])}</b>','`<div class="ic">${plP(g.loc,1)}</div><b>${esc(l[1])}</b>')
r('<i>${PL(i)[0]}</i>${esc(PL(i)[1])}','${plP(i)}<u>${esc(PL(i)[1])}</u>',2)
r('<b>${SP_LOCS[x.l][0]} ${esc(SP_LOCS[x.l][1])}</b>','<b>${plP(x.l)} ${esc(SP_LOCS[x.l][1])}</b>')
css='''
/* Jan 1, 2027: painted places */
.lc{position:relative;overflow:hidden;padding:0!important;justify-content:flex-end!important;min-height:78px;background:#1b222c;color:#fff}.plP{pointer-events:none;-webkit-touch-callout:none;user-select:none}.lc .plP{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}.lc u{position:relative;width:100%;text-decoration:none;padding:12px 3px 4px;background:linear-gradient(transparent,#0b0f16d9 45%);text-shadow:0 1px 2px #000;font:800 12px/1.05 system-ui}.lc.x u{text-decoration:line-through}.lc.x{opacity:.3;filter:grayscale(1)}.lc.hit{z-index:2}.lc.hit u{background:#ffd75a;color:#1b222c;text-shadow:none;padding-top:4px}.lc.wr u{background:#b8322a;text-decoration:line-through}button.lc{font-family:inherit}
.bk .ic .plP{display:block;width:min(100%,360px);aspect-ratio:300/220;object-fit:cover;border-radius:12px;margin:0 auto 8px;box-shadow:0 0 0 3px #fff,0 6px 14px #0007}.hrow .plP{width:52px;height:38px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:4px}
body.gnTL .lc{min-height:84px;font-size:13px}body.gnTL .lc u{font-size:14px}body.gnTL .nb .lc{min-height:70px}body.gnTL .nb .lc u{font-size:12.5px}@media(min-width:900px) and (max-height:620px){.lc{min-height:62px}body.gnTL .lc{min-height:62px}body.gnTL .nb .lc{min-height:50px}}
'''
j=s.index('</style>',s.index('body.gnTL .lc{font-size:13px'))
s=s[:j]+css+s[j:]
open(p,'w',encoding='utf8').write(s)
