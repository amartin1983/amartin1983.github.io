import ba,sys
L="js:document.getElementById('mLocal').click()";G="js:document.getElementById('startLocal').click()"
T=lambda n:"js:(()=>{if(G)return 0})()"
def add(n):return f"js:(()=>{{while(seats.length<{n})seats.push({{name:'P'+seats.length,bot:0}});seats.length={n};seats.forEach(s=>s.bot=0);drawSeats()}})()"
SEEN="js:(()=>{G.P.forEach(p=>0);for(let i=0;i<60&&(G.ph==='seen'||G.ph==='loc'||G.ph==='bullets');i++){DN.act(G,DN.bot(G,1),1)}render();return G.ph})()"
def go(ports=ba.shots.__defaults__[-1]):
    ba.shots("deception",[L,add(6),G,"w:700","Stop lessons",SEEN,"w:600","ready","Got it","Stop lessons","^Others$"],390,844,"p",ports=ports)
    ba.shots("deception",[L,add(6),G,"w:700","Stop lessons",SEEN,"w:600","ready","Stop lessons","Solve it","js:(()=>{const b=document.querySelector('#panel .tb');b&&b.click();return !!b})()"],390,844,"solve",ports=ports)
    ba.shots("deception",[L,add(8),G,"w:700","Stop lessons",SEEN,"w:600","ready","Stop lessons"],960,540,"w",ports=ports)
    ba.shots("deception",[L,add(12),G,"w:700","Stop lessons",SEEN,"js:(()=>{MODE='tv';document.getElementById('cover')&&document.getElementById('cover').classList.add('hidden');document.body.classList.add('gnTL');document.querySelectorAll('.pass,#pass,#curt').forEach(e=>e.classList.add('hidden'));render();return 1})()","w:600"],1920,1080,"tv",ports=ports)
go(eval(sys.argv[1])) if len(sys.argv)>1 else go()
