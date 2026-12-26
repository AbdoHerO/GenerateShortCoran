"""People too close to each other: python close.py <film> ; prints shot, place, pair, smallest distance (m), seconds under .5 m."""
import sys, importlib, itertools; sys.path[:0] = [__file__.rsplit('/', 1)[0]]
import numpy as np
F=importlib.import_module('films.'+sys.argv[1]).FILM; S=F['shots']
for i,s in enumerate(S):
    if len(s.actors)<2: continue
    d=(S[i+1].t if i+1<len(S) else F['duration'])-s.t; T=np.arange(0.05,d,.15)
    P={}
    for a in s.actors:
        try: P[a.id]=np.array([(lambda r:(r[2]+np.array([0,0,0]))[:3])(a.state(t)) for t in T])
        except Exception as e: print(i,a.id,'ERR',e)
    for a,b in itertools.combinations(s.actors,2):
        if a.id not in P or b.id not in P: continue
        D=P[a.id]-P[b.id]; r=np.hypot(D[:,0],D[:,1]); r=np.where(abs(D[:,2])>1.2,9,r); w='woman' in a.name or 'woman' in b.name; lim=.62 if w else .48
        if r.min()<lim: print(i,s.set+'/'+s.plate,a.id,b.id,'W' if w else '',f'{r.min():.2f}',f'{(r<lim).sum()*.15:.1f}s of {d:.1f}')
