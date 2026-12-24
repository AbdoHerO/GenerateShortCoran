// A live sea in great waves for the 3D story films (Yunus, Part 2; sets: pipeline/plates3d/storm3d.py). The water is a real moving surface
// in the same picture and the same depth as the plates of set3d.js: waves pass in front of the hull and behind it, the ship floats on them.
// Pure function of t. WebGL2 (software is fine).
//
//   const sea = ocean({ seed, slow, waves: [[length m, height m, direction deg], ...], wind: deg });
//   a shot of story3d.js:  layers: ['water', 'ship', ...],  water: (t, u) => sea.at(t, { lamp, hull, ring, under, ... })
//   sea.height(x, y, t)              the height of the water at a place (for a ship, a camera that floats, spray)
//   sea.ride(x, y, heading, len, t)  { z, pitch, roll } of a hull of that length: it averages the waves under it
//   sea.spray(c, api, t, { at: [x,y], span, n })   drops and mist torn off the crests (drawn in 2D, in over())
// Options of at(): lamp { p: [x,y,z], k }: a warm light over the water; hull { x, y, z, heading, scale, lean { roll, r, pivot } }: no water inside the ship, foam along it (lean: the layer's roll, the picture's right, its pivot above z);
//   ring { p: [x,y], t0, k }: rings that widen; under { p: [x,y,z], k, col }: a light below the surface; sky { dark, light, dir, k }; deep, crest, foam (colours)
//   shore { line: [a, l, p, a, l, p], slope, sand, k }: land at y > a sin(x/l + p) + a sin(x/l + p): the waves die towards it, the sand shows through the last water, a thin foam line comes and goes
//   hull { kind: 'nuh' }: the shape of nuh_hull.py (z = the height of its underside) in place of ship3d.py
//   rain (0..1): rings and small splashes of heavy rain on the water near the lens
//   swell { dir: deg, at: m, h, w }: ONE great wave, its crest line at `at` metres from the origin along dir, h high, w wide, lower to both sides (h / w under 0.9, or it stands like a wall); for a story moment (not in height() and ride())
//   springs [[x, y, h, r], ...] (at most 8): water that wells up, h metres above the surface, r wide; with `world.z` (story3d.js) the water lies below the ground and rises through it
//   sky { low }: the colour of the sky near the horizon, for a calm sea that mirrors it (default: dark)
const rad = Math.PI / 180, rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const NW = 26;                                                                 // waves in the normals; the first NV of them also move the surface
const NV = 17;

const COMMON = `
uniform vec4 wv[${NW}]; uniform vec4 wq[${NW}];                                // kx, ky, height, phase | steepness Q, |k|, length
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p) { return 0.55 * vn(p) + 0.3 * vn(p * 2.1 + 7.3) + 0.15 * vn(p * 4.3 + 1.7); }
vec2 dn(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), d = 30.0 * f * f * (f * (f - 2.0) + 1.0);      // slope of a smooth noise
  float a = h21(i), b = h21(i + vec2(1, 0)), c = h21(i + vec2(0, 1)), e = h21(i + vec2(1, 1)); return d * vec2(b - a + (a - b - c + e) * u.y, c - a + (a - b - c + e) * u.x); }`;
const VS = `#version 300 es
precision highp float; in vec2 a; uniform vec3 cP, cF, cR, cU; uniform vec2 cTan, span, org; uniform float yaw, shoreK, swH, spN, t; uniform vec4 sw, sp[8]; uniform vec3 shA, shB; out vec2 p0; out vec3 wp; out float amp;${COMMON}
void main() {
  float an = yaw + (a.x - 0.5) * span.x, r = 0.45 * exp(a.y * log(7000.0 / 0.45)); p0 = org + r * vec2(cos(an), sin(an)); float gap = max(r * 0.0186, r * span.x / 400.0);
  vec3 w = vec3(p0, 0.0); float die = shoreK > 0.0 ? mix(1.0, 0.12 + 0.88 * smoothstep(0.0, 34.0, shA.x * sin(p0.x / shA.y + shA.z) + shB.x * sin(p0.x / shB.y + shB.z) - p0.y), shoreK) : 1.0;
  for (int i = 0; i < ${NV}; i++) { float f = smoothstep(2.0, 4.5, wq[i].z / gap) * exp(-r / (wq[i].z * 26.0)); float th = dot(wv[i].xy, p0) + wv[i].w, s = sin(th), c = cos(th);
    w.z += wv[i].z * f * c; w.xy -= wv[i].xy / wq[i].y * wq[i].x * wv[i].z * f * s; }
  for (int i = 0; i < 8; i++) { if (float(i) >= spN) break; vec2 d = (p0 - sp[i].xy) / sp[i].w; float e = exp(-dot(d, d)); if (e > 0.004) w.z += sp[i].z * (1.0 - pow(1.0 - e, 2.0)) * (0.86 + 0.28 * vn(p0 * 1.5 / sp[i].w + vec2(float(i) * 9.0, t * 2.8))); }
  if (swH > 0.0) { float d = (dot(p0, sw.xy) - sw.z) / sw.w, e = exp(-d * d); float al = dot(p0, vec2(-sw.y, sw.x)); w.z += swH * e * (0.92 + 0.16 * vn(vec2(al * 0.045, 3.5))) * exp(-al * al / 6400.0); w.xy -= sw.xy * 0.62 * d * e * swH; }
  if (shoreK > 0.0) { w.z *= die; w.xy = mix(p0, w.xy, die); } wp = w; vec3 q = w - cP; float c = dot(q, cF); gl_Position = vec4(dot(q, cR) / cTan.x, dot(q, cU) / cTan.y, c * 1.0000667 - 0.4000133, c);
}`;
const FS = `#version 300 es
precision highp float; in vec2 p0; in vec3 wp; out vec4 o;${COMMON}
uniform vec3 cP, lampP, lampC, skyD, skyL, skyV, deep, crest, foamC, mist, underP, underC; uniform vec4 hull, hull2, lean, ring; uniform vec2 wind; uniform float t, skyK, foamK, px, haze, body, ripple;
uniform float shoreK, slope, form, rain, swH, spN; uniform vec4 sw, sp[8]; uniform vec3 shA, shB, sandC, skyLow;
uniform float sat, con, expo; uniform vec3 tint;
vec3 grade(vec3 c) { c *= expo * tint; float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat); c = clamp(c, 0.0, 1.0); return mix(c, c * c * (3.0 - 2.0 * c), con); }
vec3 sky(vec3 d) { float h = max(d.z, 0.0); vec3 c = mix(skyD * 1.25, skyD * 0.70, smoothstep(0.0, 0.6, h)); if (skyLow.r >= 0.0) c = mix(skyLow, c, smoothstep(0.02, 0.42, h)); float g = max(dot(d, skyV), 0.0); return c + skyL * skyK * (0.75 * pow(g, 5.0) + 0.55 * pow(g, 40.0)) ; }
float side(vec3 w, out float lx) {                                             // metres outside the hull at this height of the water
  vec3 g = vec3(w.xy - hull.xy, w.z - hull2.y - hull2.w); float q = dot(g.xy, lean.xy); g = vec3(g.xy + lean.xy * (q * (lean.w - 1.0) + g.z * lean.z), g.z * lean.w - q * lean.z + hull2.w);   // the hull leans with its picture
  vec2 d = g.xy / hull2.x; lx = dot(d, hull.zw); float ly = -d.x * hull.w + d.y * hull.z;
  if (form > 0.5) { if (g.z < 0.0) return 0.35 * hull2.x - g.z;                  // the keel hangs over a trough: the water goes on under it
    float a = abs(lx), b = clamp((g.z / hull2.x - 0.62) / (7.4 + 1.25 * pow(min(a / 21.0, 1.0), 2.6)), 0.0, 1.0), l = 19.0 + 3.2 * pow(b, 0.85), q1 = a / l;      // nuh_hull.py: shell(u, v)
    float hb1 = max(0.24, 5.9 * pow(max(1.0 - pow(1.0 - b, 2.7), 1e-5), 0.56) * pow(max(1.0 - pow(min(q1, 1.0), 3.3), 0.0), 0.74)); lx /= 3.4; return q1 > 1.0 ? length(vec2(a - l, ly)) * hull2.x : (abs(ly) - hb1) * hull2.x; }
  float v = clamp((g.z / hull2.x + 1.0) / 2.72, 0.02, 1.0);
  float u = abs(lx) / (5.0 + 1.9 * pow(v, 0.8)), hb = 2.1 * pow(1.0 - pow(1.0 - v, 2.2), 0.62) * pow(max(1.0 - pow(min(u, 1.0), 2.5), 0.0), 0.8);
  return u > 1.0 ? length(vec2((u - 1.0) * 6.6, ly)) * hull2.x : (abs(ly) - hb) * hull2.x; }
void main() {
  vec3 v = cP - wp; float dist = length(v); v /= dist; float foot = dist * px / max(abs(v.z), 0.06);           // size of a pixel on the water
  float lx = 0.0, out_ = hull2.x > 0.0 ? side(wp, lx) : 1e3; if (out_ < (form > 0.5 ? 0.10 : -0.05) - 0.55 * smoothstep(3.4, 5.8, abs(lx))) discard;      // (nuh: nothing of the water inside the thickness of the planks, or a wave outside draws a hairline on the inner side)
  float xx = 1.0, yy = 1.0, xy = 0.0, sx = 0.0, sy = 0.0, lag = 1.0;
  for (int i = 0; i < ${NW}; i++) { float f = smoothstep(1.2, 4.0, wq[i].z / foot * 1.0); if (f < 0.01) continue; float th = dot(wv[i].xy, p0) + wv[i].w, s = sin(th), c = cos(th), A = wv[i].z * f, q = wq[i].x * A / wq[i].y;
    xx -= q * wv[i].x * wv[i].x * c; yy -= q * wv[i].y * wv[i].y * c; xy -= q * wv[i].x * wv[i].y * c; sx -= A * wv[i].x * s; sy -= A * wv[i].y * s;
    lag -= q * wq[i].y * wq[i].y * cos(th + 0.55); }
  float se = 0.0; if (swH > 0.0) { float d = (dot(p0, sw.xy) - sw.z) / sw.w, e = exp(-d * d), g1 = -2.0 * d * e * swH / sw.w; se = e * smoothstep(1.4, 0.15, d); sx += sw.x * g1; sy += sw.y * g1; }
  float well = 0.0; for (int i = 0; i < 8; i++) { if (float(i) >= spN) break; vec2 d = (p0 - sp[i].xy) / sp[i].w; float e = exp(-dot(d, d)); float m1 = 4.0 * e * (1.0 - e) * sp[i].z / sp[i].w, l1 = length(d); sx -= d.x * m1; sy -= d.y * m1; float rg1 = 0.16 * sin(l1 * 7.0 - t * 7.5) * exp(-l1 * 0.62) * smoothstep(0.5, 1.3, l1) * min(1.0, sp[i].z * 5.0); sx += rg1 * d.x / max(l1, 0.1); sy += rg1 * d.y / max(l1, 0.1); well = max(well, exp(-0.45 * dot(d, d)) * min(1.0, sp[i].z * 5.0)); }
  float J = xx * yy - xy * xy; vec3 n = normalize(cross(vec3(xx, xy, sx), vec3(xy, yy, sy)));
  // ripples blown by the wind: slopes of a noise that runs over the water, only as fine as a pixel can show
  vec2 wx = vec2(wind.y, -wind.x), rp = vec2(0.0); float sc = 0.8;
  for (int i = 0; i < 6; i++) { float k = smoothstep(0.5, 2.6, 1.0 / sc / foot); if (k < 0.02) break; float an = 0.55 * float(i % 3 - 1), ca = cos(an), sa = sin(an); vec2 w = vec2(dot(p0, wind), dot(p0, wx) * 0.50); w = mat2(ca, sa, -sa, ca) * w * sc + vec2(-t * 1.1 * sqrt(sc), t * 0.17) + float(i) * 17.0;
    vec2 q = dn(w); rp += k * vec2(ca * q.x + sa * q.y, 0.5 * (-sa * q.x + ca * q.y)) * ripple * (i < 2 ? 0.135 : 0.115); sc *= 1.93; }
  if (ring.w > 0.0) { vec2 d = wp.xy - ring.xy; float r = length(d), T = ring.z, env = exp(-pow((r - 1.05 * T) / (0.40 + 0.38 * T), 2.0)) * exp(-T * 0.30) * smoothstep(0.0, 0.25, T); rp += ring.w * env * sin((r - 1.05 * T) * 9.5) * vec2(dot(d, wind), dot(d, wx)) / max(r, 0.1); rp *= 1.0 - 0.30 * exp(-r * r / (1.0 + T * T)); }
  float drop = 0.0;
  if (rain > 0.0) for (int i = 0; i < 3; i++) { float cs = i == 0 ? 0.34 : i == 1 ? 0.52 : 0.80, vis = smoothstep(cs * 0.30, cs * 0.07, foot); if (vis < 0.02) continue; vec2 q = wp.xy / cs + float(i) * 13.7, id = floor(q); float sh = h21(id + 3.1), k = t * (1.9 - 0.3 * float(i)) + sh, T = fract(k), n1 = floor(k); 
    vec2 d = fract(q) - (0.34 + 0.32 * vec2(h21(id + n1 * 1.7), h21(id + n1 * 2.3 + 9.0))); float r1 = length(d), R = 0.05 + 0.30 * T, e = exp(-pow((r1 - R) / 0.055, 2.0)) * (1.0 - T) * (1.0 - T); vec2 s1 = d / max(r1, 0.02) * sin((r1 - R) * 46.0) * e * vis * rain * 0.95; rp += vec2(dot(s1, wind), dot(s1, wx)); drop = max(drop, vis * smoothstep(0.075, 0.02, r1) * smoothstep(0.16, 0.03, T)); }
  if (well > 0.01) { vec2 q = dn(p0 * 2.4 + vec2(0.0, t * 2.6)) + 0.7 * dn(p0 * 5.7 - vec2(t * 3.1, t)); rp += 0.42 * well * vec2(dot(q, wind), dot(q, wx)); }
  vec2 g = wind * rp.x + wx * rp.y; n = normalize(n + vec3(-g, 0.0));
  if (gl_FrontFacing && form < 0.5) { o = vec4(grade(pow(deep * 0.6, vec3(1.0 / 2.2))), 1.0); return; }
  float nv = max(dot(n, v), 0.0), fr = 0.02 + 0.98 * pow(1.0 - max(nv, 0.03), 5.0) ; fr = min(fr, 0.62); vec3 r = reflect(-v, n); r.z = abs(r.z);
  // the water itself: dark, greener where a crest is thin and the light behind the clouds comes through it
  float high = smoothstep(0.6, 5.2, wp.z - 0.55 * swH), thin = high * (0.35 + 0.65 * pow(max(dot(-v, normalize(vec3(skyV.xy, 0.12))), 0.0), 2.0)) * (0.5 + 0.5 * (1.0 - nv));
  vec3 c = deep * (0.75 + 0.5 * n.z * smoothstep(-5.0, 4.0, wp.z)) + crest * thin * body; c = mix(c, sky(r), fr);
  if (swH > 0.0) { vec2 q = vec2(dot(p0, vec2(-sw.y, sw.x)), dot(p0, sw.xy)); float ln = fb(q * vec2(0.055, 0.10) + vec2(0.0, t * 0.05)), w1 = smoothstep(0.10, 0.75, se);      // the face of the great wave: heavy dark water in broad soft folds, thinner and lighter towards the crest
    c = mix(c, c * (0.72 + 0.56 * ln) + crest * (0.42 * smoothstep(0.45, 1.0, se) + 0.95 * pow(smoothstep(0.70, 1.0, se), 2.0)), w1); }
  // the lamp: a broken warm path on the slopes that face it, and its glow in the foam
  vec3 l = lampP - wp; float ld = length(l); l /= ld; vec3 hv = normalize(l + v); float nh = max(dot(n, hv), 0.0), at = 1.0 / (1.0 + ld * ld * 0.018), ll = max(dot(n, l), 0.0); vec3 warm = lampC * at; c += warm * (1.3 * pow(nh, 260.0) + 0.16 * pow(nh, 40.0) + 0.012 * ll);
  // a light below the surface: it glows through the water, bent by the waves
  if (underC.b > 0.0) { vec3 to = underP - wp, dr = normalize(vec3(-v.xy - n.xy * 0.30, -v.z)); float dd = length(to), q = length(cross(to, dr)), w2 = 0.40 + 0.10 * dd * dd; c += underC * (0.62 * exp(-q * q / w2) + 0.20 * exp(-q / (0.7 + 0.25 * dd))) * exp(-dd * 0.24) * (1.0 - fr); }
  float inshore = 0.0;
  if (shoreK > 0.0) { float off = shA.x * sin(wp.x / shA.y + shA.z) + shB.x * sin(wp.x / shB.y + shB.z) - wp.y, dep = max(off, 0.0) * slope; c = mix(c, sandC * (0.55 + 0.45 * exp(-dep * 3.0)) * (0.8 + 0.4 * n.z), shoreK * 0.85 * exp(-dep * 5.5) * (1.0 - fr));
    float wob = fb(vec2(wp.x * 0.16, t * 0.05)) * 2.4 + 0.5 * fb(wp.xy * 0.9), T = t * 0.16; for (int i = 0; i < 3; i++) { float ph = fract(T + float(i) / 3.0 + 0.25 * vn(vec2(wp.x * 0.05, float(i) * 7.0))), at = mix(7.5, -0.7, 1.0 - (1.0 - ph) * (1.0 - ph)) + 1.2 - wob; float a = smoothstep(0.0, 0.25, ph) * (1.0 - smoothstep(0.75, 1.0, ph)); inshore = max(inshore, a * exp(-pow((off - at) / (0.16 + 0.35 * ph), 2.0)) + 0.35 * a * (1.0 - smoothstep(0.0, 1.6, off - at)) * step(at, off)); }
    inshore *= shoreK; }
  // foam: it breaks where the surface is squeezed at a crest, tears into lace behind it, streaks with the wind, boils along the hull.
  // cov = how much of the water is covered here; the bubbles (a fine noise) decide where exactly
  float big = fb(p0 * 0.30 + 3.0), up = 0.045 * clamp(wp.z, -2.0, 5.0), d1 = smoothstep(1.1, 0.25, foot), d2 = smoothstep(0.30, 0.05, foot);
  float tuft = fb(p0 * 0.95 + 41.0), brk = 0.90 * smoothstep(0.66, 0.16, J - up + 0.95 * (tuft - 0.5) + 0.35 * (big - 0.5)), old = smoothstep(0.98, 0.40, lag - up + 0.9 * (big - 0.5)) * 0.60;
  vec2 wq2 = p0 + 0.9 * vec2(fb(p0 * 0.8) - 0.5, fb(p0 * 0.8 + 31.0) - 0.5); float net = 1.0 - abs(2.0 * fb(wq2 * 1.05 + 5.0) - 1.0), bub = mix(0.5, fb(p0 * 5.2 + 9.0), d1), mic = mix(0.5, fb(p0 * 19.0), d2);
  float grain = 0.55 * smoothstep(0.22, 0.78, bub) + 0.45 * smoothstep(0.25, 0.75, mic), strk = smoothstep(0.50, 0.80, fb(vec2(dot(p0, wind) * 0.09, dot(p0, wx) * 0.9))) * 0.34;
  if (swH > 0.0) { vec2 q = vec2(dot(p0, vec2(-sw.y, sw.x)), dot(p0, sw.xy) - sw.z); float run = q.y + t * 3.4, st = fb(vec2(q.x * 0.10, run * 0.30)), lip = fb(vec2(q.x * 0.13 + 4.0, run * 0.22 + 9.0)), hi = se * smoothstep(0.10, 0.60, se);      // in the wave's own frame: the foam that breaks at the crest runs down its face
    brk = mix(brk, 0.55 * brk, hi); brk = max(brk, 0.98 * smoothstep(0.90, 0.985, se + 0.26 * (lip - 0.42))); old = max(old * (1.0 - 0.4 * hi), 0.62 * smoothstep(0.46, 0.74, st) * smoothstep(0.25, 0.90, se)); }      // a light broken lip along the crest, thin lace below it that lies along the wave, nothing that hangs down
  if (well > 0.01) { brk = max(brk, 0.62 * smoothstep(0.55, 1.0, well)); old = max(old, 0.55 * well); }
  if (hull2.x > 0.0) { float w = max(out_, 0.0); brk = max(brk, exp(-w / 0.50) * 0.95 * hull2.z); old = max(old, exp(-w / 2.4) * 0.60 * hull2.z); c *= 1.0 - 0.45 * exp(-w / 0.9); }
  float f1 = smoothstep(1.00 - brk, 1.42 - brk, 0.18 + 0.95 * grain * (0.55 + 0.9 * tuft)), f2 = smoothstep(1.0 - max(old, strk), 1.25 - max(old, strk), 0.62 * net * net + 0.42 * grain);
  float f = clamp(max(max(f1, f2 * 0.80) * foamK, inshore * (0.35 + 0.8 * net)), 0.0, 1.0) * (0.45 + 0.75 * grain) * smoothstep(420.0, 60.0, dist); f = min(f, 1.0);
  vec3 fl = foamC * (skyD * 2.0 + skyL * skyK * 0.62 * max(dot(n, normalize(skyV + vec3(0, 0, 0.6))), 0.0) + warm * (0.05 + 0.34 * ll) * (0.5 + 0.8 * grain)); c = mix(c, fl, f * 0.88); if (swH > 0.0) c = mix(c, foamC * (0.72 + 0.42 * grain), max(0.75 * f, 0.60 * smoothstep(0.93, 1.0, se)) * smoothstep(0.50, 0.95, se));      // spray over the crest: a soft edge against the sky
  c += foamC * drop * 0.30 * rain; c = mix(mist, c, exp(-dist * haze)); o = vec4(grade(pow(max(c, 0.0), vec3(1.0 / 2.2))), 1.0);
}`;
const FILL_VS = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a * 2.0 - 1.0, 0.99999, 1.0); }`;
const FILL_FS = `#version 300 es
precision highp float; uniform vec3 col; out vec4 o; void main() { o = vec4(col, 1.0); }`;
const lin = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
const PROG = new WeakMap();
function programs(gl) {
  if (PROG.has(gl)) return PROG.get(gl);
  const mk = (vs, fs) => {
    const p = gl.createProgram();
    for (const [ty, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('ocean3d shader: ' + gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('ocean3d link: ' + gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[n] = gl.getUniformLocation(p, n); }
    return { p, u };
  };
  const nx = 400, ny = 540, v = new Float32Array((nx + 1) * (ny + 1) * 2), ix = new Uint32Array(nx * ny * 6); let k = 0;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { v[k++] = i / nx; v[k++] = j / ny; }
  k = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; ix.set([a, b, c, b, d, c], k); k += 6; }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); gl.bindVertexArray(null);
  const P = { sea: mk(VS, FS), fill: mk(FILL_VS, FILL_FS), vao, n: ix.length }; PROG.set(gl, P); return P;
}

export function ocean({ seed = 1, slow = 0.82, wind = 200, waves = [[74, 3.1, 0], [51, 1.7, 16], [37, 1.05, -21]], chop = 1 } = {}) {
  // the great waves are given; the rest is a wind sea around them: ever shorter, ever lower, spread to both sides
  const W = waves.map(([l, h, d], i) => ({ l, h, d: wind + d, ph: 6.283 * rnd(seed + i * 3.1), q: 0.86 }));
  for (let i = W.length; i < NW; i++) { const u = (i - waves.length) / (NW - 1 - waves.length), l = 24 * Math.pow(0.55 / 24, u) * (0.9 + 0.2 * rnd(seed + i)); W.push({ l, h: chop * l * (0.0125 + 0.004 * rnd(seed + i * 7)) * (1 - 0.35 * u), d: wind + (rnd(seed + i * 1.7) - 0.5) * 130, ph: 6.283 * rnd(seed + i * 5.3), q: 0.72 }); }
  for (const w of W) { w.k = 2 * Math.PI / w.l; w.kx = w.k * Math.cos(w.d * rad); w.ky = w.k * Math.sin(w.d * rad); w.w = Math.sqrt(9.81 * w.k) * slow; }
  const stands = (x, y, t, n = NV, it = 3) => {                                  // the crest leans over its place: look for the water that stands here
    let a = x, b = y, z = 0; for (let j = 0; j < it; j++) { let dx = 0, dy = 0; z = 0; for (let i = 0; i < n; i++) { const w = W[i], th = w.kx * a + w.ky * b - w.w * t + w.ph, s = Math.sin(th); z += w.h * Math.cos(th); dx -= w.kx / w.k * w.q * w.h * s; dy -= w.ky / w.k * w.q * w.h * s; } a = x - dx; b = y - dy; }
    return [a, b, z];
  }, height = (x, y, t, n = NV) => stands(x, y, t, n)[2];
  const ride = (x, y, heading, len, t) => {
    const c = Math.cos(heading * rad), s = Math.sin(heading * rad), h = (f, l) => height(x + c * f - s * l, y + s * f + c * l, t, 7), P = [-0.42, -0.2, 0, 0.2, 0.42].map((q) => h(q * len, 0));
    return { z: P.reduce((a, b) => a + b) / 5, pitch: Math.atan2((P[4] - P[0]) + 0.4 * (P[3] - P[1]), len * 1.0), roll: Math.atan2(h(0, 0.16 * len) - h(0, -0.16 * len), 0.32 * len) };
  };
  // how high a lens at (x, y) that looks along (fx, fy) must be so that no water stands before it: the highest water just around it
  const clear = (x, y, fx, fy, t) => { let z = -1e9; const l = Math.hypot(fx, fy); for (const [a, b] of [[0, 0], [1.2, 0], [2.4, 0.9], [2.4, -0.9], [4.2, 1.8], [4.2, -1.8]]) z = Math.max(z, height(x + (fx * a - fy * b) / l, y + (fy * a + fx * b) / l, t) - 0.10 * a); return z; };
  const squeeze = (x, y, t) => { let q = 1; for (let i = 0; i < NV; i++) { const w = W[i]; q -= w.q * w.h * w.k * Math.cos(w.kx * x + w.ky * y - w.w * t + w.ph); } return q; };
  const at = (t, o = {}) => ({
    draw(gl, { cam, W: sw, H: sh, grade }) {
      const P = programs(gl), U = P.sea.u, set = (n, v) => { if (U[n]) gl[Array.isArray(v) ? `uniform${v.length}fv` : 'uniform1f'](U[n], v); };
      const s = o.sky || {}, sub = height(cam.p[0] + cam.f[0] * 0.3, cam.p[1] + cam.f[1] * 0.3, t) - cam.p[2], deep = lin(o.deep || '#16262f').map((v) => v * 0.62);
      gl.bindVertexArray(P.vao); gl.disable(gl.CULL_FACE);
      gl.useProgram(P.sea.p); const a = new Float32Array(NW * 4), b = new Float32Array(NW * 4), calm = o.calm ?? 1;
      W.forEach((w, i) => { a.set([w.kx, w.ky, w.h * calm, (w.ph - w.w * t) % (2 * Math.PI)], i * 4); b.set([w.q, w.k, w.l, 0], i * 4); }); gl.uniform4fv(U.wv, a); gl.uniform4fv(U.wq, b);
      // the fan of water in front of the lens; all around it when it looks down
      const yaw = Math.atan2(cam.f[1], cam.f[0]), pit = Math.asin(cam.f[2]); let half = 0;
      for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]]) { const d = [0, 1].map((c) => cam.f[c] + cam.r[c] * i * cam.tan[0] + cam.u[c] * j * cam.tan[1]), a1 = Math.atan2(d[1], d[0]) - yaw; half = Math.max(half, Math.abs(Math.atan2(Math.sin(a1), Math.cos(a1)))); }
      half = pit - Math.atan(cam.tan[1]) < -1.15 ? Math.PI : Math.min(Math.PI, half + 0.40); const h = o.hull, r = (h?.heading || 0) * rad, sv = s.dir || [-0.5, 0.8, 0.28], sl = Math.hypot(...sv);
      for (const [n, v] of Object.entries({ cP: cam.p, cF: cam.f, cR: cam.r, cU: cam.u, cTan: cam.tan, span: [half * 2, 0], org: stands(cam.p[0] - 0.8 * cam.f[0], cam.p[1] - 0.8 * cam.f[1], t, NV, 9).slice(0, 2), yaw, t, px: 2 * cam.tan[1] / sh, wind: [Math.cos(wind * rad), Math.sin(wind * rad)],
        lampP: o.lamp?.p || [0, 0, 50], lampC: lin(o.lamp?.col || '#ffb45e').map((v) => v * (o.lamp?.k ?? 0)), skyD: lin(s.dark || '#26363c'), skyL: lin(s.light || '#a9c0c6'), skyLow: s.low ? lin(s.low) : [-1, 0, 0], shoreK: o.shore ? o.shore.k ?? 1 : 0, slope: o.shore?.slope ?? 0.075, shA: (o.shore?.line || [0, 1, 0, 0, 1, 0]).slice(0, 3), shB: (o.shore?.line || [0, 1, 0, 0, 1, 0]).slice(3), sandC: lin(o.shore?.sand || '#a08a68'), skyV: sv.map((v) => v / sl), skyK: s.k ?? 0.5, deep, crest: lin(o.crest || '#2f5a4c'), body: o.body ?? 1, ripple: o.ripple ?? 1, foamC: lin(o.foam || '#b9c6c8'), foamK: o.foamK ?? 1, mist: lin(o.mist || '#2a3a40'), haze: o.haze ?? 0.0045,
        hull: h ? [h.x || 0, h.y || 0, Math.cos(r), Math.sin(r)] : [0, 0, 1, 0], hull2: h ? [h.scale || 1, h.z || 0, h.foam ?? 1, h.lean ? h.lean.pivot || 0 : 0] : [0, 0, 0, 0], lean: h?.lean ? [h.lean.r[0], h.lean.r[1], Math.sin(h.lean.roll), Math.cos(h.lean.roll)] : [0, 0, 0, 1], ring: o.ring ? [...o.ring.p, Math.max(0, t - o.ring.t0), o.ring.k ?? 0.6] : [0, 0, 0, 0], underP: o.under?.p || [0, 0, -9], underC: o.under ? lin(o.under.col || '#4aa6f0').map((v) => v * (o.under.k ?? 1)) : [0, 0, 0],
        spN: Math.min(8, o.springs?.length || 0), form: h?.kind === 'nuh' ? 1 : 0, rain: o.rain ?? 0, swH: o.swell?.h ?? 0, sw: o.swell ? [Math.cos(o.swell.dir * rad), Math.sin(o.swell.dir * rad), o.swell.at, o.swell.w] : [1, 0, 0, 1],
        sat: grade.sat ?? 1.18, con: grade.con ?? 0.35, expo: grade.expo ?? 1.08, tint: grade.tint ?? [1.02, 1, 0.97] })) set(n, v);
      if (o.springs?.length && U.sp) gl.uniform4fv(U.sp, new Float32Array(o.springs.slice(0, 8).flat()));
      gl.enable(gl.DEPTH_TEST); gl.drawElements(gl.TRIANGLES, P.n, gl.UNSIGNED_INT, 0);
      if (sub > 0) { gl.useProgram(P.fill.p); gl.uniform3fv(P.fill.u.col, deep.map((v) => Math.pow(v * 0.6, 1 / 2.2))); gl.drawElements(gl.TRIANGLES, P.n, gl.UNSIGNED_INT, 0); }      // the lens is under a wave
      gl.bindVertexArray(null);
    },
  });
  // spray torn off the crests by the wind, in the picture: every drop starts where a crest breaks at that moment. o: { at: [x, y], span, n, size, a, col, seed, up }
  const spray = (c, api, t, o) => {
    const wx = Math.cos(wind * rad), wy = Math.sin(wind * rad), { n = 260, span = 40, size = 1, a = 0.5, col = '190,206,208', seed: s0 = 0, life = 1.5, up = 1 } = o; c.save(); c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const L = life * (0.7 + 0.6 * rnd(i + s0 + 0.3)), k = Math.floor(t / L + rnd(i + s0)), t0 = (k - rnd(i + s0)) * L, g = t - t0, r1 = rnd(i * 1.7 + k * 3.3 + s0), r2 = rnd(i * 2.3 + k * 1.9 + s0 + 5), x = o.at[0] + (r1 - 0.5) * span, y = o.at[1] + (r2 - 0.5) * span;
      const q = squeeze(x, y, t0); if (q > 0.50) continue; const z0 = height(x, y, t0, 9) + 0.05, hard = Math.min(1, (0.55 - q) / 0.25);
      const pos = (g1) => { const v = 7 + 7 * rnd(i + 7.7), z = z0 + up * (1.2 + 2.6 * rnd(i + 3.1)) * hard * g1 - 3.4 * g1 * g1; return [x + wx * v * g1 + (rnd(i + 1.1) - 0.5) * 2 * g1, y + wy * v * g1, z]; };
      const p = api.project(pos(g)), e = api.project(pos(Math.max(0, g - 0.045))); if (p.z < 0.8 || p.x < -60 || p.x > 1140) continue; const w = Math.min(26, size * (0.02 + 0.05 * rnd(i + 9)) * p.k);
      c.strokeStyle = `rgba(${col},${(a * hard * Math.min(1, g / 0.12) * (1 - g / L)).toFixed(3)})`; c.lineWidth = Math.max(0.7, w); c.beginPath(); c.moveTo(e.x, e.y); c.lineTo(p.x + 0.1, p.y); c.stroke();
      // the veil of mist it leaves
      if (i % 3 === 0) { const R = (0.5 + 1.8 * g) * p.k * size; if (R > 4) { const G = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); G.addColorStop(0, `rgba(${col},${(0.10 * a * hard * (1 - g / L)).toFixed(3)})`); G.addColorStop(1, `rgba(${col},0)`); c.fillStyle = G; c.fillRect(p.x - R, p.y - R, 2 * R, 2 * R); } }
    }
    c.restore();
  };
  return { at, height, ride, clear, squeeze, spray, waves: W };
}
