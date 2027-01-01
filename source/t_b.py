import sys;sys.path.insert(0,'.')
import ba
C=lambda a:"js:(()=>{const e=document.querySelector('[data-a=%s]');if(!e)return 0;e.click();return 1})()"%a
PK="js:(()=>{document.querySelector('#peek').classList.add('open');return 1})()"
ba.shots("barnyard",[C("pass"),C("passgo"),C("ready"),PK,"w:600"])
ba.shots("barnyard",[C("show"),C("lights"),C("reveal"),C("rvall"),"w:900"],w=960,h=540,name="tv")
RV="js:(()=>{const q=window.anP?0:0,N=['Angel + Mom','Nacho + Gigi','Ricardo + Julian','Ada + Bix','Cora + Dex','Eve + Fay'],L=['Lion','Duck','Peacock','Dolphin','Frog','Owl'],A=Object.values(ANIMALS).flat();const c=document.querySelector('#sh');c.className='tv';c.innerHTML='<div class=\"cen\"><h1>🎉 Here are the pairs!</h1><div class=\"prs\">'+L.map((n,i)=>{const a=A.find(x=>x[0]===n);return '<div><i>'+(typeof anP==='undefined'?a[1]:anP(a))+'</i><b>'+n+'</b><span>'+N[i]+'</span></div>'}).join('')+'</div></div>';return 1})()"
ba.shots("barnyard",[C("show"),RV,"w:1200"],w=960,h=540,name="tv")
