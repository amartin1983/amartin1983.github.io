import sys,os,time;sys.path.insert(0,'/home/claude/kids3d');import dsl,importlib
mod,names=sys.argv[1],sys.argv[2:]
m=importlib.import_module(mod);A=m.A;t=time.time()
for n in(names or A):
    e,f,o=A[n];o=dict(o);res=o.pop('res',256);sm=o.pop('samples',32)
    dsl.reset(res,sm);f();dsl.cam(**o);dsl.render(f'/home/claude/kids3d/out/{n}.png')
print('DONE',len(names or A),round(time.time()-t))
