# frame by frame: a small spot that is bright in one frame only (mp4 files given)
import sys, subprocess, numpy as np
from scipy.ndimage import uniform_filter
for g in sys.argv[1:]:
    p=subprocess.Popen(['ffmpeg','-v','error','-i',g,'-vf','scale=960:540:flags=area,format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE); P=[]; n=0; hits=[]
    while True:
        r=p.stdout.read(960*540)
        if len(r)<960*540: break
        P.append(uniform_filter(np.frombuffer(r,'u1').reshape(540,960).astype('f4'),3)); n+=1
        if len(P)==3:
            D=P[1]-np.maximum(P[0],P[2]); 
            if D.max()>16 and (D>8).sum()<260: hits.append((n-2,int(D.max())))
            P.pop(0)
    print(g.split('/')[-1][:3],n,len(hits),hits[:4],flush=True)
