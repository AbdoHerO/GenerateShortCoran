// «ديوراما ثلاثية الأبعاد»: the miniature worlds (forge + street + mosque, and the modern office) and the
// faceless peg-people rigs. Everything is procedural, low-poly, rounded, clay / wood / fabric.
// Units: about one metre of the miniature. x right, y up, z toward the first camera.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ---------- seeded helpers ----------
export function rnd(i) { // integer hash -> [0,1)
  let t = (Math.imul(i | 0, 0x6D2B79F5) + 0x9E3779B9) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const rnd2 = (a, b) => rnd(a * 7919 + b * 104729 + 17);

// ---------- LOOK: the palette (hex) ----------
export const PAL = {
  // forge at dusk
  plaster: '#CDB092', plasterIn: '#B99A7E', soot: '#5B3F33', earth: '#7A5A45', stone1: '#8E725C', stone2: '#816650',
  wood: '#6E4529', woodDark: '#45291A', woodLight: '#93633E', iron: '#3B3735', ironHot: '#FF6A1A',
  coal: '#2A1B15', coalHot: '#FF4E12', flame1: '#FF8A2A', flame2: '#FFD27A',
  robe: '#DCC7A3', apron: '#5C3824', turban: '#F0E6CF', skin: '#C49274', robe2: '#5E665A', cap2: '#7E4B3E',
  house1: '#D9C09A', house2: '#CDA676', house3: '#C39079', house4: '#E2CFAD', windowWarm: '#FFBE6B',
  mosque: '#E6D1AA', dome: '#D6B78A', minaret: '#EBD5AE', palm: '#56704A', trunk: '#6B4E35',
  base: '#3E2819', baseTrim: '#B08A4E',
  // office, today
  oFloor: '#7D8898', oWall: '#6C798A', oWall2: '#5D6979', desk: '#CDD2DA', metal: '#4B525C', laptop: '#B9C0CA',
  screen: '#8FD3FF', phone: '#1E2228', clockFace: '#F2EFE8', clockRim: '#2C323B', chair: '#353C47',
  shirt: '#8C97A6', trousers: '#3F4754', hair: '#2B2622', plant: '#5E8C6A', pot: '#C9C3BA', mug: '#E8E4DD', oBase: '#2B3038',
};

// ---------- shared texture: a soft handmade mottling (multiplies the colour) ----------
let NOISE = null;
function noiseTex() {
  if (NOISE) return NOISE;
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'), img = x.createImageData(S, S);
  const v = (i, j) => rnd2(((i % 16) + 16) % 16, ((j % 16) + 16) % 16);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const a = i / 8, b = j / 8, ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib;
    const sa = fa * fa * (3 - 2 * fa), sb = fb * fb * (3 - 2 * fb);
    const n = (v(ia, ib) * (1 - sa) + v(ia + 1, ib) * sa) * (1 - sb) + (v(ia, ib + 1) * (1 - sa) + v(ia + 1, ib + 1) * sa) * sb;
    const sp = rnd(j * S + i + 999);
    const val = 0.86 + 0.12 * n + (sp > 0.985 ? -0.08 : 0) + (sp < 0.01 ? 0.04 : 0);
    const k = (j * S + i) * 4; img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.round(val * 255); img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  NOISE = new THREE.CanvasTexture(c);
  NOISE.wrapS = NOISE.wrapT = THREE.RepeatWrapping; NOISE.colorSpace = THREE.NoColorSpace;
  return NOISE;
}

// ---------- material + geometry caches ----------
const MATS = new Map();
export function lam(hex, o = {}) {
  const key = 'L' + hex + JSON.stringify(o);
  if (MATS.has(key)) return MATS.get(key);
  const m = new THREE.MeshLambertMaterial({ color: hex, map: o.plain ? null : noiseTex(), emissive: o.emissive || '#000000', emissiveIntensity: o.ei ?? 1, side: o.side || THREE.FrontSide });
  MATS.set(key, m); return m;
}
export function std(hex, o = {}) {
  const key = 'S' + hex + JSON.stringify(o);
  if (MATS.has(key)) return MATS.get(key);
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: o.r ?? 0.6, metalness: o.m ?? 0.3, emissive: o.emissive || '#000000', emissiveIntensity: o.ei ?? 1 });
  MATS.set(key, m); return m;
}
export function basic(hex, o = {}) { // unlit (glows, screens)
  return new THREE.MeshBasicMaterial({ color: hex, transparent: !!o.add || o.opacity != null, opacity: o.opacity ?? 1, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: !o.add, map: o.map || null, side: o.side || THREE.FrontSide, fog: false, toneMapped: false });
}
const GEOS = new Map();
function cached(key, mk) { if (!GEOS.has(key)) GEOS.set(key, mk()); return GEOS.get(key); }
export const rbox = (w, h, d, r = 0.04) => cached(`rb${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
export const cyl = (rt, rb, h, s = 16) => cached(`cy${rt},${rb},${h},${s}`, () => new THREE.CylinderGeometry(rt, rb, h, s));
export const sph = (r, ws = 16, hs = 12) => cached(`sp${r},${ws},${hs}`, () => new THREE.SphereGeometry(r, ws, hs));
export const caps = (r, len) => cached(`ca${r},${len}`, () => new THREE.CapsuleGeometry(r, len, 4, 10));

export function M(geo, mat, x = 0, y = 0, z = 0, parent = null, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  if (o.s) Array.isArray(o.s) ? m.scale.set(...o.s) : m.scale.setScalar(o.s);
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true;
  if (parent) parent.add(m);
  return m;
}

// soft radial glow texture for sprites
let GLOW = null;
export function glowTex() {
  if (GLOW) return GLOW;
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'), g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.55)'); g.addColorStop(0.45, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  GLOW = new THREE.CanvasTexture(c); GLOW.colorSpace = THREE.SRGBColorSpace;
  return GLOW;
}
export function glow(hex, size, x, y, z, parent, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: hex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity, fog: false }));
  s.position.set(x, y, z); s.scale.setScalar(size); s.userData.base = size;
  if (parent) parent.add(s);
  return s;
}

// a wall slab with an optional arched door notch (from the floor) and arched / round-cornered window holes
function wallGeo(w, h, depth, door, windows = []) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  if (door) {
    const r = door.w / 2;
    s.lineTo(door.cx - r, 0); s.lineTo(door.cx - r, door.spring);
    s.absarc(door.cx, door.spring, r, Math.PI, 0, true);
    s.lineTo(door.cx + r, 0);
  }
  s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
  for (const wi of windows) {
    const p = new THREE.Path(), r = wi.w / 2;
    if (wi.arch) {
      p.moveTo(wi.cx - r, wi.y0); p.lineTo(wi.cx + r, wi.y0); p.lineTo(wi.cx + r, wi.spring);
      p.absarc(wi.cx, wi.spring, r, 0, Math.PI, false); p.lineTo(wi.cx - r, wi.y0);
    } else {
      const c = 0.08, x0 = wi.cx - r, x1 = wi.cx + r, y0 = wi.y0, y1 = wi.y1;
      p.moveTo(x0 + c, y0); p.lineTo(x1 - c, y0); p.quadraticCurveTo(x1, y0, x1, y0 + c); p.lineTo(x1, y1 - c);
      p.quadraticCurveTo(x1, y1, x1 - c, y1); p.lineTo(x0 + c, y1); p.quadraticCurveTo(x0, y1, x0, y1 - c); p.lineTo(x0, y0 + c); p.quadraticCurveTo(x0, y0, x0 + c, y0);
    }
    s.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2, curveSegments: 14 });
  g.translate(0, 0, -depth / 2);
  return g;
}

// =====================================================================================
// People: faceless peg dolls. The root sits at the feet and faces +z.
// =====================================================================================
function arm(side, sleeve, skin, parent, sh) {
  const s = new THREE.Group(); s.position.set(side * 0.235, sh, 0); parent.add(s);
  M(caps(0.058, 0.2), sleeve, 0, -0.14, 0, s);
  const el = new THREE.Group(); el.position.y = -0.29; s.add(el);
  M(caps(0.052, 0.17), sleeve, 0, -0.12, 0, el);
  const hand = new THREE.Group(); hand.position.y = -0.27; el.add(hand);
  M(sph(0.062, 12, 10), skin, 0, -0.01, 0, hand);
  return { sh: s, el, hand };
}
export function makePerson(o) {
  const P = { o };
  P.root = new THREE.Group();
  P.body = new THREE.Group(); P.body.rotation.order = 'YXZ'; P.root.add(P.body); // twist, then lean in the twisted frame
  const robeM = lam(o.robe), skinM = lam(PAL.skin);
  const seated = !!o.seated;
  // robe / torso: a lathe (bell for robes, a shorter torso when seated)
  const prof = seated
    ? [[0, 0.46], [0.2, 0.46], [0.23, 0.5], [0.225, 0.75], [0.2, 1.0], [0.17, 1.12], [0.1, 1.17], [0, 1.18]]
    : [[0, 0.0], [0.27, 0.0], [0.295, 0.05], [0.265, 0.32], [0.225, 0.75], [0.205, 1.02], [0.18, 1.18], [0.1, 1.27], [0, 1.29]];
  const robe = M(new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(p[0], p[1])), 22), robeM, 0, 0, 0, P.body);
  robe.geometry.computeVertexNormals();
  if (o.apron) { // a leather apron wrapping the front
    const ap = [[0.245, 0.36], [0.235, 0.62], [0.222, 0.86], [0.212, 1.02]].map((p) => new THREE.Vector2(p[0] + 0.022, p[1]));
    P.apron = M(new THREE.LatheGeometry(ap, 10, -Math.PI * 0.36, Math.PI * 0.72), lam(PAL.apron, { side: THREE.DoubleSide }), 0, 0, 0, P.body);
    M(new THREE.TorusGeometry(0.205, 0.018, 6, 20, Math.PI), lam(PAL.apron), 0, 1.0, 0, P.apron, { rx: Math.PI / 2, rz: Math.PI });
  }
  if (o.belt) M(new THREE.TorusGeometry(0.232, 0.025, 6, 24), lam(o.belt), 0, 0.74, 0, P.body, { rx: Math.PI / 2 });
  if (!seated && !o.apron) M(rbox(0.05, 0.42, 0.02, 0.01), lam(o.placket || '#4E5547'), 0, 0.98, 0.2, P.body, { rx: -0.12 }); // a front placket
  const headY = seated ? 1.33 : 1.45;
  P.head = new THREE.Group(); P.head.position.y = headY - 0.12; P.body.add(P.head);
  M(sph(0.175, 20, 14), skinM, 0, 0.12, 0, P.head); // faceless: a plain head, nothing else
  if (o.hat === 'turban') {
    M(new THREE.TorusGeometry(0.14, 0.07, 10, 22), lam(PAL.turban), 0, 0.2, 0, P.head, { rx: Math.PI / 2 + 0.12 });
    M(new THREE.TorusGeometry(0.12, 0.06, 10, 22), lam('#E6D9BC'), 0, 0.26, 0, P.head, { rx: Math.PI / 2 - 0.1 });
    M(sph(0.13, 16, 10), lam(PAL.turban), 0, 0.27, 0, P.head, { s: [1, 0.7, 1] });
  } else if (o.hat === 'cap') {
    M(cyl(0.15, 0.168, 0.12, 18), lam(o.capColor || PAL.cap2), 0, 0.25, 0, P.head);
  } else if (o.hat === 'hair') {
    M(new THREE.SphereGeometry(0.183, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), lam(PAL.hair, { plain: true }), 0, 0.13, -0.03, P.head, { rx: -0.35 }); // a smooth cap of hair over the top and back
  }
  const sh = seated ? 1.08 : 1.17;
  P.armR = arm(-1, robeM, skinM, P.body, sh);
  P.armL = arm(1, robeM, skinM, P.body, sh);
  if (seated) { // thighs and shins
    const tr = lam(o.trousers || PAL.trousers);
    P.legs = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group(); hip.position.set(s * 0.11, 0.5, 0.02); P.root.add(hip);
      M(caps(0.075, 0.3), tr, 0, 0, 0.2, hip, { rx: Math.PI / 2 });
      const knee = new THREE.Group(); knee.position.set(0, 0, 0.4); hip.add(knee);
      M(caps(0.065, 0.32), tr, 0, -0.22, 0, knee);
      M(rbox(0.12, 0.07, 0.2, 0.03), lam('#26292F'), 0, -0.45, 0.05, knee);
      P.legs.push({ hip, knee });
    }
  } else { // feet peeking under the hem
    P.feet = [];
    for (const s of [-1, 1]) P.feet.push(M(caps(0.055, 0.1), lam(o.shoe || '#4A3427'), s * 0.11, 0.05, 0.08, P.root, { rx: Math.PI / 2 }));
  }
  return P;
}
// pose: { x, z, yaw, lean, side, squash, hy, hp, R:[sx,sz,ex,wx], L:[...], step }
export function posePerson(P, p) {
  P.root.position.set(p.x, p.y || 0, p.z);
  P.root.rotation.y = p.yaw;
  P.body.rotation.set(p.lean || 0, p.twist || 0, p.side || 0);
  P.body.scale.set(1 / Math.sqrt(p.squash || 1), p.squash || 1, 1 / Math.sqrt(p.squash || 1));
  P.body.position.y = p.bob || 0;
  P.head.rotation.set(p.hp || 0, p.hy || 0, p.hr || 0);
  const A = (a, v) => { a.sh.rotation.set(v[0], 0, v[1]); a.el.rotation.set(v[2], 0, 0); a.hand.rotation.set(v[3] || 0, 0, 0); };
  if (p.R) A(P.armR, p.R);
  if (p.L) A(P.armL, p.L);
  if (P.feet) {
    const st = p.step || 0, amp = p.stepAmp ?? 0;
    P.feet[0].position.z = 0.08 + Math.sin(st * Math.PI * 2) * 0.13 * amp; P.feet[0].position.y = 0.05 + Math.max(0, Math.cos(st * Math.PI * 2)) * 0.05 * amp;
    P.feet[1].position.z = 0.08 - Math.sin(st * Math.PI * 2) * 0.13 * amp; P.feet[1].position.y = 0.05 + Math.max(0, -Math.cos(st * Math.PI * 2)) * 0.05 * amp;
  }
}

// =====================================================================================
// THE FORGE (with the street and the mosque behind it)
// =====================================================================================
export function buildForge() {
  const W = { group: new THREE.Group() };
  const G = W.group;
  // the wooden diorama base, with a brass trim line
  M(rbox(7.4, 0.7, 16.4, 0.12), lam(PAL.base), 0, -0.36, -4.9, G);
  M(rbox(7.46, 0.05, 16.46, 0.02), lam(PAL.baseTrim, { plain: true }), 0, -0.07, -4.9, G, { cast: false });
  // forge floor: packed earth with flagstones
  M(rbox(6.2, 0.1, 5.2, 0.04), lam(PAL.earth), 0, -0.05, 0.05, G, { cast: false });
  for (let i = 0; i < 26; i++) {
    const x = -2.7 + rnd(i * 3 + 1) * 5.4, z = -2.1 + rnd(i * 3 + 2) * 4.3;
    if (Math.abs(x - 0.0) < 0.75 && Math.abs(z - 0.35) < 0.6) continue;
    M(rbox(0.42 + rnd(i * 5) * 0.3, 0.03, 0.34 + rnd(i * 7) * 0.25, 0.012), lam(i % 2 ? PAL.stone1 : PAL.stone2), x, 0.005, z, G, { ry: (rnd(i * 11) - 0.5) * 0.5, cast: false });
  }
  // street floor (cobbles) behind the back wall
  M(rbox(6.9, 0.1, 10.2, 0.04), lam('#77665A'), 0, -0.05, -7.85, G, { cast: false });
  M(rbox(1.35, 0.03, 7.4, 0.012), lam('#9A8270'), 1.8, 0.005, -6.4, G, { cast: false });
  for (let i = 0; i < 40; i++) {
    const z = -3.0 - rnd(i + 300) * 6.8, x = 1.25 + rnd(i + 400) * 1.1;
    M(rbox(0.2, 0.025, 0.16, 0.01), lam(i % 2 ? '#A48B78' : '#8E7766'), x, 0.02, z, G, { cast: false, ry: rnd(i + 500) });
  }

  // walls
  const wallM = lam(PAL.plaster);
  W.backWall = M(wallGeo(6.2, 2.7, 0.28, { cx: 1.8, w: 1.1, spring: 1.72 }, [{ cx: -0.55, w: 0.5, y0: 1.5, spring: 1.95, arch: true }]), wallM, 0, 0, -2.5, G);
  M(rbox(6.4, 0.16, 0.42, 0.05), lam(PAL.woodDark), 0, 2.75, -2.5, G); // top beam
  const left = M(wallGeo(4.9, 2.7, 0.28, null, [{ cx: 0.7, w: 0.55, y0: 1.4, spring: 1.9, arch: true }]), wallM, -3.0, 0, -0.05, G, { ry: Math.PI / 2 });
  M(rbox(0.42, 0.16, 5.1, 0.05), lam(PAL.woodDark), -3.0, 2.75, -0.05, G);
  // window glass (dusk blue, glowing softly)
  M(new THREE.PlaneGeometry(0.6, 0.9), basic('#5D72A8'), -0.55, 1.7, -2.62, G, { cast: false });
  M(new THREE.PlaneGeometry(0.6, 0.9), basic('#5D72A8'), -3.12, 1.7, -0.75, G, { ry: Math.PI / 2, cast: false });
  // door arch frame (wood)
  const arch = new THREE.Shape(); arch.moveTo(-0.62, 0); arch.lineTo(-0.62, 1.72); arch.absarc(0, 1.72, 0.62, Math.PI, 0, true); arch.lineTo(0.62, 0); arch.lineTo(0.55, 0); arch.lineTo(0.55, 1.72); arch.absarc(0, 1.72, 0.55, 0, Math.PI, false); arch.lineTo(-0.55, 0); arch.closePath();
  M(new THREE.ExtrudeGeometry(arch, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1, curveSegments: 14 }), lam(PAL.woodLight), 1.8, 0, -2.68, G);
  // the door leaf, hinged on the right jamb, opening outward
  W.door = new THREE.Group(); W.door.position.set(2.34, 0, -2.72); G.add(W.door);
  const leaf = new THREE.Shape(); leaf.moveTo(0, 0); leaf.lineTo(-1.08, 0); leaf.lineTo(-1.08, 1.72); leaf.absarc(-0.54, 1.72, 0.54, Math.PI, 0, true); leaf.lineTo(0, 0);
  M(new THREE.ExtrudeGeometry(leaf, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1, curveSegments: 12 }), lam('#7B4B2C'), 0, 0.02, -0.07, W.door);
  for (let i = 0; i < 4; i++) M(rbox(0.04, 2.05, 0.02, 0.01), lam('#5E3820'), -0.2 - i * 0.24, 1.05, 0.005, W.door, { cast: false });
  for (const y of [0.5, 1.5]) M(rbox(1.0, 0.07, 0.03, 0.01), lam(PAL.iron, { plain: true }), -0.54, y, 0.01, W.door);
  // the warm doorway light: a pool on the floor and a soft shaft
  W.doorPool = M(new THREE.PlaneGeometry(1.6, 2.6), basic('#FFB060', { add: true, opacity: 0.0 }), 1.8, 0.02, -1.1, G, { rx: -Math.PI / 2, cast: false });
  W.doorPool.material.map = glowTex();
  W.doorGlow = glow('#FFB566', 2.6, 1.8, 1.1, -2.9, G, 0.35);

  // ---- the hearth (back-left) ----
  const H = new THREE.Group(); H.position.set(-2.05, 0, -1.8); G.add(H);
  M(rbox(1.5, 0.78, 1.15, 0.1), lam('#8B6450'), 0, 0.39, 0, H);
  M(rbox(1.2, 0.08, 0.85, 0.03), lam(PAL.soot), 0, 0.8, 0, H);
  M(cyl(0.3, 0.78, 1.05, 4), lam('#9A6B4F'), 0, 1.78, -0.05, H, { ry: Math.PI / 4 });
  M(rbox(0.46, 1.6, 0.46, 0.06), lam('#9A6B4F'), 0, 3.0, -0.1, H);
  M(rbox(0.56, 0.12, 0.56, 0.04), lam(PAL.woodDark), 0, 3.8, -0.1, H);
  // firebox mouth on the front face
  const mouth = new THREE.Shape(); mouth.moveTo(-0.3, 0); mouth.lineTo(0.3, 0); mouth.lineTo(0.3, 0.18); mouth.absarc(0, 0.18, 0.3, 0, Math.PI, false); mouth.closePath();
  W.mouth = M(new THREE.ShapeGeometry(mouth, 12), basic('#FF6A20'), 0, 0.1, 0.581, H, { cast: false });
  // coals and flames
  W.coalMats = [lam(PAL.coal, { emissive: PAL.coalHot, ei: 1 }), lam(PAL.coal, { emissive: '#FF7A2A', ei: 1 }), lam('#3A2A22', { emissive: '#C8380E', ei: 1 })];
  for (let i = 0; i < 16; i++) {
    const a = rnd(i + 40) * Math.PI * 2, r = Math.sqrt(rnd(i + 60)) * 0.36;
    M(cached('ico' + (i % 3), () => new THREE.IcosahedronGeometry(0.07 + (i % 3) * 0.015, 0)), W.coalMats[i % 3], Math.cos(a) * r, 0.86, Math.sin(a) * r * 0.75, H, { rx: rnd(i) * 3, ry: rnd(i + 1) * 3, cast: false });
  }
  W.flames = [];
  const fm1 = basic(PAL.flame1, { add: true, opacity: 0.85 }), fm2 = basic(PAL.flame2, { add: true, opacity: 0.9 });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3, r = i === 0 ? 0 : 0.2;
    const f = M(cached('flame', () => new THREE.ConeGeometry(0.11, 0.42, 7, 1).translate(0, 0.21, 0)), i % 2 ? fm1 : fm2, Math.cos(a) * r, 0.86, Math.sin(a) * r * 0.7, H, { cast: false, recv: false });
    f.userData.k = i; W.flames.push(f);
  }
  W.hearthGlow = glow('#FF7A2A', 2.2, 0, 1.05, 0.1, H, 0.8);
  W.mouthGlow = glow('#FF6A20', 1.2, 0, 0.3, 0.75, H, 0.7);
  W.hearthPos = new THREE.Vector3(-2.05, 0.95, -1.8);

  // ---- the bellows (right of the hearth) worked by the apprentice ----
  const B = new THREE.Group(); B.position.set(-1.0, 0, -1.85); G.add(B);
  for (const [x, z] of [[0.05, -0.17], [0.05, 0.17], [0.72, -0.17], [0.72, 0.17]]) M(cyl(0.03, 0.03, 0.34, 6), lam(PAL.woodDark), x, 0.17, z, B);
  M(rbox(0.82, 0.05, 0.44, 0.02), lam(PAL.wood), 0.4, 0.36, 0, B);
  M(cyl(0.03, 0.07, 0.3, 8), lam(PAL.iron, { plain: true }), -0.1, 0.38, 0, B, { rz: Math.PI / 2 });
  W.bellowsTop = new THREE.Group(); W.bellowsTop.position.set(0.02, 0.4, 0); B.add(W.bellowsTop);
  M(rbox(0.82, 0.05, 0.44, 0.02), lam(PAL.wood), 0.4, 0.0, 0, W.bellowsTop);
  M(cyl(0.025, 0.025, 0.8, 6), lam(PAL.woodDark), 0.78, 0.4, 0, W.bellowsTop);
  M(rbox(0.05, 0.05, 0.26, 0.02), lam(PAL.woodLight), 0.78, 0.8, 0, W.bellowsTop);
  W.leather = M(rbox(0.74, 1, 0.4, 0.03), lam('#4E3020'), 0.4, 0.38, 0, B);
  W.handleObj = new THREE.Object3D(); W.handleObj.position.set(0.78, 0.8, 0); W.bellowsTop.add(W.handleObj);
  W.bellowsHandle = new THREE.Vector3(-1.0 + 0.02 + 0.78, 0.4 + 0.9, -1.85); // updated live

  // ---- tools on the left wall: a rack with hammers, tongs, horseshoes; a shelf with pots ----
  const T = new THREE.Group(); T.position.set(-2.82, 0, 0); G.add(T);
  M(rbox(0.08, 0.08, 2.4, 0.03), lam(PAL.woodDark), 0, 1.85, 0.3, T);
  for (let i = 0; i < 6; i++) M(cyl(0.018, 0.018, 0.14, 6), lam(PAL.wood), 0.06, 1.85, -0.7 + i * 0.4, T, { rz: Math.PI / 2 });
  const toolIron = std(PAL.iron, { r: 0.55, m: 0.4 });
  for (const [z, len] of [[-0.7, 0.5], [0.1, 0.42]]) { // hammers hanging head-down
    M(cyl(0.018, 0.022, len, 6), lam(PAL.woodLight), 0.1, 1.8 - len / 2, z, T);
    M(rbox(0.07, 0.07, 0.18, 0.015), toolIron, 0.1, 1.8 - len, z, T);
  }
  for (const z of [-0.3, 0.5]) { // tongs
    M(rbox(0.02, 0.6, 0.025, 0.008), toolIron, 0.09, 1.52, z - 0.03, T, { rx: 0.08 });
    M(rbox(0.02, 0.6, 0.025, 0.008), toolIron, 0.09, 1.52, z + 0.03, T, { rx: -0.08 });
  }
  for (let i = 0; i < 3; i++) M(new THREE.TorusGeometry(0.07, 0.016, 6, 14, Math.PI * 1.4), toolIron, 0.08, 1.65, 0.85 + i * 0.17, T, { ry: Math.PI / 2, rz: -Math.PI * 0.2 });
  M(rbox(0.32, 0.05, 1.3, 0.02), lam(PAL.wood), 0.12, 2.3, 1.4, T);
  for (let i = 0; i < 4; i++) {
    const h = 0.18 + rnd(i + 70) * 0.12;
    M(cyl(0.05 + rnd(i + 80) * 0.03, 0.08, h, 10), lam(['#A5603F', '#C08A5A', '#8C5A3C', '#B97C55'][i]), 0.12, 2.325 + h / 2, 0.9 + i * 0.3, T);
  }
  // quench tub (water) and a charcoal basket, iron stock
  const tub = new THREE.Group(); tub.position.set(-1.75, 0, 1.0); G.add(tub);
  M(cyl(0.38, 0.32, 0.45, 16), lam(PAL.wood), 0, 0.225, 0, tub);
  M(new THREE.TorusGeometry(0.37, 0.018, 6, 24), lam(PAL.iron, { plain: true }), 0, 0.38, 0, tub, { rx: Math.PI / 2 });
  M(new THREE.TorusGeometry(0.34, 0.018, 6, 24), lam(PAL.iron, { plain: true }), 0, 0.1, 0, tub, { rx: Math.PI / 2 });
  M(new THREE.CircleGeometry(0.34, 20), std('#243246', { r: 0.15, m: 0.1 }), 0, 0.4, 0, tub, { rx: -Math.PI / 2, cast: false });
  const bask = new THREE.Group(); bask.position.set(-2.45, 0, 0.35); G.add(bask);
  M(cyl(0.3, 0.24, 0.32, 12), lam('#9B7A4C'), 0, 0.16, 0, bask);
  for (let i = 0; i < 9; i++) M(cached('ico0', () => new THREE.IcosahedronGeometry(0.07, 0)), lam('#211A17'), (rnd(i + 90) - 0.5) * 0.4, 0.33, (rnd(i + 91) - 0.5) * 0.4, bask, { cast: false });
  for (let i = 0; i < 4; i++) M(rbox(0.05, 0.05, 1.0, 0.012), lam('#4A4440'), -2.62, 0.04 + i * 0.045, 1.6 + (i % 2) * 0.06, G, { ry: 0.1 * i });
  // post with a peg (for the apron), between the anvil and the door
  W.peg = new THREE.Vector3(0.95, 1.5, -2.32);
  M(cyl(0.03, 0.025, 0.14, 6), lam(PAL.woodDark), 0.95, 1.5, -2.3, G, { rx: Math.PI / 2 - 0.25 });
  W.apronHung = new THREE.Group(); W.apronHung.position.copy(W.peg); G.add(W.apronHung);
  M(rbox(0.36, 0.58, 0.03, 0.012), lam(PAL.apron), 0, -0.33, 0.04, W.apronHung);
  M(new THREE.TorusGeometry(0.11, 0.013, 6, 16, Math.PI), lam(PAL.apron), 0, -0.05, 0.04, W.apronHung, { rz: 0 });
  W.apronHung.visible = false;
  // a lantern by the door (inside) and the street beyond
  M(rbox(0.12, 0.18, 0.12, 0.03), lam(PAL.iron, { plain: true }), 2.62, 2.2, -2.27, G);
  M(rbox(0.08, 0.12, 0.08, 0.02), basic('#FFD08A'), 2.62, 2.2, -2.21, G, { cast: false });
  W.lanternGlow = glow('#FFB45C', 0.9, 2.62, 2.2, -2.15, G, 0.7);

  // ---- the anvil on its stump (placed later by placeAnvil) ----
  W.anvil = new THREE.Group(); G.add(W.anvil);
  M(cyl(0.21, 0.24, 0.4, 14), lam(PAL.woodLight), 0, 0.2, 0, W.anvil);
  M(new THREE.TorusGeometry(0.215, 0.012, 5, 18), lam(PAL.iron, { plain: true }), 0, 0.33, 0, W.anvil, { rx: Math.PI / 2 });
  const an = new THREE.Shape();
  an.moveTo(-0.2, 0); an.lineTo(0.2, 0); an.lineTo(0.2, 0.05); an.lineTo(0.1, 0.09); an.lineTo(0.08, 0.19); an.lineTo(0.2, 0.235); an.lineTo(0.21, 0.3);
  an.lineTo(-0.12, 0.3); an.quadraticCurveTo(-0.3, 0.3, -0.42, 0.27); an.quadraticCurveTo(-0.26, 0.2, -0.1, 0.19); an.lineTo(-0.09, 0.09); an.lineTo(-0.2, 0.05); an.closePath();
  const anG = new THREE.ExtrudeGeometry(an, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2, curveSegments: 8 });
  anG.translate(0, 0, -0.065);
  W.anvilBody = M(anG, std(PAL.iron, { r: 0.5, m: 0.45 }), 0, 0.4, 0, W.anvil, { ry: Math.PI }); // horn toward -x... flipped below
  W.anvilBody.rotation.y = 0; W.anvilBody.scale.x = -1; // horn toward +x (away from the smith)
  W.anvilTop = 0.4 + 0.3 + 0.02;
  // the hot iron bar and the tongs
  W.ironMat = std('#6B2A12', { r: 0.5, m: 0.2, emissive: PAL.ironHot, ei: 1 });
  W.iron = M(rbox(0.34, 0.035, 0.05, 0.012), W.ironMat, 0, 0, 0, G);
  W.ironGlow = glow('#FF7A2A', 0.7, 0, 0, 0, G, 0.8);
  W.tongs = new THREE.Group(); G.add(W.tongs);
  M(rbox(0.5, 0.022, 0.02, 0.008), toolIron, -0.25, 0, -0.025, W.tongs, { ry: 0.06 });
  M(rbox(0.5, 0.022, 0.02, 0.008), toolIron, -0.25, 0, 0.025, W.tongs, { ry: -0.06 });
  M(cyl(0.018, 0.018, 0.08, 6), toolIron, -0.06, 0, 0, W.tongs, { rx: Math.PI / 2 });

  // ---- the hammer (child of the smith's right hand until he sets it down) ----
  W.hammer = new THREE.Group();
  M(cyl(0.02, 0.024, 0.46, 8), lam(PAL.woodLight), 0, -0.2, 0, W.hammer);
  W.hammerHead = M(rbox(0.085, 0.085, 0.2, 0.018), std('#2F2C2B', { r: 0.45, m: 0.5 }), 0, -0.43, 0, W.hammer);

  // ---- people ----
  W.smith = makePerson({ robe: PAL.robe, apron: true, hat: 'turban', belt: '#7A5A3A' });
  W.appr = makePerson({ robe: PAL.robe2, hat: 'cap', capColor: PAL.cap2, belt: '#4A3A2A' });
  G.add(W.smith.root, W.appr.root);

  // ---- the street: houses, palms, lanterns; the mosque with its minaret at the end ----
  const houses = [
    // [x0, x1, z0, z1, h, colour]
    [-3.35, -1.2, -2.85, -4.9, 3.7, PAL.house2], [-1.2, 1.05, -2.85, -4.4, 3.45, PAL.house1],
    [-3.35, -0.5, -5.0, -7.1, 4.3, PAL.house4], [-0.5, 1.05, -4.5, -6.6, 3.9, PAL.house3],
    [-3.35, -1.4, -7.2, -9.2, 3.4, PAL.house3], [-1.4, 1.05, -6.7, -8.7, 3.0, PAL.house2],
    [2.6, 3.4, -2.85, -4.6, 3.6, PAL.house3], [2.6, 3.4, -4.7, -6.2, 4.1, PAL.house1], [2.6, 3.4, -6.3, -8.3, 3.3, PAL.house4],
  ];
  W.windowGlows = [];
  const winWarm = basic(PAL.windowWarm), winDark = lam('#3B3346', { plain: true });
  houses.forEach(([x0, x1, z0, z1, h, col], i) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = Math.abs(z1 - z0);
    M(rbox(w, h, d, 0.08), lam(col), cx, h / 2, cz, G);
    M(rbox(w + 0.06, 0.1, d + 0.06, 0.03), lam('#B59573'), cx, h + 0.02, cz, G); // parapet line
    // street-facing windows (+x face for the left row, -x for the right row)
    const face = x1 < 1.5 ? x1 + 0.005 : x0 - 0.005, ry = x1 < 1.5 ? Math.PI / 2 : -Math.PI / 2;
    for (let k = 0; k < 2; k++) {
      const wz = cz + (k - 0.5) * d * 0.45, wy = 1.3 + (k % 2) * 1.1 + rnd(i * 5 + k) * 0.3;
      if (wy > h - 0.5) continue;
      const lit = rnd(i * 13 + k) > 0.35;
      M(rbox(0.04, 0.42, 0.26, 0.015), lit ? winWarm : winDark, face, wy, wz, G, { cast: false });
      if (lit) W.windowGlows.push(glow('#FFB25E', 0.75, face + (x1 < 1.5 ? 0.08 : -0.08), wy, wz, G, 0.4));
    }
    // a rooftop detail: a small dome or jars
    if (i === 2) M(new THREE.SphereGeometry(0.5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), lam(PAL.dome), cx + 0.4, h, cz, G);
    if (i === 3 || i === 7) for (let j = 0; j < 3; j++) M(sph(0.1, 10, 8), lam('#A8643F'), cx - 0.2 + j * 0.22, h + 0.12, cz + 0.2, G, { s: [1, 1.2, 1] });
  });
  // the mosque: prayer hall, dome on a drum, crenellations, glowing arched door and windows
  const MQ = new THREE.Group(); MQ.position.set(0.9, 0, -11.2); G.add(MQ);
  M(rbox(4.6, 2.7, 2.4, 0.08), lam(PAL.mosque), 0, 1.35, 0, MQ);
  for (let i = 0; i < 15; i++) M(rbox(0.16, 0.2, 0.16, 0.04), lam(PAL.mosque), -2.2 + i * 0.315, 2.78, 1.12, MQ);
  M(cyl(1.0, 1.0, 0.42, 20), lam(PAL.mosque), -0.2, 2.9, -0.1, MQ);
  M(new THREE.SphereGeometry(1.0, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), lam(PAL.dome), -0.2, 3.1, -0.1, MQ, { s: [1, 1.12, 1] });
  M(cyl(0.02, 0.03, 0.4, 6), lam(PAL.baseTrim, { plain: true }), -0.2, 4.4, -0.1, MQ);
  const mdoor = new THREE.Shape(); mdoor.moveTo(-0.38, 0); mdoor.lineTo(0.38, 0); mdoor.lineTo(0.38, 1.1); mdoor.absarc(0, 1.1, 0.38, 0, Math.PI, false); mdoor.closePath();
  M(new THREE.ShapeGeometry(mdoor, 12), basic('#FFC779'), 0.9, 0, 1.215, MQ, { cast: false });
  W.mosqueDoorGlow = glow('#FFB45C', 2.4, 0.9, 0.8, 1.5, MQ, 0.6);
  const mwin = new THREE.Shape(); mwin.moveTo(-0.17, 0); mwin.lineTo(0.17, 0); mwin.lineTo(0.17, 0.4); mwin.absarc(0, 0.4, 0.17, 0, Math.PI, false); mwin.closePath();
  for (const x of [-1.5, -0.55, 1.85]) {
    M(new THREE.ShapeGeometry(mwin, 10), basic('#FFC779'), x, 1.15, 1.215, MQ, { cast: false });
    W.windowGlows.push(glow('#FFB25E', 0.9, x, 1.4, 1.35, MQ, 0.45));
  }
  // the minaret (stone), with a balcony and a lantern
  const MN = new THREE.Group(); MN.position.set(2.55, 0, -10.6); G.add(MN);
  M(rbox(0.95, 3.3, 0.95, 0.06), lam(PAL.minaret), 0, 1.65, 0, MN);
  M(rbox(1.05, 0.12, 1.05, 0.04), lam('#C9AE86'), 0, 3.32, 0, MN);
  M(cyl(0.33, 0.38, 2.75, 8), lam(PAL.minaret), 0, 4.7, 0, MN);
  M(cyl(0.52, 0.42, 0.16, 12), lam('#C9AE86'), 0, 6.1, 0, MN);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; M(cyl(0.018, 0.018, 0.2, 5), lam(PAL.woodDark), Math.cos(a) * 0.48, 6.27, Math.sin(a) * 0.48, MN); }
  M(new THREE.TorusGeometry(0.48, 0.02, 5, 24), lam(PAL.woodDark), 0, 6.37, 0, MN, { rx: Math.PI / 2 });
  M(cyl(0.24, 0.27, 0.9, 8), lam(PAL.minaret), 0, 6.6, 0, MN);
  W.lanternBand = M(cyl(0.245, 0.245, 0.16, 8), basic('#FFC97E'), 0, 6.9, 0, MN, { cast: false });
  M(sph(0.27, 14, 10), lam(PAL.dome), 0, 7.13, 0, MN, { s: [1, 1.25, 1] });
  M(cyl(0.015, 0.02, 0.32, 6), lam(PAL.baseTrim, { plain: true }), 0, 7.57, 0, MN);
  M(new THREE.TorusGeometry(0.07, 0.016, 6, 14, Math.PI * 1.3), lam(PAL.baseTrim, { plain: true }), 0, 7.78, 0, MN, { rz: Math.PI * 0.85 });
  W.minaretTop = new THREE.Vector3(2.55, 6.9, -10.6);
  W.minaretGlow = glow('#FFC06A', 2.2, 2.55, 6.9, -10.4, G, 0.55);
  // palms
  const palm = (x, z, h, k) => {
    const P = new THREE.Group(); P.position.set(x, 0, z); G.add(P);
    let px = 0, py = 0;
    for (let i = 0; i < 6; i++) { const seg = h / 6; M(cyl(0.07 - i * 0.006, 0.085 - i * 0.006, seg * 1.04, 7), lam(PAL.trunk), px, py + seg / 2, 0, P); py += seg; px += 0.03 * k; }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + k; const f = new THREE.Group(); f.position.set(px, py, 0); f.rotation.y = a; P.add(f);
      M(cyl(0.001, 0.09, 0.9, 5), lam(PAL.palm), 0, 0, 0.4, f, { rx: Math.PI / 2 + 0.55, s: [1, 1, 0.35] });
    }
  };
  palm(-1.0, -9.5, 2.9, 0.4); palm(3.1, -8.9, 2.4, -0.6); palm(-2.9, -9.6, 2.2, 1.1);
  // street lanterns
  for (const [x, z] of [[1.08, -4.8], [2.57, -6.9], [1.08, -8.2]]) {
    M(rbox(0.1, 0.16, 0.1, 0.02), basic('#FFD08A'), x + (x < 1.8 ? 0.08 : -0.08), 2.2, z, G, { cast: false });
    W.windowGlows.push(glow('#FFB45C', 1.1, x + (x < 1.8 ? 0.15 : -0.15), 2.2, z, G, 0.6));
  }
  return W;
}

// the anvil, the iron and the tongs are placed from where the hammer actually lands
export function placeAnvil(W, contact) {
  // the stump sinks or rises a little so the iron meets the hammer; returns what is left for the smith
  const ay = Math.max(-0.1, Math.min(0.1, contact.y - (W.anvilTop + 0.035)));
  W.anvil.position.set(contact.x - 0.02, ay, contact.z);
  const top = W.anvilTop + ay;
  W.iron.position.set(contact.x - 0.03, top + 0.018, contact.z);
  W.ironGlow.position.set(contact.x, top + 0.06, contact.z);
  W.tongs.position.set(contact.x - 0.18, top + 0.03, contact.z);
  if (W.handTarget) { const vx = W.handTarget.x - W.tongs.position.x, vz = W.handTarget.z - W.tongs.position.z; W.tongs.rotation.y = Math.atan2(vz, -vx); W.tongsEnd = new THREE.Vector3(W.tongs.position.x + vx / Math.hypot(vx, vz) * 0.5, top + 0.03, W.tongs.position.z + vz / Math.hypot(vx, vz) * 0.5); }
  W.ironTop = top + 0.035;
  return W.ironTop - contact.y;
}

// =====================================================================================
// THE OFFICE (today), a second small diorama
// =====================================================================================
export function buildOffice(screenTex, windowTex) {
  const W = { group: new THREE.Group() };
  const G = W.group;
  M(rbox(6.0, 0.6, 5.4, 0.12), lam(PAL.oBase), 0, -0.31, -0.1, G);
  M(rbox(6.06, 0.04, 5.46, 0.02), lam('#7D8794', { plain: true }), 0, -0.04, -0.1, G, { cast: false });
  M(rbox(5.6, 0.08, 5.0, 0.03), lam(PAL.oFloor), 0, -0.04, -0.1, G, { cast: false });
  M(wallGeo(5.6, 3.0, 0.24, null, [{ cx: -0.9, w: 2.3, y0: 1.0, y1: 2.55 }]), lam(PAL.oWall), 0, 0, -2.5, G);
  M(wallGeo(5.0, 3.0, 0.24, null, []), lam(PAL.oWall2), -2.8, 0, -0.1, G, { ry: Math.PI / 2 });
  M(rbox(5.7, 0.08, 0.34, 0.03), lam('#4F5A68'), 0, 3.02, -2.5, G);
  M(rbox(0.34, 0.08, 5.1, 0.03), lam('#4F5A68'), -2.8, 3.02, -0.1, G);
  // the window: a painted dusk skyline (with a far minaret) behind glass, and its frame
  M(new THREE.PlaneGeometry(2.6, 1.8), new THREE.MeshBasicMaterial({ map: windowTex, fog: false, toneMapped: false }), -0.9, 1.78, -2.85, G, { cast: false, recv: false });
  M(rbox(2.36, 0.06, 0.12, 0.02), lam('#D8DDE3'), -0.9, 1.0, -2.42, G);
  M(rbox(0.05, 1.56, 0.08, 0.02), lam('#D8DDE3'), -0.9, 1.78, -2.5, G);
  W.windowPos = new THREE.Vector3(-0.9, 1.78, -2.6);
  // the wall clock
  W.clock = new THREE.Group(); W.clock.position.set(0.68, 1.95, -2.36); G.add(W.clock);
  M(cyl(0.3, 0.3, 0.06, 28), lam(PAL.clockRim, { plain: true }), 0, 0, 0, W.clock, { rx: Math.PI / 2 });
  M(new THREE.CircleGeometry(0.26, 28), lam(PAL.clockFace, { plain: true }), 0, 0, 0.032, W.clock, { cast: false });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; M(rbox(0.018, i % 3 ? 0.035 : 0.06, 0.01, 0.004), lam('#2C323B', { plain: true }), Math.sin(a) * 0.215, Math.cos(a) * 0.215, 0.036, W.clock, { rz: -a, cast: false }); }
  W.hourHand = new THREE.Group(); W.hourHand.position.z = 0.04; W.clock.add(W.hourHand);
  M(rbox(0.026, 0.14, 0.01, 0.006), lam('#1D2128', { plain: true }), 0, 0.06, 0, W.hourHand, { cast: false });
  W.minHand = new THREE.Group(); W.minHand.position.z = 0.046; W.clock.add(W.minHand);
  M(rbox(0.018, 0.2, 0.01, 0.005), lam('#1D2128', { plain: true }), 0, 0.09, 0, W.minHand, { cast: false });
  W.secHand = new THREE.Group(); W.secHand.position.z = 0.052; W.clock.add(W.secHand);
  M(rbox(0.008, 0.22, 0.006, 0.003), basic('#D2553F'), 0, 0.08, 0, W.secHand, { cast: false });
  // desk, laptop, phone, mug, papers, lamp
  const D = new THREE.Group(); D.position.set(-0.15, 0, 0.05); G.add(D);
  M(rbox(1.8, 0.07, 0.85, 0.03), lam(PAL.desk), 0, 0.74, 0, D);
  for (const [x, z] of [[-0.82, -0.36], [-0.82, 0.36], [0.82, -0.36], [0.82, 0.36]]) M(cyl(0.025, 0.025, 0.72, 8), lam(PAL.metal, { plain: true }), x, 0.36, z, D);
  M(rbox(0.5, 0.55, 0.78, 0.03), lam('#AEB5BF'), -0.55, 0.42, 0, D); // drawer block
  W.laptop = new THREE.Group(); W.laptop.position.set(0.5, 0.78, 0.02); W.laptop.rotation.y = Math.PI / 2 - 0.42; D.add(W.laptop);
  M(rbox(0.46, 0.022, 0.32, 0.01), lam(PAL.laptop), 0, 0.011, 0, W.laptop);
  M(rbox(0.4, 0.004, 0.14, 0.004), lam('#8D95A1', { plain: true }), 0, 0.023, 0.05, W.laptop, { cast: false });
  const lid = new THREE.Group(); lid.position.set(0, 0.02, -0.155); lid.rotation.x = -0.28; W.laptop.add(lid);
  M(rbox(0.46, 0.3, 0.014, 0.01), lam(PAL.laptop), 0, 0.15, -0.007, lid);
  W.screen = M(new THREE.PlaneGeometry(0.42, 0.265), new THREE.MeshBasicMaterial({ map: screenTex, fog: false, toneMapped: false }), 0, 0.152, 0.001, lid, { cast: false });
  W.screenGlow = glow('#8FD3FF', 1.0, 0, 0.16, 0.06, lid, 0.5);
  W.phone = new THREE.Group(); W.phone.position.set(0.66, 0.78, 0.31); W.phone.rotation.y = 0.3; D.add(W.phone);
  M(rbox(0.09, 0.014, 0.17, 0.012), lam(PAL.phone, { plain: true }), 0, 0.007, 0, W.phone);
  W.phoneScreen = M(new THREE.PlaneGeometry(0.075, 0.15), basic('#A8E0FF'), 0, 0.0145, 0, W.phone, { rx: -Math.PI / 2, cast: false });
  W.phoneGlow = glow('#9AD8FF', 0.45, 0, 0.06, 0, W.phone, 0.6);
  M(cyl(0.045, 0.04, 0.1, 14), lam(PAL.mug), -0.5, 0.825, 0.22, D);
  M(new THREE.TorusGeometry(0.03, 0.009, 6, 10), lam(PAL.mug), -0.545, 0.83, 0.22, D, { ry: Math.PI / 2 });
  for (let i = 0; i < 5; i++) M(rbox(0.3, 0.012, 0.4, 0.004), lam(i % 2 ? '#EEF0F2' : '#E2E6EA', { plain: true }), -0.48, 0.785 + i * 0.013, -0.18, D, { ry: (rnd(i + 900) - 0.5) * 0.3 });
  M(cyl(0.08, 0.1, 0.03, 12), lam(PAL.metal, { plain: true }), -0.78, 0.79, -0.3, D);
  M(cyl(0.012, 0.012, 0.45, 6), lam(PAL.metal, { plain: true }), -0.78, 1.0, -0.3, D, { rz: -0.25 });
  M(cyl(0.05, 0.09, 0.1, 12), lam('#D9DDE2'), -0.71, 1.22, -0.3, D, { rz: -0.9 });
  // chair (the man sits at the desk's right, facing -x)
  const C = new THREE.Group(); C.position.set(1.05, 0, 0.05); G.add(C);
  M(rbox(0.48, 0.07, 0.48, 0.03), lam(PAL.chair), 0, 0.46, 0, C);
  M(rbox(0.07, 0.58, 0.44, 0.03), lam(PAL.chair), 0.24, 0.82, 0, C, { rz: -0.1 });
  M(cyl(0.03, 0.03, 0.38, 8), lam(PAL.metal, { plain: true }), 0, 0.24, 0, C);
  for (let i = 0; i < 5; i++) M(rbox(0.3, 0.03, 0.04, 0.01), lam(PAL.metal, { plain: true }), Math.cos(i * 1.257) * 0.15, 0.04, Math.sin(i * 1.257) * 0.15, C, { ry: -i * 1.257 });
  // a plant, a filing cabinet, a shelf with binders, a framed blank board
  const pl = new THREE.Group(); pl.position.set(-2.2, 0, 1.3); G.add(pl);
  M(cyl(0.2, 0.15, 0.4, 14), lam(PAL.pot), 0, 0.2, 0, pl);
  for (let i = 0; i < 7; i++) M(sph(0.14 + rnd(i + 600) * 0.05, 8, 6), lam(i % 2 ? PAL.plant : '#4F7A5C'), (rnd(i + 610) - 0.5) * 0.3, 0.55 + rnd(i + 620) * 0.35, (rnd(i + 630) - 0.5) * 0.3, pl, { s: [1, 1.3, 1] });
  M(rbox(0.6, 1.1, 0.55, 0.04), lam('#9AA3AF'), -2.35, 0.55, -1.6, G);
  for (const y of [0.3, 0.65, 0.98]) M(rbox(0.03, 0.03, 0.2, 0.01), lam('#5B6470', { plain: true }), -2.04, y, -1.6, G, { cast: false });
  M(rbox(0.3, 0.05, 1.5, 0.02), lam('#B5BCC6'), -2.6, 2.15, 0.4, G);
  for (let i = 0; i < 7; i++) M(rbox(0.22, 0.3, 0.07, 0.015), lam(['#5D7A9A', '#9AA6B4', '#7B8797', '#C2C8CF'][i % 4]), -2.6, 2.33, -0.2 + i * 0.12, G);
  W.clerk = makePerson({ robe: PAL.shirt, hat: 'hair', seated: true, trousers: PAL.trousers });
  W.clerk.root.position.set(1.0, 0, 0.05); W.clerk.root.rotation.y = -Math.PI / 2;
  G.add(W.clerk.root);
  return W;
}

// the dusk sky dome (follows the camera). mode 0: old-town dusk; 1: cool city dusk (today)
export function makeSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { mode: { value: 0 }, sunDir: { value: new THREE.Vector3(0.25, 0.08, -1).normalize() }, moonDir: { value: new THREE.Vector3(-0.55, 0.62, -0.56).normalize() }, glowAmt: { value: 0 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }`,
    fragmentShader: `varying vec3 vDir; uniform float mode, glowAmt; uniform vec3 sunDir, moonDir;
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 hz = mix(lin(vec3(0.953,0.655,0.416)), lin(vec3(0.62,0.66,0.74)), mode);
        vec3 md = mix(lin(vec3(0.79,0.49,0.50)), lin(vec3(0.36,0.42,0.52)), mode);
        vec3 up = mix(lin(vec3(0.30,0.35,0.55)), lin(vec3(0.20,0.25,0.33)), mode);
        vec3 zen = mix(lin(vec3(0.13,0.16,0.29)), lin(vec3(0.12,0.15,0.20)), mode);
        vec3 low = mix(lin(vec3(0.12,0.11,0.19)), lin(vec3(0.10,0.12,0.15)), mode);
        vec3 c = h < 0.0 ? mix(hz*0.55, low, smoothstep(0.0, -0.35, h))
               : (h < 0.12 ? mix(hz, md, h/0.12) : (h < 0.38 ? mix(md, up, (h-0.12)/0.26) : mix(up, zen, smoothstep(0.38, 0.9, h))));
        float s = max(dot(d, sunDir), 0.0);
        c += lin(vec3(1.0,0.72,0.42)) * (pow(s, 24.0) * 0.6 + pow(s, 4.0) * 0.18) * (1.0 - mode*0.7);
        c += lin(vec3(1.0,0.78,0.45)) * glowAmt * pow(s, 3.0) * 0.25;
        float m = dot(d, moonDir), m2 = dot(d, normalize(moonDir + vec3(0.012, 0.01, 0.0)));
        float moon = smoothstep(0.99955, 0.99975, m) * (1.0 - smoothstep(0.99955, 0.99975, m2));
        c += lin(vec3(1.0,0.95,0.82)) * moon * 1.4 * (1.0 - mode);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 20), mat);
  m.renderOrder = -10; m.frustumCulled = false;
  return m;
}
