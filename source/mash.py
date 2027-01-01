import sys;from PIL import Image
I=sys.argv[1].split(",");c=int(sys.argv[2]) if len(sys.argv)>2 else 3;w=1700//c;h=int(w*.65);W=Image.new("RGB",(c*w,-(-len(I)//c)*h),"#222")
for i,a in enumerate(I):W.paste(Image.open(f"w_mas_n-{a}.png").convert("RGB").resize((w-5,h-5),Image.LANCZOS),(i%c*w,i//c*h))
W.save("/tmp/mas.png")
