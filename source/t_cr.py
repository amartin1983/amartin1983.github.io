import sys;sys.path.insert(0,'.')
import ba
ba.shots("cockroachpoker",["computer","^.{0,3}start","w:1200"])
ba.shots("cockroachpoker",["computer","^.{0,3}start","w:6000","js:(()=>{const e=document.querySelector('[data-act=t]');if(e)e.click();return !!e})()","w:2500"],w=960,h=540,name="tv")
