"""The fire of Ibrahim, Part 6 (21:68-70), as drawings that a film lays over its plates (renderer/js/fire3d.js): a loop of tall flames, computed as a flow of
hot gas (numpy, no Blender, no photo): buoyancy, small whirls, cooling. One drawing is WX x WY pixels of PPM pixels a metre; its foot is the middle of the lower edge.

  data/plates3d/_bvenv/bin/python -I pipeline/plates3d/fire3d.py draft | build  -> data/plates3d/[_lo/]fire/tall/NNN.png, meta.json
Only flames: no person, no thing. The film places several of them, mirrored and in other moments of the loop, so that no repetition is seen.
"""
import json
import shutil
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.fft import dct, dst, idct, idst
from scipy.ndimage import gaussian_filter, map_coordinates, maximum_filter, minimum_filter, zoom

R = Path(__file__).resolve().parents[2]
WX, WY, PPM, FPS, N, FADE = 512, 576, 100, 30, 120, 30                            # 5.1 x 5.8 m; 120 drawings = 4 s; the last 30 melt into the first ones

UP, LIFT, COOL, CURL, AIR, SWELL = 2.5, 10.0, (.56, .95), 6.0, 7.0, 9.0            # the draught of the whole fire (m/s), the lift of hot gas, how fast it cools, small whirls, restless air, how the gas swells


def noise(shape, cell, rg):
    n = tuple(int(np.ceil(s / cell)) + 3 for s in shape); return zoom(rg.random(n), cell, order=3)[:shape[0], :shape[1]]


class Flow:
    def __init__(self, k, seed=3):
        self.k, self.rg = k, np.random.default_rng(seed); self.nx, self.ny = nx, ny = int(WX * k), int(WY * 1.18 * k); z = np.zeros((nx, ny)); self.u, self.v, self.T = z.copy(), z.copy(), z.copy(); self.X, self.Y = np.meshgrid(np.arange(nx), np.arange(ny), indexing="ij"); self.x, self.y = self.X / k / PPM - WX / 2 / PPM, self.Y / k / PPM
        ex, ey = 2 * np.cos((np.arange(nx) + 1) * np.pi / nx) - 2, 2 * np.cos((2 * np.arange(ny) + 1) * np.pi / (2 * ny)) - 2; self.lap = ex[:, None] + ey[None]
        self.beds = [(self.rg.random((64, 256)), a, b) for a, b in ((.8, 1.2), (2.3, 2.4), (6.5, 4.0))]; self.wind = [self.rg.uniform(0, 6.28, (4,)) for _ in range(6)]

    def adv(self, f, u, v, s=1):
        return map_coordinates(f, (self.X - s * u, self.Y - s * v), order=1, mode="constant")

    def sharp(self, f, u, v):                                                         # there and back: keeps the edges of the tongues
        a = self.adv(f, u, v); b = self.adv(a, u, v, -1); q = a + .5 * (f - b); lo, hi = self.adv(minimum_filter(f, 3), u, v), self.adv(maximum_filter(f, 3), u, v); return np.clip(q, lo, hi)

    def bed(self, t):
        """What burns on the ground: patches that come and go, stronger in the middle."""
        x = self.x[:, 0]; q = 0
        for g, f, w in self.beds:
            q = q + map_coordinates(g, ((t * w * 1.3) * np.ones_like(x), (x + 9) * f * 3.6), order=3, mode="grid-wrap")
        q = q / 3; return np.clip((q - .41) / .16, 0, 1) ** .8 * np.clip((2.02 - np.abs(x)) / .70, 0, 1)

    def step(self, t, dt):
        k = self.k * PPM * dt; up = UP * np.clip(self.y / .9, .15, 1); u, v = self.u * k, (self.v + up) * k; T = self.sharp(self.T, u, v); self.u, self.v = self.adv(self.u, u, v), self.adv(self.v, u, v)
        h = np.exp(-(self.y / .13) ** 2); b = self.bed(t)[:, None]; T = np.maximum(T, b * h)
        T = np.clip(T - dt * (COOL[0] + COOL[1] * T ** 2.2 + .16 * np.clip(self.y - 3.0, 0, 9)), 0, 1); T = T + dt * 1.6 * (gaussian_filter(T, 1.0) - T)           # it gives its heat away
        self.v += dt * LIFT * T - dt * .9 * self.v; self.u -= dt * .9 * self.u
        w = np.gradient(self.v, axis=0) - np.gradient(self.u, axis=1); a = np.abs(gaussian_filter(w, 1.5)); gx, gy = np.gradient(a); m = np.hypot(gx, gy) + 1e-3; e = CURL * dt * self.k; self.u += e * gy / m * w; self.v -= e * gx / m * w      # the small whirls keep turning
        for i, (p, q, r, s) in enumerate(self.wind):                                    # the air around is never still
            f = .9 * 1.6 ** i; self.u += dt * AIR / (1 + .35 * i) * np.sin(f * 1.5 * (self.y - UP * 1.2 * t) + p) * np.cos(f * self.x * 1.3 + q + t * .6) * np.clip(self.y / .5, 0, 1) * np.clip(T * 6, 0, 1)
        div = np.diff(self.u, axis=0, append=0) + np.diff(self.v, axis=1, append=0) - dt * SWELL * b * h / self.k                                                     # the gas swells where it burns
        q = idct(idst(dct(dst(div, 2, axis=0), 4, axis=1) / self.lap, 2, axis=0), 4, axis=1); self.u -= np.diff(q, axis=0, prepend=0); self.v -= np.diff(q, axis=1, prepend=q[:, :1])
        self.T = T


STOPS = [(0.0, (120, 18, 0)), (.16, (176, 36, 2)), (.34, (232, 82, 8)), (.55, (253, 142, 26)), (.78, (255, 196, 74)), (1.0, (255, 234, 158))]


def paint(T):
    """Heat -> colour and cover: red thin edges, orange body, pale yellow heart."""
    T = np.clip(T, 0, 1); p = [s[0] for s in STOPS]; q = np.clip(T * 1.10, 0, 1) ** .92; c = np.stack([np.interp(q, p, [s[1][i] for s in STOPS]) for i in range(3)], -1); a = np.clip((T - .045) / .36, 0, 1) ** 1.25 * .97; return np.dstack([c, a * 255])


def foot():
    """The fire does not stand on a straight line: its lower edge is a shallow bow with small tongues, and it is soft."""
    x = np.arange(WX); u = (x - WX / 2) / (WX / 2); rg = np.random.default_rng(12); n = sum(a * np.interp(x / WX * m, np.arange(m + 1), rg.random(m + 1)) for m, a in ((9, 26), (23, 15), (51, 8))); y = 2 + 46 * u ** 2 + n - 12
    return np.clip((WY - 1 - np.arange(WY)[:, None] - y[None]) / 20, 0, 1) ** 1.3


def run(out, k, sub):
    t0 = time.time(); f = Flow(k); dt = 1 / FPS / sub; warm = int(3.2 * FPS); H = []
    for i in range(warm + N + FADE):
        for j in range(sub):
            f.step((i + j / sub) / FPS, dt)
        if i >= warm:
            T = f.T[:, :int(WY * k)].T[::-1]; H.append(zoom(T, 1 / k, order=1)[:WY, :WX] if k != 1 else T)
        if i % 40 == 0:
            print(i, round(time.time() - t0), "s, top", round(float((f.T > .1).any(0).nonzero()[0].max()) / k / PPM, 2) if (f.T > .1).any() else 0, "speed", round(float(np.abs(f.v).max()), 1), flush=True)
    shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True); y = np.arange(WY)[:, None]; x = np.arange(WX)[None]; edge = np.clip(np.minimum(x, WX - 1 - x) / 26, 0, 1) * np.clip(y / 40, 0, 1); mask = foot()
    for i in range(N):
        T = H[i] if i >= FADE else (lambda w: H[i] * w + H[N + i] * (1 - w))(.5 - .5 * np.cos(np.pi * (i + .5) / FADE)); Q = paint(T * edge); Q[..., 3] *= mask; Image.fromarray(Q.round().astype(np.uint8)).save(out / f"{i:03d}.png")
    (out / "meta.json").write_text(json.dumps({"n": N, "fps": FPS, "w": WX, "h": WY, "ppm": PPM, "foot": [WX / 2, WY - 22]})); print("done", round(time.time() - t0), "s")


if __name__ == "__main__":
    run(R / "data/plates3d" / ("_lo/fire/tall" if sys.argv[1] == "draft" else "fire/tall"), *((.5, 2) if sys.argv[1] == "draft" else (1.0, 3)))
