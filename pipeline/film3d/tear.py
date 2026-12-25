"""Does the camera go too far? Looks at the place alone in three moments of every shot (no people, no lens) and finds
  tear  parts of the picture pulled out like rubber (the camera stands where the plate has no picture), in % of the frame
  hole  parts with no picture at all (black border), in %
  tear.py <film> [--shots 1,2,5-9] [--sheet out.jpg] [--fix]      a shot is listed from 0.25 % on; the sheet shows the torn parts in red
  --fix  looks for the longest way the camera can go without a tear (the lens narrows for the rest) and writes films/<film>.leash.json"""
import argparse
import copy
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import uniform_filter

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
t = (HERE / "engine.py").read_text()


def put(a, b):
    global t
    assert t.count(a) == 1, a
    t = t.replace(a, b)


put("  o = vec4(c, a);\n}", """  vec2 z = vec2(textureSize(G0, 0)), jx = dFdx(uv) * z, jy = dFdy(uv) * z; float E = dot(jx, jx) + dot(jy, jy), D = abs(jx.x * jy.y - jx.y * jy.x), s1 = sqrt(max((E + sqrt(max(E * E - 4. * D * D, 0.))) / 2., 1e-12)), s2 = D / s1;
  o = vec4(s2 / max(s1, .4) < .10 && s2 < .16 ? 1. : 0., dot(c, vec3(.3, .6, .1)), 1., a);\n}""")
put("o = vec4(texture(G0, q).rgb * lv, 0.); }", "o = vec4(0., dot(texture(G0, q).rgb * lv, vec3(.3, .6, .1)), 1., 1.); }")
i = t.index("        # --- the actors and the things\n")
t = t[:i] + "        s.SCAN = np.frombuffer(s.main.read(), 'f2').reshape(H, W, 4)[::-2, ::2].astype('f4'); return\n" + t[i:]
spec = importlib.util.spec_from_loader("engine", loader=None, origin=str(HERE / "engine.py")); eng = importlib.util.module_from_spec(spec); eng.__file__ = str(HERE / "engine.py"); sys.modules["engine"] = eng
exec(compile(t, str(HERE / "engine.py"), "exec"), eng.__dict__)
import build  # noqa: E402


def look(F, i, u):
    q = F.shots[i]; f0, f1 = build.span(F, i); k = int(f0 + (f1 - f0 - 1) * u); S = F.moment(q, k / build.FPS - q.t); S["bodies"] = []; F.E.picture(S); a = F.E.SCAN
    lum = a[..., 1]; m = max(np.percentile(lum, 60), 1e-4); blur = uniform_filter(lum, 13); seen = (np.abs(lum - blur) > .12 * m) & (blur > .15 * m)      # what is dark or even does not show
    torn = uniform_filter((a[..., 0] > .5).astype("f4"), 5) > .45; torn &= uniform_filter(seen.astype("f4"), 13) > .10
    return torn, a[..., 2] < .5, lum / m


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("film"); ap.add_argument("--shots"); ap.add_argument("--sheet"); ap.add_argument("--fix", action="store_true"); a = ap.parse_args()
    try:
        Path("/proc/self/oom_score_adj").write_text("600")
    except OSError:
        pass
    F = build.load(a.film); n = 0; W = []; LF = HERE / "films" / f"{a.film}.leash.json"; LE = json.loads(LF.read_text()) if LF.exists() else {}
    for i in sorted(build.pick(sys.argv, F), key=lambda i: (F.shots[i].set, F.shots[i].plate, i)):
        q = F.shots[i]
        if not (build.ROOT / "data/film3d/plates" / q.set / q.plate / "meta.json").exists():
            continue
        def test():
            r = [look(F, i, u) for u in (.02, .5, .98)]; return r, max(x[0].mean() for x in r) * 100, max(0.0, max(x[1].mean() for x in r) * 100 - 1.7 * own - .1)
        was0 = q.cam.leash; q.cam = copy.copy(q.cam); q.cam.leash = 0.0; own = look(F, i, .5)[1].mean() * 100; q.cam.leash = was0      # what is black in the plate itself (a dark sky, an open wall) is no fault of the camera
        r, T, Hl = test(); n += 1; note = ""
        if a.fix and (T > .35 or Hl > .05):
            was = q.cam.leash; T0, H0 = T, Hl; best = (T + Hl * 4, was, r, T, Hl)
            for k in (.8, .6, .45, .3, .18, .08, 0.0):
                if k >= was:
                    continue
                q.cam.leash = k; r, T, Hl = test(); best = min(best, (T + Hl * 4, k, r, T, Hl), key=lambda b: (b[0], -b[1]))
                if T <= .35 and Hl <= .05:
                    break
            sc, k, r, T, Hl = best if sum(best[3:5]) < T + Hl or T > .35 or Hl > .05 else (0, k, r, T, Hl); q.cam.leash = k; note = f"   leash {k:.2f} (was tear {T0:.2f} hole {H0:.2f})"
            if k < 1 and T0 + 4 * H0 - T - 4 * Hl > .2:
                LE[build.leash_key(q)] = k; LF.write_text(json.dumps(LE, indent=0, sort_keys=True))
            else:
                note += " no better: the plate itself"
        if T > .25 or Hl > .05 or note:
            print(f"{i:4d} {q.set}/{q.plate:10s} tear {T:5.2f} %  hole {Hl:5.2f} %{note}", flush=True); k = int(np.argmax([x[0].mean() + x[1].mean() for x in r])); to, ho, lu = r[k]; im = np.repeat((np.clip(lu / 4, 0, 1) ** .45 * 255)[..., None], 3, 2); im[to] = im[to] * .45 + np.array([255, 30, 30]) * .55; im[ho] = (255, 0, 255); im = Image.fromarray(im.astype("u1")).resize((480, 270)); ImageDraw.Draw(im).text((8, 250), f"{i} {q.set}/{q.plate} {T:.1f} {Hl:.1f}", fill=(255, 255, 0)); W.append(im)
            if a.sheet:                                            # written at once: the kernel may stop this program
                c = 4; s = Image.new("RGB", (480 * c, 270 * -(-len(W) // c))); [s.paste(w, (480 * (k % c), 270 * (k // c))) for k, w in enumerate(W)]; s.save(a.sheet, quality=88)
    print(f"{n} shots looked at, {len(W)} to look at")
