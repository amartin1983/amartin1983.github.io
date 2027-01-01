from PIL import Image
import os
o='/home/claude/site/art/loveletter';os.makedirs(o,exist_ok=True)
for i in list(range(10))+['b']:
    im=Image.open(f'/home/claude/ll/p{i}.png').convert('RGB')
    im.resize((540,612),Image.LANCZOS).save(f'{o}/p{i}.webp',quality=84,method=6)
    im.crop((90,110,630,722)).resize((120,136),Image.LANCZOS).save(f'{o}/s{i}.webp',quality=82,method=6)
p='/home/claude/site/loveletter/index.html';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
i=s.index('ppl("ll0",');j=s.index('.join("")+\nOV.sym("llh"',i);k=s.rfind('\n',0,i);assert s[k-1]=='[',s[k-20:k];s=s[:k-1]+s[j+len('.join("")+\n'):]
i=s.index('+\n`<symbol id="o-llb"');j=s.index('</symbol>`);',i);s=s[:i]+');'+s[j+len('</symbol>`);'):]
r('const llP=v=>`<svg class="llP" viewBox="0 0 60 60"><use href="#o-ll${v}"/></svg>`;','''/* painted portraits (Jan 1, 2027): our own drawings, art/loveletter. p = card, s = small */
const llP=(v,k)=>`<img class="llP" src="../art/loveletter/${k||"p"}${v}.webp?v=1" alt="" draggable="false">`;
setTimeout(()=>{for(let i=0;i<10;i++){const a=new Image();a.src=`../art/loveletter/p${i}.webp?v=1`}},900);''')
r('title="${C[v][0]}">${llP(v)}','title="${C[v][0]}">${llP(v,"s")}')
r('<small><svg class="llD" viewBox="0 0 60 84"><use href="#o-llb"/></svg>','<small><img class="llD" src="../art/loveletter/sb.webp?v=1" alt="">')
r('.llK .llP{width:min(112px,88%);height:auto;aspect-ratio:1;display:block;margin:0 auto}','.llK .llP{width:100%;height:auto;display:block;margin:0}')
r('.ref .ovi:empty{display:none}','''.ref .ovi:empty{display:none}
/* Jan 1, 2027: portraits fill the card, gold trim, name on a ribbon */
.llP{width:60px;height:auto;border-radius:8px;box-shadow:0 0 0 2px #d9a441;display:block;margin:4px auto}.llK .llP,.llM .llP{box-shadow:none;border-radius:0;margin:0}
.llK{width:160px;background:#fbf1dc!important;box-shadow:0 0 0 2px #d9a441,0 12px 20px #0008!important;padding:7px 7px 10px!important;overflow:visible!important}.llK.sel{box-shadow:0 0 0 4px #ffd84a,0 16px 24px #000a!important}
.llK .em{margin:0!important;background:#2a1020;border-radius:10px;overflow:hidden;box-shadow:0 0 0 2px #d9a441}
.llK .v{left:-6px!important;top:-6px!important;min-width:0;width:38px;height:38px;border:0;background:radial-gradient(circle at 35% 30%,#ffeeb0,#d9a034 60%,#9a6414);color:#4a1420!important;font:400 25px/38px Caprasimo,Georgia,serif!important;box-shadow:0 0 0 2.5px #fbf1dc,0 3px 6px #0008}
.llK .n{position:relative;margin:-15px 8px 0;padding:3px 4px 4px;background:var(--c);color:#fff6e0!important;border-radius:7px;box-shadow:0 0 0 2px #d9a441,0 3px 6px #0005}.llK .tx{margin-top:8px}
.llM{overflow:hidden;background:#2a1020!important;box-shadow:0 0 0 2px #d9a441,0 2px 5px #0008!important}.llM .llP{left:0;right:0;top:0;bottom:0;width:100%;height:100%;object-fit:cover}.llM b{left:0;top:0;padding:0 4px 1px;border-radius:0 0 7px 0;background:#3a1020d0;color:#ffe9a8}
.llD{display:inline-block;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px #d9a441}''')
r('"#5a6478","#8a5a2c","#3f7f9a","#7a4a9a","#3f9a6a","#c86a1f","#6a5a3a","#b8860f","#b03a7a","#d8304e"','"#3a3566","#2f4a8c","#4a2f6a","#1f5a4a","#3c6498","#a8323f","#5a2038","#a31d34","#6a2f86","#c0407a"')
open(p,'w',encoding='utf8').write(s)
