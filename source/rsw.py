# like rsn but the contact sheet shows only the wide window (y 70-327)
import sys,re
s=open('rsn.py').read().replace('I.append(im.resize((w*6//10,h*6//10),Image.LANCZOS))','I.append(im.crop((0,60,600,660)).resize((200,200),Image.LANCZOS))').replace('w,h=w*6//10,h*6//10','w,h=200,200').replace('len(I),14','len(I),13')
exec(s)
