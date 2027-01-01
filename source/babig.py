import ba
for g in("wingspan","7wonders","7wondersduel","everdell","dominion"):
  try:
    for n,w,h in(("p",390,844),("w",960,540)):ba.shots(g,["Just me|computer|One phone|this device","^.{0,3}(start|play|deal|seize)|Start game","w:1200","Stop lessons","w:500"],w,h,n,ports=((8124,"before"),))
  except Exception as e:print(g,str(e)[:100])
