// The water under the surface, live, for the 3D story films (Yunus, Parts 2-4; cameras: pipeline/plates3d/deep3d.py): a dark green deep with a
// faint light from above that dies with the depth, and the great fish: ONE immense dark shape with soft edges. PICTURE RULES: the fish has
// no open mouth, no teeth, no eye; it only passes, slowly; the swallowing is never drawn. No ray, no beam, no sparkle.
// Pure function of t. WebGL2.
//   const w = deep({ length: 46 });
//   a shot of story3d.js:  layers: ['water'],  water: (t) => w.at(t, { fish: { p: [x,y,z], head: deg, swim: phase, k }, light: { p, k }, top, dark })
//   fish.p: the middle of its body; head: where it looks (degrees: 0 = +x, 180 = -x); swim: phase of its slow wave
//   fish.rim: 1 = a faint light along its back, 0 = a plain soft shadow without any line
//   back { p: [x,y,z], k, wide }: the water behind the fish a little lighter, broad and soft, so that its whole outline can be read
//   light: the blue light: it glows in the water and on what is near; top: strength of the light from above; dark 0..1: everything but the light goes out
//   wash: how far its blue fills the whole water (1; less = darker and greener around it)
//   veil 0..1: fine clouds in the water that drift through the glow of the light
//   surface { k, col, dark, murk, slope }: the surface seen from below, calm, without a ray or a disc: k its brightness, col the sky through it, murk how fast it is lost with the distance
//   w.specks(c, api, t, { at, amb, n, blur, flow }): what floats in the water, lit by the light at `at` (2D, in under()); flow: how fast it drifts (1); blur: metres the lens moves while a frame is open
const NOISE = `
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p) { return 0.5 * vn(p) + 0.28 * vn(p * 2.1 + 7.3) + 0.15 * vn(p * 4.3 + 1.7) + 0.07 * vn(p * 8.9 + 4.1); }`;
const WATER = `
uniform vec3 cP, lP, lC, topC, deepC, bD; uniform vec2 bK; uniform float t, top, dark, clear, wash; uniform float sat, con, expo; uniform vec3 tint;
vec3 grade(vec3 c) { c = pow(max(c, 0.0), vec3(1.0 / 2.2)) * expo * tint; float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat); c = clamp(c, 0.0, 1.0); return mix(c, c * c * (3.0 - 2.0 * c), con); }
// what the water itself shows along a ray up to a distance
vec3 water(vec3 d, float far) {
  float dep = -cP.z, up = d.z; float s = up > 0.02 ? min(dep / up, 400.0) : 400.0;
  vec3 hit = cP + d * s; float wav = up > 0.02 ? fb(hit.xy * 0.22 + vec2(t * 0.10, -t * 0.16)) * 0.65 + 0.35 * fb(hit.xy * 0.55 - vec2(t * 0.2, t * 0.12)) : 0.5;
  float a = exp(-dep * 0.055) * (0.16 + 0.84 * smoothstep(-0.55, 0.95, up)) , b = up > 0.02 ? exp(-s * 0.075) * smoothstep(0.10, 0.55, up) * smoothstep(0.30, 0.78, wav) : 0.0;
  vec3 c = deepC * (1.0 - 0.45 * dark) * (0.55 + 0.45 * smoothstep(-0.8, 0.5, up)) + topC * top * (1.0 - dark) * (0.36 * a + 1.15 * b * step(s, far + 1.0)); c = mix(deepC * 0.35, c, 1.0 - exp(-far * 0.09));
  c += topC * (1.0 - dark) * bK.x * exp(-(1.0 - dot(d, bD)) * bK.y) * (1.0 - exp(-far * 0.02));
  vec3 q = lP - cP; float m = clamp(dot(q, d), 0.0, far), h = length(q - d * m); c += lC * (0.050 / (0.10 + h * h * 0.30) + 0.016 * wash * exp(-h * 0.28)) * exp(-length(q) * 0.030);
  return c; }`;
const BELOW = `
vec2 dn(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), e = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  float a = h21(i), b = h21(i + vec2(1, 0)), c = h21(i + vec2(0, 1)), g = h21(i + vec2(1, 1)); return e * vec2(b - a + (a - b - c + g) * u.y, c - a + (a - b - c + g) * u.x); }
// the surface from below: inside the slope where light can leave the water the sky shows through, torn by the small waves; outside it mirrors the dark
vec3 below(vec3 r, vec3 c) {
  if (srf.x <= 0.0 || r.z < 0.02) return c; float s = -cP.z / r.z, foot = s * px / max(r.z, 0.08), l = 0.085; vec2 p = cP.xy + r.xy * s, g = vec2(0.0);
  for (int i = 0; i < 7; i++) { float k = smoothstep(0.5, 2.4, 1.0 / l / foot); if (k < 0.01) break; float a = 0.75 * float(i % 3 - 1) + 0.35; vec2 e = vec2(cos(a), sin(a)), w = vec2(-e.y, e.x); vec2 q = dn(vec2(dot(p, e), dot(p, w) * 0.55) * l + vec2(t * 0.42 * sqrt(l), 0.05 * t) + float(i) * 13.7); g += k * srf.w * (i < 2 ? 0.30 : 0.24) * (e * q.x + 0.55 * w * q.y); l *= 1.86; }
  vec3 n = normalize(vec3(-g, 1.0)); float ci = max(dot(r, n), 0.0), s2 = 1.77 * (1.0 - ci * ci), T = 1.0 - smoothstep(0.50, 1.16, s2); vec3 u = mix(srfD * (0.75 + 0.6 * n.y), srfC * (0.62 + 0.38 * sqrt(max(1.0 - s2, 0.0))), T);
  return mix(c, u * srf.x, exp(-s * srf.z)); }`;
const BG_VS = `#version 300 es
in vec2 a; uniform vec3 cF, cR, cU; uniform vec2 cTan; out vec3 d; void main() { vec2 s = vec2(a.x * 2.0 - 1.0, 1.0 - a.y * 2.0); d = cF + s.x * cTan.x * cR + s.y * cTan.y * cU; gl_Position = vec4(s, 0.9999, 1.0); }`;
const BG_FS = `#version 300 es
precision highp float; in vec3 d; out vec4 o; uniform vec4 srf; uniform vec3 srfC, srfD; uniform float px, veil;${NOISE}${WATER}
${BELOW}
void main() { vec3 r = normalize(d), c = water(r, 400.0); c = below(r, c);
  if (veil > 0.0) { vec3 q = lP - cP; float m = dot(q, r), l = length(q), h = length(q - r * m); vec2 a = (cP + r * m - lP).xz, b = (cP + r * m * 0.62 - lP).xz; float v = fb(a * 0.42 + vec2(t * 0.045, -t * 0.03)) + 0.5 * fb(a * 1.25 - vec2(t * 0.07, t * 0.05)) + 0.6 * fb(b * 0.7 + vec2(-t * 0.05, t * 0.035) + 21.0);
    c += lC * veil * smoothstep(0.80, 1.55, v) * (0.030 / (0.35 + h * h * 0.16) + 0.0045 * exp(-h * 0.20)) * exp(-l * 0.030); }
  o = vec4(grade(c) + (h21(gl_FragCoord.xy + fract(t)) - 0.5) / 160.0, 1.0); }`;
const F_VS = `#version 300 es
in vec3 a; in vec3 an; in vec3 au; uniform vec3 cP, cF, cR, cU, fP; uniform vec2 cTan; uniform vec4 fd; out vec3 wp, n, uvw;      // fd: cos, sin of the heading, swim phase, length
void main() {
  vec3 p = a, m = an; float s = au.x, w = fd.w * (0.012 + 0.055 * s * s), ph = 6.2832 * 0.72 * s - fd.z, y = w * sin(ph), dy = (w * 4.52 * cos(ph) + fd.w * 0.11 * s * sin(ph)) / fd.w;
  p.y += y; m = normalize(vec3(m.x + dy * m.y, m.y, m.z)); 
  wp = fP + vec3(p.x * fd.x - p.y * fd.y, p.x * fd.y + p.y * fd.x, p.z); n = vec3(m.x * fd.x - m.y * fd.y, m.x * fd.y + m.y * fd.x, m.z); uvw = au;
  vec3 q = wp - cP; float c = dot(q, cF); gl_Position = vec4(dot(q, cR) / cTan.x, dot(q, cU) / cTan.y, c * 1.0000667 - 0.4000133, c); }`;
const F_FS = `#version 300 es
precision highp float; in vec3 wp, n, uvw; uniform float skin, fishK, rim, px; uniform vec4 fd, srf; uniform vec3 srfC, srfD; out vec4 o;${NOISE}${WATER}${BELOW}
void main() {
  vec3 v = cP - wp; float dist = length(v); v /= dist; vec3 m = normalize(n); if (dot(m, v) < 0.0) m = -m;
  float along = uvw.x * fd.w, girth = uvw.y * 12.0; vec2 q = vec2(along, girth);                               // metres on the skin
  float mot = fb(q * vec2(0.35, 0.8)), fine = fb(q * vec2(1.6, 5.0) + 11.0), low = smoothstep(-0.15, -0.75, uvw.z), gr = 0.5 + 0.5 * cos(girth * 9.0 + 1.6 * fb(q * vec2(0.25, 0.1)));
  float alb = skin * (0.65 + 0.7 * mot) * (0.85 + 0.3 * fine) * (1.0 - 0.55 * low * gr * smoothstep(0.62, 0.35, uvw.x)) * (uvw.z > 1.5 ? 0.45 : 1.0);
  m = normalize(m + 0.22 * vec3(fine - 0.5, mot - 0.5, fb(q * vec2(2.0, 3.0)) - 0.5));
  float amb = exp(wp.z * 0.050) * top * (1.0 - dark); vec3 c = topC * amb * alb * (0.10 + 0.95 * pow(max(0.5 + 0.5 * m.z, 0.0), 3.0));
  c += rim * topC * amb * 0.09 * pow(1.0 - max(dot(m, v), 0.0), 3.0) * smoothstep(-0.2, 0.7, m.z);
  vec3 l = lP - wp; float ld = length(l); l /= ld; c += lC * alb * (2.4 * max(dot(m, l), 0.0) + 0.35) / (1.0 + ld * ld * 0.16) * exp(-ld * 0.05) * (1.0 - 0.85 * dark);
  float f = exp(-dist * clear) * fishK * (uvw.z > 1.5 ? mix(0.95, 0.85, rim) : 0.25 * rim + (1.0 - 0.25 * rim) * smoothstep(0.02, 0.42, dot(normalize(n) * sign(dot(n, v)), v))); vec3 w = below(-v, water(-v, 400.0)); o = vec4(grade(mix(w, c + water(-v, dist) * 0.25, f)) + (h21(gl_FragCoord.xy + fract(t)) - 0.5) / 160.0, 1.0);
}`;
const lin = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
// the body: share of the length from the nose, half height above, half height below, half width, height of the middle line (shares of the length)
const PROF = [[0, .002, .002, .002, -.012], [.012, .022, .024, .024, -.010], [.04, .044, .046, .044, -.006], [.09, .064, .068, .062, -.002], [.16, .082, .088, .078, 0], [.26, .096, .104, .088, 0], [.38, .100, .106, .090, 0], [.50, .092, .094, .080, 0], [.62, .074, .072, .062, .004], [.74, .052, .048, .042, .010], [.84, .034, .030, .025, .014], [.92, .021, .018, .014, .016], [.97, .014, .012, .008, .016], [1.0, .004, .004, .003, .016]];
function body(L) {
  const at = (s, k) => { let i = 1; while (i < PROF.length - 1 && PROF[i][0] < s) i++; const a = PROF[i - 1], b = PROF[i], z = PROF[Math.max(0, i - 2)], e = PROF[Math.min(PROF.length - 1, i + 1)], u = (s - a[0]) / (b[0] - a[0]), h = b[0] - a[0], m0 = i > 1 ? (b[k] - z[k]) / (b[0] - z[0]) * h : (b[k] - a[k]), m1 = i < PROF.length - 1 ? (e[k] - a[k]) / (e[0] - a[0]) * h : (b[k] - a[k]);
    return (2 * u ** 3 - 3 * u * u + 1) * a[k] + (u ** 3 - 2 * u * u + u) * m0 + (-2 * u ** 3 + 3 * u * u) * b[k] + (u ** 3 - u * u) * m1; };
  const V = [], N = [], U = [], I = [], sheet = (pts, n, m, uv) => { const k = V.length / 3; for (const p of pts) V.push(...p); for (const q of uv) U.push(...q); for (let i = 0; i < n - 1; i++) for (let j = 0; j < m - 1; j++) { const a = k + i * m + j; I.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); } };
  const ns = 150, na = 73, P = [], Q = [];
  for (let i = 0; i < ns; i++) { const s = Math.pow(i / (ns - 1), 1.25), up = at(s, 1), dn = at(s, 2), wd = at(s, 3), z0 = at(s, 4); for (let j = 0; j < na; j++) { const a = 2 * Math.PI * j / (na - 1), c = Math.cos(a), z = Math.sin(a); P.push([L * (0.5 - s), L * wd * Math.sign(c) * Math.abs(c) ** 0.9, L * (z0 + (z > 0 ? up : dn) * z)]); Q.push([s, a / Math.PI, z]); } }
  sheet(P, ns, na, Q);
  // fins: thin sheets, both sides the same; root line -> tip line
  const fin = (r0, r1, t0, t1, th) => { const n = 12, m = 14; for (const sd of [1, -1]) { const p = [], q = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const u = i / (n - 1), w = j / (m - 1), e = Math.sin(Math.PI * w) ** 0.6 * (1 - u) ** 0.5 * th * sd, b = [0, 1, 2].map((c) => (r0[c] * (1 - w) + r1[c] * w) * (1 - u) + (t0[c] * (1 - w) + t1[c] * w) * u + (c === 0 ? -0.018 * Math.sin(Math.PI * u) : 0)); p.push([L * b[0], L * (b[1] + (Math.abs(r0[1]) < 1e-3 ? e : 0)), L * (b[2] + (Math.abs(r0[1]) < 1e-3 ? 0 : e))]); q.push([0.5 - b[0], 0.3 + u, 2]); } sheet(p, n, m, q); } };
  for (const y of [1, -1]) fin([.262, y * .078, -.052], [.160, y * .080, -.046], [.075, y * .178, -.138], [.070, y * .177, -.137], .008);
  fin([-.055, 0, .080], [-.235, 0, .042], [-.205, 0, .132], [-.222, 0, .126], .004);
  for (const z of [1, -1]) fin([-.415, 0, .015 + z * .012], [-.512, 0, .016], [-.572, 0, .016 + z * .132], [-.592, 0, .016 + z * .124], .003);
  // smooth normals from the faces
  const G = new Float32Array(V.length); for (let k = 0; k < I.length; k += 3) { const [a, b, c] = [I[k] * 3, I[k + 1] * 3, I[k + 2] * 3], e = [0, 1, 2].map((i) => V[b + i] - V[a + i]), f = [0, 1, 2].map((i) => V[c + i] - V[a + i]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; for (const q of [a, b, c]) for (let i = 0; i < 3; i++) G[q + i] += n[i]; }
  for (let i = 0; i < ns; i++) { const a = i * na * 3, b = (i * na + na - 1) * 3; for (let c = 0; c < 3; c++) G[a + c] = G[b + c] = G[a + c] + G[b + c]; }
  for (let i = 0; i < G.length; i += 3) { const l = Math.hypot(G[i], G[i + 1], G[i + 2]) || 1; let k = 1 / l; if (i < ns * na * 3 && (G[i + 1] * V[i + 1] + G[i + 2] * V[i + 2]) < 0) k = -k; G[i] *= k; G[i + 1] *= k; G[i + 2] *= k; }
  return { v: new Float32Array(V), n: G, u: new Float32Array(U), i: new Uint32Array(I) };
}
const PROG = new WeakMap();
function programs(gl, L) {
  if (PROG.has(gl)) return PROG.get(gl);
  const mk = (vs, fs, names) => {
    const p = gl.createProgram();
    for (const [ty, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('deep3d shader: ' + gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('deep3d link: ' + gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u };
  };
  const buf = (loc, d, n) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0); };
  const q = gl.createVertexArray(); gl.bindVertexArray(q); buf(0, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2);
  const B = body(L), f = gl.createVertexArray(); gl.bindVertexArray(f); buf(0, B.v, 3); buf(1, B.n, 3); buf(2, B.u, 3); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, B.i, gl.STATIC_DRAW); gl.bindVertexArray(null);
  const P = { bg: mk(BG_VS, BG_FS, ['a']), fish: mk(F_VS, F_FS, ['a', 'an', 'au']), q, f, n: B.i.length }; PROG.set(gl, P); return P;
}
export function deep({ length = 46 } = {}) {
  const at = (t, o = {}) => ({
    draw(gl, { cam, grade, H: sh = 1920 }) {
      const P = programs(gl, length), F = o.fish, r = (F?.head || 0) * Math.PI / 180;
      const vals = { cP: cam.p, cF: cam.f, cR: cam.r, cU: cam.u, cTan: cam.tan, lP: o.light?.p || [0, 0, 1e4], lC: lin(o.light?.col || '#58b2ff').map((v) => v * (o.light?.k ?? 0)), topC: lin(o.topC || '#48817d'), deepC: lin(o.deepC || '#07161a'), t, top: o.top ?? 1, dark: o.dark ?? 0, clear: o.clear ?? 0.014, bK: [o.back?.k ?? 0, o.back?.wide ?? 14], bD: (() => { const v = [0, 1, 2].map((i) => (o.back?.p?.[i] ?? 0) - cam.p[i]), l = Math.hypot(...v) || 1; return v.map((q) => q / l); })(),
        sat: grade.sat ?? 1.18, con: grade.con ?? 0.35, expo: grade.expo ?? 1.08, tint: grade.tint ?? [1.02, 1, 0.97], px: 2 * cam.tan[1] / sh, veil: o.veil ?? 0, wash: o.wash ?? 1, srf: o.surface ? [o.surface.k ?? 1, 0, o.surface.murk ?? 0.03, o.surface.slope ?? 1] : [0, 0, 0, 0], srfC: lin(o.surface?.col || '#8fa09c'), srfD: lin(o.surface?.dark || '#0d2b2c'),
        fP: F?.p || [0, 0, 0], fd: [Math.cos(r), Math.sin(r), F?.swim || 0, length], skin: o.skin ?? 0.10, rim: F?.rim ?? 1, fishK: F?.k ?? 1 };
      const use = (p) => { gl.useProgram(p.p); for (const [n, v] of Object.entries(vals)) if (p.u[n]) gl[Array.isArray(v) ? `uniform${v.length}fv` : 'uniform1f'](p.u[n], v); };
      gl.disable(gl.CULL_FACE); gl.disable(gl.DEPTH_TEST); use(P.bg); gl.bindVertexArray(P.q); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (F) { gl.enable(gl.DEPTH_TEST); use(P.fish); gl.bindVertexArray(P.f); gl.drawElements(gl.TRIANGLES, P.n, gl.UNSIGNED_INT, 0); }
      gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(null);
    },
  });
  // the fine things that float in the water: brighter near the light, each with its own size and depth
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }, wrap = (v, n) => ((v % n) + n) % n;
  const specks = (c, api, t, { at: g = [0, 0, 1e4], amb = 0.1, n = 190, k = 1, blur = [0, 0, 0], box = [13, 17, 15], flow = 1 } = {}) => { c.save(); c.lineCap = 'round'; const p0 = api.cam.p;
    for (let i = 0; i < n; i++) { const x = p0[0] - box[0] / 2 + wrap(rnd(i, 1) * box[0] + 0.10 * flow * t * (rnd(i, 5) - 0.5) - p0[0], box[0]), y = p0[1] + 0.7 + wrap(rnd(i, 2) * box[1] - p0[1], box[1]), z = p0[2] - box[2] / 2 + wrap(rnd(i, 3) * box[2] + 0.10 * flow * t * (rnd(i, 6) - 0.35) - p0[2], box[2]), p = api.project([x, y, z]); if (p.z < 0.7 || p.x < -30 || p.x > 1110 || p.y < -200 || p.y > 2100) continue;
      const d = Math.hypot(x - g[0], y - g[1], z - g[2]), b = k * 0.9 / (1 + d * d * 0.30), a = Math.min(0.85, (amb + b) * Math.min(1, (p.z - 0.7) * 1.5) * Math.min(1, (box[1] - (y - p0[1])) * 0.4)), w = Math.min(7, (0.006 + 0.012 * rnd(i, 4) ** 2) * p.k); if (a < 0.012) continue;
      const q = api.project([x + blur[0], y + blur[1], z + blur[2]]), len = Math.hypot(q.x - p.x, q.y - p.y); c.strokeStyle = c.fillStyle = `rgba(150,${Math.round(176 + 38 * Math.min(1, b))},${Math.round(172 + 83 * Math.min(1, b))},${(a / (1 + len / (6 * w + 1))).toFixed(3)})`;
      if (len > 1.5) { c.lineWidth = 2 * w; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } else { c.beginPath(); c.arc(p.x, p.y, w, 0, 7); c.fill(); } }
    c.restore(); };
  return { at, length, specks };
}
