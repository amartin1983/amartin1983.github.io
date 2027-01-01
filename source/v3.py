import sys
from PIL import Image
t,g=sys.argv[1],sys.argv[2];I=[Image.open(f'/home/claude/ba/{g}-{n}-{t}.png') for n in sys.argv[3:]]
I=[i.resize((i.width*900//i.height,900)) for i in I];W=Image.new('RGB',(sum(i.width for i in I)+20,900));x=0
for i in I:W.paste(i,(x,0));x+=i.width+10
W.save('/tmp/v1.png')
