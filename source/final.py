from PIL import Image,ImageDraw,ImageFont
import os
B='/home/claude/ba/';O='/home/claude/ba/out/';os.makedirs(O,exist_ok=True)
F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
L=[("loveletter","p","Love Letter"),("coup","p","Coup"),("avalon","p","Avalon"),("cockroachpoker","p","Cockroach Poker"),("hanamikoji","p","Hanamikoji"),("kingoftokyo","p","King of Tokyo"),("citadels","p","Citadels"),("lostcities","tv","Lost Cities"),("sushigo","p","Sushi Go Party"),("barnyard","p","Barnyard Pairs"),("barnyard","tv","Barnyard Pairs (TV)"),("spyfall","p","Spyfall"),("spyfall","tv","Spyfall (TV)"),("dreamtales","p","Dream Tales")]
P={}
for g,n,t in L:
    a,b=[Image.open(f'{B}{g}-{n}-{k}.png').convert('RGB') for k in('before','after')]
    wide=a.width>a.height;w=1000 if wide else 600
    a,b=[x.resize((w,round(x.height*w/x.width)),Image.LANCZOS) for x in(a,b)]
    if wide:
        W=Image.new('RGB',(w+40,90+(a.height+60)*2),'#16121c');ps=[(20,80+46),(20,80+46+a.height+60)]
    else:
        W=Image.new('RGB',(w*2+60,140+a.height),'#16121c');ps=[(20,126),(w+40,126)]
    d=ImageDraw.Draw(W);d.text((W.width//2,42),t,font=F(40),fill='#f4d47a',anchor='mm')
    for x,(px,py),k,c in((a,ps[0],'BEFORE','#b8b0c0'),(b,ps[1],'AFTER','#8ae89a')):
        W.paste(x,(px,py));d.text((px+4,py-24),k,font=F(26),fill=c,anchor='lm')
    f=f"{O}{t.replace(' (TV)',' on TV')}.jpg";W.save(f,quality=86);P.setdefault('wide' if wide else 'tall',[]).append(W);print(f,W.size)
T=P['tall'];k=3
for s in range(0,len(T),4):
    q=T[s:s+4];h=max(i.height for i in q);M=Image.new('RGB',(q[0].width*2,h*((len(q)+1)//2)),'#16121c')
    for i,x in enumerate(q):M.paste(x,(i%2*x.width,i//2*h))
    M.resize((M.width//2,M.height//2)).save(f'/tmp/m{s//4}.png')
