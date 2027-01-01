import re,os,glob
from PIL import Image
p='/home/claude/site/deception/index.html';s=open(p).read();o='/home/claude/site/art/deception';os.makedirs(o,exist_ok=True)
sl=lambda n:re.sub('[^a-z0-9]+','-',n.lower())
for mod in('dc1','dc2'):
    for f in glob.glob(f'p_{mod}_*.png'):
        n=os.path.basename(f)[len(mod)+3:-4].replace('_',' ')
        im=Image.open(f).convert('RGB').crop((20,44,580,604));k=('c' if n[0]=='c' else 'm')+'-'+sl(n[1:])
        if n[0]=='f' and os.path.exists(f'p_dc2_m{n[1:].replace(" ","_")}.png'):continue
        im.resize((240,240),Image.LANCZOS).save(f'{o}/{k}.webp',quality=80,method=6);im.resize((64,64),Image.LANCZOS).save(f'{o}/s-{k}.webp',quality=78,method=6)
for f in glob.glob('p_dcr_*.png'):
    Image.open(f).convert('RGB').resize((450,510),Image.LANCZOS).save(f'{o}/r-{os.path.basename(f)[6:-4]}.webp',quality=84,method=6)
def r(a,b):
    global s
    assert a in s,a; s=s.replace(a,b)
r('''.hc .key{''','''.hc img,.kk img{display:block;object-fit:cover;pointer-events:none;-webkit-touch-callout:none}.hc:not(.pick) u{display:inline-flex;align-items:center;gap:5px;padding:2px 6px 2px 2px;cursor:pointer}.hc:not(.pick) u img{width:22px;height:22px;border-radius:4px}.kk u,.hc.pick button,.bigc u{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;text-align:center}.kk{align-items:flex-start}.kk img{width:min(34vw,17vh,190px);height:auto;aspect-ratio:1;border-radius:8px}.kk u{padding:8px 8px 10px!important;max-width:210px}.hc.pick img,.bigc img{width:100%!important;height:auto!important;aspect-ratio:1;border-radius:7px!important}.bigc{display:grid!important;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}.bigc u{padding:4px 4px 7px!important;font-size:12.5px!important;line-height:1.1!important;cursor:default!important}.rp{display:block;width:min(150px,40vw);height:auto;aspect-ratio:15/17;object-fit:cover;border-radius:12px;border:3px solid rgba(0,0,0,.55);margin:0 auto 6px;pointer-events:none;-webkit-touch-callout:none}@media (max-width:640px){body:not(.tv) .hc:not(.pick):not(.bigc){display:grid;grid-template-columns:repeat(4,1fr);gap:5px}body:not(.tv) .hc:not(.pick):not(.bigc) u{flex-direction:column;justify-content:flex-start;gap:3px;padding:3px 3px 5px;font-size:11px;line-height:1.05;text-align:center}body:not(.tv) .hc:not(.pick):not(.bigc) u img{width:100%;height:auto;aspect-ratio:1;border-radius:5px}}@media (min-width:641px) and (max-height:640px){.hc:not(.pick):not(.bigc) u{gap:3px;padding:1px 5px 1px 1px;font-size:11px}.hc:not(.pick):not(.bigc) u img{width:18px;height:18px}}body.tvbig .hc:not(.pick):not(.bigc) u{font-size:15px;padding-right:9px}body.tvbig .hc:not(.pick):not(.bigc) u img{width:46px;height:46px}.hc .key{''')
r('.hc.pick{display:grid;grid-template-columns:1fr 1fr;gap:7px;grid-auto-flow:row}.hc.pick button{padding:12px 8px;','.hc.pick{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;grid-auto-flow:row}.hc.pick button{padding:5px 4px 8px;font-size:12.5px;line-height:1.1;')
r('const cdH=(g,p,x,t)=>{','''const PI=(x,t,sm)=>`<img src="../art/deception/${sm?"s-":""}${t}-${String(x).toLowerCase().replace(/[^a-z0-9]+/g,"-")}.webp?v=1" alt="" width="${sm?64:240}" height="${sm?64:240}" onerror="this.remove()">`;
/* tap anyone's cards to see them big */
function bigCards(g,p){const P=g.P[p];sheet(`<h3>${esc(P.name)}'s cards</h3><div class="hc bigc">${P.cl.map(x=>`<u class="c">${PI(x,"c")}${esc(x)}</u>`).join("")}${P.me.map(x=>`<u class="m">${PI(x,"m")}${esc(x)}</u>`).join("")}</div>`)}
document.addEventListener("click",e=>{const h=e.target.closest&&e.target.closest(".hc[data-big]");if(!h||MODE==="tv"||!G)return;e.stopPropagation();e.preventDefault();bigCards(G,+h.dataset.big)},true);
const SMQ=matchMedia("(max-width:640px)"),cdH=(g,p,x,t)=>{''')
r('''return`<u class="${t}${k?" key":""}">${esc(x)}</u>`''','''return`<u class="${t}${k?" key":""}">${PI(x,t,MODE==="tv"||!SMQ.matches)}${esc(x)}</u>`''')
r('''<div class="hc">${P.cl.map(x=>cdH''','''<div class="hc" data-big="${p}">${P.cl.map(x=>cdH''')
r('''<div class="ic">${DN.R[r][1]}</div>''','''<img class="rp" src="../art/deception/r-${r}.webp?v=1" alt="" width="450" height="510">''')
r('<u class="c">${esc(g.key.c)}</u><u class="m">${esc(g.key.m)}</u>','<u class="c">${PI(g.key.c,"c")}${esc(g.key.c)}</u><u class="m">${PI(g.key.m,"m")}${esc(g.key.m)}</u>')
for a,t in(('data-kc','c'),('data-km','m'),('data-sc','c'),('data-sm','m')):
    r(a+'="${i}">${esc(x)}</button>',a+'="${i}">${PI(x,"'+t+'")}${esc(x)}</button>')
r('function rowX(g,p){','function rowX(g,p){document.body.classList.toggle("tvbig",MODE==="tv"&&g.n<=8&&innerWidth>=1500);')
open(p,'w').write(s)
