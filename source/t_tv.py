import sys;sys.path.insert(0,'.')
import ba
exec(open('t_sp.py').read().split('H="js')[0].replace("import ba","import ba"))
def TV(n):return "js:(()=>{G.pool=[...Array(81).keys()].slice(0,%d);G.loc=G.pool[3];for(let i=0;i<12&&G.ph!=='ask';i++){const d=SP.dec(G);SP.act(G,d.opts[0])}MODE='tv';document.body.classList.add('tv','gnTL');const c=document.getElementById('cover');c.classList.add('hidden');render();document.querySelectorAll('[class*=lesson],.gnLearn,#gnTeach').forEach(e=>e.remove());const L=document.querySelector('.lcs');return [innerHeight,document.documentElement.scrollHeight,L&&L.getBoundingClientRect().bottom]})()"%n
for w,h in((960,540),(1280,720),(1920,1080)):
    for n in(30,42):ba.shots("spyfall",ST+[TV(n),"w:900"],w=w,h=h,name=f"tv{w}-{n}")
