# check_clicks.py <story> [_yt] long|parts: places where the sound of the uncut film differs from the masters of its parts by much more than the coding does elsewhere
import subprocess as sp,numpy as np,json,sys
R=str(__import__('pathlib').Path(__file__).resolve().parent.parent)+'/'; S=sys.argv[1]; Y='_yt' if '_yt' in sys.argv else ''; which=sys.argv[-1]
rd=lambda f: np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
n=len(json.load(open(f'{R}pipeline/story/{S}.json'))['parts']); L=rd(f'{R}out/story_movie/{S}/{S}_long{Y}.mp4') if which!='parts' else None; t=0
for k in range(1,n+1):
    r=json.load(open(f'{R}data/story_movie/{S}_p{k}{Y}/render_data.json')); d=r['duration'] if k==n else round((r['story']['story_end']-0.3)*30)/30
    M=rd(f'{R}data/story_movie/{S}_p{k}{Y}/audio_master.wav'); a=int(round(t*48000)); X=L[a:a+int(d*48000)] if which!='parts' else rd(f'{R}out/story_movie/{S}/{S}_part{k}{Y}.mp4')
    m=min(len(M),len(X)); best=min(range(-300,301),key=lambda o: float(np.abs(X[96000+o:96000+o+24000]-M[96000:96000+24000]).sum()))
    M2=M[max(0,-best):m-abs(best)-14400]; X2=X[max(0,-best)+best:][:len(M2)]; D=np.abs(X2-M2[:len(X2)]).max(1); p=np.where(D>0.35)[0]; ev=[]
    for q in p:
        if not ev or q-ev[-1][1]>2400: ev.append([q,q,D[q]])
        else: ev[-1][1]=q; ev[-1][2]=max(ev[-1][2],D[q])
    print(k,'shift',best,'max diff',round(float(D.max()),2),'places',[(round(e[0]/48000,2),round((t if which!='parts' else 0)+e[0]/48000,2),round(float(e[2]),2)) for e in ev][:12]); t+=d
