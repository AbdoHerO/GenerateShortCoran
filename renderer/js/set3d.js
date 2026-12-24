// 3D sets for the story films (owner 2026-12-22: rich 3D backgrounds, our own light figures on top).
// pipeline/plates3d/*.py renders a set in Blender as layers: sky, back (ground + sea), rock, front (grass), each with
// the depth of every pixel. Here every layer is a mesh again, so the camera really travels through the place
// (parallax), the sea moves, the clouds drift and the grass sways. Pure function of t; WebGL2 (software is fine).
const VS = `#version 300 es
precision highp float; precision highp int;
in vec2 a; uniform sampler2D uD, uG; uniform vec2 uSize, uTan; uniform vec3 P, F, R, U, cP, cF, cR, cU; uniform vec2 cTan;
uniform float near, t, sway; uniform vec2 gO; uniform vec4 mv; uniform vec4 pv; centroid out vec2 uv; centroid out vec3 wp; out float vz;
float gz(vec2 p) { vec2 q = clamp(p - gO, 0.0, 79.999); ivec2 i = ivec2(q); vec2 f = fract(q);
  #define G(dx, dy) texelFetch(uG, ivec2(i.y + dy, i.x + dx), 0).r
  return mix(mix(G(0,0), G(1,0), f.x), mix(G(0,1), G(1,1), f.x), f.y); }
void main() {
  uv = a; ivec2 p = clamp(ivec2(a * uSize), ivec2(0), ivec2(uSize) - 1); vec3 d = texelFetch(uD, p, 0).rgb;
  float inv = (floor(d.r * 255.0 + 0.5) * 256.0 + floor(d.g * 255.0 + 0.5)) / 65535.0, z = near / max(inv, 1.5e-5);
  vec3 w = P + z * (F + (a.x * 2.0 - 1.0) * uTan.x * R + (1.0 - a.y * 2.0) * uTan.y * U); 
  if (pv.w > 0.5) { vec3 c = w - pv.xyz; float a = dot(c, R), b = dot(c, U); w += (a * (cos(mv.w) - 1.0) - b * sin(mv.w)) * R + (a * sin(mv.w) + b * (cos(mv.w) - 1.0)) * U + mv.xyz; }
  wp = w;
  if (sway > 0.0) { float h = clamp(w.z - gz(w.xy), 0.0, 1.2); w += R * sway * h * h * (0.10 * sin(t * 1.7 + w.x * 0.8 + w.y * 0.5) + 0.05 * sin(t * 3.9 + w.x * 2.3)); }
  vec3 q = w - cP; float c = dot(q, cF); vz = c;
  gl_Position = vec4(dot(q, cR) / cTan.x, dot(q, cU) / cTan.y, c * 1.0000667 - 0.4000133, c);
}`;
const NOISE = `
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p) { return 0.55 * vn(p) + 0.3 * vn(p * 2.1 + 7.3) + 0.15 * vn(p * 4.3 + 1.7); }`;
const GRADE = `
uniform float sat, con, expo; uniform vec3 tint;
vec3 grade(vec3 c) { c *= expo * tint; float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat); c = clamp(c, 0.0, 1.0);
  return mix(c, c * c * (3.0 - 2.0 * c), con); }`;
const FS = `#version 300 es
precision highp float; centroid in vec2 uv; centroid in vec3 wp; in float vz;   // centroid: never read the texture outside a triangle (hairlines in the sky)
 uniform sampler2D uC, uD; uniform float t, sea, cut; uniform vec3 cP; uniform vec2 uTan; out vec4 o;${NOISE}${GRADE}
void main() {
  vec4 c = texture(uC, uv); vec3 g = vec3(0.0);
  if (sea > 0.5) {
    float m = texture(uD, uv).b;
    if (m > 0.02) {
      float dist = max(length(wp - cP), 3.0); vec2 w = wp.xy;
      vec2 n = vec2(fb(w * vec2(0.32, 0.62) + vec2(t * 0.22, -t * 0.42)), fb(w * vec2(0.38, 0.75) + vec2(-t * 0.17, -t * 0.50) + 9.0)) - 0.5;
      vec2 du = n * vec2(1.25, 0.50) / dist / (2.0 * uTan) * smoothstep(0.02, 0.9, m); du = clamp(du, -0.012, 0.012);
      vec4 c2 = texture(uC, uv + du); float m2 = texture(uD, uv + du).b; c = mix(c, c2, step(0.6, m2));
      float swell = fb(w * vec2(0.10, 0.34) + vec2(t * 0.05, -t * 0.30)) - 0.5, near = exp(-dist / 90.0);
      c.rgb *= 1.0 + 0.34 * swell * near * m;
      float sp = vn(w * vec2(3.2, 6.5) + vec2(t * 0.6, -t * 1.1)) * vn(w * vec2(2.1, 5.2) - vec2(t * 0.8, t * 0.5));
      g += vec3(1.0, 0.97, 0.88) * smoothstep(0.62, 0.86, sp) * 0.55 * m * exp(-dist / 55.0);
    }
  }
  if (c.a < 0.004 || (cut > 0.5 && (c.a >= 0.6) == (cut > 1.5))) discard;
  vec3 k = grade(c.rgb / c.a + g); if (cut > 0.5 && cut < 1.5) c.a = 1.0; o = vec4(k * c.a, c.a);
}`;
const SKY_VS = `#version 300 es
in vec2 a; out vec2 s; void main() { s = vec2(a.x * 2.0 - 1.0, 1.0 - a.y * 2.0); gl_Position = vec4(s, 0.0, 1.0); }`;
const SKY_FS = `#version 300 es
precision highp float; in vec2 s; uniform sampler2D uC; uniform vec3 F, R, U, cF, cR, cU; uniform vec2 cTan, skyTan; uniform float drift; out vec4 o;${GRADE}
void main() { vec3 d = cF + s.x * cTan.x * cR + s.y * cTan.y * cU; float z = dot(d, F);
  vec2 q = vec2(dot(d, R), dot(d, U)) / z / skyTan; o = vec4(grade(texture(uC, vec2(0.5 + 0.5 * q.x + drift, 0.5 - 0.5 * q.y)).rgb), 1.0); }`;

// lens focus: a half-size blurred copy, mixed in by the circle of confusion of each pixel's real distance
const QUAD = `#version 300 es
in vec2 a; out vec2 uv; void main() { uv = a; gl_Position = vec4(a * 2.0 - 1.0, 0.0, 1.0); }`;
const BLUR = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uC; uniform vec2 px; out vec4 o;
void main() { vec4 c = vec4(0.0); float w = 0.0; for (int i = -5; i <= 5; i++) { float f = float(i), g = exp(-f * f / 14.0); c += g * texture(uC, uv + px * f); w += g; } o = c / w; }`;
const FOCUS = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uC, uB, uZ; uniform float fd, fk; out vec4 o;
void main() { float d = texture(uZ, uv).r * 2.0 - 1.0, z = 0.4000133 / max(1.0000667 - d, 1e-6), coc = abs(1.0 / fd - 1.0 / z) * fk * fd * 0.5;
  float m = smoothstep(0.10, 0.95, coc) * (z > fd ? 0.80 : 1.0); o = mix(texture(uC, uv), texture(uB, uv), m); }`;

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export async function loadSet3d(base, shots, W, H) {
  const cv = new OffscreenCanvas(W, H), gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, preserveDrawingBuffer: true });
  if (!gl) throw new Error('set3d needs WebGL2');
  const prog = (vs, fs) => {
    const p = gl.createProgram();
    for (const [ty, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('set3d shader: ' + gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('set3d link: ' + gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return { p, u };
  };
  const PM = prog(VS, FS), PS = prog(SKY_VS, SKY_FS), PB = prog(QUAD, BLUR), PF = prog(QUAD, FOCUS);
  let FB = null;
  const target = (w, h, depth) => {
    const c = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, c); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c, 0); let z = null;
    if (depth) { z = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, z); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT32F, w, h);
      for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, z, 0); }
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('set3d framebuffer'); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { c, f, z, w, h };
  };
  // the circle of confusion (0..1) at a distance, for things drawn in 2D on the same lens
  const coc = (z, o) => { if (!o) return 0; const q = Math.abs(1 / o.dist - 1 / z) * o.k * o.dist * 0.5, u = Math.min(1, Math.max(0, (q - 0.10) / 0.85)); return u * u * (3 - 2 * u) * (z > o.dist ? 0.8 : 1); };
  const bmp = async (url, premultiplyAlpha) => { const r = await fetch(url); if (!r.ok) throw new Error('set3d: missing ' + url); return createImageBitmap(await r.blob(), { premultiplyAlpha, colorSpaceConversion: 'none' }); };
  const tex = (im, smooth) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (smooth) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameterf(gl.TEXTURE_2D, gl.TEXTURE_MAX_LOD, 2); }   // smaller copies mix the land with the empty sky
    else { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
    return t;
  };
  const grid = (nx, ny) => {
    const v = new Float32Array((nx + 1) * (ny + 1) * 2), ix = new Uint32Array(nx * ny * 6); let k = 0;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { v[k++] = i / nx; v[k++] = j / ny; }
    k = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; ix.set([a, c, b, b, c, d], k); k += 6; }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    gl.bindVertexArray(null); return { vao, n: ix.length };
  };
  const S = {};
  for (const id of shots) {
    const mr = await fetch(`${base}/${id}/meta.json`); if (!mr.ok) throw new Error(`set3d: ${base}/${id} is not rendered yet (no meta.json)`);
    const m = await mr.json(), L = {};
    // the floor first, the grass last: the soft edge of an object must find the floor already behind it
    const rank = (k) => (k === 'back' ? 0 : k === 'front' ? 2 : 1);
    for (const k of [...(m.layers || ['back', 'rock', 'front'])].sort((a, b) => rank(a) - rank(b))) {
      const [c, d] = await Promise.all([bmp(`${base}/${id}/${k}.png`, 'premultiply'), bmp(`${base}/${id}/${k}_d.png`, 'none')]);
      L[k] = { c: tex(c, true), d: tex(d, false) }; c.close(); d.close();
    }
    if (m.sky !== false) { const sky = await bmp(`${base}/${id}/sky.jpg`, 'none'); L.sky = tex(sky, true); sky.close(); }
    const g = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, g); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, m.ground.n, m.ground.n, 0, gl.RED, gl.FLOAT, new Float32Array(m.ground.z));
    for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST);
    S[id] = { m, L, g, mesh: grid(Math.round(m.w / 5), Math.round(m.h / 5)) };
  }
  // c: { x, y, z: metres to the right / up / forward of the plate's own camera, yaw, pitch, roll: degrees, zoom }
  const camera = (id, c) => {
    const { m } = S[id], ya = (c.yaw || 0) * Math.PI / 180, pi = (c.pitch || 0) * Math.PI / 180;
    let f = norm(add(add(m.f, m.r, Math.tan(ya)), m.u, Math.tan(pi)));
    let r = norm(cross(f, [0, 0, 1])), u = cross(r, f); const th = m.th / (c.zoom || 1);
    if (c.roll) { const a = c.roll * Math.PI / 180, r0 = r; r = add(r0.map((v) => v * Math.cos(a)), u, Math.sin(a)); u = add(u.map((v) => v * Math.cos(a)), r0, -Math.sin(a)); }
    return { p: add(add(add(m.p, m.r, c.x || 0), m.u, c.y || 0), m.f, c.z || 0), f, r, u, tan: [th * W / H, th] };
  };
  const groundZ = (id, x, y) => {
    const { n, z, x0, y0 } = S[id].m.ground, a = Math.min(n - 1.001, Math.max(0, x - x0)), b = Math.min(n - 1.001, Math.max(0, y - y0)), i = a | 0, j = b | 0, u = a - i, v = b - j;
    return (z[i * n + j] * (1 - u) + z[(i + 1) * n + j] * u) * (1 - v) + (z[i * n + j + 1] * (1 - u) + z[(i + 1) * n + j + 1] * u) * v;
  };
  return {
    coc, camera, groundZ, canvas: cv, layers: (id) => Object.keys(S[id].L).filter((k) => k !== 'sky'), hasSky: (id) => !!S[id].L.sky, meta: (id) => S[id].m,
    // a spot on the ground, given in metres ahead of / to the right of the plate's camera
    spot(id, ahead, right) {
      const { m } = S[id], f = norm([m.f[0], m.f[1], 0]), r = [f[1], -f[0], 0], q = add(add(m.p, f, ahead), r, right);
      return [q[0], q[1], groundZ(id, q[0], q[1])];
    },
    project(cam, q) { const d = add(q, cam.p, -1), z = dot(d, cam.f); return { x: W / 2 * (1 + dot(d, cam.r) / z / cam.tan[0]), y: H / 2 * (1 - dot(d, cam.u) / z / cam.tan[1]), k: H / 2 / cam.tan[1] / z, z }; },
    // o.focus: { dist: metres in focus, k: 2 (gentle) .. 6 (miniature), size: 1.6 }: lens blur from the real depth
    // o.soft: [layers that stand inside each other, like the stems of a plant]: first the solid part of all of them, then all their soft edges; otherwise the soft
    //   edge of a leaf keeps out the leaf behind it and the bright ground shines through as a white line
    // o.move: { <layer>: { x, y, z: metres in the world, roll: radians in the picture plane, pivot: [x, y, z], sway: 0.. (leaves in the wind) } } (a ship that rocks and sails)
    render(id, cam, t, layers, o = {}) {
      const { m, L, g, mesh } = S[id];
      const lens = o.focus && layers.some((k) => k !== 'sky'); if (lens && !FB) FB = [target(W, H, true), target(W / 2, H / 2), target(W / 2, H / 2), grid(1, 1)];
      gl.bindFramebuffer(gl.FRAMEBUFFER, lens ? FB[0].f : null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);
      gl.bindVertexArray(mesh.vao);
      // o.world: { z, pitch, roll } of the ship we stand on: the sky and the live sea swing around a camera that is on board
      const w = o.world, out = !w ? cam : (() => { const a = (w.pitch || 0) * Math.PI / 180, f = add(cam.f.map((v) => v * Math.cos(a)), cam.u, Math.sin(a)), u0 = add(cam.u.map((v) => v * Math.cos(a)), cam.f, -Math.sin(a)), b = (w.roll || 0) * Math.PI / 180;
        return { p: [cam.p[0], cam.p[1], cam.p[2] + (w.z || 0)], f, r: add(cam.r.map((v) => v * Math.cos(b)), u0, Math.sin(b)), u: add(u0.map((v) => v * Math.cos(b)), cam.r, -Math.sin(b)), tan: cam.tan }; })();
      const common = (P, v0 = cam) => { gl.useProgram(P.p); const s = (n, v) => { if (P.u[n]) gl[Array.isArray(v) ? `uniform${v.length}fv` : 'uniform1f'](P.u[n], v); };
        for (const [n, v] of Object.entries({ F: m.f, R: m.r, U: m.u, cF: v0.f, cR: v0.r, cU: v0.u, cTan: v0.tan, sat: o.sat ?? 1.18, con: o.con ?? 0.35, expo: o.expo ?? 1.08, tint: o.tint ?? [1.02, 1, 0.97], t })) s(n, v); return s; };
      const bind = (P, n, unit, tx) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tx); gl.uniform1i(P.u[n], unit); };
      // the ground hides whatever is buried in it (the foot of the rock, the roots of the grass)
      const mesh3 = (k, seen, cut = 0) => {
        gl.enable(gl.DEPTH_TEST); gl.colorMask(seen, seen, seen, seen); const s = common(PM);
        for (const [n, v] of Object.entries({ uSize: [m.w, m.h], uTan: m.tan, P: m.p, cP: cam.p, near: m.near, sway: k === 'front' ? 1 : o.move?.[k]?.sway || 0, sea: k === 'back' && seen ? 1 : 0, gO: [m.ground.x0, m.ground.y0], cut })) s(n, v);
        const q = o.move?.[k]; s('mv', q ? [q.x || 0, q.y || 0, q.z || 0, q.roll || 0] : [0, 0, 0, 0]); s('pv', q ? [...(q.pivot || [0, 0, 0]), 1] : [0, 0, 0, 0]);
        bind(PM, 'uC', 0, L[k].c); bind(PM, 'uD', 1, L[k].d); bind(PM, 'uG', 2, g);
        gl.drawElements(gl.TRIANGLES, mesh.n, gl.UNSIGNED_INT, 0); gl.colorMask(true, true, true, true);
      };
      const soft = (o.soft || []).filter((k) => layers.includes(k) && L[k]);
      for (const k of layers) {
        if (soft.includes(k)) { if (k !== soft[0]) continue; if (L.back && !layers.includes('back')) mesh3('back', false); soft.forEach((j) => mesh3(j, true, 1)); gl.depthMask(false); soft.forEach((j) => mesh3(j, true, 2)); gl.depthMask(true); continue; }
        if (k === 'water') { o.water.draw(gl, { cam: out, t, W, H, grade: o }); gl.bindVertexArray(mesh.vao); continue; }      // a live sea (ocean3d.js, deep3d.js)
        if (k !== 'sky') { if (L.back && k !== 'back' && !layers.includes('back')) mesh3('back', false); if (L[k]) mesh3(k, true); continue; }
        if (!L.sky) continue;
        gl.disable(gl.DEPTH_TEST); const s = common(PS, out); s('skyTan', m.skyTan); s('drift', (o.drift ?? 0.0011) * t); bind(PS, 'uC', 0, L.sky);
        gl.drawElements(gl.TRIANGLES, mesh.n, gl.UNSIGNED_INT, 0);
      }
      if (lens) {
        gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(FB[3].vao);
        const pass = (P, to, w, h, tx, u) => { gl.useProgram(P.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.viewport(0, 0, w, h); Object.entries(tx).forEach(([n, x], i) => bind(P, n, i, x)); u(P.u); gl.drawElements(gl.TRIANGLES, FB[3].n, gl.UNSIGNED_INT, 0); };
        const q = o.focus.size ?? 1.6; pass(PB, FB[1].f, W / 2, H / 2, { uC: FB[0].c }, (u) => gl.uniform2f(u.px, q * 2 / W, 0)); pass(PB, FB[2].f, W / 2, H / 2, { uC: FB[1].c }, (u) => gl.uniform2f(u.px, 0, q * 2 / H));
        pass(PF, null, W, H, { uC: FB[0].c, uB: FB[2].c, uZ: FB[0].z }, (u) => { gl.uniform1f(u.fd, o.focus.dist); gl.uniform1f(u.fk, o.focus.k ?? 3); });
      }
      const e = gl.getError(); if (e) throw new Error('set3d gl error ' + e);
      return cv;
    },
  };
}
