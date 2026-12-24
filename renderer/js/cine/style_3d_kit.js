// diorama_3d, the workshop: seeded textures, the shared clay material, cached rounded shapes and `Kit`, which merges many
// small handmade pieces into a few meshes (one draw call per material). Units: 1 = one metre = 300 stage px.
// x right, y up, z towards the camera; the actors' lane is z = 0.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { VIEW } from './core.js';
export { THREE };

export const K = {};                                       // the toolkit of core.js, filled by init
export const PX = 1 / 300, STEP = 1.1;                     // stage px -> m, one step of depth in m
export const X = (px) => (px - 540) * PX;
export const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
export const seeded = (i, k = 0) => K.rnd(i, 900 + k);

// ================================================================ textures
const canvas = (w, h) => new OffscreenCanvas(w, h);
const memo = (fn) => { let v; return () => (v ??= fn()); };
const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; };
export const noiseTex = memo(() => {                       // handmade mottling: soft clouds, a few specks and brush lines
  const S = 256, c = canvas(S, S), x = c.getContext('2d'), im = x.createImageData(S, S);
  const v = (i, j, m, s) => seeded((((i % m) + m) % m) * 131 + (((j % m) + m) % m), s);
  const oct = (a, b, m, s) => { const i = Math.floor(a), j = Math.floor(b), u = K.sm(a - i), w = K.sm(b - j); return K.lerp(K.lerp(v(i, j, m, s), v(i + 1, j, m, s), u), K.lerp(v(i, j + 1, m, s), v(i + 1, j + 1, m, s), u), w); };
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const n = 0.55 * oct(i / 32, j / 32, 8, 1) + 0.3 * oct(i / 8, j / 8, 32, 2) + 0.15 * oct(i / 3.2, j / 16, 80, 3), sp = seeded(j * S + i, 4), k = (j * S + i) * 4;
    im.data[k] = im.data[k + 1] = im.data[k + 2] = 255 * (0.84 + 0.16 * n + (sp > 0.992 ? -0.05 : 0)); im.data[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); const t = tex(c, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
});
const radial = (stops) => { const c = canvas(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [o, a] of stops) g.addColorStop(o, `rgba(255,255,255,${a})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(c); };
export const glowTex = memo(() => radial([[0, 1], [0.16, 0.55], [0.42, 0.16], [0.75, 0.03], [1, 0]]));
export const blobTex = memo(() => radial([[0, 1], [0.35, 0.72], [0.7, 0.2], [1, 0]]));
export const patchTex = memo(() => {                       // window light on the floor: four panes with soft edges
  const c = canvas(128, 128), x = c.getContext('2d'); x.filter = 'blur(4px)'; x.fillStyle = '#fff'; for (const [a, b] of [[14, 12], [68, 12], [14, 68], [68, 68]]) x.fillRect(a, b, 46, 48); return tex(c);
});
export const edgeTex = memo(() => { const c = canvas(4, 64), x = c.getContext('2d'), g = x.createLinearGradient(0, 64, 0, 0); for (let i = 0; i <= 8; i++) { const v = Math.round(255 * K.sm(i / 8)); g.addColorStop(i / 8, `rgb(${v},${v},${v})`); } x.fillStyle = g; x.fillRect(0, 0, 4, 64); return tex(c, false); });
export const shaftTex = memo(() => {                       // a beam: bright at the window, gone at the floor, soft sides
  const c = canvas(64, 128), x = c.getContext('2d'), im = x.createImageData(64, 128);
  for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const k = (j * 64 + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * Math.sin((i + 0.5) / 64 * Math.PI) ** 1.6 * (1 - j / 128) ** 1.3; }
  x.putImageData(im, 0, 0); return tex(c);
});

// ================================================================ materials: everything solid is the same clay, coloured per vertex
export const U = { rim: { value: new THREE.Color('#ffffff') } };
// The light of three.js, computed only where it can be seen: no shadow lookup on faces turned away from the key, no falloff of a
// lamp that is off, too far or behind the face (exactly the same picture). In a wide film the roots and the turned samples are
// cheaper too: the picture is the same to the eye, not to the bit.
const WIDE = VIEW.wide, CH = THREE.ShaderChunk, swap = (s, a, b) => { if (!s.includes(a)) throw new Error('three.js changed: ' + a); return s.replace(a, b); };
const LIGHTS = memo(() => {
  let pars = swap(swap(CH.lights_pars_begin, 'const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight', 'const in vec3 geometryPosition, const in vec3 geometryNormal, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight'),
    'light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );', 'if ( pointLight.color.r > 0.0 && lightDistance < pointLight.distance && dot( geometryNormal, light.direction ) > 0.0 ) light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay ); else light.color = vec3( 0.0 );');
  let shadow = CH.shadowmap_pars_fragment; const begin = swap(swap(CH.lights_fragment_begin, 'getPointLightInfo( pointLight, geometryPosition, directLight );', 'getPointLightInfo( pointLight, geometryPosition, geometryNormal, directLight );'),
    'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]', 'directLight.color *= ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? getShadow( directionalShadowMap[ i ]');
  if (WIDE) {                                              // d^1.75 instead of d^1.7; one sine and one cosine turn the five samples
    pars = swap(pars, 'pow( lightDistance, decayExponent )', 'lightDistance * lightDistance / sqrt( sqrt( lightDistance ) )'); shadow = swap(shadow, 'float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;', 'float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2; vec2 cs = vec2( cos( phi ), sin( phi ) );');
    for (let i = 0; i < 5; i++) { const r = Math.sqrt((i + 0.5) / 5), a = i * 2.399963229728653, c = (r * Math.cos(a)).toFixed(6), q = (r * Math.sin(a)).toFixed(6); shadow = swap(shadow, `vogelDiskSample( ${i}, 5, phi )`, `vec2( cs.x * ${c} - cs.y * (${q}), cs.y * ${c} + cs.x * (${q}) )`); }
  }
  return { pars, shadow, begin };
});
const felt = (m, face) => { m.onBeforeCompile = (s) => {   // a soft fuzz of light at grazing angles: clay and felt instead of plastic
  s.uniforms.uRim = U.rim; const L = LIGHTS(), pw = !WIDE ? `pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), ${face ? '4.0' : '2.6'})` : face ? 'fv * fv * fv * fv' : 'fv * fv * sqrt(fv)';
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRim;').replace('#include <lights_pars_begin>', L.pars).replace('#include <shadowmap_pars_fragment>', L.shadow).replace('#include <lights_fragment_begin>', L.begin)
    .replace('#include <opaque_fragment>', `${WIDE ? 'float fv = 1.0 - saturate(dot(normal, normalize(vViewPosition))); ' : ''}float fz = ${pw}; outgoingLight += uRim * fz * (0.35 + 0.65 * saturate(normal.y + 0.45)) * ${face ? '0.3 *' : ''} (diffuseColor.rgb + 0.06);${face ? ' outgoingLight += diffuseColor.rgb * uRim * 0.16;' : ''}\n#include <opaque_fragment>`);
}; m.customProgramCacheKey = () => (face ? 'face' : 'felt'); return m; };
export const mats = memo(() => {
  const clay = (o = {}) => felt(new THREE.MeshLambertMaterial({ vertexColors: true, map: noiseTex(), ...o }));
  // gold and jewels: the clay plus what the key light and the lamps throw back towards the viewer, in the colour of the metal or white
  const gloss = (metal) => { const m = clay(), f = m.onBeforeCompile; m.onBeforeCompile = (s) => { f(s); s.fragmentShader = swap(s.fragmentShader, '#include <opaque_fragment>', `{ vec3 rv = reflect(-normalize(vViewPosition), normal), sp = hemisphereLights[0].skyColor * 0.16 * smoothstep(0.1, 0.9, rv.y);
      float q = saturate(dot(rv, directionalLights[0].direction)); sp += directionalLights[0].color * (0.5 * pow(q, 14.0) + 0.7 * pow(q, 70.0)); q = saturate(dot(rv, directionalLights[2].direction)); sp += directionalLights[2].color * 0.35 * pow(q, 10.0);
      for (int i = 0; i < 2; i++) { vec3 l = pointLights[i].position + vViewPosition; q = saturate(dot(rv, normalize(l))); sp += pointLights[i].color * pow(q, 26.0) * 0.5 / (1.0 + dot(l, l)); }
      outgoingLight += sp * ${metal ? '(diffuseColor.rgb * 2.3 + 0.03)' : '(diffuseColor.rgb * 1.6 + 0.4)'}; }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'gloss' + metal; return m; };
  return {
    g: gloss(1), j: gloss(0),                                                                     // g gold, j jewels: many small pieces, which only receive (the core of the heap casts the shadow)
    c: clay(), n: clay(), d: clay({ side: THREE.DoubleSide }),                                    // c casts a shadow, n only receives, d is cloth
    face: felt(new THREE.MeshLambertMaterial({ vertexColors: true }), true),                      // faces: no texture and no cast shadow on them, ever
    l: new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }),                            // lamps and lit windows (colour set by the mood)
    w: new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }),                            // always lit (screens)
    q: new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.32, depthWrite: false }),   // glass
  };
});
export const addMat = (hex, map, o = {}) => new THREE.MeshBasicMaterial({ color: hex, map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide, ...o });

// ================================================================ shapes (cached)
const G = new Map(); export const cache = (key, mk) => { let g = G.get(key); if (!g) G.set(key, g = mk()); return g; };
// (wide: a small rounding is one bevel between the faces, 24 points instead of 324; the normals turn over it in the same way)
export const rbox = (w, h, d, r = 0.03, seg = 1) => cache(`rb${w},${h},${d},${r},${seg}`, () => { const q = Math.min(r, w / 2.02, h / 2.02, d / 2.02); return WIDE && seg === 1 && r <= 0.03 ? bevelBox(w / 2, h / 2, d / 2, q) : new RoundedBoxGeometry(w, h, d, seg, q); });
// the same box for the newer places and things, light in portrait too (the older ones keep their RoundedBox there: their films do not change)
export const bbox = (w, h, d, r = 0.03, seg = 1) => (WIDE || seg > 1 || r > 0.03 ? rbox(w, h, d, r, seg) : cache(`bb${w},${h},${d},${r}`, () => bevelBox(w / 2, h / 2, d / 2, Math.min(r, w / 2.02, h / 2.02, d / 2.02))));
function bevelBox(w, h, d, r) {
  const P = [], N = [], I = [], half = [w, h, d], at = {}, sg = [-1, 1];
  for (let a = 0; a < 3; a++) for (const s of sg) for (const u of sg) for (const v of sg) { const c = [0, 0, 0], q = [0, 0, 0]; c[a] = s; c[(a + 1) % 3] = u; c[(a + 2) % 3] = v; q[a] = s; at[a + ':' + c] = P.length / 3; P.push(...c.map((x, i) => x * (half[i] - (i === a ? 0 : r)))); N.push(...q); }   // face a sees the corner c
  const tri = (i, j, k, n) => { const p = (t) => P.slice(t * 3, t * 3 + 3), [A, B, C] = [p(i), p(j), p(k)], e = B.map((x, t) => x - A[t]), f = C.map((x, t) => x - A[t]); I.push(...((e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2] > 0 ? [i, j, k] : [i, k, j])); }, id = (a, c) => at[a + ':' + c];
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3, V = (x, y, z) => { const q = [0, 0, 0]; q[a] = x; q[b] = y; q[c] = z; return q; };
    for (const s of sg) { const f = sg.flatMap((u) => sg.map((v) => id(a, V(s, u, v)))); tri(f[0], f[1], f[2], V(s, 0, 0)); tri(f[1], f[2], f[3], V(s, 0, 0));
      for (const u of sg) { const p = V(s, u, -1), q = V(s, u, 1), n = V(s, u, 0); tri(id(a, p), id(a, q), id(b, p), n); tri(id(a, q), id(b, p), id(b, q), n); } } }
  for (const x of sg) for (const y of sg) for (const z of sg) { const c = [x, y, z]; tri(id(0, c), id(1, c), id(2, c), c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
export const cyl = (rt, rb, h, s = 16) => cache(`cy${rt},${rb},${h},${s}`, () => { const e = Math.min(0.018, h * 0.2, Math.max(rt, rb) * 0.3); return s < 7 ? new THREE.CylinderGeometry(rt, rb, h, s) : new THREE.LatheGeometry([[0, -h / 2], [Math.max(0, rb - e), -h / 2], [rb, -h / 2 + e], [rt, h / 2 - e], [Math.max(0, rt - e), h / 2], [0, h / 2]].map((p) => new THREE.Vector2(...p)), s); });
export const sph = (r, a = 18, b = 12) => cache(`sp${r},${a},${b}`, () => new THREE.SphereGeometry(r, a, b));
export const ico = (r, d = 0) => cache(`ic${r},${d}`, () => new THREE.IcosahedronGeometry(r, d));
export const cone = (r, h, s = 12) => cache(`co${r},${h},${s}`, () => new THREE.ConeGeometry(r, h, s, 1));
export const tor = (r, t, a = 8, b = 24, arc = Math.PI * 2) => cache(`to${r},${t},${a},${b},${arc}`, () => new THREE.TorusGeometry(r, t, a, b, arc));
export const lathe = (pts, s = 20) => cache('la' + s + pts.join(';'), () => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), s));
export const caps = (r, l) => cache(`ca${r},${l}`, () => new THREE.CapsuleGeometry(r, l, 4, 10));
export const taper = (r0, r1, l) => lathe([[0, r0 * 1.02], [r0 * 0.45, r0 * 0.9], [r0 * 0.8, r0 * 0.6], [r0 * 0.97, r0 * 0.22], [r0, -0.02], [(r0 + r1) / 2, -l / 2], [r1, -l], [r1 * 0.8, -l - r1 * 0.55], [r1 * 0.45, -l - r1 * 0.85], [0, -l - r1 * 0.95]].reverse(), 16);   // a limb from (0,0) down to (0,-l)
export function extrude(key, draw, depth, bevel = 0.02, curve = 14) {
  return cache(`ex${key},${depth},${bevel}`, () => { const s = new THREE.Shape(); draw(s); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: curve }); g.translate(0, 0, -depth / 2); return g; });
}
export const poly = (key, pts, depth, bevel = 0.02) => extrude(key, (s) => { s.moveTo(...pts[0]); for (const p of pts.slice(1)) s.lineTo(...p); s.closePath(); }, depth, bevel);
// a wall w x h standing on y = 0 with holes: {cx, w, y0, y1} square or {cx, w, y0, sp} arched above y = sp (y0 = 0: a doorway)
export function wall(w, h, depth, holes = []) {
  return cache(`wa${w},${h},${depth}${JSON.stringify(holes)}`, () => {
    const s = new THREE.Shape(); s.moveTo(-w / 2, 0);
    for (const d of holes.filter((q) => !q.y0).sort((a, b) => a.cx - b.cx)) { const r = d.w / 2; s.lineTo(d.cx - r, 0); if (d.sp) { s.lineTo(d.cx - r, d.sp); s.absarc(d.cx, d.sp, r, Math.PI, 0, true); } else { s.lineTo(d.cx - r, d.y1); s.lineTo(d.cx + r, d.y1); } s.lineTo(d.cx + r, 0); }
    s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
    for (const d of holes.filter((q) => q.y0)) { const p = new THREE.Path(), r = d.w / 2; p.moveTo(d.cx - r, d.y0); p.lineTo(d.cx + r, d.y0); if (d.sp) { p.lineTo(d.cx + r, d.sp); p.absarc(d.cx, d.sp, r, 0, Math.PI, false); } else { p.lineTo(d.cx + r, d.y1); p.lineTo(d.cx - r, d.y1); } p.closePath(); s.holes.push(p); }
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2, curveSegments: 14 }); g.translate(0, 0, -depth / 2); return g;
  });
}
export const archFrame = (w, sp, t, depth) => extrude(`af${w},${sp},${t}`, (s) => { const r = w / 2, R = r + t; s.moveTo(-R, 0); s.lineTo(-R, sp); s.absarc(0, sp, R, Math.PI, 0, true); s.lineTo(R, 0); s.lineTo(r, 0); s.lineTo(r, sp); s.absarc(0, sp, r, 0, Math.PI, false); s.lineTo(-r, 0); s.closePath(); }, depth, 0.012);

// ================================================================ Kit: add pieces, then bake them into one mesh per material
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _n = new THREE.Matrix3(), _c = new THREE.Color();
export class Kit {
  constructor(seed = 1) { this.b = {}; this.stack = [new THREE.Matrix4()]; this.seed = seed; this.i = 0; }
  at(x, y, z, o, fn) { const m = new THREE.Matrix4().multiplyMatrices(this.stack[this.stack.length - 1], this.mat(x, y, z, o)); this.stack.push(m); fn(this); this.stack.pop(); return this; }
  mat(x, y, z, o = {}) { const s = o.s ?? 1; return new THREE.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'XYZ')), Array.isArray(s) ? _s.set(...s) : _s.set(s, s, s)); }
  add(geo, col, x = 0, y = 0, z = 0, o = {}) {
    const j = o.j ?? 0.05, m = new THREE.Matrix4().multiplyMatrices(this.stack[this.stack.length - 1], this.mat(x, y, z, o));
    (this.b[o.m || 'c'] ??= []).push({ geo, m, col, k: 1 + (seeded(this.seed * 911 + this.i++, 7) - 0.5) * 2 * j, grad: o.grad }); return this;
  }
  bake(parent = new THREE.Group()) {
    for (const [name, parts] of Object.entries(this.b)) {
      let nv = 0, ni = 0; for (const p of parts) { const c = p.geo.attributes.position.count; nv += c; ni += p.geo.index ? p.geo.index.count : c; }
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), T = new Float32Array(nv * 2), I = new Uint32Array(ni); let v = 0, q = 0;
      for (const { geo, m, col, k, grad } of parts) {
        const e = m.elements, p = geo.attributes.position, n = geo.attributes.normal, base = v, fl = m.determinant() < 0; _n.getNormalMatrix(m); const ne = _n.elements;
        _c.set(col); const r = _c.r * k, gg = _c.g * k, b = _c.b * k; let g2 = null; if (grad) { const cc = new THREE.Color(grad); g2 = [cc.r * k, cc.g * k, cc.b * k]; geo.boundingBox || geo.computeBoundingBox(); }
        for (let i = 0; i < p.count; i++, v++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = v * 3;
          const wx = P[a] = e[0] * x + e[4] * y + e[8] * z + e[12], wy = P[a + 1] = e[1] * x + e[5] * y + e[9] * z + e[13], wz = P[a + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
          let nx = ne[0] * n.getX(i) + ne[3] * n.getY(i) + ne[6] * n.getZ(i), ny = ne[1] * n.getX(i) + ne[4] * n.getY(i) + ne[7] * n.getZ(i), nz = ne[2] * n.getX(i) + ne[5] * n.getY(i) + ne[8] * n.getZ(i); const l = 1 / (Math.hypot(nx, ny, nz) || 1);
          N[a] = nx *= l; N[a + 1] = ny *= l; N[a + 2] = nz *= l;
          if (g2) { const u = (y - geo.boundingBox.min.y) / (geo.boundingBox.max.y - geo.boundingBox.min.y); C[a] = g2[0] + (r - g2[0]) * u; C[a + 1] = g2[1] + (gg - g2[1]) * u; C[a + 2] = g2[2] + (b - g2[2]) * u; } else { C[a] = r; C[a + 1] = gg; C[a + 2] = b; }
          const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz), t = v * 2; if (ay > ax && ay > az) { T[t] = wx * 0.6; T[t + 1] = wz * 0.6; } else if (ax > az) { T[t] = wz * 0.6; T[t + 1] = wy * 0.6; } else { T[t] = wx * 0.6; T[t + 1] = wy * 0.6; }
        }
        if (geo.index) for (let i = 0; i < geo.index.count; i += 3) { I[q++] = base + geo.index.getX(i); I[q++] = base + geo.index.getX(i + (fl ? 2 : 1)); I[q++] = base + geo.index.getX(i + (fl ? 1 : 2)); }
        else for (let i = 0; i < p.count; i += 3) { I[q++] = base + i; I[q++] = base + i + (fl ? 2 : 1); I[q++] = base + i + (fl ? 1 : 2); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(new THREE.BufferAttribute(I, 1));
      const M = new THREE.Mesh(g, mats()[name]); M.castShadow = name === 'c' || name === 'd'; M.receiveShadow = 'cndgj'.includes(name); if (name === 'q') M.renderOrder = 3; parent.add(M);
    }
    this.b = {}; return parent;
  }
}
export const make = (fn, parent, seed = 1) => { const k = new Kit(seed), g = new THREE.Group(); fn(k); k.bake(g); parent?.add(g); return g; };

// ================================================================ light effects (sprites and cards that add light)
export function glow(hex, size, x, y, z, parent, a = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: hex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: a, fog: false }));
  s.position.set(x, y, z); s.scale.setScalar(size); s.userData = { size, a }; parent?.add(s); return s;
}
export const setGlow = (s, a, k = 1) => { s.visible = a > 0.004; s.material.opacity = a * s.userData.a; s.scale.setScalar(s.userData.size * k); };
// a wood fire: tongues that lick and bend, sparks, a glow. Returns set(tau, amount 0..1.3)
export function flames(parent, x, y, z, s = 1) {
  const g = new THREE.Group(), geo = cache('flame', () => { const q = new THREE.LatheGeometry([[0, 0], [0.045, 0.012], [0.075, 0.05], [0.086, 0.1], [0.078, 0.16], [0.056, 0.23], [0.03, 0.31], [0.011, 0.37], [0, 0.41]].map((p) => new THREE.Vector2(...p)), 14), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + 0.055 * Math.sin(p.getY(i) * 13) * p.getY(i) / 0.41); return q; }); g.position.set(x, y, z); g.scale.setScalar(s); parent?.add(g);
  const T = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: ['#FF6A1E', '#FF9430', '#FF7E24'][i % 3], fog: false })); if (i > 4) m.material.color.set(i > 6 ? '#FFF1BE' : '#FFC04A').multiplyScalar(1.15); g.add(m); return m; }), G1 = glow('#FF9A3C', 2.6, 0, 0.25, 0.1, g), S1 = Array.from({ length: 6 }, () => glow('#FFC46A', 0.05, 0, 0, 0, g));
  return (tau, a) => { g.visible = a > 0.01; if (!g.visible) return; const f = K.flicker(tau, 11); setGlow(G1, 0.62 * Math.min(1, a) * f);
    T.forEach((m, i) => { const inn = i > 4, q = i * 2.51 + 0.4, r = inn ? 0.035 : 0.07 + 0.03 * seeded(i, 81), h = (i > 6 ? 0.42 : inn ? 0.62 : 0.72 + 0.45 * seeded(i, 82)) * (0.68 + 0.64 * K.n1(tau * 3.1 + i * 7, 83 + i)); m.position.set(Math.cos(q) * r, 0, Math.sin(q) * r * 0.7 + (inn ? 0.07 + 0.03 * (i > 6) : 0)); m.rotation.set(0.06, tau * (i % 2 ? 1.4 : -1.1) + i * 1.9, Math.cos(q) * 0.1 + 0.22 * (K.n1(tau * 1.9 + i * 3, 91) - 0.5)); m.scale.set(1, h * a, 1).multiplyScalar(inn ? 0.95 : 1.1); });
    S1.forEach((q, i) => { const u = (tau * (0.34 + 0.05 * i) + i / 6) % 1, n = Math.floor(tau * (0.34 + 0.05 * i) + i / 6); q.position.set((seeded(n * 7 + i, 84) - 0.5) * 0.2 + 0.1 * u * Math.sin(tau * 2 + i), 0.2 + 1.1 * u, 0.05); setGlow(q, Math.min(1, a) * Math.sin(u * Math.PI)); }); };
}
export function blob(parent, w, d, a = 0.45) {             // the soft contact shadow under everything that stands
  const m = new THREE.Mesh(cache('blob', () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), new THREE.MeshBasicMaterial({ map: blobTex(), color: '#120a10', transparent: true, opacity: a, depthWrite: false, fog: false }));
  m.scale.set(w, 1, d); m.position.y = 0.012; m.renderOrder = 1; m.userData.a = a; parent?.add(m); return m;
}
export function sky() {
  const c = () => ({ value: new THREE.Color() });
  const m = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { hor: c(), mid: c(), up: c(), zen: c(), sunC: c(), sunDir: { value: new THREE.Vector3(0, 0.1, -1) }, moonDir: { value: new THREE.Vector3(-0.2, 0.42, -0.9).normalize() }, moon: { value: 0 }, star: { value: 0 }, k: { value: 1 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }',
    fragmentShader: `varying vec3 vD; uniform vec3 hor, mid, up, zen, sunC, sunDir, moonDir; uniform float moon, star, k;
      float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      void main(){ vec3 d = normalize(vD); float h = d.y;
        vec3 c = h < 0.0 ? mix(hor, hor * 0.55, smoothstep(0.0, -0.25, h)) : h < 0.11 ? mix(hor, mid, smoothstep(0.0, 0.11, h)) : h < 0.34 ? mix(mid, up, (h - 0.11) / 0.23) : mix(up, zen, smoothstep(0.34, 0.85, h));
        float s = max(dot(d, sunDir), 0.0); c += sunC * (smoothstep(0.9982, 0.9988, s) * 1.6 + pow(s, 60.0) * 0.55 + pow(s, 7.0) * 0.2);
        if (star > 0.01 && h > 0.05) { vec3 g = floor(d * 90.0), f = fract(d * 90.0) - 0.5; float r = h31(g); c += vec3(1.0, 0.95, 0.85) * star * step(0.972, r) * smoothstep(0.22, 0.02, length(f)) * (0.3 + 1.2 * fract(r * 77.0)) * smoothstep(0.05, 0.2, h); }
        float m = dot(d, moonDir); c += vec3(0.95, 0.93, 0.84) * moon * (smoothstep(0.99895, 0.99925, m) * 1.5 + pow(max(m, 0.0), 220.0) * 0.22);
        gl_FragColor = vec4(c * k, 1.0); }` }));
  m.renderOrder = -5; m.frustumCulled = false; return m;   // after the depth of the place (style_3d_sets.js, solid): only the sky that is seen is painted
}
