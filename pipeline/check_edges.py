"""Finished prophet films: does the picture show the side edge of a 3D plate (a straight upright seam near the left or right side of the frame, above
the text box) for longer than a transition? check_edges.py <film.mp4> [...]: two pictures a second; a seam in two pictures in a row is reported."""
import subprocess as sp
import sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np


def look(f):
    raw = sp.run(["ffmpeg", "-v", "error", "-threads", "1", "-skip_loop_filter", "all", "-i", f, "-vf",
                  "fps=2,split[a][b];[a]crop=60:820:0:80[l];[b]crop=60:820:1020:80,hflip[r];[l][r]hstack,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, 820, 120).astype(np.int16)
    out = []
    for side, s in (("left", a[:, :, :60]), ("right", a[:, :, 60:])):
        last = None
        for i, r in enumerate((np.abs(np.diff(s, axis=2)) > 6).mean(1)):
            k = int(r[1:50].argmax()) + 1
            seam = r[k] > 0.10 and r[k] > 4 * np.median(r[1:55]) + 0.05
            if seam and last is not None:
                out.append((i / 2, side, k + 1, round(float(r[k]), 2)))
            last = k if seam else None
    return f.split("/")[-1], len(a) / 2, out


with ThreadPoolExecutor(2) as ex:
    for name, dur, out in ex.map(look, sys.argv[1:]):
        print(name, f"{dur:.0f} s:", "clean" if not out else f"{len(out)} pictures " + str(out[:12]), flush=True)
