const K=require("./bld.js");const{S,line,fill,blur,T,el,wrap,sky,glow,dk,lt,mix,INK,rnd,B,rep,o,l,L,man,cloud}=K;
const fs=require("fs");const defs=i=>{const s=wrap("",i);return s.slice(s.indexOf("<defs>"),s.indexOf("</defs>")+7)};
const C={B:["#2f7fe0","#f4d060"],G:["#2fa55c","#f4d060"],R:["#dc4632","#f4d060"],Y:["#f2bf28","#c8402e"],P:["#9650c0","#f4d060"],K:["#3c3a46","#b8b0c8"],W:["#f4f0e6","#3a6ac8"]};
const A="#2c1626",ic={ic:A};
// camel in 820x580 units, feet on the bottom, facing right
const camel=([c,t])=>{const d=mix(c,"#2a0f33",.28),crazy=c=="#3c3a46"||c=="#f4f0e6";
 const leg=(x,q,cc)=>o(`M${x} 330C${x-6} 400 ${x+6} 440 ${x} 540H${x+62}C${x+66} 450 ${x+78} 400 ${x+80} 330Z`,cc,{k:26,ink:12})+o(`M${x-6} 530H${x+70}V566H${x-6}Z`,dk(c,.55),{k:8,ink:12});
 return line("M84 320C30 330 20 380 34 430",26)+line("M84 320C30 330 20 380 34 430",12,c)+o("M20 420L48 420L44 476L14 470Z",dk(c,.5),{k:5,ink:9})
 +leg(168,0,d)+leg(492,0,d)+leg(100,0,c)+leg(548,0,c)
 +o("M78 350C56 250 110 200 186 220C210 90 350 60 420 190C470 200 520 210 546 260C572 250 580 200 584 140C588 70 640 44 700 62L786 96C806 120 790 160 752 166L700 170C694 260 660 350 560 392C460 430 200 430 120 400C96 390 82 372 78 350Z",c,{k:44,l:.55,ink:13})
 +o("M206 214C230 110 340 84 404 184L424 372C360 400 250 400 190 374Z",t,{k:26,ink:10,in:fill("M180 320H440V352H180Z",dk(t,.25))+line("M180 318H440M180 354H440",8,A)+rep(5,i=>fill(`M${212+i*44} 322l14 15l-14 15l-14 -15Z`,c))+fill("M170 180H440V206H170Z","#ffffff",.5)})
 +rep(7,i=>line(`M${204+i*36} 382v24`,9,i%2?c:t)).replace(/^/,"")
 +rep(3,i=>K.S(el(606+i*26,240-i*6,13),"#f0c030",{k:5,ink:7}))
 +fill(el(700,104,crazy?22:17),"#ffffff")+line(el(700,104,crazy?22:17),7,A)+fill(el(706,106,crazy?8:10),A)+(crazy?line("M672 74L724 88",11,A):line("M684 82Q700 72 716 84",8,A))
 +line("M744 138Q768 144 786 126",8,A)+fill(el(776,102,5),A)+o("M622 62C604 30 616 10 634 18C650 26 652 46 650 60Z",c,{k:10,ink:10})
 +line("M640 130C660 150 720 156 752 140",11,"#8a2a1c")};
const svg=(w,h,vb,s,i,wob)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${defs(i)}<g filter="url(#wob)">${s}</g></svg>`;
const W={};let n=50;for(const c in C)W[c]=[410,290,svg(820,580,"0 0 820 580",camel(C[c]),++n)];
// the board, 640x420
const CW=103.33,cell=p=>{const q=p<=6?[p-1,0]:p<=8?[5,p-6]:p<=14?[14-p,3]:[0,17-p];return[10+q[0]*CW,10+q[1]*100]};
const r=rnd(5);const R=(a,b)=>a+(b-a)*r();
const palm=(x,y,s)=>T(`translate(${x} ${y}) scale(${s})`,fill(el(8,2,34,6),"#8a4c18",.4,2)+L("M0 0C5 -30 -3 -50 4 -78",7,"#a8703a")+rep(4,i=>line(`M-4 ${-12-i*16}l9 -3`,1.6,"#5a3418"))+[[-44,-62],[-34,-96],[10,-112],[48,-90],[46,-56]].map(([a,b])=>o(`M4 -78Q${a*.5-4} ${b-22} ${a} ${b+24}Q${a*.55+6} ${b+6} 4 -74Z`,"#3a9a4a",{k:3,ink:2})).join("")+[-4,6].map(a=>o(el(a+2,-72,4.5),"#8a4a20",{k:1,ink:1.5})).join(""));
let b=o("M0 0H640V420H0Z","#a8642a",{k:12,ink:0,in:rep(26,i=>blur(`M-10 ${i*17}C160 ${i*17-9} 420 ${i*17+9} 650 ${i*17-3}`,3,"#5a2e10",.35,1))});
for(let p=1;p<=16;p++){const[x,y]=cell(p);b+=fill(B(x+4,y+6,CW-5,97,9),"#3a1c08",.45,2)+S(B(x+2,y+2,CW-4,96,9),mix("#f8d898","#eebc70",r()),{k:8,ink:2,l:.35,d:.16,in:rep(4,()=>{const u=R(x+8,x+72),v=R(y+20,y+84);return line(`M${u} ${v}q7 -4 13 0t12 0`,1.7,"#c88e48",.75)})+rep(5,()=>fill(el(R(x+8,x+94),R(y+12,y+90),R(1,2.2)),"#b87e3c",.7))+(p%5==2?fill(el(x+80,y+22,7,4),"#a87a4a")+fill(el(x+78,y+20.5,4,2),"#d8b080"):p%5==4?line(`M${x+76} ${y+28}v-11M${x+76} ${y+22}l-5 -5M${x+76} ${y+24}l5 -6`,3,"#4a8a3a"):"")})+`<text x="${x+10}" y="${y+22}" font-size="17" font-weight="900" fill="#8a4c18" font-family="system-ui,sans-serif">${p}</text>`}
b+=o("M10 103H114V117H10Z","#ffffff",{k:1,ink:1.5,in:rep(13,i=>fill(`M${10+i*8} ${103+(i%2)*7}h8v7h-8Z`,"#1c1c22"))});
b+=fill(B(119,118,406,192,12),"#3a1c08",.5,3)+`<clipPath id="mid"><path d="${B(117,114,406,192,12)}"/></clipPath><g clip-path="url(#mid)"><g transform="translate(117 114) scale(1.36)">${sky("#5aaee0","#bfe4f0","#ffecc0")}</g>`
+glow(482,143,60,"#fff6c0",1)+K.S(el(482,143,16),"#fff2a8",{k:3,ink:0,l:.8})+T("translate(252 146) scale(.42)",cloud(0,0,1))+T("translate(430 176) scale(.42)",cloud(0,0,1))
+S("M110 226C170 190 240 220 300 206S440 190 530 220V320H110Z","#e8b45e",{k:8,ink:0})
+o("M186 236L214 196L244 236Z","#e8b868",{k:3,ink:1.8})+fill("M214 196L244 236H222Z","#8a5418",.45)
+S("M110 244C200 228 420 236 530 226V320H110Z","#d89e48",{k:9,ink:0})
+o("M228 250L320 120L412 250Z","#f0c474",{k:12,ink:2.6,in:fill("M320 120L412 250H336Z","#7a4414",.55)+rep(8,i=>line(`M210 ${136+i*15}H430`,1.8,"#a8702c",.8))+rep(8,j=>rep(12,i=>line(`M${222+i*18+(j%2)*9} ${136+j*15}v15`,1.5,"#a8702c",.6)))})+line("M320 120L336 250",2)
+fill("M310 250V236A10 10 0 0 1 330 236V250Z","#2a140a")+glow(320,240,22,"#ffd05a",.8)
+palm(158,246,.72)+palm(186,256,.5)+palm(474,248,.72)+""
+S("M110 262C200 252 440 256 530 250V320H110Z","#c88c3c",{k:9,ink:0})+rep(8,()=>{const u=R(130,490),v=R(268,300);return line(`M${u} ${v}q8 -5 16 0t16 0`,1.8,"#8a5418",.5)})+"</g>"+line(B(117,114,406,192,12),3.5,"#5a2e10");
W.board=[1280,840,svg(1280,840,"0 0 640 420",b,99)];
process.stdout.write(JSON.stringify(W));
