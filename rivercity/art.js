/* River City art (Dec 26, 2026): six pieces, every street on the board and a Tower Bridge sunset, all drawn in code for Game Night. */
(function(root){"use strict";
var K="#1b2440",W="#fff8ea",G="#ffcf4a";
var st=function(w){return' stroke="'+K+'" stroke-width="'+(w||3)+'" stroke-linejoin="round" stroke-linecap="round"'};
function p(d,f,w){return'<path d="'+d+'" fill="'+(f||"none")+'"'+(w===0?"":st(w))+'/>'}
function c(x,y,r,f,w){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w===0?"":st(w))+'/>'}
function e(x,y,a,b,f,rot,w){return'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(w===0?"":st(w))+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':"")+'/>'}
function r(x,y,w,h,q,f,s){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(q||0)+'" fill="'+f+'"'+(s===0?"":st(s))+'/>'}
function ln(d,col,w){return'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function t(x,y,s,a){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'+a+"</g>"}
function eye(x,y,k){k=k||1;return c(x,y,4.200*k,K,0)+c(x+1.200*k,y-1.500*k,1.400*k,"#fff",0)}
function win(x,y,w,h,on){return r(x,y,w,h,1.500,on===0?"#5c7fa8":"#ffe08a",2.200)}
/* ---------- pieces, 100 x 100, standing on y = 92 ---------- */
var TK=[
/* otter */ p("M66 84 Q92 86 95 66 Q84 72 70 66Z","#7a4a2c")+p("M28 92 Q24 52 40 44 L62 44 Q78 54 72 92Z","#96603a")+p("M38 92 Q34 62 50 56 Q66 62 62 92Z","#e7c39b",0)+e(50,30,23,20,"#96603a")+c(30,16,6,"#96603a")+c(70,16,6,"#96603a")+e(50,38,14,10,"#e7c39b",0,0)+eye(41,28)+eye(59,28)+e(50,34,5,3.600,K,0,0)+ln("M50 38 V42 M44 43 Q50 47 56 43 M34 38 L24 36 M34 41 L25 43 M66 38 L76 36 M66 41 L75 43",K,2)+p("M32 64 Q42 72 50 68 M68 64 Q58 72 50 68","none",3)+e(50,67,11,8,"#ffb7a0",0,2.600)+ln("M44 65 L56 65 M45 69 L55 69",K,1.600),
/* riverboat */ r(80,46,16,34,8,"#e5484d")+ln("M81 54 H95 M81 63 H95 M81 72 H95",K,2.200)+p("M4 66 H82 L76 92 H16Z",W)+p("M10 80 H79 L76 92 H16Z","#e5484d")+r(16,46,58,20,2,W)+r(24,30,42,16,2,W)+[22,34,46,58].map(function(x){return win(x,51,8,9)}).join("")+[30,42,54].map(function(x){return win(x,34,7,7)}).join("")+r(12,43,66,5,2,"#2f6fd0",2.400)+r(20,27,50,5,2,"#2f6fd0",2.400)+r(28,6,8,21,1,K,0)+r(50,6,8,21,1,K,0)+p("M26 8 L30 2 H36 L38 8Z M48 8 L52 2 H58 L60 8Z",G,2),
/* food truck */ p("M4 34 H64 V84 H4Z","#35b8d8")+p("M64 46 H82 L95 64 V84 H64Z","#35b8d8")+p("M70 52 H80 L89 65 H70Z","#dff6ff",2.600)+r(12,46,40,18,2,"#ffe08a",2.600)+p("M8 34 H56 L60 46 H4Z",W,2.600)+p("M14 34 H22 L20 46 H11Z M30 34 H38 V46 H29Z M46 34 H54 L58 46 H47Z","#e5484d",0)+p("M8 34 H56 L60 46 H4Z","none",2.600)+c(24,86,10,K,0)+c(24,86,4,"#c9d3e6",0)+c(76,86,10,K,0)+c(76,86,4,"#c9d3e6",0)+t(20,6,1,p("M2 26 Q4 4 24 6 Q42 8 40 26Z",G,2.800)+p("M6 22 Q8 12 14 16 Q18 8 24 15 Q30 9 36 22Z","#5fcf5a",2)+c(17,16,2.600,"#e5484d",0)+c(28,15,2.600,"#e5484d",0))+c(92,74,3,G,2),
/* tomato */ ln("M36 82 L34 92 M62 82 L64 92",K,5)+e(50,58,37,31,"#e8413c")+p("M20 48 Q26 34 40 33 Q28 42 26 54Z","#ff8a7a",0)+p("M50 34 Q40 22 24 26 Q34 32 34 40 Q42 32 50 38 Q58 32 66 40 Q66 32 76 26 Q60 22 50 34Z","#2fa866")+ln("M50 32 Q48 20 56 12",K,6)+ln("M50 31 Q49 21 55 13","#2fa866",2.600)+eye(39,56,1.200)+eye(61,56,1.200)+p("M40 66 Q50 78 60 66Z","#fff",2.800)+c(31,64,4,"#ff9c8f",0)+c(69,64,4,"#ff9c8f",0),
/* bicycle */ c(24,72,19,"none",5)+c(24,72,12,"none",0)+ln("M24 72 L24 54 M24 72 L38 78 M24 72 L10 78 M78 72 L78 54 M78 72 L92 78 M78 72 L64 78","#8fa0c4",1.800)+c(78,72,19,"none",5)+p("M24 72 L40 42 H70 L52 72Z M40 42 L52 72 M66 30 L78 72 M36 32 L41 44","none",9)+ln("M24 72 L40 42 H70 L52 72Z M40 42 L52 72 M66 30 L78 72 M36 32 L41 44","#ff5fa2",4)+p("M26 28 H46 Q46 35 38 35 H30 Q26 34 26 28Z",K,2)+ln("M58 26 H74 Q80 28 76 34",K,5)+r(66,38,24,15,3,"#c98a4a",2.600)+ln("M66 45 H90 M74 38 V53 M82 38 V53",K,1.600)+p("M72 38 Q70 26 78 26 Q84 30 82 38Z","#ffcf4a",2)+c(52,72,5.500,G,2.600),
/* sturgeon */ p("M6 40 Q18 48 18 60 Q14 74 4 84 Q24 82 30 70 L30 56 Q22 42 6 40Z","#5f7894")+p("M24 63 Q38 38 66 44 Q86 48 97 38 Q98 58 84 70 Q56 90 24 63Z","#7f9ab8")+p("M28 65 Q54 80 82 70 Q56 90 28 65Z",W,0)+p("M48 45 Q50 30 64 32 Q62 38 64 44Z","#5f7894")+p("M50 76 Q46 88 56 92 Q60 84 62 78Z","#5f7894")+[34,43,52,61,70].map(function(x,i){return p("M"+x+" "+[56,52,50,50.500,52][i]+" l4 -5 l4 5 l-4 4Z",W,1.800)}).join("")+eye(80,54,1.150)+ln("M84 66 L82 74 M89 63 L90 71",K,2.400)+p("M24 63 Q38 38 66 44 Q86 48 97 38 Q98 58 84 70 Q56 90 24 63Z","none",3)
];
/* ---------- places, 100 x 80, ground at y = 74 ---------- */
function tree(x,y,s,f){return t(x,y,s||1,r(-2.500,-10,5,12,1,"#8a5a3a",2)+c(0,-18,11,f||"#4fbf6b",2.600))}
function house(x,w,h,f,rf,rh){return r(x,74-h,w,h,1,f)+p("M"+(x-5)+" "+(74-h)+" L"+(x+w/2)+" "+(74-h-rh)+" L"+(x+w+5)+" "+(74-h)+"Z",rf)}
var gr=p("M2 74 H98","none",3);
var PL={
1:p("M-60 62 L0 60 Q25 46 50 56 T100 50 L160 56 V120 H-60Z","#5fc27a")+p("M-60 74 H0 Q25 62 55 70 T100 64 L160 68 V130 H-60Z","#3aa0e0",2.600)+house(34,24,16,"#f3e3ff","#9b6bd6",14)+r(42,62,8,12,1,K,0)+tree(76,58,.9)+tree(18,62,.8),
3:p("M-60 78 L0 74 Q30 50 50 60 T100 54 L160 60 V130 H-60Z","#7ed08d")+p("M34 100 Q50 68 60 60 L68 60 Q66 70 76 100Z","#d6dcea",2.400)+[[14,64,1,"#ff8fc0"],[30,58,.8],[80,62,1.050],[92,58,.8,"#ff8fc0"]].map(function(q){return tree(q[0],q[1],q[2],q[3])}).join("")+t(47,44,1,p("M0 14 L4 4 H18 L22 14Z","#dff6ff",2.200)+r(-4,12,32,10,3,"#9b6bd6",2.600)+c(4,23,4,K,0)+c(20,23,4,K,0)),
6:gr+r(18,38,64,36,2,"#fff2d8")+p("M12 38 H88 L82 24 H18Z","#35b8d8")+r(26,48,14,14,1,"#dff6ff",2.400)+r(60,48,14,14,1,"#dff6ff",2.400)+r(44,48,12,26,1,"#e5484d",2.400)+ln("M50 24 V8",K,3)+p("M50 8 H70 L64 13 L70 18 H50Z",G,2.400),
8:gr+r(12,30,34,44,2,"#ffd9a0")+r(46,40,42,34,2,"#a9e4f0")+[18,31].map(function(x){return win(x,36,9,10)+win(x,52,9,10)}).join("")+p("M46 40 H88 L92 52 H42Z","#e5484d",2.600)+p("M55 40 L53 52 M65 40 V52 M76 40 L79 52","none",2)+r(56,56,22,18,1,"#dff6ff",2.400),
9:gr+r(20,34,60,40,2,"#7fd6e8")+p("M14 34 H86 V44 H14Z",W)+[20,30,40,50,60,70,80].map(function(x){return c(x,39,2.400,G,1.500)}).join("")+r(42,6,16,28,3,"#e5484d")+'<text x="50" y="27" text-anchor="middle" font-size="19" font-family="Caprasimo,Georgia,serif" fill="#fff">B</text>'+r(38,52,24,22,2,K,0)+win(24,50,9,14)+win(67,50,9,14),
11:gr+r(10,28,80,46,3,"#ffc4dc")+r(10,28,80,9,2,"#f06ba8",2.600)+r(42,46,16,28,2,"#dff6ff",2.400)+r(16,44,18,16,1,"#dff6ff",2.400)+r(66,44,18,16,1,"#dff6ff",2.400)+p("M36 28 Q50 6 64 28Z",W)+c(50,20,4,G,2),
13:gr+r(16,22,30,52,2,"#fff2d8")+r(46,36,38,38,2,"#ffb0d0")+[21,33].map(function(x){return win(x,28,8,9)+win(x,42,8,9)+win(x,56,8,9)}).join("")+[52,64,74].map(function(x){return win(x,42,7,9)+win(x,56,7,9)}).join("")+r(14,18,34,5,1,"#f06ba8",2.400),
14:gr+r(12,40,76,34,3,W)+p("M8 40 Q50 18 92 40Z","#f06ba8")+[18,32,60,74].map(function(x){return r(x,50,9,24,1,"#dff6ff",2.200)}).join("")+r(45,46,11,28,1,K,0)+c(50,32,5,G,2.200),
16:gr+house(12,30,28,"#ffe0b8","#ff9331",16)+house(52,36,32,"#fff2d8","#c9532f",18)+win(18,54,8,9)+r(29,54,8,20,1,K,0)+win(58,50,9,10)+win(74,50,9,10)+r(66,56,8,18,1,K,0)+tree(47,72,.7),
18:tree(14,72,1.200)+tree(88,72,1.100)+gr+house(26,48,34,"#fff2d8","#ff9331",20)+r(44,50,12,24,6,"#c9532f",2.400)+win(31,48,9,11)+win(60,48,9,11)+c(50,30,5,"#dff6ff",2.200),
19:gr+r(14,26,72,48,2,"#ffd9a0")+p("M20 74 V48 Q30 34 40 48 V74Z M42 74 V48 Q50 34 58 48 V74Z M60 74 V48 Q70 34 80 48 V74Z","#8a4a2b",2.600)+r(10,20,80,8,2,"#ff9331")+c(50,12,7,W,2.600)+ln("M50 12 V8 M50 12 L53 13",K,2),
21:gr+r(12,30,34,44,2,"#b5523c")+r(46,20,40,54,2,"#d96a4e")+[18,31].map(function(x){return win(x,38,9,11)+win(x,56,9,11)}).join("")+[51,63,75].map(function(x){return win(x,27,7,9)+win(x,42,7,9)+win(x,57,7,9)}).join("")+r(20,16,14,14,2,"#c9d3e6",2.400)+ln("M22 30 V33 M32 30 V33",K,2.400),
23:gr+r(28,14,44,60,2,"#f7b1ab")+r(8,38,20,36,1,"#fff2d8")+r(72,32,20,42,1,"#ffd9a0")+[33,45,57].map(function(x){return win(x,20,9,9)+win(x,34,9,9)}).join("")+p("M24 50 H76 L80 60 H20Z","#e5484d")+r(34,60,32,14,1,"#dff6ff",2.400)+win(13,45,9,9)+win(77,40,9,9),
24:gr+r(22,12,56,62,2,"#e5484d")+r(30,2,40,12,2,G)+[29,42,55,67].map(function(x){return win(x,20,7,10)+win(x,35,7,10)}).join("")+p("M14 50 H86 V60 H14Z",W)+'<text x="50" y="59" text-anchor="middle" font-size="10" font-family="Caprasimo,Georgia,serif" fill="'+K+'">MUSIC</text>'+r(36,60,28,14,1,K,0),
26:gr+r(8,34,28,40,1,"#ffe08a")+r(36,28,30,46,1,"#c98a4a")+r(66,36,26,38,1,"#fff2d8")+p("M36 28 V18 H66 V28 M8 34 V27 H36 M66 36 V28 H92 V36","#f5c530",2.600)+p("M4 54 H96 V60 H4Z","#8a5a3a",2.600)+ln("M10 60 V74 M36 60 V74 M64 60 V74 M90 60 V74",K,3)+win(14,40,7,10)+win(24,40,7,10)+win(42,36,7,11)+win(54,36,7,11)+win(72,42,6,9)+win(82,42,6,9),
27:gr+r(20,22,60,52,1,"#f5c530")+p("M20 22 V12 H36 V6 H64 V12 H80 V22Z",W)+[27,41,55,68].map(function(x){return r(x,28,7,16,3,"#dff6ff",2.200)}).join("")+r(16,48,68,6,1,"#8a5a3a",2.400)+r(42,56,16,18,1,"#8a5a3a",2.400)+r(25,58,11,11,1,"#ffe08a",2.200)+r(64,58,11,11,1,"#ffe08a",2.200),
29:gr+r(14,26,42,48,1,"#d8573f")+r(18,46,34,28,2,"#fff",2.600)+ln("M18 54 H52 M18 62 H52",K,1.800)+win(20,32,9,9)+win(40,32,9,9)+r(56,6,20,68,1,"#e8765c")+p("M53 8 L66 -6 L79 8Z","#f5c530")+r(61,16,10,14,5,K,0)+c(66,22,4.500,G,2)+r(61,48,10,26,1,K,0),
31:tree(12,72,1.300)+tree(90,72,1.200)+gr+r(24,34,52,40,1,"#e9ffe9")+p("M18 34 L50 10 L82 34Z","#2fa866")+[30,60].map(function(x){return win(x,42,10,12)}).join("")+r(44,48,12,26,1,"#c9532f",2.400)+p("M40 48 H60 V44 H40Z",W,2.200)+c(50,26,4.500,"#dff6ff",2),
32:tree(10,72,1.100)+gr+r(20,32,60,42,1,"#fff8ea")+p("M14 32 H86 L76 14 H24Z","#2fa866")+[27,40,55,68].map(function(x){return win(x,38,7,11)}).join("")+[30,42,54,66].map(function(x){return r(x,54,4,20,0,W,2)}).join("")+r(45,56,10,18,1,"#2fa866",2.200)+r(26,51,48,5,1,W,2.200)+tree(92,72,1),
35:0,
34:tree(8,72,1.200,"#ff9f5a")+tree(93,72,1.200,"#ff9f5a")+gr+p("M22 74 V34 H78 V74Z","#cdeed5")+p("M16 34 L34 12 H66 L84 34Z","#2fa866")+p("M58 74 V26 L69 10 L80 26 V74Z","#e9ffe9")+win(64,30,10,13)+win(64,52,10,13)+win(28,42,9,12)+win(43,42,9,12)+r(38,58,12,16,1,"#c9532f",2.400),
37:gr+r(10,48,80,26,1,W)+[16,26,36,60,70,80].map(function(x){return r(x,52,4,22,0,"#d6dcea",1.800)}).join("")+p("M34 48 L50 36 L66 48Z",W)+r(36,24,28,12,1,W,2.600)+p("M34 26 Q34 2 50 2 Q66 2 66 26Z",W)+ln("M42 24 Q42 8 48 3 M58 24 Q58 8 52 3","#b7c2dc",2)+c(50,-3,4.500,G,2.200)+r(44,54,12,20,6,"#2f5fc4",2.400),
39:p("M-300 62 H400 V130 H-300Z","#3aa0e0",2.600)+ln("M8 72 H22 M44 74 H58 M78 71 H92","#bfe6ff",2.400)+bridge(.98)
};
function bridge(){return p("M0 52 H100 V58 H0Z",G,2.400)+p("M22 74 V4 H32 V74Z M68 74 V4 H78 V74Z",G,2.600)+r(20,-1,14,7,1,"#e0a21d",2.200)+r(66,-1,14,7,1,"#e0a21d",2.200)+p("M32 34 H68 V40 H32Z","#e0a21d",2.200)+ln("M22 10 L2 50 M78 10 L98 50 M32 10 Q50 30 68 10",K,2.200)+ln("M25 14 V48 M29 14 V48 M71 14 V48 M75 14 V48","#b87a10",1.600)}
var SP={rail:gr+r(8,24,84,40,8,"#ffcf4a")+r(8,48,84,8,0,"#2f5fc4",2)+[16,31,46,61].map(function(x){return r(x,30,11,13,2,"#dff6ff",2.200)}).join("")+p("M76 30 H86 Q90 36 90 43 H76Z","#dff6ff",2.200)+c(24,68,6,K,0)+c(76,68,6,K,0)+ln("M50 24 L42 12 L58 6",K,2.600)+ln("M2 4 H98",K,2),
taxi:p("M-300 62 H400 V130 H-300Z","#3aa0e0",2.600)+p("M8 52 H92 L80 70 H20Z","#ffcf4a")+r(26,32,46,20,3,W)+[31,44,57].map(function(x){return r(x,37,9,10,1,"#dff6ff",2)}).join("")+r(20,28,58,6,2,"#e5484d",2.400)+ln("M78 28 V12",K,2.600)+p("M78 12 L94 17 L78 22Z","#e5484d",2.200)+ln("M10 76 H26 M54 77 H72","#bfe6ff",2.400),
depot:gr+r(10,34,80,40,1,"#d8573f")+r(34,18,32,56,1,"#e8765c")+p("M30 18 H70 L62 8 H38Z",W)+c(50,30,8,W,2.600)+ln("M50 30 V25 M50 30 L54 32",K,2)+p("M41 74 V56 Q50 44 59 56 V74Z",K,0)+[15,25,69,79].map(function(x){return r(x,44,7,16,3,"#ffe08a",2)}).join(""),
air:gr+p("M4 74 Q50 48 96 74Z","#a9b9d8",2.400)+t(4,2,.92,p("M10 40 L74 22 Q92 18 94 24 Q94 30 78 36 L20 52 Q12 52 10 40Z",W)+p("M44 32 L30 8 L42 6 L64 27Z M50 42 L46 64 L57 60 L70 36Z","#e5484d",2.600)+p("M10 40 L4 26 L14 26 L22 38Z","#e5484d",2.600)+[36,46,56,66].map(function(x,i){return c(x,38-i*2.900,2.200,"#3aa0e0",0)}).join("")),
power:ln("M22 74 L34 10 L46 74 M26 54 H42 M29 38 H39 M22 20 H46 M24 26 H44",K,3)+gr+p("M66 6 L50 42 H64 L56 72 L86 32 H70 L80 6Z",G),
water:ln("M20 74 L26 34 M80 74 L74 34 M50 74 V34 M22 60 L78 48 M22 48 L78 60",K,3)+gr+r(18,14,64,24,3,"#8fd0f5")+p("M14 14 L50 0 L86 14Z","#3aa0e0")+p("M50 17 Q59 28 50 34 Q41 28 50 17Z",W,2),
tax:gr+r(20,30,60,44,2,W)+p("M14 30 L50 8 L86 30Z","#c9d3e6")+[26,40,54,68].map(function(x){return r(x,36,6,34,0,"#c9d3e6",2)}).join("")+c(50,21,6,G,2.200),
boat:p("M-300 62 H400 V130 H-300Z","#3aa0e0",2.600)+p("M12 54 H88 L76 70 H24Z","#e5484d")+ln("M50 54 V6",K,3)+p("M53 8 L82 48 H53Z",W)+p("M47 14 L24 48 H47Z",G),
luck:p("M50 40 Q28 16 40 8 Q50 6 50 22 Q50 6 60 8 Q72 16 50 40 Q74 22 82 34 Q86 46 66 44 Q84 50 76 60 Q64 66 52 44 Q56 66 58 74 Q36 64 24 60 Q16 50 34 44 Q14 46 18 34 Q26 22 50 40Z","#3fbf6b"),
mail:r(12,18,76,50,5,W)+p("M12 24 L50 48 L88 24","none",3)+c(50,46,9,"#e5484d",2.600)+ln("M47 46 L49.500 48.500 L54 43","#fff",2.400)};
var PIC={5:"rail",15:"taxi",25:"depot",35:"air",12:"power",28:"water",4:"tax",38:"boat",7:"luck",22:"luck",36:"luck",2:"mail",17:"mail",33:"mail"};
function place(i){return PL[i]||SP[PIC[i]]||""}
/* a wide picture for a deed or a card: sky, sun, the place */
var SKY=["#cbb2f0","#a5e3f2","#ffc6de","#ffcf9a","#ffb3a8","#ffe9a0","#b8ebc8","#a9c6ff"];
function pic(i,g,cl){var sk=g!=null?SKY[g]:{rail:"#ffe6a0",taxi:"#bfe9ff",depot:"#ffd3b0",air:"#c5dcff",power:"#4b5b92",water:"#c9efff",luck:"#fff0b8",mail:"#cfe6ff"}[PIC[i]]||"#cfe6ff";
 return'<svg class="'+(cl||"pk")+'" viewBox="0 0 150 84" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-300" y="-300" width="750" height="500" fill="'+sk+'"/>'+(PIC[i]==="luck"||PIC[i]==="mail"?"":c(128,16,9,"#fff6c8",0)+e(20,20,13,5,"#fff",0,0)+e(30,17,10,5,"#fff",0,0))+'<rect x="-300" y="76" width="750" height="200" fill="'+(i===39||i===15||i===38?"#3aa0e0":"#7fc78a")+'"/>'+t(30,9,.9,place(i))+"</svg>"}
function icon(i){return'<svg viewBox="-2 -10 104 92" aria-hidden="true">'+place(i)+"</svg>"}
function token(i,cl){return'<svg class="'+(cl||"tk")+'" viewBox="-6 -4 112 112" aria-hidden="true">'+TK[i]+"</svg>"}
/* a round picture of the piece, for the player strip */
var u=0;function head(i,col,cl){u++;return'<svg class="'+(cl||"hd")+'" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="'+col+'"'+st(5)+"/>"+t(15,12,.7,TK[i])+"</svg>"}
/* the middle of the board: a sunset behind the bridge, 880 x 880 */
function middle(){var s='<defs><linearGradient id="rcS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3aa8"/><stop offset=".34" stop-color="#e0568c"/><stop offset=".56" stop-color="#ff9a4d"/><stop offset=".7" stop-color="#ffd873"/></linearGradient><linearGradient id="rcW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb765"/><stop offset=".25" stop-color="#d9628a"/><stop offset="1" stop-color="#2f4fae"/></linearGradient></defs><rect width="880" height="880" fill="url(#rcS)"/>',i;
 s+=c(440,520,120,"#fff0b0",0)+c(440,520,170,"#fff0b0",0).replace("/>",' opacity=".25"/>');
 [[120,150,1.300],[640,110,1],[330,240,.8],[760,250,.9]].forEach(function(q){s+=t(q[0],q[1],q[2],'<path d="M-90 14 Q-70 -18 -34 -8 Q-10 -36 24 -12 Q60 -22 88 14Z" fill="#ffd6c2" opacity=".75"/>')});
 /* downtown */
 [[30,130,70],[95,190,60],[150,150,54],[205,235,62],[262,175,50],[600,210,60],[655,160,66],[716,250,58],[770,185,56],[820,140,60]].forEach(function(b,i){s+=r(b[0],590-b[1],b[2],b[1],3,["#5a4a9e","#6b57b0","#4d4391"][i%3],6);for(var y=0;y<b[1]-40;y+=30)for(var x=0;x<2;x++)if((i+x+y/30)%3)s+='<rect x="'+(b[0]+12+x*(b[2]/2-4))+'" y="'+(590-b[1]+18+y)+'" width="12" height="14" rx="2" fill="#ffe08a"/>'});
 s+='<rect y="590" width="880" height="290" fill="url(#rcW)"/>'+ln("M0 590 H880",K,6);
 /* the bridge */
 s+=p("M-20 548 H900 V578 H-20Z","#ffcf4a",7);
 [250,560].forEach(function(x){s+=r(x-14,570,98,66,6,"#c9b8d8",7)+r(x,206,70,372,4,"#ffcf4a",7)+r(x-12,186,94,30,4,"#f0ae22",7)+r(x+14,236,42,60,20,"#e0961a",5)+[320,370,420,470].map(function(y){return ln("M"+(x+14)+" "+y+" L"+(x+56)+" "+(y+38)+" M"+(x+56)+" "+y+" L"+(x+14)+" "+(y+38),"#c97f12",6)}).join("")+r(x+20,150,30,38,4,"#ffcf4a",6)});
 s+=r(320,430,240,34,4,"#f0ae22",7)+ln("M250 230 L-20 540 M630 230 L900 540 M320 230 Q440 330 560 230",K,6)+[60,120,180].map(function(x){return ln("M"+x+" "+(548-(x+20)*1.080)+" V548 M"+(880-x)+" "+(548-(x+20)*1.080)+" V548",K,4)}).join("");
 [[90,660,90],[300,700,130],[520,660,80],[660,730,120],[180,790,150],[430,820,110],[720,810,90]].forEach(function(q){s+=ln("M"+q[0]+" "+q[1]+" h"+q[2],"#ffe3a8",7).replace("/>",' opacity=".7"/>')});
 return s}
/* houses and a hotel for the edge of a street */
function hs(x,y,s){return t(x,y,s,p("M-9 10 V-1 L0 -10 L9 -1 V10Z",W,3)+r(-3,2,6,8,0,"#e5484d",0))}
function ht(x,y,s){return t(x,y,s,r(-16,-13,32,24,2,G,3)+[-10,-2.500,5].map(function(q){return r(q,-8,5,5,0,K,0)+r(q,0,5,5,0,K,0)}).join("")+r(-19,-18,38,6,2,"#e5484d",2.600))}
root.RCA={K:K,W:W,G:G,p:p,c:c,e:e,r:r,ln:ln,t:t,TK:TK,place:place,PIC:PIC,pic:pic,icon:icon,token:token,head:head,middle:middle,hs:hs,ht:ht,bridge:bridge,SKY:SKY}})(window);
