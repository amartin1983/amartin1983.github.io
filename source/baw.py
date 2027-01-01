import ba
for n,w,h in(("p",390,844),("w",960,540),("tv",1920,1080)):
  ba.shots("sevenwonders",["computer|this device|one phone","^.{0,3}(start|play|deal)(?!.*device)","w:1500","Stop lessons","ready","Stop lessons","w:600"],w,h,n)
  ba.shots("7wonders",["this device","^.{0,3}start|deal","w:1500","Stop lessons","ready","Stop lessons","w:600"],w,h,n)
