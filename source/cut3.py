from PIL import Image
i=Image.open('/home/claude/ll/sheet.png');print(i.size);R=210;n=i.height//R;k=0;st=5
for a in range(0,n,st):i.crop((0,a*R,i.width,min(n,a+st)*R)).save(f'/tmp/v{k}.png');k+=1
