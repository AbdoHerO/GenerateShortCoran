"""The contact sheet of the actors tool: finished npz files, the skinning of docs/story_films/ENGINE.md, a small lit renderer (moderngl on EGL)."""
import json

import numpy as np
from PIL import Image, ImageDraw

from actors_base import LIB, axq, qmat, qmul, qrot, slerp

_A, _M, _T = {}, {}, {}


def load(name):
    if name not in _A:
        z = np.load(LIB / f"{name}.npz", allow_pickle=False); a = {k: z[k] for k in z.files if k not in ("parts", "bones")}
        a["parts"] = json.loads(str(z["parts"])); a["bones"] = json.loads(str(z["bones"])); _A[name] = a
    return _A[name]


def moves(kind="moves"):
    if kind not in _M: _M[kind] = np.load(LIB / f"{kind}.npz", allow_pickle=False)
    return _M[kind]


def turns(a, move, t, kind="moves"):
    """(turns of the bones, way of the pelvis in metres) of a movement at second t on this actor."""
    B = len(a["parents"])
    if move in ("rest", ""): return np.tile([0, 0, 0, 1.0], (B, 1)), np.zeros(3)
    z = moves(kind); q, p = z[f"{move}/q"], z[f"{move}/p"]; fps, loop = float(z[f"{move}/fps"]), int(z[f"{move}/loop"]); n = len(q); f = t * fps
    f = f % n if loop else min(f, n - 1); i = int(f); k = (i + 1) % n if loop else min(i + 1, n - 1); u = f - i                 # as in script.py: a loop goes from its last frame to its first
    return slerp(q[i].astype(float), q[k].astype(float), u), (p[i] * (1 - u) + p[k] * u) * leg(a)


def leg(a):
    """What the way of the pelvis is multiplied by (as in script.py): its height in the rest pose; for animals the height of the highest joint."""
    r = a["rest"][:, 2, 3]; return float(r[a["bones"].index("pelvis")]) if "pelvis" in a["bones"] else float(r.max())


def places(a, q, p):
    r = a["rest"][:, :3, 3]; out = np.zeros_like(r, dtype=float); par = a["parents"]
    for b in range(len(par)): out[b] = r[b] + p if par[b] < 0 else out[par[b]] + qrot(q[par[b]], r[b] - r[par[b]])
    return out


def skin(a, q, p):
    """Posed vertices and normals: v' = sum w (P_b + R(q_b) (v - rest_b))."""
    P = places(a, q, p); R = qmat(q); r = a["rest"][:, :3, 3]; J, W = a["joints"].astype(int), a["weights"][..., None]; v = a["pos"][:, None] - r[J]
    x = (W * (P[J] + np.einsum("nkij,nkj->nki", R[J], v))).sum(1); n = (W * np.einsum("nkij,nj->nki", R[J], a["nrm"])).sum(1)
    return x, n / np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True)), P


VS = """#version 330
uniform mat4 VP, LP; in vec3 P, N; in vec2 T; out vec3 w, n; out vec2 t; out vec4 s;
void main() { w = P; n = N; t = T; s = LP * vec4(P + N * .012, 1); gl_Position = VP * vec4(P, 1); }"""
FS = """#version 330
uniform sampler2D tex; uniform sampler2DShadow sh; uniform vec3 col, eye, L; uniform float rough; uniform int has, cut, mode; in vec3 w, n; in vec2 t; in vec4 s; out vec4 o;
void main() {
  vec4 a = has > 0 ? texture(tex, t) : vec4(1); if (cut > 0 && a.a < .45) discard;
  vec3 c = has > 0 ? pow(a.rgb, vec3(2.2)) * col : col, V = normalize(eye - w), N = normalize(n); if (!gl_FrontFacing) { N = -N; c *= .55; }
  vec3 G = normalize(cross(dFdx(w), dFdy(w))); if (dot(G, V) < 0.) G = -G; if (mode != 3) N = normalize(mix(G, N, smoothstep(.25, .85, dot(N, G))));   // skinned normals of a skirt may point away from the way the cloth now faces
  if (mode == 1) { o = vec4(N * .5 + .5, 1); return; } if (mode == 2) { o = vec4(gl_FrontFacing ? vec3(.2, .7, .3) : vec3(1, .1, .1), 1); return; }
  vec3 q = s.xyz / s.w * .5 + .5; float k = 0.; vec2 px = 1. / vec2(textureSize(sh, 0)); for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) k += texture(sh, vec3(q.xy + vec2(i, j) * px * 1.3, q.z - .0012)); k /= 25.; if (any(lessThan(q.xy, vec2(.003))) || any(greaterThan(q.xy, vec2(.997))) || q.z > .999) k = 1.;
  vec3 H = normalize(L + V); float nl = max(dot(N, L), 0.), nh = max(dot(N, H), 0.), r2 = pow(rough, 4.), d = nh * nh * (r2 - 1.) + 1.; float sp = r2 / (3.1416 * d * d) * .04 * .25 * 3.;
  vec3 sky = mix(vec3(.30, .27, .25), vec3(.52, .60, .72), N.z * .5 + .5) * 1.05; float rim = pow(1. - max(dot(N, V), 0.), 3.) * max(dot(N, normalize(vec3(-.6, .8, .5))), 0.);
  vec3 x = c * (nl * k * vec3(2.9, 2.62, 2.25) + sky) + nl * k * sp * vec3(2.9, 2.6, 2.2) + rim * vec3(.35, .4, .5) * .6;
  x *= .52; x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14); o = vec4(pow(clamp(x, 0., 1.), vec3(1. / 2.2)), 1); }"""
DV = "#version 330\nuniform mat4 VP; in vec3 P; in vec2 T; out vec2 t; void main() { t = T; gl_Position = VP * vec4(P, 1); }"
DF = "#version 330\nuniform sampler2D tex; uniform int has, cut; in vec2 t; void main() { if (cut > 0 && has > 0 && texture(tex, t).a < .45) discard; }"


def look_at(eye, to, up=(0, 0, 1)):
    f = np.asarray(to, float) - eye; f /= np.linalg.norm(f); s = np.cross(f, up); s /= np.linalg.norm(s); u = np.cross(s, f); m = np.eye(4)
    m[0, :3], m[1, :3], m[2, :3] = s, u, -f; m[:3, 3] = -m[:3, :3] @ eye; return m


def persp(fov, asp, a=.05, b=60):
    f = 1 / np.tan(np.radians(fov) / 2); return np.array([[f / asp, 0, 0, 0], [0, f, 0, 0], [0, 0, (a + b) / (a - b), 2 * a * b / (a - b)], [0, 0, -1, 0]])


class Look:
    def __init__(self, W, H):
        import moderngl
        self.gl = moderngl; self.t = {}; self.c = moderngl.create_context(standalone=True, backend="egl"); self.W, self.H = W, H; c = self.c
        self.p = c.program(vertex_shader=VS, fragment_shader=FS); self.d = c.program(vertex_shader=DV, fragment_shader=DF)
        self.ms = c.framebuffer([c.renderbuffer((W, H), samples=4)], c.depth_renderbuffer((W, H), samples=4)); self.fb = c.framebuffer([c.renderbuffer((W, H))])
        self.st = c.depth_texture((1536, 1536)); self.st.compare_func = "<="; self.st.filter = (moderngl.LINEAR, moderngl.LINEAR); self.st.repeat_x = self.st.repeat_y = False; self.sb = c.framebuffer(depth_attachment=self.st)

    def tex(self, f):
        if f not in self.t:
            im = Image.open(LIB / f).convert("RGBA").transpose(Image.FLIP_TOP_BOTTOM); t = self.c.texture(im.size, 4, im.tobytes()); t.build_mipmaps(); t.filter = (self.gl.LINEAR_MIPMAP_LINEAR, self.gl.LINEAR); t.anisotropy = 4; self.t[f] = t
        return self.t[f]

    def shot(self, x, n, a, eye, to, fov, mode=0, floor=True):
        c = self.c; L = np.array([-.55, -.62, .78]); L /= np.linalg.norm(L); mid = x.mean(0); r = max(1.1, np.abs(x - mid).max() * 1.15)
        Lm = look_at(mid + L * 4, mid, (0, 0, 1)); o = np.diag([1 / r, 1 / r, -1 / 5, 1.0]); o[2, 3] = -.6; LP = o @ Lm
        VP = persp(fov, self.W / self.H) @ look_at(np.asarray(eye, float), to); buf = np.concatenate([x, n, a["uv"]], 1).astype("f4")
        vb = c.buffer(buf.tobytes()); ib = c.buffer(a["idx"].astype("u4").tobytes()); vm = c.vertex_array(self.p, [(vb, "3f 3f 2f", "P", "N", "T")], ib); dm = c.vertex_array(self.d, [(vb, "3f 12x 2f", "P", "T")], ib)
        w = lambda pr, k, m: pr[k].write(m.T.astype("f4").tobytes())        # noqa: E731
        self.sb.use(); self.sb.clear(depth=1.0); c.enable(c.DEPTH_TEST); c.disable(c.CULL_FACE); w(self.d, "VP", LP)
        for q in a["parts"]:
            self.d["has"] = int(bool(q["tex"])); self.d["cut"] = int(q.get("cutout", False))
            if q["tex"]: self.tex(q["tex"]).use(0)
            dm.render(vertices=q["count"] * 3, first=q["first"] * 3)
        self.ms.use(); self.ms.clear(.20, .21, .23); w(self.p, "VP", VP); w(self.p, "LP", LP); self.p["eye"] = tuple(eye); self.p["L"] = tuple(L); self.p["sh"] = 1; self.p["tex"] = 0; self.st.use(1); self.p["mode"] = mode
        if floor:
            g = np.array([[-9, -9, 0], [9, -9, 0], [9, 9, 0], [-9, -9, 0], [9, 9, 0], [-9, 9, 0]], "f4"); fl = np.concatenate([g, np.tile([0, 0, 1.0], (6, 1)), np.zeros((6, 2))], 1).astype("f4")
            self.p["mode"] = 0; self.p["has"] = 0; self.p["cut"] = 0; self.p["col"] = (.10, .105, .115); self.p["rough"] = 1.0; c.vertex_array(self.p, [(c.buffer(fl.tobytes()), "3f 3f 2f", "P", "N", "T")]).render(); self.p["mode"] = mode
        for q in a["parts"]:
            self.p["has"] = int(bool(q["tex"])); self.p["cut"] = int(q.get("cutout", False)); self.p["col"] = tuple(q["col"]); self.p["rough"] = float(q["rough"])
            if q["tex"]: self.tex(q["tex"]).use(0)
            vm.render(vertices=q["count"] * 3, first=q["first"] * 3)
        c.copy_framebuffer(self.fb, self.ms); im = Image.frombytes("RGB", (self.W, self.H), self.fb.read(components=3)).transpose(Image.FLIP_TOP_BOTTOM)
        for z in (vb, ib, vm, dm): z.release()
        return im


def sheet(out, cells, W=300, H=440, cols=8, mode=0):
    """cells: actor:move:seconds[:yaw[:view]]; view = body (default), head, top (chest and arms), low (legs), hand, far."""
    lk = Look(W, H); n = len(cells); cols = min(cols, n); rows = (n + cols - 1) // cols; im = Image.new("RGB", (cols * W, rows * H)); d = ImageDraw.Draw(im)
    for k, cell in enumerate(cells):
        s = cell.split(":") + [""] * 5; act, mv, t, yaw, view = s[0], s[1] or "rest", float(s[2] or 0), float(s[3] or 0), s[4] or "body"; a = load(act)
        q, p = turns(a, mv, t, "moves" if "pelvis" in a["bones"] else {"cat": "moves_cat", "horse": "moves_horse"}.get(act.rstrip("0123456789"), "moves_animal")); x, nn, P = skin(a, q, p); r = axq([0, 0, 1], yaw); x, nn, P = qrot(r, x), qrot(r, nn), qrot(r, P)
        h = float(a["height"]); lo, hi = x.min(0), x.max(0); mid = (lo + hi) / 2; b = a["bones"]
        if view == "head" and "head" in b: c = P[b.index("head")] + [0, 0, .09 * h / 1.75]; eye = c + np.array([.0, -1.5, .12]); fov = 17
        elif view == "top" and "spine_03" in b: c = P[b.index("spine_03")] + [0, 0, .02]; eye = c + np.array([.0, -2.6, .25]); fov = 24
        elif view == "low" and "calf_l" in b: c = (P[b.index("calf_l")] + P[b.index("calf_r")]) / 2; eye = c + np.array([.0, -2.8, .5]); fov = 24
        elif view in ("hand", "handr") and "hand_l" in b: c = P[b.index("hand_l" if view == "hand" else "hand_r")]; eye = c + np.array([.0, -1.3, .25]); fov = 18
        else:
            size = max(hi[2] - 0, (hi[0] - lo[0]) * H / W * .95, .6 * h); c = np.array([mid[0], mid[1], size / 2]); D = 5.2; eye = c + np.array([0, -D, .55]); fov = np.degrees(2 * np.arctan(size * .56 / D))
        g = lk.shot(x, nn, a, eye, c, fov, mode); im.paste(g, (k % cols * W, k // cols * H)); d.text((k % cols * W + 6, k // cols * H + 5), cell, fill=(255, 255, 255))
    if im.width > 2400: im = im.resize((2400, im.height * 2400 // im.width), Image.LANCZOS)
    im.save(out, quality=92); return im
