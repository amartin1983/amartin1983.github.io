from dsl import *
import dsl,random,tiles
from tiles import pine,rtree,flower
import more,things,animals
A={}
def item(**o):
    def d(f):A[f.__name__]=(f,o);return f
    return d
def hill(x,y,z,r,c):S(x,y,z,r,c,rough=.95,coat=0)
def base(cols,z=-3.2):
    hill(-5,9,z+.9,(8,4,2.4),cols[0]);hill(6,8.5,z+.7,(8,4,2.5),cols[0]);hill(0,6,z+.1,(9,4,2.2),cols[1]);hill(-8,3,z-.2,(7,3,2.2),cols[2]);hill(8,3,z-.2,(7,3,2.1),cols[2]);hill(0,1.5,z-1.1,(14,4,2.3),cols[3])
def fence(xs,y,z,c='#fff6e6'):
    for x in xs:B(x,y,z,(.17,.12,.9),c,bev=.05)
    for dz in(-.12,.2):B((xs[0]+xs[-1])/2,y+.05,z+dz,(abs(xs[-1]-xs[0])+.3,.08,.13),c,bev=.03)
def grp(f,x,y,z,s,rot=0):
    b=set(bpy.context.scene.objects);f();e=bpy.data.objects.new('e',None);bpy.context.scene.collection.objects.link(e)
    for o in list(bpy.context.scene.objects):
        if o not in b and o is not e and o.type not in('LIGHT','CAMERA'):o.parent=e
    e.location=(x,y,z);e.scale=(s,s,s);e.rotation_euler=(0,0,R(rot))
@item()
def farm():
    base(['#b7dd7a','#a3d164','#8fc64f','#7dbb41']);
    B(4.7,5,-.1,(2.4,1.6,1.7),'#d2483a',bev=.05);poly([(-1.35,0),(-.95,.75),(0,1.2),(.95,.75),(1.35,0)],1.7,'#8a3a2e',loc=(4.7,5,.7));B(4.7,4.15,-.35,(.85,.08,1.15),'#fff4e2',bev=.03);B(4.7,4.1,-.35,(.7,.08,1.0),'#b23a2e',bev=.02);Y(6.5,5.3,.4,.55,2.7,'#dfe4e8');S(6.5,5.3,1.75,(.56,.56,.5),'#c9483a')
    for x,z,s in((-6.2,.4,2),(-4.9,.1,1.6),(7.9,.2,1.7)):rtree(x,z,s,5,'#6db83f')
    fence([-7.5+i*.75 for i in range(8)],2.2,-.95);fence([3+i*.75 for i in range(8)],2.2,-.95)
    for x,y in((-3.4,3.2),(-2.7,3.4)):Y(x,y,-.65,.42,.8,'#f0c95a',(0,90,20),bev=.06,rough=.9)
    for x,c in((-6.8,'#ff7eb6'),(-6.2,'#ffffff'),(-5.4,'#ffd93b'),(5.6,'#ff7eb6'),(6.3,'#ffffff'),(7.1,'#ffd93b'),(-1.6,'#ffffff'),(1.8,'#ff7eb6')):flower(x,-1.75,c,1.6,-1.2)
@item()
def orchard():
    base(['#c3e38a','#b0da70','#9bcf58','#86c247']);random.seed(3)
    for x,z,s,y in((-6.3,.6,2.3,5),(-4.2,.35,1.8,6),(-2.3,.1,1.3,7.5),(2.3,.1,1.3,7.5),(4.3,.35,1.8,6),(6.4,.6,2.3,5)):
        rtree(x,z,s,y,'#5cab3d')
        for i in range(7):a=random.uniform(0,6.28);r=random.uniform(.1,.36)*s;S(x+math.cos(a)*r,y-.33*s,z+math.sin(a)*r*.8,.06*s,random.choice(['#e5322d','#e5322d','#ffd23a']))
    fence([-7.6+i*.8 for i in range(20)],3.2,-.8,'#d9a868')
    for i in range(14):flower(-7.2+i*1.1,-1.75-random.uniform(0,.25),random.choice(['#ffffff','#ff9ad0','#ffd93b','#b88cff']),1.5,-1.2)
def forestx(cs,tr,trunk,mush=1):
    base(cs);random.seed(6)
    for i in range(22):
        x=-8.2+i*.78;y=8-random.uniform(0,1.5)
        pine(x,.35+random.uniform(-.2,.5)+.05*abs(x),random.uniform(1.9,2.8),y,tr[0])
    for x,z,s,y in((-7.2,.3,3.0,3.6),(-5.6,-.1,2.3,3),(5.7,-.1,2.3,3),(7.3,.3,3.1,3.6)):rtree(x,z,s,y,tr[1]) if abs(x)>6 else pine(x,z,s,y,tr[2])
    if mush:
        for x,s in((-6.6,1),(-6.1,.7),(6.2,1.05),(6.8,.7),(-2.2,.5),(2.7,.55)):Y(x,-1,-1.85,.13*s,.5*s,'#fff2dd');S(x,-1,-1.6+.05*s,(.36*s,.36*s,.24*s),'#e5402f');[S(x+a*s,-1.32*1,-1.52+b*s,.05*s,'#ffffff') for a,b in((-.14,.02),(.1,.06),(.02,-.05))]
@item()
def forest():forestx(['#a8d38a','#8cc46a','#73b551','#62a743'],['#4f9f5c','#5cb043','#3f8f50'],'')
@item(light=.4,tint=(.55,.62,1))
def night():forestx(['#4a5fae','#3f5299','#354686','#2c3b75'],['#2f4a86','#3a5a92','#27407a'],'',0)
@item(light=.42,tint=(.62,.64,1))
def town():
    base(['#4d5aa0','#434f92','#394484','#303a76']);random.seed(8)
    for x,c,h in((-7.2,'#8a5b9c',2.3),(-5.3,'#c26a6a',1.8),(-3.5,'#5b7fae',2.1),(3.6,'#b9855a',1.9),(5.4,'#6b8f7a',2.3),(7.3,'#9a5f7c',1.9)):
        B(x,5,-.2+h/2-.5,(1.45,1.2,h),c,bev=.06);poly([(-.95,0),(0,.95),(.95,0)],1.4,'#4a3a5c',loc=(x,5,h-.72));
        for dx in(-.36,.36):
            for dz in(.35,1.05):
                if dz<h-.7:B(x+dx,4.36,dz-.3,(.34,.08,.4),'#ffd66b',bev=.03,emit=1.6)
        B(x,4.36,-.45,(.36,.08,.6),'#5a3a2a',bev=.05)
    fence([-7.8+i*.75 for i in range(8)],1.8,-1.1,'#c9c6e8');fence([2.6+i*.75 for i in range(8)],1.8,-1.1,'#c9c6e8')
    for x in(-2.1,2.2):Y(x,3,-.1,.06,1.7,'#2b2b44');S(x,3,.85,.22,'#ffe08a',emit=3)
@item()
def sea():
    base(['#e9d9a0','#f0dfa8','#f3e2ac','#f7e8b8']);random.seed(4)
    def weed(x,y,h,c):
        for k in range(3):o=(k-1)*.28;tube([(x+o,y,-2),(x+o+.18,y,-2+h*.35),(x+o-.16,y,-2+h*.7),(x+o+.1,y,-2+h*(1-.12*k))],.13,c,(1,1,.8,.25),rough=.6)
    for x,y,h,c in((-7.2,2,3.8,'#3fa877'),(-6.2,1,2.6,'#5cc28a'),(6.4,1.4,3.2,'#3fa877'),(7.4,2,4,'#5cc28a'),(-3.6,6,2.2,'#4fb39a'),(3.8,6,2.4,'#4fb39a')):weed(x,y,h,c)
    def coral(x,y,s,c):
        for a,l in((-50,.8),(-22,1.1),(5,1.25),(30,1.05),(55,.75)):t=R(a);tube([(x,y,-1.8),(x+math.sin(t)*l*.5*s,y,-1.8+math.cos(t)*l*.6*s),(x+math.sin(t)*l*s,y,-1.8+math.cos(t)*l*1.1*s)],.14*s,c,(1.1,1,.9));S(x+math.sin(t)*l*s,y,-1.8+math.cos(t)*l*1.1*s,.17*s,c)
    coral(-5,0,1.25,'#ff7a8a');coral(5.1,.2,1.3,'#ff9a4a');coral(-2.2,3,.8,'#c07af0');coral(2.4,3.2,.8,'#ff7ec0')
    for x,z,r in((-6.4,-1.9,.55),(-3.9,-2,.4),(3.9,-2,.45),(6.6,-1.9,.6)):S(x,-.8,z,(r*1.3,r,r),'#a9a7b8',rough=.9)
    grp(lambda:poly(dsl.smoothpoly(things.starpts(),4),.2,'#ff8a5c',bev=.1),1.6,-1.6,-1.95,.38);S(-1.7,-1.7,-2.1,(.3,.25,.18),'#ffd3e2')
@item()
def jungle():
    base(['#7fc58a','#64b573','#4da55f','#3f964f']);random.seed(3)
    def palm(x,y,h,s=1):
        tube([(x,y,-2),(x+.2*s,y,-2+h*.5),(x+.05*s,y,-2+h)],.17*s,'#a8764a',(1.2,1,.8))
        for i in range(8):a=i/8*math.tau;dx=math.cos(a);tube([(x+.05*s,y,-2+h),(x+dx*.8*s,y+math.sin(a)*.6,-2+h+.4*s),(x+dx*1.6*s,y+math.sin(a)*1.0,-2+h-.35*s)],.17*s,random.choice(['#3f9e46','#56b957']),(.6,1.1,.15))
        for d in(-.12,.14):S(x+d,y-.2,-2.1+h,.14*s,'#7a4c2a')
    palm(-6.6,3,3.85,1.15);palm(-4.6,6,3.7);palm(4.8,6,3.8);palm(6.8,3,3.9,1.15)
    for x in(-7.6,-6.6,-5.7,5.8,6.7,7.7):
        for i in range(6):a=R(20+i*28);S(x+math.cos(a)*.5,-.2,-1.9+math.sin(a)*.5,(.62,.08,.2),random.choice(['#2f8a45','#46a552','#63bf5a']),(0,-math.degrees(a),0))
    for i,w in enumerate((2.6,2.0,1.4)):B(0,8.5,-.55+i*.55,(w*1.3,1.6,.55),'#cbbf9a',bev=.07,rough=.9)
    B(0,7.9,1.15,(1.0,1,.75),'#b9ac85',bev=.07);B(0,7.38,1.05,(.36,.1,.5),'#5a5140',bev=.04)
    for x,c in((-5,'#ff5d8a'),(-3.7,'#ffb03a'),(3.6,'#ff5d8a'),(5,'#ffb03a')):flower(x,-1.7,c,1.9,-1)
@item()
def island():
    B(0,8,-2.6,(40,14,1.2),'#4fbbe8',bev=.02,rough=.25);hill(-5.6,7,-1.7,(3.2,2,1.4),'#8ccf5a');hill(5.8,7,-1.7,(3.4,2,1.5),'#8ccf5a');hill(0,9.5,-1.8,(3.6,2,1.5),'#a0d86a')
    C(5.9,7.5,.55,1.5,.38,2.4,'#7a4a40',v=16,rough=.9);T(5.9,7.3,1.76,.36,.11,'#ff7a2e',emit=1);tube([(5.8,6.9,1.7),(5.6,6.6,1.0),(5.65,6.2,.4)],.14,'#ff8a2b',emit=1)
    for x,z,s in((-6.4,.3,1.7),(-5.0,.1,1.4)):C(x,7.6,z,.85*s,.06,1.6*s,'#8b9bad',v=7,smooth=False,rough=.9);C(x,7.5,z+.5*s,.3*s,.04,.6*s,'#ffffff',v=7,smooth=False)
    for x,z,s in((-7.4,-.3,1.4),(-4.0,-.6,1.2),(-.9,-.4,1.1),(.8,-.4,1.2),(4.0,-.5,1.3),(7.6,-.4,1.4)):pine(x,z,s,5.6 if abs(x)>2 else 8,'#3fa556')
    hill(0,.5,-3.6,(14,3,1.8),'#f2dda0')
    for x in(-6.8,-3.5,4.2,7):S(x,-1.2,-2.0,(.3,.25,.2),'#d9c9b5',rough=.9)
    grp(more.A['egg'][1],-5.6,-1.2,-1.6,.5);grp(more.A['egg'][1],5.7,-1.1,-1.65,.45,40)
@item()
def room():
    B(0,5,-2.45,(40,16,.5),'#dca566',bev=.01,rough=.55)
    for i in range(26):B(-13+i*1.05,5,-2.195,(.025,16,.02),'#c08a4d',bev=0.005)
    Y(0,3.2,-2.17,4.6,.08,'#ff9fb8',bev=.03,rough=.95);Y(0,3.2,-2.14,3.6,.08,'#ffe08a',bev=.03,rough=.95);Y(0,3.2,-2.11,2.5,.08,'#8fd8f0',bev=.03,rough=.95)
    cs=['#e8413a','#2f8ff0','#ffcf3a','#4db350','#a24fd0','#ff9430']
    for x,y,z,c,r in((-6.8,1.5,-1.75,0,8),(-5.8,1.4,-1.75,1,-10),(-6.3,1.5,-.92,2,20),(6.0,1.6,-1.75,3,12),(6.9,1.5,-1.75,4,-8),(6.4,1.6,-.92,5,0),(6.5,1.6,-.09,0,18)):B(x,y,z,(.82,.82,.82),cs[c],(0,0,r),bev=.1)
    S(-4.4,.8,-1.65,.52,'#ff5d6c',rough=.15,coat=.8);T(-4.4,.8,-1.65,.525,.05,'#ffffff',(60,20,0));grp(more.A['teddy'][1],-7.9,3,-1.0,1.05,12);grp(things.A['car'][1],4.5,.6,-1.75,.55,-15)
    for i,(r,c) in enumerate(((.62,0),(.5,5),(.38,2),(.26,3))):T(7.9,3.2,-2.0+i*.3,r,.17,cs[c])
    S(7.9,3.2,-.75,.2,'#2f8ff0');Y(7.9,3.2,-1.4,.07,1.4,'#fff4e2')
@item()
def bakery():
    B(0,4,-2.6,(40,10,.8),'#f6d3b0',bev=.05,rough=.6);B(0,-.95,-2.75,(40,.3,1.1),'#ff9fc0',bev=.08)
    for i in range(24):S(-12+i*1.05,-1.12,-2.35,(.52,.12,.36),'#ffffff')
    def cake(x,y,s,c1,c2):
        Y(x,y,-2.12,1.0*s,.08,'#ffffff');Y(x,y,-1.75*1+.0,.8*s,.62*s,c1,bev=.1);Y(x,y,-1.75+.55*s,.56*s,.5*s,c2,bev=.1)
        for i in range(12):a=i/12*math.tau;S(x+math.cos(a)*.78*s,y+math.sin(a)*.78*s,-1.75+.32*s,.14*s,'#ffffff')
        S(x,y,-1.75+.95*s,.16*s,'#e5322d',rough=.1,coat=1)
    cake(-5.9,2.2,1.5,'#ff9cc6','#fff1d6');cake(6.1,2.2,1.5,'#8fd8f0','#ff9cc6')
    for x,y,s in((-3.7,1,.62),(-7.7,.4,.6),(3.9,1,.62),(7.8,.4,.6)):grp(more.A['cupcake'][1],x,y,-1.6,s)
    for x,c in((-4.7,'#ffd93b'),(4.9,'#ff7eb6')):S(x,-.2,-2.0,.2,c,rough=.1,coat=1);S(x+.4,-.3,-2.02,.18,'#7ed6ff',rough=.1,coat=1)
    grp(more.A['donut'][1],-2.6,2.4,-1.7,.42);grp(more.A['donut'][1],2.8,2.4,-1.7,.42)
@item()
def garden():
    base(['#b9e07f','#9fd35f','#86c64a','#74ba3c']);random.seed(2)
    fence([-8+i*.7 for i in range(24)],5,-.3)
    for x,y,s in((-7,1.5,.75),(-5.6,1.2,.6),(5.7,1.2,.6),(7.1,1.5,.75)):grp(things.A['lettuce'][1],x,y,-1.35,s)
    for x,s in((-4.3,.7),(4.4,.7),(-7.9,.8),(7.9,.8)):C(x,-.3,-1.9,.3*s,.05,1.2*s,'#ff8a2b',(180,0,0),bev=.04);[S(x+d*s,-.3,-1.2,(.08*s,.08*s,.3*s),'#4fa845',(0,d*90,0)) for d in(-.16,0,.16)]
    for i in range(9):grp(things.A['sunflower'][1],-7.6+i*1.9,4.4,.35+.15*(i%2),.42);Y(-7.6+i*1.9,4.5,-.5,.05,1.5,'#4a9c3a')
    for i in range(12):flower(-7+i*1.27,-1.85,random.choice(['#ffffff','#ff9ad0','#b88cff']),1.4,-1.2)
def main(names):
    import time
    for n in names or A:
        f,o=A[n];t=time.time();dsl.reset(256,int(o.get('samples',40)));s=bpy.context.scene;s.render.resolution_x=1600;s.render.resolution_y=720
        for l in [x for x in s.objects if x.type=='LIGHT']:bpy.data.objects.remove(l)
        k=o.get('light',1);tn=o.get('tint',(1,1,1));sun=bpy.data.lights.new('s','SUN');sun.energy=2.6*k*(1 if k==1 else 1.6);sun.angle=.25;sun.color=(1,.95,.86) if k==1 else tn;q=bpy.data.objects.new('s',sun);s.collection.objects.link(q);q.rotation_euler=(R(48),R(-18),R(-28))
        bg=s.world.node_tree.nodes['Background'];bg.inputs[0].default_value=(.78,.9,1,1) if k==1 else (*tn,1);bg.inputs[1].default_value=.75 if k==1 else .55
        f();c=bpy.data.cameras.new('c');c.lens=42;c.sensor_width=36;ob=bpy.data.objects.new('c',c);s.collection.objects.link(ob);ob.location=(0,-13.5,1.6);ob.rotation_euler=(R(83.6),0,0);s.camera=ob
        dsl.render(f'/home/claude/kids3d/out/bg_{n}.png');print('SC',n,round(time.time()-t),flush=True)
import sys
if __name__=='__main__':main(sys.argv[1:])
