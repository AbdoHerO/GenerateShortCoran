# check of an uncut film: check_long.py <story> [_yt]: streams, loudness, black/frozen pictures, every part's sound against its own film, sheet of the joins
import subprocess as sp, sys, json, numpy as np, re
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
S=sys.argv[1]; Y='_yt' if '_yt' in sys.argv else ''; R=str(__import__('pathlib').Path(__file__).resolve().parent.parent)+'/'; D=f'{R}out/story_movie/{S}/'; F=f'{D}{S}_long{Y}.mp4'
sh=lambda *a: sp.run(a,capture_output=True)
print(sh('ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration','-of','csv=p=0',F).stdout.decode().strip())
n=len(json.load(open(f'{R}pipeline/story/{S}.json'))['parts'])
pcm=lambda f: np.frombuffer(sh('ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','48000','-f','f32le','-').stdout,np.float32)
def loud(): 
    e=sh('ffmpeg','-hide_banner','-nostats','-i',F,'-vn','-af','ebur128=peak=true','-f','null','-').stderr.decode(); return 'loudness',re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1],'peak',re.findall(r'Peak:\s+(-?[\d.]+)',e)[-1]
def still():
    e=sh('ffmpeg','-hide_banner','-nostats','-i',F,'-an','-vf','scale=270:480,blackdetect=d=0.2:pix_th=0.06,freezedetect=n=-60dB:d=1.2','-f','null','-').stderr.decode(); return [l.split('] ')[-1] for l in e.split('\n') if 'black_start' in l or 'freeze_' in l] or 'no black or frozen frames'
if 'pictures' in sys.argv: print(still()); sys.exit()
L=pcm(F); print(loud(),flush=True)
t=0; starts=[]
for k in range(1,n+1):
    rd=json.load(open(f'{R}data/story_movie/{S}_p{k}{Y}/render_data.json')); d=rd['duration'] if k==n else round((rd['story']['story_end']-0.3)*30)/30
    P=pcm(f'{D}{S}_part{k}{Y}.mp4')[:int(d*48000)-(0 if k==n else 14400)]; i=int(round(t*48000)); P=P[:max(0,len(L)-i-1200)]      # the sound of the last part may end some ms before its picture
    fit=lambda off,q=1: max((float(np.corrcoef(P[24000:-24000:q],L[i+o+24000:i+o+len(P)-24000:q])[0,1]),o) for o in off if i+o>=0 and i+o+len(P)<=len(L))
    best=fit(range(-960,961,24),4); best=fit(range(best[1]-30,best[1]+31)); best=(best[0],best[1]/48)      # coarse, then every sample at 48 kHz: at 8 kHz a shift between two samples reads as 0.96, and a steady high sound (wind) has false peaks a few samples away
    print(f'part {k}: at {t:.2f} s, sound as in its own film {best[0]:.4f} (shift {best[1]:.0f} ms)'); starts.append(t); t+=d
print('sum',round(t,2),'film',round(len(L)/48000,2))
ims=[]
for x in [q+o for q in starts for o in (-0.4,0.1,1.5,3.4,4.6)]+[t-3.0,t-0.5]:
    if x<0: continue
    r=sh('ffmpeg','-v','error','-ss',f'{x:.2f}','-i',F,'-frames:v','1','-vf','scale=300:-1','-f','image2pipe','-c:v','png','-').stdout; import io; ims.append(Image.open(io.BytesIO(r)))
c=8; w,h=ims[0].size; sheet=Image.new('RGB',(c*w,-(-len(ims)//c)*h)); [sheet.paste(m,((i%c)*w,(i//c)*h)) for i,m in enumerate(ims)]; sheet.thumbnail((1950,1950)); sheet.save(f'{R}out/wip/v_{S}_long{Y}.jpg',quality=88); print('sheet',len(ims))
