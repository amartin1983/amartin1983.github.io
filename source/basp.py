import ba
D="js:(()=>{for(let i=0;i<14;i++){const d=SPL.dec(G);if(d.who<0)break;SPL.act(G,SPL.bot(G,2),1)}while(SPL.dec(G).who>0)SPL.act(G,SPL.bot(G,2),1);render();return G.turn})()"
S=["computer|one phone|this device","Start game","w:900","Stop lessons"]
for n,w,h in(("p",390,844),("w",960,540),("tv",1920,1080)):ba.shots("splendor",S+[D,"w:900"],w,h,n)
