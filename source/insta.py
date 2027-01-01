from PIL import Image,ImageDraw
import os,json,subprocess
o='/home/claude/site/art/animals';os.makedirs(o,exist_ok=True)
K=json.loads(subprocess.check_output(['node','-p','JSON.stringify(Object.keys(require("./ani.js")))']))
for i in []:
    im=Image.open(f'p_ani_{i}.png').convert('RGBA').resize((440,440),Image.LANCZOS)
    if i in('Dolphin','Whale','Woodpecker'):   # soft round corners where the picture runs to the edge
        m=Image.new('L',(880,880),0);ImageDraw.Draw(m).rounded_rectangle((8,8,872,872),110,fill=255);m=m.resize((440,440),Image.LANCZOS)
        from PIL import ImageChops;im.putalpha(ImageChops.multiply(im.getchannel('A'),m))
    im.save(f'{o}/{i.lower()}.webp',quality=84,method=6)
p='/home/claude/site/barnyard/index.html';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r('<div class="secret"><div class="em">${a[1]}</div>','<div class="secret"><div class="em">${anP(a)}</div>')
r('<div class="em">${g.a[1]}</div>','<div class="em">${anP(g.a)}</div>')
r('`<span>${a[1]} ${esc(a[0])}</span>`','`<span>${anP(a)} ${esc(a[0])}</span>`')
r('const TIER={','/* painted animals (Jan 1, 2027): our own drawings, art/animals */\nconst anP=a=>`<img class="anP" src="../art/animals/${a[0].toLowerCase()}.webp?v=1" alt="${a[1]}" draggable="false">`;\nconst TIER={')
j=s.index('</style>',s.index('.secret .em{'))
s=s[:j]+'''
/* Jan 1, 2027 */
.anP{display:block;width:100%;height:100%;object-fit:contain}.secret .em{width:min(74vw,290px,44vh);height:min(74vw,290px,44vh);margin:0 auto 4px;line-height:0;filter:drop-shadow(0 8px 8px #0004)}.pair .em{width:76px;height:76px;flex:none;line-height:0}.chips .anP{width:44px;height:44px;display:inline-block;vertical-align:middle;margin-right:4px}body.wide .pair .em{width:clamp(64px,15vh,130px);height:clamp(64px,15vh,130px)}
'''+s[j:]
open(p,'w',encoding='utf8').write(s)
p2='/home/claude/site/barnyard/show.js';s=open(p2,encoding='utf8').read()
r('<i>${esc(p.e)}</i><b>${esc(p.a)}</b>','<i>${anP([p.a,p.e])}</i><b>${esc(p.a)}</b>')
r('<b>${esc(p.e)} ${esc(p.a)}</b>','<i style="width:64px;height:64px">${anP([p.a,p.e])}</i><b>${esc(p.a)}</b>')
r('(a?`<i>${a[1]}</i><b>','(a?`<i class="pc">${anP(a)}</i><b>')
r('<span style="font-size:28px;line-height:1">${a?a[1]:"⚖️"}</span>','<span style="width:44px;height:44px;font-size:28px;line-height:1">${a?anP(a):"⚖️"}</span>')
r('#sh .alt{position:absolute;right:76px','#sh .alt{position:absolute;right:136px')
r('#sh .prs b{display:block','#sh .prs i{width:clamp(70px,19vh,210px);height:clamp(70px,19vh,210px);margin:0 auto;line-height:0!important}#sh .ani i.pc{width:min(80vw,42vh);height:min(80vw,42vh);line-height:0}#sh .prs b{display:block')
open(p2,'w',encoding='utf8').write(s)
s=open(p,encoding='utf8').read();r('show.js?v=2','show.js?v=3');r('min(74vw,290px,44vh);height:min(74vw,290px,44vh)','min(66vw,256px,40vh);height:min(66vw,256px,40vh)');open(p,'w',encoding='utf8').write(s)
