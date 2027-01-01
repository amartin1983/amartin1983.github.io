import ba
for n,w,h in(("p",390,844),("w",960,540)):
  ba.shots("sevenwonders",["Vs computer","Found your civ","w:1500","Stop lessons","js:(async()=>{for(let i=0;i<12;i++){const e=[...document.querySelectorAll('[data-act=draft],[data-w],.wcard,.wond')].find(x=>x.getClientRects().length&&!x.disabled);if(!document.querySelector('.pyr,.pyramid,#pyr')&&e)e.click();await new Promise(r=>setTimeout(r,900))}return document.body.innerText.slice(0,150)})()","w:600"],w,h,n)
