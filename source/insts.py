from PIL import Image
import os,json,subprocess
o='/home/claude/site/art/sushigo';os.makedirs(o,exist_ok=True)
K=json.loads(subprocess.check_output(['node','-p','JSON.stringify(Object.keys(require("./sushi.js")))']))
for i in K:Image.open(f'p_sushi_{i}.png').resize((360,312),Image.LANCZOS).save(f'{o}/{i}.webp',quality=84,method=6)
p='/home/claude/site/sushigo/index.html';s=open(p,encoding='utf8').read()
i=s.index('const face=(x,y,s,mood)=>');j=s.index('function cardH(c,cls,attr)',i)
s=s[:i]+'''/* painted food (Jan 1, 2027): our own drawings, art/sushigo */
const sgI=(n,x,y,w)=>`<image href="../art/sushigo/${n}.webp?v=1" x="${x}" y="${y}" width="${w}" height="${w*.8667}"/>`;
function chr(c){const t=c.t,v=c.v;
 if(t==="nigiri")return sgI(v||"egg",0,6,60);
 if(t==="maki")return sgI("maki"+(v||1),0,6,60);
 if(t==="uramaki")return sgI("uramaki"+Math.min(5,Math.max(3,v||3)),0,6,60)+(v?`<circle cx="52" cy="14" r="7" fill="#1d5560" stroke="#fff" stroke-width="1.5"/><text x="52" y="18" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="11" fill="#fff">${v}</text>`:"");
 if(t==="onigiri")return sgI("onigiri_"+(v||"triangle"),0,6,60);
 if(t==="fruit")return[...(v||"WP")].map((f,k)=>sgI("fruit"+f,k*25-1,k?16:8,37)).join("");
 return sgI(t,0,6,60)}

'''+s[j:]
open(p,'w',encoding='utf8').write(s)
