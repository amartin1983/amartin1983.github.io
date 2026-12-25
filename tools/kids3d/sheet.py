import sys,cv2,numpy as np
out,cols,sz=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);C=[]
for n in sys.argv[4:]:
    i=cv2.imread(f'/home/claude/kids3d/out/{n}.png',-1);h=np.full((sz,sz,3),(214,236,205),np.uint8)
    if i is not None:
        s=sz/max(i.shape[:2]);i=cv2.resize(i,(int(i.shape[1]*s),int(i.shape[0]*s)),interpolation=cv2.INTER_AREA);a=i[:,:,3:]/255.;p=h[:i.shape[0],:i.shape[1]];p[:]=(p*(1-a)+i[:,:,:3]*a).astype(np.uint8)
    cv2.putText(h,n,(3,sz-4),0,.4,(40,40,40),1);C.append(h)
while len(C)%cols:C.append(np.zeros_like(C[0]))
cv2.imwrite(out,np.vstack([np.hstack(C[k:k+cols]) for k in range(0,len(C),cols)]))
