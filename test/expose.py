import re,sys,os
gs="airlandsea avalon azul camelup carcassonne cartographers cascadiajr chameleon chickens cockroachpoker coup deception decrypto dragomino fakeartist firstorchard flip7 forbiddenisland gofish hanabi hootowl huesandcues justone kingdomino kingoftokyo lostcities loveletter memory monikers oldmaid outfoxed patchwork pointsalad poorlyexplained quacks qwixx sagrada sevenwonders skull skyteam snailrace snakes spotmatch spyfall squirrel stacking telestrations thecrew thegame themind tickettoride toppcake tworooms wavelength werewords wise witsandwagers woozle".split()
import collections;C=collections.Counter();done=[]
for d in gs:
    p=d+'/index.html';s=open(p).read()
    if 'window.__gnq' in s: continue
    m=re.search(r'(?:const|let|var)\s+SFX\s*=\s*\{',s)
    i=m.end()-1;dep=0
    for j in range(i,len(s)):
        if s[j]=='{':dep+=1
        elif s[j]=='}':
            dep-=1
            if dep==0:break
    k=s.index('\n',j)
    t=re.search(r'function tone\([^{]*\)\s*\{\s*if\s*\((.*?)\)\s*return',s) or re.search(r'const tone\s*=\s*\([^{]*\)\s*=>\s*\{\s*if\s*\((.*?)\)\s*return',s)
    if not t: print('NO GUARD',d,s[m.start()-700:m.start()][:200]);continue
    g=t[1];C[g]+=1
    # must be at a statement boundary at line end
    seg=s[j+1:k]
    s=s[:k+1]+'try{window.SFX=SFX;window.__gnq=()=>!!('+g+')}catch(e){} /* lets gnfx.js give these sounds richer versions */\n'+s[k+1:]
    if len(seg)>2: print(d,'rest:',seg[:60].replace('\n',' '),'...',seg[-30:],'| next:',s[k+1:][s[k+1:].index('\n')+1:][:40])
    open(p,'w').write(s);done.append(d)
print(C,len(done))
