"""The camera of the 16:9 story films: Blender places (stage.py) + 3D actors that move (actors.py) + light, focus, haze, colour -> frames (docs/story_films/ENGINE.md).

  BP=data/plates3d/_bvenv/bin/python
  $BP -I -X utf8 pipeline/film3d/engine.py still <film> 3.2,10,... <out.jpg>       one sheet of finished frames (seconds of the film)
  $BP -I -X utf8 pipeline/film3d/engine.py video <film> <out.mp4> [--from a --to b] [--part k/n]
  film = pipeline/film3d/films/<film>.py: FILM = {"shots": [Shot(...), ...], "duration": s, "audio": path, ...} (written with script.py)

Every picture is a pure function of the time. One frame = plate layers as relief (depth) + actors in the same light (soft light from the probes, every lamp with
its shadow, both ways: the blind falls on the man, the man falls on the wall) -> lens (focus) -> light in the air -> bloom -> film colour, grain -> texts.
"""
import importlib
import json
import math
import os
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import moderngl  # noqa: E402
import numpy as np  # noqa: E402
import zstandard  # noqa: E402
from scipy.ndimage import maximum_filter, minimum_filter  # noqa: E402

import engine_math as em  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent.parent
PLATES, LIB = ROOT / "data/film3d/plates", ROOT / "data/actors3d/lib"
W, H, FPS = 1920, 1080, 24
NEAR = 0.06
MAXL = 4                                        # lamps that shine on the actors at once (the strongest ones)

HEAD = "#version 430\n"
IZ = "uniform sampler2D dz; const float dN = .05, dF = 400.; float iz(vec2 q){ return ((dF + dN) / (dF - dN) - texture(dz, q).r * 2. + 1.) * (dF - dN) / (2. * dF * dN) * " + str(NEAR) + "; }\n"      # NEAR / distance, from the depth picture
VS_FULL = HEAD + "in vec2 a; out vec2 uv; void main(){ uv = a * .5 + .5; gl_Position = vec4(a, 0, 1); }"
# shadow of the actors on anything: one small depth picture per lamp, aimed at the actors
SHADOW = """
uniform int nS; uniform mat4 Sm[2]; uniform vec4 Sp[2]; uniform vec2 Sq[2]; uniform sampler2D S0, S1;   // Sp: place of the lamp, size; Sq: distance of the actors, half width of the map in metres there
const vec2 K9[9] = vec2[9](vec2(0.235702, 0.000000), vec2(-0.301040, 0.275757), vec2(0.046116, -0.525025), vec2(0.379374, 0.494939), vec2(-0.696279, -0.123268), vec2(0.659671, -0.419458), vec2(-0.220802, 0.820651), vec2(-0.420540, -0.810234), vec2(0.912758, 0.333642));   // the points of the soft edge, turned by one angle per pixel
float sh1(sampler2D m, int i, vec3 w, float rnd){
  vec4 q = Sm[i] * vec4(w, 1); if (q.w <= .02) return 1.; vec2 c = q.xy / q.w; if (max(abs(c.x), abs(c.y)) > .985) return 1.;
  float d = distance(w, Sp[i].xyz), pen = Sp[i].w * max(d - Sq[i].x + .35, .06) / Sq[i].x, r = clamp(pen / d * Sq[i].x / Sq[i].y * .5, .0035, .09), s = 0.; c = c * .5 + .5; float a0 = rnd * 6.283, lim = d - clamp(Sq[i].y * .025, .0015, .03) - .02 * min(d, Sq[i].y * 2.) * r * 8.; mat2 R = r * mat2(cos(a0), sin(a0), -sin(a0), cos(a0));
  for (int k = 0; k < 9; k++) s += step(lim, textureLod(m, c + R * K9[k], 0.).r);
  vec2 e = smoothstep(vec2(1.), vec2(.86), abs(c * 2. - 1.)); return mix(1., s / 9., e.x * e.y);
}
"""
VS_SET = HEAD + "in vec3 p; in vec2 t; uniform mat4 VP; out vec2 uv; out vec3 w; void main(){ uv = t; w = p; gl_Position = VP * vec4(p, 1); }"
FS_SET = """in vec2 uv; in vec3 w; out vec4 o; uniform sampler2D A, G0, G1, G2, G3; uniform vec3 lv[4]; uniform int sg[4]; uniform float hasA; uniform vec4 blob[8]; uniform int nB;
""" + SHADOW + """
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  float a = hasA > .5 ? clamp((texture(A, uv).r - .5) * 2. + .5, 0., 1.) : 1.; if (a < .04) discard;
  vec3 c = texture(G0, uv).rgb * lv[0]; float s[2]; s[0] = s[1] = 1.;
#if !PLAIN
  float r = hash(gl_FragCoord.xy); if (nS > 0) s[0] = sh1(S0, 0, w, r); if (nS > 1) s[1] = sh1(S1, 1, w, r);
#endif
#if NG > 1
  c += texture(G1, uv).rgb * lv[1] * (sg[1] >= 0 ? mix(.12, 1., s[sg[1]]) : 1.);
#endif
#if NG > 2
  c += texture(G2, uv).rgb * lv[2] * (sg[2] >= 0 ? mix(.12, 1., s[sg[2]]) : 1.);
#endif
#if NG > 3
  c += texture(G3, uv).rgb * lv[3] * (sg[3] >= 0 ? mix(.12, 1., s[sg[3]]) : 1.);
#endif
#if !PLAIN
  for (int i = 0; i < nB; i++) { vec3 d = w - vec3(blob[i].xy, blob[i].z); float q = length(d * vec3(1, 1, 1.6)) / blob[i].w; c *= 1. - .62 * exp(-q * q * 2.2); }   // where feet and bodies touch the ground
#endif
  o = vec4(c, a);
}"""
FS_SKY = HEAD + "in vec2 uv; out vec4 o; uniform sampler2D G0; uniform vec3 lv; uniform mat3 M; uniform vec2 T; uniform vec2 tan_; void main(){ vec3 d = M * vec3((uv * 2. - 1.) * tan_, 1.); vec2 q = d.xy / d.z / T * .5 + .5; o = vec4(texture(G0, q).rgb * lv, 0.); }"
VS_SKIN = HEAD + """in vec3 p; in vec3 n; in vec4 j; in vec4 k; uniform mat4 B[80]; out vec3 op; out vec3 on;
void main(){ mat4 m = B[int(j.x)] * k.x + B[int(j.y)] * k.y + B[int(j.z)] * k.z + B[int(j.w)] * k.w; op = (m * vec4(p, 1)).xyz; on = normalize(mat3(m) * n); }"""
VS_ACT = HEAD + "in vec3 p; in vec3 n; in vec2 t; uniform mat4 VP; uniform mat4 X; out vec3 w; out vec3 N; out vec2 uv; void main(){ vec4 q = X * vec4(p, 1); w = q.xyz; N = mat3(X) * n; uv = t; gl_Position = VP * q; }"
FS_ACT = HEAD + """in vec3 w; in vec3 N; in vec2 uv; out vec4 o;
uniform vec3 cp, col; uniform float rough, kind, emit, wet; uniform int hasT, cut; uniform sampler2D T; uniform vec3 sh[9]; uniform float ground;
uniform int nL; uniform vec4 Lp[4], Ld[4]; uniform vec3 Lc[4]; uniform vec4 Lx[4]; uniform int Ls[4], Lt[4]; uniform mat4 Lm[4]; uniform sampler2D D0, D1, D2;   // Lp: place + kind; Ld: direction + cos of the cone; Lx: blend, size, visibility
""" + SHADOW + """
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float still(int k, vec3 q, float rnd){ vec4 c = Lm[k] * vec4(q, 1); if (c.w <= 0.) return 0.; vec2 u = c.xy / c.w * .5 + .5; if (min(u.x, u.y) < 0. || max(u.x, u.y) > 1.) return 0.; float d = distance(q, Lp[k].xyz), s = 0., a = rnd * 6.283; mat2 R = mat2(cos(a), sin(a), -sin(a), cos(a));
  vec3 m = Lt[k] == 0 ? texture(D0, u).rgb : Lt[k] == 1 ? texture(D1, u).rgb : texture(D2, u).rgb; if (d - .05 <= m.g) return 1.; if (d - .05 > m.b) return 0.;      // g, b: the nearest and the farthest thing within the soft edge: the same light all round
  for (int i = 0; i < 32; i++) { float g = a + float(i) * 2.39996; vec2 e = u + vec2(cos(g), sin(g)) * .0115 * sqrt((float(i) + .5) / 32.); s += step(d - .05, Lt[k] == 0 ? texture(D0, e).r : Lt[k] == 1 ? texture(D1, e).r : texture(D2, e).r); } return s / 32.; }
void main(){
  vec4 tx = hasT > 0 ? texture(T, uv) : vec4(1); if (cut > 0 && tx.a < .45) discard;
  vec3 a = (hasT > 0 ? pow(tx.rgb, vec3(2.2)) : vec3(1)) * col, V = normalize(cp - w), n = normalize(N); if (!gl_FrontFacing) n = -n; vec3 G = cross(dFdx(w), dFdy(w)); float gg = dot(G, G); G = gg > 1e-24 ? G / sqrt(gg) : n;          /* a sliver thinner than a pixel has no face: without this test it burns as a white spot */ if (dot(G, V) < 0.) G = -G; n = normalize(mix(G, n, smoothstep(.25, .85, dot(n, G))));     /* a robe that swings: its normals turn with the bones and may look away, the face of the cloth does not */ float r = hash(gl_FragCoord.xy + fract(w.xy));
  if (emit > 0.) { o = vec4(a * emit, 1); return; }
  vec3 e = sh[0] * .886227 + (sh[1] * n.y + sh[2] * n.z + sh[3] * n.x) * 1.023328 + (sh[4] * n.x * n.y + sh[5] * n.y * n.z + sh[7] * n.x * n.z) * .858086 + sh[6] * .247708 * (3. * n.z * n.z - 1.) + sh[8] * .429043 * (n.x * n.x - n.y * n.y);
  float ao = mix(.45, 1., smoothstep(0., .5, w.z - ground)) * (n.z < 0. ? 1. + .35 * n.z : 1.);
  vec3 c = max(e, vec3(0)) * .3183 * a * ao; float ro = clamp(rough, .30, 1.)       /* lower: the mirror of a bulb becomes one burning pixel */, gl = 2. / (ro * ro * ro * ro) - 2.;
  float s[2]; s[0] = nS > 0 ? sh1(S0, 0, w + n * .035, r) : 1.; s[1] = nS > 1 ? sh1(S1, 1, w + n * .035, r) : 1.;
  for (int k = 0; k < nL; k++) {
    vec3 l; float E;
    if (Lp[k].w > 2.5) { l = -Ld[k].xyz; E = 1.; } else { vec3 q = Lp[k].xyz - w; float d2 = dot(q, q); l = q / sqrt(d2); E = 1. / max(d2, .04);
      if (Lp[k].w > 1.5) E *= max(dot(-l, Ld[k].xyz), 0.) * 4.; else if (Lp[k].w > .5) E *= smoothstep(Ld[k].w, mix(Ld[k].w, 1., Lx[k].x), dot(-l, Ld[k].xyz)); }
    float nl = dot(n, l), wr = kind < .5 ? .22 : .12 + Lx[k].y * .5, f = max((nl + wr) / (1. + wr), 0.); f *= f > 0. ? 1. : 0.; if (f <= 0.) continue;
    float v = Lt[k] >= 0 ? still(k, w + n * .03, r) : Lx[k].z; if (Ls[k] >= 0) v *= s[Ls[k]];
    vec3 h = normalize(l + V); float nh = max(dot(n, h), 0.), sp = pow(nh, gl) * (gl + 8.) * .04 * (.04 + .96 * pow(clamp(1. - dot(V, h), 0., 1.), 5.)) * max(nl, 0.) * (kind > 1.5 && kind < 2.5 ? .30 * smoothstep(.0, .45, tx.g) : 1.);   // hair: only a soft shine, on the strands, not a grey patch
    c += Lc[k] * E * v * (a * f * .3183 * (kind < .5 ? mix(vec3(1.), vec3(1.25, .92, .82), 1. - smoothstep(-.1, .45, nl)) : vec3(1)) + sp);
  }
  float rim = pow(clamp(1. - dot(n, V), 0., 1.), 3.); c += max(e, vec3(0)) * .3183 * rim * (kind > .5 && kind < 1.5 ? .10 : .05);
  if (!(dot(c, vec3(1)) < 1e6)) c = a * .02;
  o = vec4(c, 1);
}"""
VS_DEP = HEAD + "in vec3 p; uniform mat4 VP; uniform mat4 X; uniform vec3 lp; out float d; void main(){ vec4 w = X * vec4(p, 1); d = distance(w.xyz, lp); gl_Position = VP * w; }"
FS_DEP = HEAD + "in float d; out float o; void main(){ o = d; }"
FS_DOWN = HEAD + IZ + "in vec2 uv; out vec4 o; uniform sampler2D s; uniform vec2 px; uniform float af, k, maxc; void main(){ vec4 c = vec4(0); for (int i = 0; i < 4; i++) { vec2 e = uv + px * vec2(i & 1, i >> 1) - px * .5; c.rgb += min(texture(s, e).rgb, vec3(60)); } c.a = iz(uv) * 4.; c *= .25; o = vec4(c.rgb, clamp((c.a - af) * k, -maxc, maxc)); }"
FS_BOK = HEAD + """in vec2 uv; out vec4 o; uniform sampler2D s; uniform vec2 px; uniform float maxc;
void main(){ vec4 c0 = texture(s, uv); vec3 c = c0.rgb; float w = 1., R = maxc, near_ = 0.; if (R < .6) { o = c0; return; }
  for (int i = 1; i < 22; i++) { float a = float(i) * 2.399963, l = sqrt(float(i) / 21.) * R; vec4 q = texture(s, uv + vec2(cos(a), sin(a)) * l * px); float cc = q.a > c0.a + .5 ? abs(q.a) : min(abs(q.a), abs(c0.a) + .3); float k = smoothstep(l - 1., l + 1., cc); if (q.a > c0.a + .5) near_ = max(near_, k * clamp(q.a / R, 0., 1.)); c += q.rgb * k; w += k; }
  o = vec4(c / w, max(abs(c0.a), near_ * R)); }"""
# closes the small gaps between the samples of the big blur
FS_BOK2 = HEAD + """in vec2 uv; out vec4 o; uniform sampler2D s; uniform vec2 px; void main(){ vec4 c0 = texture(s, uv); float R = min(c0.a, 17.) * .24; if (R < .55) { o = c0; return; } vec3 c = c0.rgb; float w = 1.;
  for (int i = 0; i < 7; i++) { float a = float(i) * .8976 + .4; vec4 q = texture(s, uv + vec2(cos(a), sin(a)) * R * (i % 2 == 0 ? 1. : .6) * px); float k = smoothstep(.2, .7, q.a / max(c0.a, .01)); c += q.rgb * k; w += k; } o = vec4(c / w, c0.a); }"""
FS_BLUR = HEAD + "in vec2 uv; out vec4 o; uniform sampler2D s; uniform vec2 d; void main(){ o = texture(s, uv) * .227027 + (texture(s, uv + d * 1.384615) + texture(s, uv - d * 1.384615)) * .316216 + (texture(s, uv + d * 3.230769) + texture(s, uv - d * 3.230769)) * .070270; }"
FS_BRIGHT = HEAD + "in vec2 uv; out vec4 o; uniform sampler2D s; uniform float th; void main(){ vec3 c = texture(s, uv).rgb; float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(th, th * 3., l), 1); }"
# light in the air: how much of a lamp's beam lies on the way of the eye (the beam knows the window, the blind and the actors)
FS_AIR = HEAD + IZ + """in vec2 uv; out vec4 o; uniform sampler2D s; uniform vec3 cp, r, u, f; uniform vec2 tan_; uniform float time, dens, haze; uniform vec3 hazeC; uniform int nL; uniform vec4 Lp[3], Ld[3]; uniform vec3 Lc[3]; uniform vec2 Lx[3]; uniform int Lt[3], Ls[3]; uniform mat4 Lm[3]; uniform sampler2D D0, D1, D2, NZ;
""" + SHADOW + """
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){ vec2 q = (uv * 2. - 1.) * tan_; vec3 dir = f + r * q.x + u * q.y; float z = """ + f"{NEAR}" + """ / max(iz(uv), 1e-5), far = min(z, 14.), rnd = hash(gl_FragCoord.xy); vec3 c = vec3(0); float L = length(dir);
  const int N = 16; for (int i = 0; i < N; i++) { float t = (float(i) + rnd) / float(N); t *= t; t *= far; float dt = 2. * sqrt(t / far) * far / float(N) * L; vec3 w = cp + dir * t; float n = texture(NZ, w.xy * .11 + vec2(time * .006, w.z * .13)).r * texture(NZ, w.yz * .23 + vec2(w.x * .1, -time * .011)).r * 2.6 + .25;
    for (int k = 0; k < nL; k++) { vec3 l; float E = 1.; if (Lp[k].w < 2.5) { vec3 d = Lp[k].xyz - w; float d2 = dot(d, d); l = d / sqrt(d2); E = 1. / max(d2, .15); if (Lp[k].w > .5) E *= smoothstep(Ld[k].w, mix(Ld[k].w, 1., Lx[k].x), dot(-l, Ld[k].xyz)); } else l = -Ld[k].xyz; if (E < 1e-4) continue;
      if (Lt[k] >= 0) { vec4 m = Lm[k] * vec4(w, 1); if (m.w <= 0.) continue; vec2 e = m.xy / m.w * .5 + .5; if (min(e.x, e.y) < 0. || max(e.x, e.y) > 1.) continue; float dd = distance(w, Lp[k].xyz); if (dd > (Lt[k] == 0 ? texture(D0, e).r : Lt[k] == 1 ? texture(D1, e).r : texture(D2, e).r)) continue; }
      if (Ls[k] >= 0) { vec4 m = Sm[Ls[k]] * vec4(w, 1); if (m.w > .02 && max(abs(m.x), abs(m.y)) < m.w) { vec2 e = m.xy / m.w * .5 + .5; if (distance(w, Sp[Ls[k]].xyz) > (Ls[k] == 0 ? texture(S0, e).r : texture(S1, e).r)) continue; } }
      float cs = dot(normalize(dir), l); c += Lc[k] * E * n * dt * (.05 + .17 * pow(max(cs, 0.), 3.)); } }
  o = vec4(c * dens, 1. - exp(-haze * min(z, 200.))); }"""
FS_FINAL = HEAD + """in vec2 uv; out vec4 o; uniform sampler2D s, b, g0, g1, air; uniform sampler3D lut; uniform vec3 hazeC; uniform float maxc, bloom, vig, expo; uniform vec4 flash;
void main(){ vec2 d = uv - .5; float r2 = dot(d, d); vec4 c = texture(s, uv); vec3 q = c.rgb;
  if (maxc > .6) { vec4 m = texture(b, uv); q = mix(q, m.rgb, smoothstep(.45, 1.3, m.a)); }
  vec4 a = texture(air, uv); q = mix(q, hazeC, a.a) + a.rgb; q += (texture(g0, uv).rgb * .55 + texture(g1, uv).rgb * .45) * bloom; q = q * expo * (1. - vig * smoothstep(.08, .62, r2 * vec3(1.0)).x) + flash.rgb * flash.a;
  vec3 l = clamp((log2(max(q, vec3(1e-6))) + 12.) / 18., 0., 1.); q = texture(lut, l * (32. / 33.) + .5 / 33.).rgb; o = vec4(q, dot(q, vec3(.299, .587, .114))); }"""
FS_EDGE = HEAD + """in vec2 uv; out vec4 o; uniform sampler2D s, NZ; uniform vec2 px, gs; uniform float seed, grain, fade;
void main(){ vec4 m = texture(s, uv); float a = textureOffset(s, uv, ivec2(-1, -1)).a, b = textureOffset(s, uv, ivec2(1, -1)).a, c = textureOffset(s, uv, ivec2(-1, 1)).a, e = textureOffset(s, uv, ivec2(1, 1)).a, lo = min(m.a, min(min(a, b), min(c, e))), hi = max(m.a, max(max(a, b), max(c, e))); vec3 q = m.rgb;
  if (hi - lo > max(.025, hi * .11)) { vec2 d = vec2(-((a + b) - (c + e)), (a + c) - (b + e)); float r = max((a + b + c + e) * .03125, .0078); d = clamp(d / (min(abs(d.x), abs(d.y)) + r), -8., 8.) * px; vec4 A = .5 * (texture(s, uv + d * (1. / 3. - .5)) + texture(s, uv + d * (2. / 3. - .5))), B = A * .5 + .25 * (texture(s, uv - d * .5) + texture(s, uv + d * .5)); q = B.a < lo || B.a > hi ? A.rgb : B.rgb; }
  float n = texture(NZ, uv * gs + vec2(seed * .37, seed * .71)).g - .5; q += n * grain * (1. - .6 * q); o = vec4(q * fade, 1); }"""
FS_TEXT = HEAD + "in vec2 uv; out vec4 o; uniform sampler2D s; uniform vec4 box; uniform float op; void main(){ vec2 q = (uv - box.xy) / box.zw; if (min(q.x, q.y) < 0. || max(q.x, q.y) > 1.) discard; vec4 c = texture(s, vec2(q.x, 1. - q.y)); o = vec4(c.rgb, c.a * op); }"


def _lut(grade):
    """33^3 colours: film tone (AgX) and the grade: dict(punch, sat, shadow (tint of the darks), light (tint of the brights), lift)."""
    g = {"punch": 1.28, "sat": 1.12, "shadow": (1, 1, 1), "light": (1, 1, 1), "lift": 0.0} | (grade or {}); a = np.linspace(0, 1, 33) * 18 - 12; B, G_, R = np.meshgrid(a, a, a, indexing="ij")
    c = em.tonemap(2.0 ** np.stack([R, G_, B], -1), (g["punch"], g["sat"])); l = (c @ [.2126, .7152, .0722])[..., None]
    c = c * (np.array(g["shadow"]) * (1 - l) + np.array(g["light"]) * l) + g["lift"] * (1 - l) ** 3 * np.array([.8, .9, 1.1]); return np.clip(c, 0, 1).astype("f4")


def persp(p, r, u, f, tx, ty, near=0.05, far=400.0):
    V = np.eye(4); V[0, :3], V[1, :3], V[2, :3] = r, u, -np.asarray(f); V[:3, 3] = -V[:3, :3] @ p
    P = np.zeros((4, 4)); P[0, 0], P[1, 1], P[2, 2], P[2, 3], P[3, 2] = 1 / tx, 1 / ty, -(far + near) / (far - near), -2 * far * near / (far - near), -1; return P @ V


def basis(f):
    f = np.asarray(f, float); f = f / np.linalg.norm(f); r = np.cross(f, [0, 0, 1]); r = r / np.linalg.norm(r) if np.linalg.norm(r) > 1e-4 else np.array([1., 0, 0]); return r, np.cross(r, f), f


class Mesh:
    """An actor or a thing: its triangles by material, on the graphics side."""
    cache = {}

    def __init__(s, E, name):
        z = np.load(LIB / f"{name}.npz"); g = E.gl; s.name, s.n = name, len(z["pos"]); s.parts = json.loads(str(z["parts"])); s.skinned = "joints" in z.files and len(z["rest"]) > 1
        s.uv = g.buffer(z["uv"].astype("f4").tobytes()); s.idx = g.buffer(z["idx"].astype("u4").tobytes()); s.height = float(z["height"]) if "height" in z.files else 1.0
        s.bones, s.parents, s.rest = (json.loads(str(z["bones"])), z["parents"], z["rest"].astype(float)) if s.skinned else ([], None, None); s.src = g.buffer(np.hstack([z["pos"], z["nrm"]]).astype("f4").tobytes()); s.lo, s.hi = z["pos"].min(0), z["pos"].max(0)
        if s.skinned:
            s.w = g.buffer(z["joints"].astype("f4").tobytes() + b""); s.k = g.buffer(z["weights"].astype("f4").tobytes()); s.irest = np.linalg.inv(s.rest)
            s.skin = g.vertex_array(E.p_skin, [(s.src, "3f 3f", "p", "n"), (s.w, "4f", "j"), (s.k, "4f", "k")])
        s.tex = {}
        for q in s.parts:
            if q.get("tex") and q["tex"] not in s.tex:
                from PIL import Image
                im = Image.open(LIB / q["tex"]).convert("RGBA").transpose(Image.FLIP_TOP_BOTTOM); t = g.texture(im.size, 4, im.tobytes()); t.build_mipmaps(); t.filter = (moderngl.LINEAR_MIPMAP_LINEAR, moderngl.LINEAR); s.tex[q["tex"]] = t


class Body:
    """One mesh in one shot with its own posed copy of the points (two copies of one actor may stand in one picture)."""

    def __init__(s, E, name):
        s.m = Mesh.cache.setdefault(name, None) or Mesh.cache.update({name: Mesh(E, name)}) or Mesh.cache[name]; g = E.gl; m = s.m
        s.buf = g.buffer(reserve=m.n * 24) if m.skinned else m.src; s.va = g.vertex_array(E.p_act, [(s.buf, "3f 3f", "p", "n"), (m.uv, "2f", "t")], m.idx); s.vd = g.vertex_array(E.p_dep, [(s.buf, "3f 12x", "p")], m.idx)

    def pose(s, E, bones):
        """bones (B, 4, 4): where every bone is, in the space of the actor."""
        M = (bones @ s.m.irest).astype("f4").transpose(0, 2, 1); E.ms.use(); E.p_skin["B"].write(np.concatenate([M, np.zeros((80 - len(M), 4, 4), "f4")]).tobytes()); s.m.skin.transform(s.buf, moderngl.POINTS, s.m.n)


class Relief:
    """The surface of a layer: triangles in blocks, so that the dear part of the shader (shadows of the actors, their feet) runs only in the blocks it can touch."""

    def __init__(s, g, P, uv, T, at, shape, big=16):
        s.g, s.at, s.va = g, at, {}; s.vb = g.buffer(np.concatenate([P, uv], -1).astype("f4").tobytes()); s.ib = g.buffer(T.astype("u4").tobytes()); ny, nx = P.shape[0] - 1, P.shape[1] - 1; k = np.linspace(0, big, 6).astype(int)
        I = np.minimum(np.arange(shape[0])[:, None] * big + k, ny); J = np.minimum(np.arange(shape[1])[:, None] * big + k, nx); s.pts = P[I[:, None, :, None], J[None, :, None, :]].reshape(-1, 36, 3).astype("f4")      # points of every block

    def touched(s, Sm, Sp, Sq, near, blobs):
        """Blocks where a shadow or a foot may be; near[j]: the map of the lamp made small, the nearest thing in each part."""
        P = s.pts; t = np.zeros(len(P), bool); H = np.concatenate([P, np.ones((*P.shape[:2], 1), "f4")], -1)
        for M, q, (D, half), m in zip(Sm, Sp, Sq, near):
            c = H @ M.T.astype("f4"); w = np.maximum(c[..., 3], 1e-3); u, v = c[..., 0] / w, c[..., 1] / w; n = len(m); ins = (c[..., 3] > .02) & (np.abs(u) < 1.02) & (np.abs(v) < 1.02); d = np.linalg.norm(P - np.array(q[:3], "f4"), axis=-1)
            r = np.clip(q[3] * np.maximum(d - D + .35, .06) / D / d * D / half * .5, .0035, .09)[ins].max(initial=0); m = minimum_filter(m, 2 * math.ceil(r * n + .2) + 1, mode="nearest")      # as wide as the soft edge of the shadow (sh1)
            t |= (ins & (m[np.clip(((v * .5 + .5) * n).astype(int), 0, n - 1), np.clip(((u * .5 + .5) * n).astype(int), 0, n - 1)] < d - min(max(half * .025, .0015), .03))).any(1)
        for x, y, z, r in blobs:
            t |= (np.linalg.norm((P - np.array([x, y, z], "f4")) * np.array([1, 1, 1.6], "f4"), axis=-1) < 1.9 * r + .1).any(1)
        return t

    def render(s, P, t):
        """The blocks marked in t with the program P."""
        v = s.va.get(P.glo)
        if v is None:
            v = s.va[P.glo] = s.g.vertex_array(P, [(s.vb, "3f 2f", "p", "t")], s.ib, skip_errors=True)
        e = np.flatnonzero(np.diff(np.concatenate([[0], t.astype("i1"), [0]])))
        for a, b in zip(s.at[e[::2]], s.at[e[1::2]]):
            if b > a:
                v.render(vertices=int(b - a) * 3, first=int(a) * 3)


def few(iq, am, tol=5e-5, big=16):
    """Triangles of a relief on a grid of points: large squares where the surface is flat (inverse depth is linear there), small ones at edges and curves; no gaps where the sizes meet.
    iq (ny+1, nx+1): inverse depth of the points; am (ny, nx): the cells that are drawn. This renderer pays for every triangle and every cut 4x4 block, so a wall must not be 5000 squares."""
    sw = np.lib.stride_tricks.sliding_window_view; ny, nx = am.shape; W1 = nx + 1; free = am.copy(); used = np.zeros((ny + 1, nx + 1), bool); leaves, bl = [], []; nb0 = (nx + big - 1) // big
    S = big
    while S > 1:
        B = sw(iq, (S + 1, S + 1))[::S, ::S]; v = np.linspace(0, 1, S + 1); y, x = v[:, None], v[None]; c = lambda i, j: B[:, :, i, j][..., None, None]   # noqa: E731,B023
        ok = np.abs(B - ((c(0, 0) * (1 - x) + c(0, -1) * x) * (1 - y) + (c(-1, 0) * (1 - x) + c(-1, -1) * x) * y)).max((2, 3)) < tol; ok &= sw(free, (S, S))[::S, ::S].all((2, 3)); q = np.argwhere(ok) * S
        for i, j in q:
            free[i:i + S, j:j + S] = False
        leaves.append((S, q)); S //= 2
    leaves.append((1, np.argwhere(free))); at = lambda i, j: i * W1 + j; out = []   # noqa: E731
    for S, q in leaves:
        for di, dj in ((0, 0), (0, S), (S, 0), (S, S)):
            used[q[:, 0] + di, q[:, 1] + dj] = True
    for S, q in leaves:
        i, j = q[:, 0], q[:, 1]; ring = [(0, k) for k in range(S)] + [(k, S) for k in range(S)] + [(S, S - k) for k in range(S)] + [(S - k, 0) for k in range(S)]; R = np.array(ring); U = used[i[:, None] + R[:, 0], j[:, None] + R[:, 1]]; I = at(i[:, None] + R[:, 0], j[:, None] + R[:, 1]); four = U.sum(1) == 4
        a, b, c, d = (I[four][:, k * S] for k in range(4)); out += [np.stack([a, b, d], 1), np.stack([b, c, d], 1)]; K = i // big * nb0 + j // big; bl += [K[four], K[four]]
        for u, p, m, z in zip(U[~four], I[~four], at(i + S // 2, j + S // 2)[~four], K[~four]):
            p = p[u]; out.append(np.stack([np.full(len(p), m), p, np.roll(p, -1)], 1)); bl.append(np.full(len(p), z))
    T = np.concatenate(out); nb = nb0; k = np.concatenate(bl); o = np.argsort(k, kind="stable"); T, k = T[o], k[o]; ny_ = (ny + big - 1) // big; at_ = np.searchsorted(k, np.arange(ny_ * nb + 1)); return T, at_, (ny_, nb)


class Place:
    """A shot of a set: its layers as relief, light groups as pictures."""

    def __init__(s, E, name, shot):
        g = E.gl; d = PLATES / name / shot; s.meta = m = json.loads((d / "meta.json").read_text()); dc = zstandard.ZstdDecompressor(); rd = lambda n, t: np.frombuffer(dc.decompress((d / f"{n}.zst").read_bytes()), t)   # noqa: E731
        s.p, s.f, s.r, s.u = (np.array(m[k], float) for k in "pfru"); s.th, s.over = m["th"], m["over"]; s.layers, s.sky = [], None; T = (s.th * W / H * s.over, s.th * s.over); s.T = T; s.d, s.rd = d, rd; s.pics = {}
        for k in m["order"]:
            i = m["layers"][k]; w, h = i["w"], i["h"]
            if i.get("sky"):
                s.sky = (g.texture((w, h), 3, rd(f"sky_{i['groups'][0]}", "f2").reshape(h, w, 3)[::-1].tobytes(), dtype="f2"), i["groups"][0]); continue
            from scipy import ndimage as nd
            a = rd(f"{k}_a", "u1").reshape(h, w); q = rd(f"{k}_z", "f4").reshape(h, w); full = bool(a.min() > 250); near_, fill, qa, qb = s.split(q, a)
            def relief(q, a, n=5):
                nx, ny = w // n, h // n; X, Y = np.meshgrid(np.linspace(0, 1, nx + 1), np.linspace(0, 1, ny + 1)); iq = q[np.clip((Y * h).astype(int), 0, h - 1), np.clip((X * w).astype(int), 0, w - 1)]; z = m["near"] / np.maximum(iq, 1e-6)
                P = s.p + z[..., None] * (s.f + ((X * 2 - 1) * T[0])[..., None] * s.r + ((1 - Y * 2) * T[1])[..., None] * s.u); 
                am = nd.maximum_filter(a, 7)[np.clip(((np.arange(ny) + .5) * h / ny).astype(int), 0, h - 1)][:, np.clip(((np.arange(nx) + .5) * w / nx).astype(int), 0, w - 1)].ravel() > 4
                return Relief(g, P, np.stack([X, 1 - Y], -1), *few(iq, am.reshape(ny, nx)))
            one = {"name": k, "groups": i["groups"], "wh": (w, h), "va": relief(qa, a), "full": full, "A": None if full else g.texture((w, h), 1, a[::-1].tobytes()), "fill": fill, "near": None}
            if near_ is not None:                                 # what stands in front of something far behind it: a second skin with a clean edge
                b = np.minimum(a, (nd.gaussian_filter(near_.astype("f4"), .8) * 255).astype("u1")); one["near"] = {"va": relief(qb, b), "A": g.texture((w, h), 1, np.ascontiguousarray(b[::-1]).tobytes()), "full": False}
            s.layers.append(one)
        L = json.loads((PLATES / name / "lights.json").read_text()) if (PLATES / name / "lights.json").exists() else {"groups": [], "lights": [], "floor": 0}; s.lights, s.groups, s.floor = L["lights"], L["groups"], L["floor"]; s.screens = L.get("screens", {}); s.exposure = m["exposure"]
        f = PLATES / name / "probes.npz"; s.probe = dict(np.load(f)) if f.exists() else None; s.maps = {}
        for i, l in enumerate(s.lights):
            f = PLATES / name / f"light{i}.npz"
            if f.exists():
                z = np.load(f); D = z["d"].astype("f4"); q = 2 * math.ceil(.0115 * D.shape[0]) + 3; D = np.dstack([D, minimum_filter(D, q, mode="nearest"), maximum_filter(D, q, mode="nearest")]); s.maps[i] = (g.texture(D.shape[1::-1], 3, D[::-1].copy().tobytes(), dtype="f4"), z["m"], z["eye"]); s.maps[i][0].filter = (moderngl.NEAREST, moderngl.NEAREST)

    def release(s):
        """Give everything of the place back (a film of 300 shots goes through hundreds of places)."""
        for L in s.layers:
            for x in (L, L["near"]):
                if x:
                    [o.release() for o in (x["A"], x["va"].vb, x["va"].ib, *x["va"].va.values()) if o]
        for t in [*s.pics.get("tex", []), *[m[0] for m in s.maps.values()], *([s.sky[0]] if s.sky else [])]:
            t.release()
        s.layers, s.maps, s.pics, s.sky = [], {}, {}, None

    @staticmethod
    def split(q, a, D=56, k=1.12):
        """The edges where the depth jumps: (mask of the near side within D pixels, index of the colour the far side gets there, depth of the far skin, depth of the near skin)."""
        from scipy import ndimage as nd
        q = nd.grey_closing(q, 7)                                 # slits thinner than a cell stay painted on their surface
        hi, lo = nd.maximum_filter(q, 3), nd.minimum_filter(q, 3); E = (hi > lo * k) & (nd.minimum_filter(a, 3) > 200)
        if E.mean() < 2e-4:
            return None, None, q, q
        mid = np.sqrt(hi * np.maximum(lo, 1e-6)); d, (y, x) = nd.distance_transform_edt(~E, return_indices=True); near = (d < D) & (q > mid[y, x]) & (a > 100); far = ~near & (a > 200); own = np.arange(q.size).reshape(q.shape)
        y, x = nd.distance_transform_edt(~far, return_distances=False, return_indices=True); i = y * q.shape[1] + x; near &= q.ravel()[i] < q * .97; fill = np.where(near, i, own).astype("i4")
        d, (y, x) = nd.distance_transform_edt(~near, return_indices=True); near |= (d < 16) & (q > q[y, x] * .96) & (a > 100)      # the two skins overlap where the surface goes on: no crack
        y, x = nd.distance_transform_edt(~near, return_distances=False, return_indices=True); return near, fill, q.ravel()[fill], q[y, x]

    def pictures(s, E, levels, moving):
        """Per layer: [(texture, colour factor, group)]: what never changes during the shot is mixed once, the rest stays apart."""
        key = (tuple(moving), tuple(sorted((k, tuple(np.round(v, 4))) for k, v in levels.items() if k not in moving)))
        if s.pics.get("key") != key:
            for q in s.pics.get("tex", []):
                q.release()
            made, out = [], []
            for L in s.layers:
                w, h = L["wh"]; base = np.zeros((h, w, 3), np.float32); li, ln = [], []; two = L["near"] is not None
                def tex(a, f=False):
                    t = E.gl.texture((w, h), 3, np.ascontiguousarray((a.reshape(-1, 3)[L["fill"]] if f else a)[::-1]).astype("f2").tobytes(), dtype="f2"); made.append(t); return t
                for grp in L["groups"]:
                    a = s.rd(f"{L['name']}_{grp}", "f2").reshape(h, w, 3)
                    if grp in moving:
                        li.append((tex(a, two), grp)); two and ln.append((tex(a), grp))
                    else:
                        base += a * np.array(levels.get(grp, (1, 1, 1)), np.float32)
                out.append([(tex(base, two), None)] + li); L["near_li"] = [(tex(base), None)] + ln if two else None
            s.pics = {"key": key, "tex": made, "out": out}
        return s.pics["out"]

    def soft(s, at, levels):
        """Soft light (9 colours) and how much of each lamp is seen at a point: from the nearest probes."""
        if s.probe is None:
            return np.zeros((9, 3)), np.ones(len(s.lights))
        P = s.probe; d = np.linalg.norm(P["pos"] - at, axis=1); w = 1 / (d ** 3 + .02); w[np.argsort(d)[4:]] = 0; w /= w.sum()
        lv = np.array([levels.get(g, (1, 1, 1)) for g in s.groups]); return np.einsum("gpkc,p,gc->kc", P["sh"], w, lv), P["vis"] @ w


class Engine:
    def __init__(s, size=(W, H)):
        s.gl = g = moderngl.create_context(standalone=True, backend="egl"); s.w, s.h = size; g.enable(moderngl.DEPTH_TEST)
        P = lambda v, f, **k: g.program(vertex_shader=v, fragment_shader=f, **k)   # noqa: E731
        s.p_set = {(q, n): P(VS_SET, HEAD + f"#define PLAIN {q}\n#define NG {n}\n" + FS_SET) for q in (0, 1) for n in (1, 2, 3, 4)}; s.p_act, s.p_dep = P(VS_ACT, FS_ACT), P(VS_DEP, FS_DEP); s.p_skin = g.program(vertex_shader=VS_SKIN, varyings=["op", "on"])
        s.q = g.buffer(np.array([-1, -1, 1, -1, -1, 1, 1, 1], "f4").tobytes()); s.pp = {k: P(VS_FULL, f) for k, f in dict(sky=FS_SKY, down=FS_DOWN, bok=FS_BOK, bok2=FS_BOK2, blur=FS_BLUR, bright=FS_BRIGHT, air=FS_AIR, final=FS_FINAL, edge=FS_EDGE, text=FS_TEXT).items()}
        s.vq = {k: g.vertex_array(p, [(s.q, "2f", "a")]) for k, p in s.pp.items()}
        for p in [*s.p_set.values(), s.p_act, *s.pp.values()]:                 # fixed places of the pictures
            for i, n in enumerate(["G0", "G1", "G2", "G3", "A", "T", "S0", "S1", "D0", "D1", "D2", "NZ", "s", "b", "g0", "g1", "air", "lut", "dz"]):
                if n in p and isinstance(p[n], moderngl.Uniform) and p[n].fmt == "1i":
                    p[n] = i
        w, h = size; T = lambda q, c=4, d="f2": g.texture(q, c, dtype=d)   # noqa: E731
        s.main, s.depth = T(size), g.depth_texture(size); s.depth.compare_func = ""; s.depth.filter = (moderngl.NEAREST, moderngl.NEAREST); s.ms = g.framebuffer([s.main], s.depth); s.ldr = T(size, 4, "f1"); s.fldr = g.framebuffer([s.ldr])
        s.half = [T((w // 2, h // 2)) for _ in range(2)]; s.fhalf = [g.framebuffer([t]) for t in s.half]; s.qt = [[T((w // k, h // k)) for _ in range(2)] for k in (4, 12)]; s.fqt = [[g.framebuffer([t]) for t in a] for a in s.qt]
        s.air = [T((w // 4, h // 4)) for _ in range(2)]; s.fair = [g.framebuffer([t]) for t in s.air]; s.out = g.framebuffer([T(size, 4, "f1")]); s.S = 768
        s.sm = [T((s.S, s.S), 1, "f4") for _ in range(2)]; s.fsm = [g.framebuffer([t], g.depth_renderbuffer((s.S, s.S))) for t in s.sm]
        for t in s.half + s.air + sum(s.qt, []) + [s.main, s.ldr, s.depth]:
            t.repeat_x = t.repeat_y = False
        r = np.random.default_rng(5); n = r.random((256, 256)); from scipy import ndimage as nd
        c = sum(nd.gaussian_filter(r.random((256, 256)), q, mode="wrap") * q for q in (3, 7, 16)); c = (c - c.min()) / (c.max() - c.min()); s.nz = g.texture((256, 256), 2, np.stack([c, n], -1).astype("f4").tobytes(), dtype="f4"); s.luts, s.texts = {}, {}

    def full(s, name, fb, **u):
        p = s.pp[name]
        for k, v in u.items():
            if k in p:
                if isinstance(v, np.ndarray):
                    p[k].write(v.astype("f4").tobytes())
                else:
                    p[k] = v
        fb.use(); s.gl.disable(moderngl.DEPTH_TEST); s.vq[name].render(moderngl.TRIANGLE_STRIP); s.gl.enable(moderngl.DEPTH_TEST)

    def picture(s, S):
        """S = the state of one moment (script.py makes it): place, camera, levels, moving groups, bodies, look. Leaves the finished colours (linear) in s.main ... and draws s.out."""
        g = s.gl; pl = S["place"]; p, f, fov = S["cam"]; r, u, f = basis(f); ty = math.tan(math.radians(fov) / 2); tx = ty * W / H; VP = persp(p, r, u, f, tx, ty).T.astype("f4").tobytes(); lv = S["levels"]; one = (1.0, 1.0, 1.0)
        B = S["bodies"]; act = [b for b in B if b.get("casts", True)]
        for b in B:
            if b["body"].m.skinned:
                b["body"].pose(s, b["bones"])
        # --- the lamps: the strongest on the actors; the first two that may cast a shadow get a map aimed at the actors
        at = np.mean([b["at"] for b in act], 0) if act else p + f * 3; rad = max([np.linalg.norm(np.array(b["at"]) - at) + b.get("r", 1.05) for b in act], default=1.0); L = []
        for i, l in enumerate(pl.lights + [{"dir": (0, 0, -1), "angle": 360, "blend": .2, "size": .1, **q} for q in S.get("lamps", [])]):
            c = np.array(l["col"]) * l["energy"] * np.array(lv.get(l["group"], one)); q = np.array(l["loc"]); D = np.linalg.norm(q - at)
            if c.max() <= 0:
                continue
            k = {"POINT": 0, "SPOT": 1, "AREA": 2, "SUN": 3}[l["kind"]]; c = c if k == 3 else c / (4 * math.pi)
            mp_ = pl.maps.get(i) if i < len(pl.lights) else None
            if k == 3:
                q = mp_[2] if mp_ else at - np.array(l["dir"]) * 60; D = float(np.linalg.norm(at - q))
            L.append(dict(i=i, k=k, c=c, q=q, D=D, l=l, power=c.max() / (1 if k == 3 else max(D * D, .1)), map=mp_))
        L.sort(key=lambda a: -a["power"]); L = L[:MAXL]; sh = [a for a in L if a["D"] > .35 and a["l"].get("actors", True)][:2] if act else []
        g.enable(moderngl.DEPTH_TEST); g.disable(moderngl.BLEND); Sm, Sp, Sq = [], [], []
        for j, a in enumerate(sh):
            d = at - a["q"]; D = np.linalg.norm(d); R = min(rad, D * .95); half = R / math.sqrt(max(D * D - R * R, 1e-3)) if D > R * 1.05 else 2.2; half = min(half, 2.2); br, bu, bf = basis(d + 1e-5); M = persp(a["q"], br, bu, bf, half, half, .05, 200); fb = s.fsm[j]; fb.use(); fb.clear(1e4, 0, 0, 0)
            s.p_dep["VP"].write(M.T.astype("f4").tobytes()); s.p_dep["lp"] = tuple(a["q"])
            for b in act:
                s.p_dep["X"].write(np.asarray(b["X"]).T.astype("f4").tobytes()); b["body"].vd.render()
            Sm.append(M); Sp.append((*a["q"], a["l"]["size"] * (1 if a["k"] != 3 else 1.0))); Sq.append((D, half * D)); a["s"] = j
        near_ = [np.frombuffer(s.sm[j].read(), "f4").reshape(s.S // 16, 16, s.S // 16, 16).min((1, 3)) for j in range(len(sh))]
        slot = {a["i"]: a.get("s", -1) for a in L}
        for j in range(2):
            s.sm[j].use(6 + j)
        def shadows(P):
            if "nS" in P:
                P["nS"] = len(sh)
                if "Sm" in P and sh:
                    P["Sm"].write(np.array([m.T for m in Sm] + [np.eye(4)] * (2 - len(Sm)), "f4").tobytes()); P["Sp"].write(np.array(Sp + [(0,) * 4] * (2 - len(Sp)), "f4").tobytes()); P["Sq"].write(np.array(Sq + [(1, 1)] * (2 - len(Sq)), "f4").tobytes())
        # --- the place
        s.ms.use(); s.ms.clear(0, 0, 0, 0)
        if pl.sky:
            pl.sky[0].use(0); M = np.array([pl.r, pl.u, pl.f]) @ np.array([r, u, f]).T; P = s.pp["sky"]; P["M"].write(M.T.astype("f4").tobytes()); P["T"] = pl.T; P["tan_"] = (tx, ty); P["lv"] = tuple(lv.get(pl.sky[1], one)); g.disable(moderngl.DEPTH_TEST); s.vq["sky"].render(moderngl.TRIANGLE_STRIP); g.enable(moderngl.DEPTH_TEST)
        grp_s = {a["l"]["group"]: a["s"] for a in reversed(sh)}; blobs = [q for b in act for q in b.get("blobs", [])][:8]; mv = sorted(set(S["moving"]) | set(grp_s))[:3]; pics = pl.pictures(s, lv, mv); told = set()
        def layer(L_, li):
            lev, sg = [], []
            if L_["A"]:
                L_["A"].use(4)
            for i, (t, grp) in enumerate(li):
                t.use(i); lev.append(one if grp is None else tuple(lv.get(grp, one))); sg.append(grp_s.get(grp, -1))
            t = L_["va"].touched(Sm, Sp, Sq, near_, blobs)
            for plain, m in ((1, ~t), (0, t)):
                if not m.any():
                    continue
                P = s.p_set[plain, len(li)]
                if P.glo not in told:
                    told.add(P.glo); P["VP"].write(VP)
                    if not plain:
                        shadows(P); P["nB"] = len(blobs); P["blob"].write(np.array(blobs + [(0,) * 4] * (8 - len(blobs)), "f4").tobytes())
                P["hasA"] = 0.0 if L_["full"] else 1.0; P["lv"].write(np.array(lev, "f4").tobytes()) if P["lv"].array_length == len(li) else P["lv"].write(np.array(lev + [(0, 0, 0)] * (4 - len(lev)), "f4").tobytes()[:P["lv"].array_length * 12])
                if "sg" in P:
                    P["sg"].write(np.array(sg + [-1] * (4 - len(sg)), "i4").tobytes()[:P["sg"].array_length * 4])
                L_["va"].render(P, m)
        g.enable(moderngl.BLEND); g.blend_func = moderngl.SRC_ALPHA, moderngl.ONE_MINUS_SRC_ALPHA, moderngl.ONE, moderngl.ONE
        for L_, li in zip(pl.layers, pics):
            layer(L_, li)
            if L_["near"]:
                layer(L_["near"], L_["near_li"])
        g.disable(moderngl.BLEND)
        # --- the actors and the things
        P = s.p_act; P["VP"].write(VP); P["cp"] = tuple(p); shadows(P); P["ground"] = float(pl.floor); mp = [a for a in L if a["map"]][:3]
        for i, a in enumerate(mp):
            a["map"][0].use(8 + i); a["t"] = i
        pad = lambda a, n, z: np.array(a + [z] * (n - len(a)), "f4").tobytes()   # noqa: E731
        kd = [(*a["l"]["dir"], math.cos(math.radians(a["l"]["angle"] / 2))) for a in L]; P["nL"] = len(L); P["Lp"].write(pad([(*a["q"], a["k"]) for a in L], MAXL, (0,) * 4)); P["Ld"].write(pad(kd, MAXL, (0,) * 4)); P["Lc"].write(pad([tuple(a["c"]) for a in L], MAXL, (0,) * 3))
        P["Ls"].write(np.array([a.get("s", -1) for a in L] + [-1] * (MAXL - len(L)), "i4").tobytes()); P["Lt"].write(np.array([a.get("t", -1) for a in L] + [-1] * (MAXL - len(L)), "i4").tobytes()); P["Lm"].write(np.array([a["map"][1].T if a["map"] else np.eye(4) for a in L] + [np.eye(4)] * (MAXL - len(L)), "f4").tobytes())
        for b in B:
            sh9, vis = pl.soft(np.array(b["at"]), lv); sh9 = sh9 * b.get("soft", 1.0) + np.outer([1.772] + [0] * 8, S.get("fill", (0, 0, 0)))
            if S.get("bounce", .07):                              # the room throws a little of its lamps back: a face against the light stays readable
                e = sum((a["c"] * (1.0 if a["k"] == 3 else 1 / max(float(np.sum((a["q"] - np.array(b["at"])) ** 2)), .5)) * (float(vis[a["i"]]) if a["i"] < len(vis) else 1.0) for a in L), np.zeros(3)); sh9[0] += 1.772 * S.get("bounce", .07) * (e * .6 + e.mean() * .4)
            P["sh"].write(sh9.astype("f4").tobytes()); P["Lx"].write(pad([(a["l"]["blend"], a["l"]["size"], float(vis[a["i"]]) if a["i"] < len(vis) else 1.0, 0) for a in L], MAXL, (0,) * 4)); P["X"].write(np.asarray(b["X"]).T.astype("f4").tobytes())
            for q in b["body"].m.parts:
                t = b.get("skins", {}).get(q["name"]) or b["body"].m.tex.get(q.get("tex")); P["hasT"] = 1 if t else 0; P["cut"] = 1 if q.get("cutout") else 0
                if t:
                    t.use(5)
                P["col"] = tuple(np.array(q.get("col", one)) * np.array(b.get("tint", {}).get(q["name"], one))); P["rough"] = float(q.get("rough", .7)); P["kind"] = {"skin": 0.0, "cloth": 1.0, "hair": 2.0, "leather": 3.0}.get(q.get("kind"), 4.0); P["emit"] = float(b.get("emit", {}).get(q["name"], q.get("emit", 0.0))); b["body"].va.render(vertices=q["count"] * 3, first=q["first"] * 3)
        s.depth.use(18)
        # --- lens, air, glow, colour
        s.main.use(12); af = NEAR / S["focus"]; k = S["aperture"] * 260 / NEAR * .05; maxc = min(S["aperture"] * 13, 17) if S["aperture"] > 0 else 0.0; hw, hh = s.w // 2, s.h // 2
        s.full("down", s.fhalf[0], px=(1 / s.w, 1 / s.h), af=af, k=k, maxc=max(maxc, .01)); s.half[0].use(12)
        s.full("bright", s.fqt[0][0], th=S.get("glow_from", 1.6) / S["exposure"])
        for i, (a, fb) in enumerate(zip(s.qt, s.fqt)):
            if i:
                s.qt[0][0].use(12); s.full("blur", fb[0], d=(2 / a[0].width, 0.0))
            for n in range(2):
                for q in (0, 1):
                    a[q].use(12); s.full("blur", fb[1 - q], d=((1 + n) / a[0].width, 0.0) if q == 0 else (0.0, (1 + n) / a[0].height))
        if maxc > .6:
            s.half[0].use(12); s.full("bok", s.fhalf[1], px=(1 / hw, 1 / hh), maxc=maxc)
        far_ = 1
        if maxc > 3:
            s.half[1].use(12); s.full("bok2", s.fhalf[0], px=(1 / hw, 1 / hh)); far_ = 0
        fg = S.get("fog", 0.0); P = s.pp["air"]; s.main.use(12); s.nz.use(11); al = [a for a in L if a["k"] in (0, 1, 3) and a["l"].get("air", a["k"] != 0)][:3] if fg else []
        if fg or S.get("haze"):
            shadows(P); P["nL"] = len(al); mi = {}
            for a in al:
                if a["map"] and len(mi) < 3:
                    a["map"][0].use(8 + len(mi)); mi[a["i"]] = len(mi)
            P["Lp"].write(pad([(*a["q"], a["k"]) for a in al], 3, (0,) * 4)); P["Ld"].write(pad([(*a["l"]["dir"], math.cos(math.radians(a["l"]["angle"] / 2))) for a in al], 3, (0,) * 4)); P["Lc"].write(pad([tuple(a["c"]) for a in al], 3, (0,) * 3)); P["Lx"].write(pad([(a["l"]["blend"], 0) for a in al], 3, (0, 0)))
            P["Lt"].write(np.array([mi.get(a["i"], -1) for a in al] + [-1] * (3 - len(al)), "i4").tobytes()); P["Ls"].write(np.array([a.get("s", -1) for a in al] + [-1] * (3 - len(al)), "i4").tobytes()); P["Lm"].write(np.array([a["map"][1].T if a["map"] else np.eye(4) for a in al] + [np.eye(4)] * (3 - len(al)), "f4").tobytes())
            s.full("air", s.fair[0], cp=tuple(p), r=tuple(r), u=tuple(u), f=tuple(f), tan_=(tx, ty), time=S["t"], dens=fg * .1, haze=S.get("haze", 0.0))
            for q in (0, 1):
                s.air[q].use(12); s.full("blur", s.fair[1 - q], d=(1.2 / s.air[0].width, 0.0) if q == 0 else (0.0, 1.2 / s.air[0].height))
        else:
            s.fair[0].clear()
        gk = json.dumps(S.get("grade", {}), sort_keys=True)
        if gk not in s.luts:
            c = _lut(S.get("grade")); t = s.gl.texture3d((33, 33, 33), 3, c.tobytes(), dtype="f4"); t.repeat_x = t.repeat_y = t.repeat_z = False; s.luts[gk] = t
        s.main.use(12); s.half[far_].use(13); s.qt[0][0].use(14); s.qt[1][0].use(15); s.air[0].use(16); s.luts[gk].use(17)
        s.full("final", s.fldr, hazeC=tuple(S.get("haze_col", (0.0, 0.0, 0.0))), maxc=maxc, bloom=S.get("bloom", .35), vig=S.get("vignette", .55), expo=S["exposure"], flash=S.get("flash", (0.0,) * 4)); s.ldr.use(12); s.nz.use(11)
        s.full("edge", s.out, px=(1 / s.w, 1 / s.h), grain=S.get("grain", .035), fade=S.get("fade", 1.0), seed=float(int(S["t"] * 24) % 97), gs=(s.w / 256 / 1.5, s.h / 256 / 1.5))

    def text(s, key, img, x, y, op=1.0):
        """An RGBA picture (PIL) laid over the finished frame at x, y (pixels from the top left); the picture is kept under its key."""
        if key not in s.texts:
            if len(s.texts) > 60:
                k = next(iter(s.texts)); s.texts.pop(k)[0].release()
            t = s.gl.texture(img.size, 4, img.tobytes()); t.repeat_x = t.repeat_y = False; s.texts[key] = (t, img.size)
        t, (w, h) = s.texts[key]; t.use(12); s.gl.enable(moderngl.BLEND); s.gl.blend_func = moderngl.SRC_ALPHA, moderngl.ONE_MINUS_SRC_ALPHA; s.full("text", s.out, box=(x / s.w, 1 - (y + h) / s.h, w / s.w, h / s.h), op=op); s.gl.disable(moderngl.BLEND)

    def read(s):
        return np.frombuffer(s.out.read(components=3), "u1").reshape(s.h, s.w, 3)[::-1]


def main():
    mode, film, *a = sys.argv[1:]; opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d   # noqa: E731
    import script
    E = Engine(); F = script.Film(E, importlib.import_module(f"films.{film}"))
    if mode == "still":
        from PIL import Image, ImageDraw
        ts = [float(x) for x in a[0].split(",")]; im = []; t0 = time.time()
        for t in ts:
            F.draw(t); q = Image.fromarray(E.read()); q = q if len(ts) == 1 else q.resize((960, 540), Image.LANCZOS); ImageDraw.Draw(q).text((8, 6), f"{t:.2f}", fill="yellow"); im.append(q)
        n = 1 if len(im) == 1 else 2; w, h = im[0].size; sh = Image.new("RGB", (w * n, h * math.ceil(len(im) / n)))
        for i, q in enumerate(im):
            sh.paste(q, (i % n * w, i // n * h))
        sh.save(a[1], quality=92); print(f"{len(ts)} pictures {time.time() - t0:.1f}s")
    elif mode == "video":
        t0, t1 = float(opt("--from", 0)), float(opt("--to", F.duration)); k, n = (int(x) for x in opt("--part", "0/1").split("/")); f0, f1 = round(t0 * FPS), round(t1 * FPS); c = [f0 + round((f1 - f0) * i / n) for i in range(n + 1)]; fr = range(c[k], c[k + 1]); out = a[0]
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", opt("--preset", "veryfast"), "-crf", opt("--crf", "17"),
                               "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-threads", "2", out], stdin=subprocess.PIPE); s0 = time.time()
        for i, q in enumerate(fr):
            F.draw(q / FPS); ff.stdin.write(E.read().tobytes())
            if i and i % 120 == 0:
                e = time.time() - s0; print(f"@@ {i}/{len(fr)} {e / i * 1000:.0f} ms a frame, {e / i * (len(fr) - i) / 60:.1f} min left", flush=True)
        ff.stdin.close(); assert ff.wait() == 0; print(f"DONE {out} {len(fr)} frames {(time.time() - s0) / 60:.1f} min", flush=True)


if __name__ == "__main__":
    main()
