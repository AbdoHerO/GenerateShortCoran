"""The trousers under a hoodie: drawn inwards from the hem up, so that they never come out through it.

  $BP -X utf8 pipeline/film3d/actors_hem.py <actor as built (.npz)> <where to write it | ->      once after actors.py built a hoodie actor (never twice on the same file)"""
import sys,json,os,numpy as np
sys.path.insert(0,'pipeline/film3d'); import actors_look as al
from scipy.spatial import cKDTree
def load(p):
    z=np.load(p); a={k:z[k] for k in z.files if k not in('parts','bones')}; a['parts']=json.loads(str(z['parts'])); a['bones']=json.loads(str(z['bones'])); return a
def verts(a,n): return np.unique(np.concatenate([a['idx'][p['first']:p['first']+p['count']] for p in a['parts'] if p['name']==n]))
def poke(a,moves):
    h=verts(a,'hoodie'); T=verts(a,'trousers'); T=T[a['pos'][T][:,2]>a['pos'][h][:,2].min()+.004]; Z=al.moves('moves'); o={}
    for m in moves:
        f=len(Z[m+'/q']); fps=float(Z[m+'/fps']); w=0
        for t in np.linspace(0,f/fps*.98,7):
            q,p=al.turns(a,m,t); x,nn,_=al.skin(a,q,p); d,i=cKDTree(x[h]).query(x[T]); s=((x[T]-x[h][i])*nn[h][i]).sum(1); w=max(w,int((s>.0010).sum()))
        o[m]=w
    return o
if __name__=='__main__':
    src,n=sys.argv[1:3]; a=load(src); z=np.load(src)
    M='stand-look-down stand-calm idle-subtle walk-relaxed sit-calm interact idle-talking look-over-shoulder sit-ground-idle jog'.split()
    print(n,'before',poke(a,M)); hem=a['pos'][verts(a,'hoodie')][:,2].min(); v=verts(a,'trousers'); x=a['pos'][v].copy(); g=a['nrm'][v]*[1,1,0]; g=g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-6)
    s=lambda e0,e1,t:(lambda u:u*u*(3-2*u))(np.clip((t-e0)/(e1-e0),0,1)); k=.016*s(hem-.035,hem+.006,x[:,2])+.012*s(hem+.01,hem+.05,x[:,2]); P=a['pos'].copy(); P[v]=(x-g*k[:,None]).astype(P.dtype); a['pos']=P
    print(n,'after ',poke(a,M))
    if n!='-':
        d={k:z[k] for k in z.files}; d['pos']=P.astype(z['pos'].dtype); t=n+'.tmp.npz'; np.savez_compressed(t,**d); os.replace(t,n); print('written',n)
