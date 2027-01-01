import sys;sys.path.insert(0,'.')
import ba
def C(i): return "js:(()=>{const e=document.getElementById('%s');if(!e)return 0;e.click();return 1})()"%i
ST=[C("mLocal"),C("startLocal"),"w:800",C("coverGo"),"w:700"]
H="js:(()=>{const e=document.querySelector('#pk');if(!e)return document.body.innerText.slice(0,200);e.classList.add('show');return 1})()"
GO="js:(()=>{for(let i=0;i<12&&G.ph!=='ask';i++){const d=SP.dec(G);SP.act(G,d.opts[0])}VIEW=0;render();const c=document.getElementById('coverGo');if(c&&c.offsetParent)c.click();return G.ph})()"
ba.shots("spyfall",ST+[H],seed=9)
ba.shots("spyfall",ST+[GO,"w:900","js:(()=>{const e=document.querySelector('.lcs');if(e)e.scrollIntoView({block:'start'});window.scrollBy(0,-60);return !!e})()"],name="grid")
ba.shots("spyfall",ST+[GO,"w:900"],w=960,h=540,name="tv")
