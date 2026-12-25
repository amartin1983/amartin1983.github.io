import bpy,math,sys,os,time
from mathutils import Vector
R=math.radians
def reset(res=320,samples=40,persp=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global MATS;MATS={}
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=samples;s.cycles.use_denoising=True;s.cycles.max_bounces=5
    s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=res;s.view_settings.view_transform='Standard';s.view_settings.look='None'
    s.render.threads_mode='AUTO';s.render.use_persistent_data=False
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.86,.92,1,1);bg.inputs[1].default_value=.55
    def area(loc,e,size,col=(1,1,1)):
        l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=size;l.color=col;o=bpy.data.objects.new('l',l);s.collection.objects.link(o);o.location=loc
        o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-3.2,-4.2,5),330,3,(1,.96,.9));area((4.5,-4,1.5),90,4,(.85,.92,1));area((1.5,4,4.5),260,3,(1,.95,.85))
def cam(z=0,tilt=8,scale=2.9,x=0,dist=9):
    s=bpy.context.scene;c=bpy.data.cameras.new('c');c.type='PERSP';c.lens=100;c.sensor_width=36
    d=scale*100/36;o=bpy.data.objects.new('c',c);s.collection.objects.link(o);t=R(tilt)
    o.location=(x,-d*math.cos(t),z+d*math.sin(t));o.rotation_euler=(R(90)-t,0,0);s.camera=o
def lin(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(((c+.055)/1.055)**2.4 if c>.04045 else c/12.92 for c in v)
MATS={}
def mat(col,rough=.42,coat=.25,metal=0,emit=0,alpha=1,trans=0):
    k=(col,rough,coat,metal,emit,alpha,trans)
    if k in MATS:return MATS[k]
    m=bpy.data.materials.new(col);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'].inputs;c=lin(col)
    p['Base Color'].default_value=(*c,1);p['Roughness'].default_value=rough;p['Metallic'].default_value=metal
    p['Coat Weight'].default_value=coat;p['Coat Roughness'].default_value=.18;p['Alpha'].default_value=alpha;p['Transmission Weight'].default_value=trans
    if emit:p['Emission Color'].default_value=(*c,1);p['Emission Strength'].default_value=emit
    MATS[k]=m;return m
def _fin(o,col,rot,smooth=True,**k):
    o.rotation_euler=[R(a) for a in rot]
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    o.data.materials.append(mat(col,**k));return o
def S(x,y,z,r,col,rot=(0,0,0),**k):
    if not isinstance(r,tuple):r=(r,r,r)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,location=(x,y,z));o=bpy.context.object;o.scale=r;return _fin(o,col,rot,**k)
def C(x,y,z,r1,r2,h,col,rot=(0,0,0),bev=.03,v=40,sc=(1,1,1),smooth=True,**k):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r1,radius2=r2,depth=h,location=(x,y,z));o=bpy.context.object;o.scale=sc
    if bev:
        m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=4;m.limit_method='ANGLE'
    _fin(o,col,rot,smooth=smooth,**k)
    if smooth:
        w=o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def Y(x,y,z,r,h,col,rot=(0,0,0),**k):return C(x,y,z,r,r,h,col,rot,**k)
def B(x,y,z,d,col,rot=(0,0,0),bev=.08,**k):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.scale=d;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=5
    _fin(o,col,rot,**k);o.modifiers.new('w','WEIGHTED_NORMAL');return o
def T(x,y,z,r,t,col,rot=(0,0,0),sc=(1,1,1),**k):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=56,minor_segments=18,location=(x,y,z));o=bpy.context.object;o.scale=sc;return _fin(o,col,rot,**k)
def tube(pts,r,col,taper=None,**k):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=6;c.use_fill_caps=True;c.resolution_u=14
    sp=c.splines.new('NURBS');sp.points.add(len(pts)-1);sp.use_endpoint_u=True;sp.order_u=min(4,len(pts))
    for i,p in enumerate(pts):
        sp.points[i].co=(*p,1);sp.points[i].radius=(taper[i] if taper else 1)*r
    o=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(o);c.materials.append(mat(col,**k));return o
def poly(pts,th,col,y=0,rot=(0,0,0),loc=(0,0,0),bev=.05,**k):
    """flat shape in xz, extruded along y"""
    c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=th/2;c.bevel_depth=bev;c.bevel_resolution=4
    sp=c.splines.new('POLY');sp.points.add(len(pts)-1);sp.use_cyclic_u=True
    for i,p in enumerate(pts):sp.points[i].co=(p[0],p[1],0,1)
    o=bpy.data.objects.new('p',c);bpy.context.scene.collection.objects.link(o);o.location=(loc[0],loc[1]+y,loc[2]);o.rotation_euler=(R(90+rot[0]),R(rot[1]),R(rot[2]));c.materials.append(mat(col,**k));return o
def smoothpoly(pts,n=8):
    out=[];N=len(pts)
    for i in range(N):
        p0,p1,p2,p3=pts[i-1],pts[i],pts[(i+1)%N],pts[(i+2)%N]
        for j in range(n):
            t=j/n;out.append(tuple(.5*((2*p1[a])+(-p0[a]+p2[a])*t+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t*t+(-p0[a]+3*p1[a]-3*p2[a]+p3[a])*t**3) for a in(0,1)))
    return out
def fuse(objs,col,vox=.045,sm=6,**k):
    """melt several shapes into one soft clay lump"""
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    if len(objs)>1:bpy.ops.object.join()
    o=bpy.context.object;o.data.materials.clear();o.data.materials.append(mat(col,**k))
    m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=vox;m.use_smooth_shade=True
    s=o.modifiers.new('s','SMOOTH');s.iterations=sm;s.factor=.6;return o
def pair(f):f(1);f(-1)
def eyes(dx,z,y,r=.13,col='#1b1512',white=0,look=(0,0)):
    for s in(1,-1):
        if white:S(s*dx,y+.02,z,(white,white*.6,white*1.08),'#ffffff',rough=.2)
        yy=y-(white*.5 if white else 0)
        S(s*dx+look[0],yy,z+look[1],(r,r*.55,r*1.12),col,rough=.08,coat=1)
        S(s*dx+look[0]+r*.32,yy-r*.5,z+look[1]+r*.42,r*.28,'#ffffff',emit=1)
def smile(z,y,w=.22,d=.12,col='#4a2c22',r=.026):
    tube([(-w,y+.03,z),(-w*.5,y,z-d),(w*.5,y,z-d),(w,y+.03,z)],r,col)
def cheeks(dx,z,y,col='#ff9aa8',r=.15):
    for s in(1,-1):S(s*dx,y,z,(r,r*.35,r*.75),col,rough=.6)
def render(path):
    bpy.context.scene.render.filepath=path;bpy.ops.render.render(write_still=True)
