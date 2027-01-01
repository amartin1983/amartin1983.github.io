from PIL import Image
import os
o='/home/claude/site/art/cockroach';os.makedirs(o,exist_ok=True)
for k,i in enumerate("cockroach bat fly toad rat scorpion spider stinkbug".split()):
    Image.open(f'p_crit_{i}.png').resize((400,400),Image.LANCZOS).save(f'{o}/c{k}.webp',quality=84,method=6)
p='/home/claude/site/cockroachpoker/index.html';s=open(p,encoding='utf8').read()
a='OV.defs(C.map((c,i)=>OV.sym("cr"+i,c,null,K,1.7)).join("")'
assert s.count(a)==1
i=s.index('const C=[\n');j=s.index('];\n'+a,i)
s=s[:i]+'/* painted critters (Jan 1, 2027): our own drawings, art/cockroach */\nconst C=[0,1,2,3,4,5,6,7].map(i=>`<image href="../art/cockroach/c${i}.webp?v=1" width="40" height="40"/>`);\n'+s[j+3:]
open(p,'w',encoding='utf8').write(s)
s=open(p,encoding='utf8').read()
css='''
/* Jan 1, 2027: painted critters fill the card, name on a band */
.bg0{background:radial-gradient(circle at 50% 42%,#fffdf0 20%,color-mix(in srgb,var(--k) 42%,#f4e4b8))!important;overflow:visible;justify-content:flex-end!important}.bg0 i{position:absolute;left:0;right:0;top:0;bottom:17%;display:flex;align-items:center;justify-content:center}.bg0 i .ovi{width:100%!important;height:100%!important;margin:0!important;filter:drop-shadow(0 2px 1px #0005)}.bg0 b{position:absolute;left:0;right:0;bottom:0;max-width:none!important;margin:0!important;border-radius:0 0 6px 6px!important;padding:3px 1px 2px!important}.bg0.lg{width:112px!important;height:146px!important}.bg0.lg b{max-width:none!important;font-size:16px!important;padding:4px 2px!important}
.hd1 .bg0:not(.lg){width:78px!important;height:98px!important}.hd1 .bg0:not(.lg) b{font-size:12.5px!important}.ovFly .bg0{width:100%!important;height:100%!important}.cl2 i .ovi{width:48px;height:48px}.crQ .ovi{width:56px!important;height:56px!important}
@media(max-width:520px){.hd1{display:grid;grid-template-columns:repeat(4,1fr);gap:11px 9px}.hd1 button{display:block}.hd1 .bg0:not(.lg){width:100%!important;height:auto!important;aspect-ratio:78/98}body.ovUp #opps .bg0 i{bottom:0}}
'''
j=s.index('</style>',s.index('.fu0 .bg0{width:46px'))
s=s[:j]+css+s[j:]
open(p,'w',encoding='utf8').write(s)
