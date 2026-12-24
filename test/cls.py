import re,os
rx=re.compile(r'\.([a-zA-Z][\w-]*(?:card|tile|die|dice|tok|chip|coin|piece|meep|pawn|cube|gem|stone|disc|cone|hex|worker|ship|token|crd|dom)[\w-]*|(?:card|cd|crd|tile|die|dice|tok|chip|coin|piece|meep|pawn|cube|gem|stone|disc|cone|hex|worker|ship|token|dom|c|t|k|dd)\d?)\b')
from collections import Counter
for d in sorted(os.listdir('.')):
    p=d+'/index.html'
    if not os.path.exists(p) or d in('tv','remote','me','players','league','testnight','trivianight','werewolf'):continue
    s=open(p,errors='ignore').read(); css=''.join(re.findall(r'<style[^>]*>(.*?)</style>',s,re.S)); js=re.sub(r'<style.*?</style>','',s,flags=re.S)
    used=Counter(re.findall(r'class="([a-zA-Z][\w-]*)',js)); c=Counter(x for x in rx.findall(css) if x in used)
    root='#table' if 'id="table"' in s else '#app' if 'id="app"' in s else '#game' if 'id="game"' in s else '?'
    print(d,root,'svg' if js.count('<svg')>4 else '','fly' if re.search(r'function (fly|flip|flyTo|moveAnim)|getBoundingClientRect\(\).{0,300}\.animate',s) else '',' '.join(x for x,_ in c.most_common(9)))
