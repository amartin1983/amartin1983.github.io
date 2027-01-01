// Magical Athlete racers through the paint kit: same characters, same poses, painted
const K0=require("./wide.js");const{S,line,fill,blur,T,el,glow,dk,lt,mix,INK,wide,sky,cloud,bush,rnd,flag}=K0;const fs=require("fs");
let src=fs.readFileSync("/home/claude/site/magicalathlete/art.js","utf8");const f=(x)=>x.toFixed(2);
const lum=c=>{if(!/^#/.test(c))return .5;const h=c.length<5?c.slice(1).split('').map(x=>x+x).join(''):c.slice(1);return(parseInt(h.slice(0,2),16)*.3+parseInt(h.slice(2,4),16)*.59+parseInt(h.slice(4,6),16)*.11)/255};const six=c=>/^#...$/.test(c)?'#'+c.slice(1).split('').map(x=>x+x).join(''):c;
const Sh=S,SS=(d,c,o)=>{c=six(c);const u=lum(c);return Sh(d,c,{...o,d:u>.85?.1:u>.7?.2:.27,k:(o.k||3)*(u>.85?.6:.8),l:.34})};
const P={p:(d,c,w)=>!c||c==="none"?line(d,w||3,"#2b1738"):SS(d,c,{k:4.2,l:.38,d:.4,ink:w||2.8,ic:"#2b1738"}),n:(d,c)=>SS(d,c,{k:2,ink:0,l:.3}),
c:(x,y,r,c,w)=>c==="none"?`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2b1738" stroke-width="${w||3}"/>`:SS(el(x,y,r),c,{k:Math.min(5,r*.4),l:.45,d:.42,ink:w===0?0:(w||2.8),ic:"#2b1738"}),
e:(x,y,a,b,c,rot,w)=>T(`rotate(${rot||0} ${x} ${y})`,c==="none"?line(el(x,y,a,b),w||3,"#2b1738"):SS(el(x,y,a,b),c,{k:Math.min(5,Math.min(a,b)*.4),l:.42,d:.42,ink:w===0?0:(w||2.8),ic:"#2b1738"})),
r:(x,y,w,h,q,c,rot)=>{q=Math.min(q||0,w/2,h/2);return T(`rotate(${rot||0} ${x+w/2} ${y+h/2})`,SS(`M${x+q} ${y}h${w-2*q}a${q} ${q} 0 0 1 ${q} ${q}v${h-2*q}a${q} ${q} 0 0 1 ${-q} ${q}h${-(w-2*q)}a${q} ${q} 0 0 1 ${-q} ${-q}v${-(h-2*q)}a${q} ${q} 0 0 1 ${q} ${-q}Z`,c,{k:4,l:.38,d:.4,ink:2.8,ic:"#2b1738"}))},
l:(d,c,w)=>{w=w||6;return line(d,w+4.6,"#2b1738")+line(d,w,dk(c,.22))+T(`translate(${-w*.1} ${-w*.13})`,line(d,w*.62,c))+T(`translate(${-w*.17} ${-w*.2})`,line(d,w*.2,lt(c,.6),.8))}};
global.__P=P;
for(const k in P)src=src.replace(new RegExp(`function ${k}\\((.*)`),()=>`var ${k}=__P.${k};`);
src=src.replace(/<path d="M-6 -5 L2 -6 Q5 -1 11 0 Q13 5 9 5 L-6 5 Z" fill="'\+col\+'"'\+st\(2\.6\)\+'\/>/,"'+p('M-6 -5 L2 -6 Q5 -1 11 0 Q13 5 9 5 L-6 5 Z',col,2.6)+'");
src=src.replace(/<\/g><\/g><\/svg>"\}/,'</g></g></svg>"}');
const win={};new Function("window",src)(win);const A=win.MAA.A,SRC={};new Function("window",fs.readFileSync("/home/claude/site/magicalathlete/art.js","utf8"))(SRC);
// the stadium: same color as the racer's own card, painted
const PC=["#e8452c","#f4c24a","#2f9e6b","#3a8ac0","#d94f8a","#8a4ab0","#f07a2a","#fff0d0"];
const crowd=(w,y0,y1,sd)=>{const r=rnd(sd);let s="";for(let y=y0;y<y1;y+=15)for(let x=-6+((y/15|0)%2)*8;x<w+8;x+=16){const c=PC[r()*8|0],sk=["#f0c49c","#c88e60","#8a5a3a"][r()*3|0],u=r()<.22?-4:0;s+=fill(`M${x-7} ${y+14}C${x-7} ${y+4+u} ${x+7} ${y+4+u} ${x+7} ${y+14}Z`,mix(c,"#5a4a8a",.28))+fill(el(x,y+u,4.6),mix(sk,"#5a4a8a",.18))+(u?line(`M${x-6} ${y+6}l-3 -12M${x+6} ${y+6}l3 -12`,2.4,mix(sk,"#5a4a8a",.18)):"")}return s};
const stad=(a,sd)=>{const w=480,h=312;return sky(w,h,mix(a[0],"#4aa0e0",.25),lt(a[0],.5),"#fff6dc")+cloud(90,40,.7)+cloud(380,54,.8)+S("M-10 84Q240 46 490 84V196H-10Z",mix(a[1],"#6a5a9a",.45),{k:8,ink:2.2})+`<g filter="url(#b2)" opacity=".8">${crowd(w,104,184,sd)}</g>`+fill("M-10 84Q240 46 490 84V196H-10Z",lt(a[0],.25),.3)+line("M-10 86Q240 48 490 86",5,"#fff0d0")+Array.from({length:12},(_,i)=>{const x=i*42+8,y=86-Math.sin(Math.PI*(x+10)/500)*18;return fill(`M${x-9} ${y}h18l-9 17Z`,PC[i%7])}).join("")+S("M-10 184H490V210H-10Z",a[1],{k:5,ink:2.2})+S("M-10 208H490V330H-10Z","#d8603c",{k:12,ink:2.2})+[236,266,296].map((y,i)=>line(`M-10 ${y}H490`,3,"#fff3df",.9)).join("")+Array.from({length:60},(_,i)=>fill(el((i*83)%480,214+(i*37)%96,1.3),"#8a3018",.5)).join("")};
const a0=id=>A[id][0];const W={};for(const id in A)W["f-"+id]=()=>wide(116*3,112*3,T("scale(3) translate(6 12)",A[id][2]),77).replace(/<rect width="348" height="336" (filter="url\(#wash\)[^>]*|fill="url\(#vig\)[^>]*|filter="url\(#pap\)[^>]*)\/>/g,"");
for(const id in A)W["s-"+id]=()=>wide(480,312,stad(A[id],id.length*7+3)+glow(242,150,190,lt(a0(id),.6),.75)+fill(el(246,291,96,10),"#2b1738",.35,4)+T("translate(99 15) scale(2.85)",A[id][2]),78).replace(/stop-opacity="[.\d]+"\/><\/radialGradient><\/defs>/,m=>m.replace(/"[.\d]+"/,'".16"'));
for(const id in A)W["o-"+id]=()=>SRC.MAA.scene(id).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" ');
module.exports=W;
