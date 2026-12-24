import re,os,sys,json,importlib.util
R='/home/claude/site/';K='/home/claude/kit/'
def build(c):
    s=open(R+'disneytrivia/index.html').read();g=c['slug'];D=K+g+'/'
    rd=lambda f:open(f).read()
    def cut(a,b,new,incl=False):
        nonlocal s
        i=s.index(a);j=s.index(b,i+len(a))+(len(b) if incl else 0);s=s[:i]+new+s[j:]
    def rep(a,b,n=1):
        nonlocal s
        k=s.count(a);assert k>=1 and (n==0 or k==n),(g,k,a[:90]);s=s.replace(a,b)
    eng='(function(root){"use strict";\n/* '+c['title']+' — everyone\'s phone + TV version (Dec 24, 2026). Our own code. */\n'+rd(K+'lib.js')+rd(D+'engine.js')+'\nif(typeof module!=="undefined")module.exports=API;else root.'+c['ns']+'=API})(this);\n'
    open(D+'_engine.js','w').write(eng)
    data=''.join('<script src="%s"></script>\n'%x for x in c.get('data',[]))
    cut('<script>\n(function(root){"use strict";\n/* Disney','<script>\n"use strict";',data+'<script>\n'+eng+'</script>\n')
    cut('let GO=Object.assign({per:3','/* ---------- state ---------- */','const EMO="%s",KEYO="%s_opts",SEENMAX=%d;let GO=Object.assign({},%s.DEF,LS.get(KEYO,{}));if(!Array.isArray(GO.off))GO.off=[];\n'%(c['emo'],c['key'],c['seen'],c['ns'])+rd(D+'opts.js')+'function rulesSheet(){sheet(RULES)}\n$("mRules").onclick=rulesSheet;$("tRules").onclick=rulesSheet;'+('$("mOld").onclick=()=>{location.href="tablet/"};' if c.get('old') else '')+'\n')
    cut('function dotsHTML(g)','/* ---------- timer ---------- */',rd(K+'base.js')+rd(D+'ui.js'))
    cut('function sounds(a,b)','function wireOver(){',rd(D+'over.js'))
    cut('function crestSVG(){','</svg>`}','function crestSVG(){return`<div style="font-size:54px;line-height:1">%s</div>`}'%c['emo'],True)
    rep('const isQ=k=>k==="mc"||k==="herd"||k==="num";','const isQ=k=>%s.includes(k);'%json.dumps(c['private']))
    rep('(g.ph==="over"?"Final":"Round "+(Math.min(g.si,g.seq.length-1)+1)+" of "+g.seq.length)','(g.ph==="over"?"Final":infoT(g))')
    s=s.replace('opts:GO,seed','opts:Object.assign({},GO,%s),seen:seenL(),seed'%c.get('localopts','{}'),1)
    rep('opts:Object.assign({},GO),seed','opts:Object.assign({},GO,%s),seen:seenL(),seed'%c.get('localopts','{}'))
    rep('opts:c.opts,seed','opts:c.opts,live:1,seen:seenL(),seed');rep('opts:g0.o||{},seed','opts:g0.o||{},live:1,seen:seenL(),seed')
    mx=c.get('max',8);mn=c.get('min',2)
    rep('[2, 3, 4, 5, 6, 7, 8].map(n=>`<option ${n===4?"selected"','%s.map(n=>`<option ${n===(NET.tv?%d:4)?"selected"'%(json.dumps(list(range(mn,mx+1))),mx))
    s=s.replace('seats.length>=8','seats.length>=%d'%mx)
    if mn>2:
        s=s.replace('if(seats.length>2)','if(seats.length>%d)'%mn).replace('Math.max(total,c.max):total)<2','Math.max(total,c.max):total)<%d'%mn).replace('ss.length+bots<2){tip("Need at least 2','ss.length+bots<%d){tip("Need at least %d'%(mn,mn))
        s=s.replace('{name:"You",bot:0},{name:"Ada",bot:1},{name:"Bix",bot:1},{name:"Cora",bot:1}]','{name:"You",bot:0},'+','.join('{name:"%s",bot:1}'%x for x in ["Ada","Bix","Cora","Dex","Eli"][:max(3,mn-1)])+']')
    s=s.replace('"Gus", "Hal"]','"Gus", "Hal", "Ivy", "Jax", "Kit", "Lou", "Max", "Nia", "Oz", "Pip", "Quin", "Ray", "Sky", "Tess", "Uma", "Van", "Wes", "Xan", "Yara", "Zed", "Bea", "Cy", "Dot", "Fitz"]').replace('2–8 seats','%d–%d seats'%(mn,mx))
    cut('<div class="title"><div class="crest" id="crest"></div>','<section id="setup"','''<div class="title"><div class="crest" id="crest"></div><h1>%s</h1><div class="sub">%s</div></div>
  <button class="btn" id="mTV">📺 Show on a TV</button>
  <button class="btn" id="mOnline">🌐 Play on everyone's phone</button>
  <button class="btn sec hidden" id="mResume">↩ Resume local game</button>
  <button class="btn sec" id="mLocal">▶ Play on this device</button>
  %s<button class="btn sec" id="mRules">📜 How to play</button>
  <button class="btn sec" id="mSet">⚙️ Extras</button>
 </section>
 '''%(c['h1'],c['sub'],('<button class="btn sec" id="mOld">%s</button>\n  '%c['old']) if c.get('old') else ''))
    rep('<option value="45">45 s</option>','<option value="30">30 s</option><option value="45">45 s</option>')
    rep('<b>✨ DISNEY</b>','<b>%s</b>'%c['bar'])
    rep('${tg("sound","Sound")}','${tg("sound","Sound")}${tg("voice","Read aloud","On the TV or this device")}' )
    s=s.replace('S=Object.assign({sound:true','S=Object.assign({voice:true,sound:true',1)
    i=s.index('<script>window.GNLEARN');j=s.index('</script>',i)
    s=s[:i]+'<script>window.GNLEARN=Object.assign({slug:"%s",ns:"%s"},%s);'%(g,c['ns'],json.dumps(dict(start=dict(t=c['learn'][0],x=c['learn'][1]),k={k:dict(t=v[0],x=v[1]) for k,v in c['learn'][2].items()},ex=[]),ensure_ascii=False))+s[j:]
    rep('<div class="card"><h3>Seats <span id="rmCount"','<div class="card hidden" id="rmOpts"><div id="rmOptIn"></div></div>\n  <div class="card"><h3>Seats <span id="rmCount"')
    rep('drawQR($("rmQR"),url);','drawQR($("rmQR"),url);roomOpts();')
    if c.get('notimer'):
        s,k=re.subn(r'timer:\+\$\("gTimer"\)\.value','timer:0',s);assert k,'timer'
        s=s.replace('if(S.timer){','if(0){')
    if c.get('nolocal'):s=s.replace('<button class="btn sec" id="mLocal">','<button class="btn sec" id="mLocal" style="display:none">')
    T=c['title'];s=s.replace('Disney & Pixar Trivia',T).replace('Disney &amp; Pixar Trivia',T.replace('&','&amp;')).replace('content="Disney Trivia"','content="%s"'%c['short']).replace('disneytrivia',g).replace('"dt_','"%s_'%c['key']).replace('window.__dt=','window.__%s='%c['key']).replace('#2a1a5e">',c['theme']+'">')
    s=re.sub(r'\bDT\b',c['ns'],s)
    bg='body{background:linear-gradient(rgba(6,4,8,%s),rgba(6,4,8,%s)),url(../art/bg-%s.webp) center/cover fixed no-repeat #0c0808!important}\n'%(c.get('veil',('.5','.72'))+(g,))
    i=s.index('</head>');s=s[:i]+'<style>\n:root{'+c['vars']+'}\nhtml{background:#0c0808}'+bg+rd(K+'base.css')+rd(D+'ui.css')+'</style>\n'+s[i:]
    left=re.findall(r'.{25}(?:[Dd]isney|\.GAMES|"dt_|curGame|\.seq\b|BANK).{25}',s)
    if left:print(g,'LEFTOVER',left[:8])
    # old page
    if c.get('old'):
        o=R+g+'/tablet/';src=R+g+'/index.html'
        if not os.path.exists(o+'index.html'):
            t=rd(src);assert 'rmStart' not in t
            t=t.replace('"../','"../../').replace("'../","'../../").replace('`../','`../../').replace('url(../','url(../../')
            for f in ['manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','questions.js','cards.js']:t=re.sub(r'(href|src)="%s'%re.escape(f),r'\1="../%s'%f,t)
            t=re.sub(r'register\((["\'])(\./)?sw\.js',r'register(\1../sw.js',t)
            os.makedirs(o,exist_ok=True);open(o+'index.html','w').write(t)
    open(R+g+'/index.html','w').write(s)
    w=rd(R+g+'/sw.js');w=re.sub(r"'-v(\d+)'",lambda m:"'-v%d'"%(int(m.group(1))+1) if not c.get('nosw') else m.group(0),w,1);open(R+g+'/sw.js','w').write(w)
    print('built',g,len(s)//1024,'KB')
