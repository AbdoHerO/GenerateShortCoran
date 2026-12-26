"""A scarf for people who sit and lean: the part that lies on the shoulders moves with the coat under it (as built it follows the head and tears open when she bends forward).

  $BP -X utf8 pipeline/film3d/actors_cape.py <actor> <new actor> <z where it moves with the coat> <z where it moves with the head>
  used: woman_abaya woman_abaya_sit 1.33 1.43"""
import sys,json,os,numpy as np
from scipy.spatial import cKDTree
a,b=sys.argv[1:3]; L='data/actors3d/lib/'; z=np.load(L+a+'.npz'); d={k:z[k] for k in z.files}; P=json.loads(str(z['parts'])); B=json.loads(str(z['bones'])); I=d['idx']; pos=d['pos'].astype('f8'); J=d['joints'].astype(int); W=d['weights'].astype('f8'); scale=W.sum(1).mean(); print('idx',I.shape,J.dtype,d['weights'].dtype,scale)
V=lambda *n: np.unique(np.concatenate([I[p['first']:p['first']+p['count']].reshape(-1) for p in P if p['name'] in n])); c=V('coat','abaya','dress'); s=V('scarf','scarf hem'); print(len(c),len(s),pos[s].min(0),pos[s].max(0))
D=np.zeros((len(pos),len(B))); 
for k in range(J.shape[1]): np.add.at(D,(np.arange(len(pos)),J[:,k]),W[:,k]/scale)
S=D[s].sum(0); print({B[i]:round(float(S[i]/S.sum()),3) for i in np.argsort(-S)[:8]})
dist,i=cKDTree(pos[c]).query(pos[s],k=24); w=np.exp(-(dist/.035)**2)+1e-9; w/=w.sum(1,keepdims=True); N=(D[c][i]*w[...,None]).sum(1)
z0,z1=float(sys.argv[3]) if len(sys.argv)>3 else None, float(sys.argv[4]) if len(sys.argv)>4 else None
u=np.clip((pos[s][:,2]-z0)/(z1-z0),0,1); u=1-u*u*(3-2*u); near=np.clip((.09-dist[:,0])/.05,0,1); u=u*near; print('moved with the coat',(u>.5).sum()); M=D[s]*(1-u[:,None])+N*u[:,None]
o=np.argsort(-M,1)[:,:J.shape[1]]; m=np.take_along_axis(M,o,1); m/=m.sum(1,keepdims=True); d['joints']=d['joints'].copy(); d['weights']=d['weights'].copy(); d['joints'][s]=o; d['weights'][s]=(m*scale).astype(d['weights'].dtype) if d['weights'].dtype.kind=='f' else np.round(m*scale).astype(d['weights'].dtype)
t=L+b+'.tmp.npz'; np.savez_compressed(t,**d); os.replace(t,L+b+'.npz'); print('written',b)
