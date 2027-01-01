from PIL import Image
import os,re
o='/home/claude/site/art/coup';os.makedirs(o,exist_ok=True)
for i in "duke assassin captain ambassador inquisitor contessa back".split():
    im=Image.open(f'/home/claude/ll/p_coup_{i}.png').convert('RGB')
    im.resize((480,544),Image.LANCZOS).save(f'{o}/{i}.webp',quality=84,method=6)
    (im if i=="back" else im.crop((240,200,960,1016))).resize((150,170),Image.LANCZOS).save(f'{o}/s-{i}.webp',quality=82,method=6)
p='/home/claude/site/coup/index.html';s=open(p,encoding='utf8').read()
a='const coI=k=>`<svg class="coP" viewBox="0 0 60 60"><use href="#o-co_${k}"/></svg>`,coB=\'<svg viewBox="0 0 60 84"><use href="#o-cob"/></svg>\';'
assert s.count(a)==1
s=s.replace(a,'''/* painted portraits (Jan 1, 2027): our own drawings, art/coup. s- = small */
const coI=(k,big)=>`<img class="coP${big?" big":""}" src="../art/coup/${big?"":"s-"}${k}.webp?v=1" alt="" draggable="false">`,coB='<img class="coBk" src="../art/coup/s-back.webp?v=1" alt="">';
setTimeout(()=>{for(const k in CH){const a=new Image();a.src=`../art/coup/${k}.webp?v=1`}},900);''')
a='<div class="ci">${coI(k)}</div><b>${C.n}</b>';assert s.count(a)==1;s=s.replace(a,'<div class="ci">${coI(k,1)}</div><b>${C.n}</b>')
a='<style>.ci,.claimbox .ci{line-height:0!important}';assert s.count(a)==1
j=s.index('</style>',s.index(a))
s=s[:j]+'''
/* Jan 1, 2027: painted cards */
.coP{overflow:hidden!important;width:1.5em;height:1.7em;object-fit:cover;border-radius:5px;box-shadow:0 0 0 1.5px #d9a441}
.card{background:#fbf1dc!important;border:0!important;padding:7px 7px 11px!important;box-shadow:0 0 0 2px #d9a441,0 9px 18px #0009!important;color:#3a1c1a!important}.card .coP{width:100%;height:auto;margin:0;border-radius:9px;box-shadow:0 0 0 2px #d9a441}
.card b{position:relative;margin:-15px 7px 0;background:var(--c);color:#fff6e0;border-radius:7px;padding:4px 2px;box-shadow:0 0 0 2px #d9a441,0 3px 6px #0005}.card small{margin-top:8px!important;opacity:1!important}
.claimbox .coP{width:72px;height:82px;border:0;background:none;border-radius:10px;box-shadow:0 0 0 2px #d9a441}
.cb .coBk,.cb.up .coP{width:100%!important;height:100%!important;object-fit:cover;border-radius:7px;display:block;box-shadow:0 0 0 1.5px #d9a441}.cb:not(.up) .coBk{filter:drop-shadow(0 3px 3px #0008)}
'''+s[j:]
# the old drawings go
i=s.index('ppl("co_duke"');k=s.rfind('\n',0,i);print(repr(s[k-60:k]));j=s.index('const coI=',i);print(repr(s[j-700:j][-700:]))
open(p,'w',encoding='utf8').write(s)
s=open(p,encoding='utf8').read();i=s.rfind('OV.defs([',0,s.index('ppl("co_duke"'));j=s.index('</symbol>`);\n',i)+13;s=s[:i]+s[j:]
s=s.replace('.claimbox .coP{width:72px;height:82px','.ab .coP{width:50px!important;height:56px!important;border-radius:9px!important;box-shadow:0 0 0 2px #d9a441!important}.claimbox .coP{width:72px;height:82px')
print('left',s.count('o-co_'),s.count('o-cob'));open(p,'w',encoding='utf8').write(s)
