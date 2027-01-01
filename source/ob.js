// Deception object kit. Objects are drawn around 0,0 (about 95 either way).
const P=require("./ppl.js");const{S,line,fill,blur,T,el,wrap,sky,glow,dk,lt,mix,INK,hair}=P;const{A_}=require("./spy.js")._h;
const o=(d,c,k={})=>S(d,c,{k:7,l:.4,ink:3,...k}),
B=(x,y,w,h,r=4)=>`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`,
L=(d,w,c)=>line(d,w+6)+line(d,w,c)+T(`translate(-${w*.15} -${w*.15})`,line(d,w*.3,lt(c,.7),.7)),l=(d,w=3,c=INK)=>line(d,w,c),
tx=(s,x,y,z,c=INK,f="Georgia,serif")=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="900" text-anchor="middle" fill="${c}" font-family="${f}">${s}</text>`,
ro=(a,...s)=>T(`rotate(${a})`,...s),at=(x,y,s,...r)=>T(`translate(${x} ${y}) scale(${s})`,...r),ma=(...s)=>s.join("")+T("scale(-1 1)",...s),
sh=(y=78,w=72)=>fill(el(0,y,w,13),"#1a0614",.45,6),
shine=(d,w=6)=>line(d,w,"#ffffff",.7),
rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(""),
ring=(n,r,f,a0=0)=>rep(n,i=>{const a=(a0+i*360/n)*Math.PI/180;return f(Math.cos(a)*r,Math.sin(a)*r,i,a0+i*360/n)}),
pap=(w,h,c,inn="",a=-8)=>ro(a,fill(B(-w/2+6,-h/2+8,w,h),"#1a0614",.4,4),o(B(-w/2,-h/2,w,h,3),c,{k:8,d:.16,l:.3}),inn),
lines=(x,y,w,n,g=12,c="#8a7a6a")=>rep(n,i=>line(`M${x} ${y+i*g}H${x+w*(i%3==2?.7:1)}`,3.500,c)),
star=(x,y,r,c="#f0c030",k={})=>o("M"+rep(10,i=>{const a=(i*36-90)*Math.PI/180,q=i%2?r*.45:r;return`${i?"L":""}${(x+Math.cos(a)*q).toFixed(1)} ${(y+Math.sin(a)*q).toFixed(1)}`})+"Z",c,{k:3,...k}),
heart=(x,y,s,c="#e0303a")=>at(x,y,s,o("M0 30C-44 0 -34 -34 -12 -30C-4 -28 0 -20 0 -16C0 -20 4 -28 12 -30C34 -34 44 0 0 30Z",c)),
drop=(x,y,s,c)=>at(x,y,s,o("M0 -30C16 -6 22 4 22 14C22 28 12 34 0 34C-12 34 -22 28 -22 14C-22 4 -16 -6 0 -30Z",c,{l:.6})+shine("M-10 14q0 8 6 10",4)),
bottle=(c,cap="#8a5a34",lab="")=>sh()+o("M-14 -84H14V-46C14 -32 36 -30 36 -6V68Q36 80 24 80H-24Q-36 80 -36 68V-6C-36 -30 -14 -32 -14 -46Z",c,{l:.6})+shine("M-25 0V58")+o(B(-17,-96,34,18,4),cap)+lab,
jar=(c,lid,lab="")=>sh()+o(B(-46,-58,92,136,16),c,{l:.6})+shine("M-34 -34V50")+o(B(-50,-82,100,28,6),lid)+lab,
can=(c,lab="")=>sh()+o("M-44 -62V62C-44 82 44 82 44 62V-62Z",c)+o(el(0,-62,44,14),"#c8ccd4")+lab,
box=(c,x=-70,y=-40,w=140,h=100,i="")=>sh(y+h+4,w*.55)+o(B(x,y,w,h,8),c,{in:i}),
stick=(c="#a8703a",y0=-60,y1=90,w=14)=>L(`M0 ${y0}V${y1}`,w,c),
bag=(c)=>sh()+o("M-20 -56C-64 -30 -74 40 -56 72C-40 86 40 86 56 72C74 40 64 -30 20 -56Z",c)+o("M-24 -60C-38 -84 -18 -90 -8 -78C0 -92 10 -90 12 -78C26 -90 38 -78 24 -60Z",c)+l("M-24 -58H24",7,"#e0aa3c"),
man=(c,sk="#e0a880")=>o("M-44 90C-44 30 -28 8 0 8C28 8 44 30 44 90Z",c)+o(el(0,-28,30,34),sk),
smoke=(x,y,s=1,c="#e8e4ec")=>at(x,y,s,o("M-40 20C-66 18 -62 -16 -38 -14C-40 -44 2 -50 8 -26C32 -44 62 -20 46 0C64 14 46 32 26 24C10 36 -18 34 -40 20Z",c,{d:.25})),
boom=(s=1,a="#f07a1a",b="#ffe05a")=>at(0,0,s,o("M"+rep(20,i=>{const A=i*18*Math.PI/180,q=i%2?54:88+(i%4)*4;return`${i?"L":""}${(Math.cos(A)*q).toFixed(0)} ${(Math.sin(A)*q).toFixed(0)}`})+"Z",a),o("M"+rep(16,i=>{const A=(i*22.5+8)*Math.PI/180,q=i%2?28:52;return`${i?"L":""}${(Math.cos(A)*q).toFixed(0)} ${(Math.sin(A)*q).toFixed(0)}`})+"Z",b)),
fire=(x,y,s)=>at(x,y,s,o("M0 50C-46 50 -52 8 -28 -14C-26 2 -18 4 -14 0C-22 -28 0 -44 8 -64C12 -40 46 -22 42 14C40 40 24 50 0 50Z","#f0641a",{l:.5})+o("M0 48C-22 46 -24 22 -10 8C-8 20 2 16 2 -4C20 8 26 42 0 48Z","#ffd84a",{ink:0})),
an=(k,s=.62,x=0,y=0,r=0)=>T(`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-150 -150)`,A_(k)),
hand=(c="#e8b48c")=>o("M-34 88L-38 30C-60 12 -74 -10 -64 -20C-52 -24 -42 -8 -34 0L-38 -58C-38 -72 -20 -74 -18 -60L-12 -14L-10 -72C-8 -86 10 -86 12 -72L12 -14L22 -62C26 -74 42 -70 40 -58L34 -6L48 -34C56 -44 70 -36 64 -24L44 40L36 88Z",c);
// tool held slanting: handle plus a head drawn at the top
const tool=(head,c="#a8703a",a=32,y0=-40,y1=92,w=15)=>ro(a,stick(c,y0,y1,w),T("translate(0 -56)",head));
const W={};let sd=900;
const PAL={c:[["#f0d8b8","#c87a5a"],["#f4dcc0","#b8605a"],["#ecd0b0","#a86a4a"]],m:[["#cfe0f0","#4a78b0"],["#c8d8f0","#5a68b0"],["#d0e8ec","#3a88a0"]],f:[["#fff0b8","#f09a5a"],["#d8f4e0","#3ab09a"],["#ffe0ec","#c86ab8"]]};
let n=0;const mk=k=>(name,s)=>{const q=PAL[k][n++%3];W[k+name]=()=>{const ink=s();return wrap(sky(q[0],q[1])+glow(150,150,190,"#fffbe8",.85)+T("translate(150 172) scale(1.220)",ink),++sd)}};
module.exports={...P,o,B,L,l,tx,ro,at,ma,sh,shine,rep,ring,pap,lines,star,heart,drop,bottle,jar,can,box,stick,bag,man,smoke,boom,fire,an,hand,tool,W,mk,A_};
