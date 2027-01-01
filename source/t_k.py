import sys;sys.path.insert(0,'.')
import ba
def J(n,t): return "js:(()=>{const k=Object.keys(localStorage).find(k=>/kt-game/.test(k)),g=JSON.parse(localStorage[k]);const P=g.players[0],N=['You','Ada','Bix','Cora','Dex','Eve'];g.players=N.slice(0,%d).map((n,i)=>({...P,cards:[],name:n,bot:i>0,mon:[0,4,3,2,5,1][i],hp:10-i,vp:i*2}));g.tokyo=%d;g.useBay=%s;g.cur=0;localStorage[k]=JSON.stringify(g);location.reload();return k})()"%(n,t,"true;g.bay=3" if n>4 else "false")
R=["w:1500","continue|resume|keep playing","w:1200"]
S=["one phone","^.{0,3}start|play","w:500"]
ba.shots("kingoftokyo",S+[J(4,2)]+R)
ba.shots("kingoftokyo",S+[J(4,2)]+R,w=960,h=540,name="tv")
ba.shots("kingoftokyo",S+[J(6,0)]+R,w=375,h=667,name="six")
