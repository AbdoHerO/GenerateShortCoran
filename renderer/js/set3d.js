// 3D sets for the story films (owner 2026-12-22: rich 3D backgrounds, our own light figures on top).
// pipeline/plates3d/*.py renders a set in Blender as layers: sky, back (ground + sea), rock, front (grass), each with
// the depth of every pixel. Here every layer is a mesh again, so the camera really travels through the place
// (parallax), the sea moves, the clouds drift and the grass sways. Pure function of t; WebGL2 (software is fine).
const VS = `#version 300 es
precision highp float; precision highp int;
in vec2 a; uniform sampler2D uD, uG; uniform vec2 uSize, uTan; uniform vec3 P, F, R, U, cP, cF, cR, cU; uniform vec2 cTan;
uniform float near, t, sway; out vec2 uv; out vec3 wp; out float vz;
float gz(vec2 p) { vec2 q = clamp(p + 40.0, 0.0, 79.999); ivec2 i = ivec2(q); vec2 f = fract(q);
  #define G(dx, dy) texelFetch(uG, ivec2(i.y + dy, i.x + dx), 0).r
  return mix(mix(G(0,0), G(1,0), f.x), mix(G(0,1), G(1,1), f.x), f.y); }
void main() {
  uv = a; ivec2 p = clamp(ivec2(a * uSize), ivec2(0), ivec2(uSize) - 1); vec3 d = texelFetch(uD, p, 0).rgb;
  float inv = (floor(d.r * 255.0 + 0.5) * 256.0 + floor(d.g * 255.0 + 0.5)) / 65535.0, z = near / max(inv, 1.5e-5);
  vec3 w = P + z * (F + (a.x * 2.0 - 1.0) * uTan.x * R + (1.0 - a.y * 2.0) * uTan.y * U); wp = w;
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
precision highp float; in vec2 uv; in vec3 wp; in float vz; uniform sampler2D uC, uD; uniform float t, sea; uniform vec3 cP; uniform vec2 uTan; out vec4 o;${NOISE}${GRADE}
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
  if (c.a < 0.004) discard;
  vec3 k = grade(c.rgb / c.a + g); o = vec4(k * c.a, c.a);
}`;
const SKY_VS = `#version 300 es
in vec2 a; out vec2 s; void main() { s = vec2(a.x * 2.0 - 1.0, 1.0 - a.y * 2.0); gl_Position = vec4(s, 0.0, 1.0); }`;
const SKY_FS = `#version 300 es
precision highp float; in vec2 s; uniform sampler2D uC; uniform vec3 F, R, U, cF, cR, cU; uniform vec2 cTan, skyTan; uniform float drift; out vec4 o;${GRADE}
void main() { vec3 d = cF + s.x * cTan.x * cR + s.y * cTan.y * cU; float z = dot(d, F);
  vec2 q = vec2(dot(d, R), dot(d, U)) / z / skyTan; o = vec4(grade(texture(uC, vec2(0.5 + 0.5 * q.x + drift, 0.5 - 0.5 * q.y)).rgb), 1.0); }`;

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
  const PM = prog(VS, FS), PS = prog(SKY_VS, SKY_FS);
  const bmp = async (url, premultiplyAlpha) => { const r = await fetch(url); if (!r.ok) throw new Error('set3d: missing ' + url); return createImageBitmap(await r.blob(), { premultiplyAlpha, colorSpaceConversion: 'none' }); };
  const tex = (im, smooth) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (smooth) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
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
    const m = await (await fetch(`${base}/${id}/meta.json`)).json(), L = {};
    for (const k of ['back', 'rock', 'front']) {
      const [c, d] = await Promise.all([bmp(`${base}/${id}/${k}.png`, 'premultiply'), bmp(`${base}/${id}/${k}_d.png`, 'none')]);
      L[k] = { c: tex(c, true), d: tex(d, false) }; c.close(); d.close();
    }
    const sky = await bmp(`${base}/${id}/sky.jpg`, 'none'); L.sky = tex(sky, true); sky.close();
    const g = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, g); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, m.ground.n, m.ground.n, 0, gl.RED, gl.FLOAT, new Float32Array(m.ground.z));
    for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST);
    S[id] = { m, L, g, mesh: grid(Math.round(m.w / 5), Math.round(m.h / 5)) };
  }
  // c: { x, y, z: metres to the right / up / forward of the plate's own camera, yaw, pitch: degrees, zoom }
  const camera = (id, c) => {
    const { m } = S[id], ya = (c.yaw || 0) * Math.PI / 180, pi = (c.pitch || 0) * Math.PI / 180;
    let f = norm(add(add(m.f, m.r, Math.tan(ya)), m.u, Math.tan(pi)));
    const r = norm(cross(f, [0, 0, 1])), u = cross(r, f), th = m.th / (c.zoom || 1);
    return { p: add(add(add(m.p, m.r, c.x || 0), m.u, c.y || 0), m.f, c.z || 0), f, r, u, tan: [th * W / H, th] };
  };
  const groundZ = (id, x, y) => {
    const { n, z, x0, y0 } = S[id].m.ground, a = Math.min(n - 1.001, Math.max(0, x - x0)), b = Math.min(n - 1.001, Math.max(0, y - y0)), i = a | 0, j = b | 0, u = a - i, v = b - j;
    return (z[i * n + j] * (1 - u) + z[(i + 1) * n + j] * u) * (1 - v) + (z[i * n + j + 1] * (1 - u) + z[(i + 1) * n + j + 1] * u) * v;
  };
  return {
    camera, groundZ, canvas: cv,
    // a spot on the ground, given in metres ahead of / to the right of the plate's camera
    spot(id, ahead, right) {
      const { m } = S[id], f = norm([m.f[0], m.f[1], 0]), r = [f[1], -f[0], 0], q = add(add(m.p, f, ahead), r, right);
      return [q[0], q[1], groundZ(id, q[0], q[1])];
    },
    project(cam, q) { const d = add(q, cam.p, -1), z = dot(d, cam.f); return { x: W / 2 * (1 + dot(d, cam.r) / z / cam.tan[0]), y: H / 2 * (1 - dot(d, cam.u) / z / cam.tan[1]), k: H / 2 / cam.tan[1] / z, z }; },
    render(id, cam, t, layers, o = {}) {
      const { m, L, g, mesh } = S[id];
      gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL);
      gl.bindVertexArray(mesh.vao);
      const common = (P) => { gl.useProgram(P.p); const s = (n, v) => { if (P.u[n]) gl[Array.isArray(v) ? `uniform${v.length}fv` : 'uniform1f'](P.u[n], v); };
        for (const [n, v] of Object.entries({ F: m.f, R: m.r, U: m.u, cF: cam.f, cR: cam.r, cU: cam.u, cTan: cam.tan, sat: o.sat ?? 1.18, con: o.con ?? 0.35, expo: o.expo ?? 1.08, tint: o.tint ?? [1.02, 1, 0.97], t })) s(n, v); return s; };
      const bind = (P, n, unit, tx) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tx); gl.uniform1i(P.u[n], unit); };
      // the ground hides whatever is buried in it (the foot of the rock, the roots of the grass)
      const mesh3 = (k, seen) => {
        gl.enable(gl.DEPTH_TEST); gl.colorMask(seen, seen, seen, seen); const s = common(PM);
        for (const [n, v] of Object.entries({ uSize: [m.w, m.h], uTan: m.tan, P: m.p, cP: cam.p, near: m.near, sway: k === 'front' ? 1 : 0, sea: k === 'back' && seen ? 1 : 0 })) s(n, v);
        bind(PM, 'uC', 0, L[k].c); bind(PM, 'uD', 1, L[k].d); bind(PM, 'uG', 2, g);
        gl.drawElements(gl.TRIANGLES, mesh.n, gl.UNSIGNED_INT, 0); gl.colorMask(true, true, true, true);
      };
      for (const k of layers) {
        if (k !== 'sky') { if (k !== 'back' && !layers.includes('back')) mesh3('back', false); mesh3(k, true); continue; }
        gl.disable(gl.DEPTH_TEST); const s = common(PS); s('skyTan', m.skyTan); s('drift', (o.drift ?? 0.0011) * t); bind(PS, 'uC', 0, L.sky);
        gl.drawElements(gl.TRIANGLES, mesh.n, gl.UNSIGNED_INT, 0);
      }
      const e = gl.getError(); if (e) throw new Error('set3d gl error ' + e);
      return cv;
    },
  };
}
