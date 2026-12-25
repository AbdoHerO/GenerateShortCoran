// diorama_3d, the people: small clay figures. FACELESS ALWAYS: the head is one plain egg (no eyes, mouth, nose, brows; it
// takes no cast shadow). A figure stands at its feet, looks towards +z, 1.8 m tall; root.scale makes children and elders.
// Every pose comes from `pose` (puppet.js) as joint angles; the gestures that need a place for the hand use a two-bone reach.
import { THREE, K, Kit, make, mats, sph, cyl, tor, lathe, taper, rbox, caps, cache, blob, smooth } from './style_3d_kit.js';

const U1 = 1.8 / 290, HIP = 0.77, SH = 0.52, SX = 0.2, L1 = 0.285, L2 = 0.275, TH = 0.385, SN = 0.36, HEAD = 0.815;
const SKIN = ['#C08C68', '#CB9C78', '#A06C4A', '#B57E58'];
const MEN = [
  { robe: '#EBE1CC', head: 'ghutra', cloth: '#F6F1E6', agal: '#201C1C', shoe: '#6B4A33' },
  { robe: '#2F7F86', legs: '#39404E', head: 'hair', hair: '#2A211E', shoe: '#E3DCCE', collar: '#F0E7D6' },
  { robe: '#8B7A52', head: 'cap', cloth: '#F1E8D4', vest: '#4B382A', hair: '#2A211E', shoe: '#4A3427' },
  { robe: '#C0603A', legs: '#6B6250', head: 'hair', hair: '#5A3B26', scarf: '#E7CE9C', shoe: '#3B2C24' },
  // 5 to 7: men of an old story, in robes
  { robe: '#A8623F', head: 'turban', cloth: '#EADBB8', vest: '#553829', hair: '#2A211E', shoe: '#4A3427' }, { robe: '#66806F', head: 'ghutra', cloth: '#EFE3C8', agal: '#3A2C24', shoe: '#5A3E2C' }, { robe: '#CDB88E', head: 'turban', cloth: '#B8603F', vest: '#5E5136', hair: '#2A211E', shoe: '#4A3427' },
];
const BOYS = [
  { robe: '#E0A93E', legs: '#3E5474', head: 'hair', hair: '#2A211E', shoe: '#D9503C' }, { robe: '#C9543C', legs: '#8A7B5E', head: 'hair', hair: '#4A3122', shoe: '#F0E7D6' },
  { robe: '#EFE6D2', head: 'cap', cloth: '#5C8E86', hair: '#2A211E', shoe: '#6B4A33' }, { robe: '#5B8FBF', legs: '#4B4A52', head: 'hair', hair: '#2A211E', shoe: '#F0E7D6' },
];
const ELDERS = [
  { robe: '#EDE4D2', bisht: '#5C4030', head: 'ghutra', cloth: '#F7F2E8', agal: '#3A2C24' }, { robe: '#AEB9BF', bisht: '#39424E', head: 'turban', cloth: '#F4EDDD' },
  { robe: '#E3D3B0', bisht: '#64643F', head: 'turban', cloth: '#EADBB8' }, { robe: '#D8CDBB', bisht: '#7A3F33', head: 'cap', cloth: '#F4EDDD', hair: '#CFC9C0' },
];
const WOMEN = [{ robe: '#74405A', hijab: '#D9B1A6' }, { robe: '#2F5F69', hijab: '#E3D0AC' }, { robe: '#404D7E', hijab: '#C7C0DC' }, { robe: '#6A6440', hijab: '#EBDFC6' }];
const OLDW = [{ robe: '#4F4652', hijab: '#CFC5C0', shawl: '#8C5A50' }, { robe: '#3E4C57', hijab: '#DCD4C6', shawl: '#A58A5E' }, { robe: '#5B4A3E', hijab: '#D6CBB6', shawl: '#6C7F74' }, { robe: '#45495A', hijab: '#D2D2DA', shawl: '#9A6C78' }];
const GIRLS = [{ robe: '#C46A4C', hijab: '#F6E7CF' }, { robe: '#5F87B5', hijab: '#F3EBDD' }, { robe: '#79A078', hijab: '#F6E3B8' }, { robe: '#CB913C', hijab: '#EFE4DA' }];
const pick = (kind, look) => { const i = kind === 'man' && look > 4 ? Math.min(look | 0, 7) - 1 : (Math.max(1, look | 0) - 1) % 4, T = { man: MEN, boy: BOYS, elder: ELDERS, woman: WOMEN, elder_woman: OLDW, girl: GIRLS }[kind] || MEN;
  return { ...T[i], skin: SKIN[(i + (kind === 'elder' ? 1 : 0)) % 4], female: /woman|girl/.test(kind), kid: kind === 'boy' || kind === 'girl', old: /^elder/.test(kind) }; };

// ---------------------------------------------------------------- cloth over a head
// ghutra: over the crown, open in front of the face, falling on the shoulders at the sides and the back
const ghutraGeo = () => cache('ghutra', () => {
  const M = 40, N = 14, P = [], I = [];
  for (let i = 0; i <= M; i++) { const a = -Math.PI + (i / M) * 2 * Math.PI, b = Math.abs(a), open = smooth(0.85, 1.25, b), end = K.lerp(0.075, -0.4, open);
    for (let j = 0; j <= N; j++) { const u = j / N, th = Math.min(Math.PI / 2, u * 2.1), over = Math.max(0, u - Math.PI / 4.2) / (1 - Math.PI / 4.2);
      let r = 0.195 * Math.sin(th), y = 0.215 * Math.cos(th); if (open < 0.02) { const t2 = u * 1.2; r = 0.197 * Math.sin(t2); y = 0.218 * Math.cos(t2); } else { const yE = K.lerp(0.215 * Math.cos(1.2), 0, open); if (over > 0) { y = K.lerp(yE, end, over); r = 0.195 + over * (0.055 + 0.03 * smooth(1.6, 3.1, b)) + 0.012 * Math.sin(a * 9) * over; } else y = K.lerp(0.218 * Math.cos(u * 1.2), y, open); }
      P.push(Math.sin(a) * r * 0.97, y, Math.cos(a) * r - (over > 0 ? 0.02 * over : 0)); } }
  for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
});
// hijab: a hood with an oval opening for the face, and a cape on the shoulders that closes under the chin
const hoodGeo = () => cache('hood', () => { const g = new THREE.LatheGeometry([[0, -0.202], [0.075, -0.194], [0.14, -0.158], [0.187, -0.09], [0.203, -0.02], [0.194, 0.04], [0.172, 0.083], [0.15, 0.1], [0.14, 0.092]].map((p) => new THREE.Vector2(...p)), 34); g.rotateX(Math.PI / 2); g.scale(1, 1.13, 1); return g; });
const capeGeo = () => cache('cape', () => lathe([[0.275, -0.47], [0.262, -0.4], [0.228, -0.3], [0.178, -0.215], [0.158, -0.15], [0.15, -0.06], [0.12, 0]], 26));

function head(k, L) {
  const s = L.kid ? 1.17 : 1;
  k.at(0, 0, 0, { s }, () => {
    k.add(sph(1, 34, 26), L.skin, 0, 0, 0, { s: [0.163, 0.188, 0.166], m: 'face', j: 0 });
    if (L.female) {
      k.add(hoodGeo(), L.hijab, 0, 0.004, -0.006, { m: 'd', j: 0 });
      return;
    }
    if (L.head === 'ghutra') { k.add(ghutraGeo(), L.cloth, 0, 0.004, -0.004, { m: 'd', j: 0 }); if (L.agal) for (const y of [0.108, 0.134]) k.add(tor(y > 0.12 ? 0.199 : 0.205, 0.0145, 8, 34), L.agal, 0, y, -0.012, { rx: Math.PI / 2 + 0.1, j: 0 }); }
    if (L.hair) k.add(cache('hair', () => { const g = new THREE.SphereGeometry(0.184, 30, 18, 0, Math.PI * 2, 0, 1.74); g.scale(0.97, 1.1, 1); return g; }), L.hair, 0, 0.012, -0.013, { rx: -0.66, m: 'd', j: 0 });
    if (L.hair && L.head === 'hair') for (const [x, y, z, sx, sy, sz, rz] of [[-0.05, 0.158, 0.035, 0.1, 0.046, 0.085, 0.25], [0.055, 0.162, 0.03, 0.1, 0.048, 0.085, -0.2], [0, 0.19, -0.03, 0.12, 0.05, 0.12, 0], [-0.09, 0.14, -0.02, 0.075, 0.06, 0.11, 0.5], [0.095, 0.14, -0.02, 0.075, 0.06, 0.11, -0.5]]) k.add(sph(1, 14, 10), L.hair, x, y, z, { s: [sx, sy, sz], rz, j: 0.03 });
    if (L.head === 'cap') k.add(lathe([[0.185, 0], [0.187, 0.05], [0.172, 0.105], [0.12, 0.142], [0, 0.155]], 26), L.cloth, 0, 0.072, -0.012, { rx: -0.1, m: 'd', j: 0 });
    if (L.head === 'turban') {
      k.add(tor(0.142, 0.06, 10, 26), L.cloth, 0, 0.1, -0.012, { rx: Math.PI / 2 + 0.16, j: 0 }); k.add(tor(0.13, 0.055, 10, 26), K.mixHex(L.cloth, '#8a6a48', 0.12), 0, 0.147, -0.012, { rx: Math.PI / 2 - 0.12, ry: 0.1, j: 0 });
      k.add(tor(0.1, 0.05, 10, 24), L.cloth, 0, 0.19, -0.016, { rx: Math.PI / 2 + 0.08, j: 0 }); k.add(sph(0.12, 16, 10), L.cloth, 0, 0.19, -0.014, { s: [1, 0.5, 1], j: 0 }); k.add(sph(0.18, 32, 24), L.cloth, 0, 0.05, -0.05, { s: [0.96, 0.8, 0.86], j: 0 });
    }
  });
}
function torso(k, L) {
  const w = L.female ? 0.95 : 1, s = [1, 1, 0.76];
  k.add(lathe([[0, -0.13], [0.15, -0.13], [0.186, -0.06], [0.184, 0.08], [0.178, 0.2], [0.19, 0.36], [0.192, 0.46], [0.165, 0.545], [0.105, 0.6], [0.075, 0.635], [0, 0.64]], 26), L.robe, 0, 0, 0, { s: [w, 1, 0.76], j: 0 });
  if (L.legs) { k.add(tor(0.182, 0.02, 8, 28), K.mixHex(L.robe, '#000000', 0.16), 0, -0.1, 0, { rx: Math.PI / 2, s: [1, 0.76, 1], j: 0 }); k.add(sph(0.16, 18, 10), L.legs, 0, -0.09, 0, { s: [1.05, 0.7, 0.8], j: 0 }); }
  if (!L.female) k.add(cyl(0.066, 0.078, 0.13, 12), L.skin, 0, 0.645, -0.004, { m: 'face', j: 0 });
  if (L.collar) k.add(tor(0.092, 0.02, 8, 22), L.collar, 0, 0.602, 0.004, { rx: Math.PI / 2 - 0.12, s: [1, 0.86, 1], j: 0 });
  if (L.scarf) { k.add(tor(0.105, 0.042, 9, 22), L.scarf, 0, 0.6, 0.008, { rx: Math.PI / 2 - 0.16, s: [1, 0.9, 1], j: 0 }); k.add(rbox(0.08, 0.2, 0.026, 0.012), L.scarf, 0.058, 0.485, 0.142, { rz: 0.1, rx: -0.13, j: 0 }); }
  if (L.robe && !L.legs && !L.female) { k.add(rbox(0.022, 0.3, 0.012, 0.005), K.mixHex(L.robe, '#000000', 0.16), 0, 0.42, 0.147, { rx: -0.04, j: 0 }); k.add(tor(0.084, 0.016, 8, 20), K.mixHex(L.robe, '#ffffff', 0.25), 0, 0.61, 0.002, { rx: Math.PI / 2 - 0.1, s: [1, 0.86, 1], j: 0 }); }
  if (L.vest) for (const sx of [-1, 1]) k.add(cache('vest' + sx, () => new THREE.LatheGeometry([[0.218, -0.09], [0.208, 0.1], [0.205, 0.3], [0.207, 0.44], [0.18, 0.55], [0.122, 0.608]].map((p) => new THREE.Vector2(...p)), 14, sx > 0 ? 0.28 : Math.PI - 0.05, Math.PI - 0.23)), L.vest, 0, 0, 0, { s: [1, 1, 0.82], m: 'd', j: 0 });
  if (L.bisht) for (const sx of [-1, 1]) k.add(cache('bishtU' + sx, () => new THREE.LatheGeometry([[0.236, -0.02], [0.232, 0.05], [0.228, 0.34], [0.215, 0.5], [0.165, 0.585], [0.115, 0.62]].map((p) => new THREE.Vector2(...p)), 16, sx > 0 ? 0.36 : Math.PI - 0.05, Math.PI - 0.31)), L.bisht, 0, 0, 0, { s: [1, 1, 0.84], m: 'd', j: 0 });
  if (L.female) { const q = L.kid ? 1.12 : 1; k.add(capeGeo(), L.hijab, 0, HEAD + (L.kid ? 0.03 : 0), -0.012, { m: 'd', j: 0, s: [L.kid ? 1.02 : 1, q, 0.86 * q], grad: K.mixHex(L.hijab, '#000000', 0.14) }); }
  if (L.shawl) k.add(lathe([[0.3, 0.2], [0.27, 0.32], [0.225, 0.45], [0.165, 0.55], [0.12, 0.6]], 26), L.shawl, 0, 0, 0, { s: [0.98, 1, 0.82], m: 'd', j: 0 });
}

// ---------------------------------------------------------------- the skirt of a robe: a tube of cloth that follows both legs
const RN = 10, RM = 20;
function skirt(col, parent) {
  const g = new THREE.BufferGeometry(), nv = RN * (RM + 1), P = new Float32Array(nv * 3), C = new Float32Array(nv * 3), T = new Float32Array(nv * 2), I = [], c = new THREE.Color(col);
  for (let i = 0; i < RN; i++) for (let j = 0; j <= RM; j++) { const q = i * (RM + 1) + j, k = 1 - 0.16 * smooth(0.55, 1, i / (RN - 1)); C[q * 3] = c.r * k; C[q * 3 + 1] = c.g * k; C[q * 3 + 2] = c.b * k; T[q * 2] = j / RM * 0.8; T[q * 2 + 1] = i / RN * 0.6; if (i < RN - 1 && j < RM) I.push(q, q + RM + 1, q + 1, q + 1, q + RM + 1, q + RM + 2); }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nv * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(I);
  const m = new THREE.Mesh(g, mats().d); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; parent.add(m); return m;
}

export function makePerson(kind, look) {
  const L = pick(kind, look), F = { L, kind, root: new THREE.Group() }, robe = !L.legs;
  F.hips = new THREE.Group(); F.root.add(F.hips); make((k) => torso(k, L), F.hips);
  F.head = new THREE.Group(); F.head.position.y = HEAD; F.head.rotation.order = 'YXZ'; F.hips.add(F.head); make((k) => head(k, L), F.head);
  if (L.bisht) { F.tail = new THREE.Group(); F.hips.add(F.tail); make((k) => { for (const sx of [-1, 1]) k.add(cache('bishtL' + sx, () => new THREE.LatheGeometry([[0.285, -0.68], [0.262, -0.34], [0.24, -0.06], [0.234, 0.03]].map((p) => new THREE.Vector2(...p)), 16, sx > 0 ? 0.36 : Math.PI - 0.05, Math.PI - 0.31)), L.bisht, 0, 0, 0, { s: [1, 1, 0.84], m: 'd', j: 0 }); }, F.tail); }
  const slv = L.bisht ? K.mixHex(L.robe, '#000000', 0.03) : L.robe;
  F.arms = [-1, 1].map((sd) => {
    const s = new THREE.Group(); s.position.set(sd * SX, SH, 0); F.hips.add(s); make((k) => k.add(taper(L.female || L.bisht ? 0.078 : 0.068, 0.056, L1), slv, 0, 0, 0, { j: 0 }), s);
    const e = new THREE.Group(); e.position.y = -L1; s.add(e); make((k) => { k.add(taper(0.055, robe ? 0.062 : 0.05, L2 - 0.07), slv, 0, 0, 0, { j: 0 }); k.add(cyl(robe ? 0.066 : 0.053, robe ? 0.072 : 0.055, 0.03, 14), K.mixHex(slv, L.legs ? '#ffffff' : '#000000', 0.12), 0, -L2 + 0.055, 0, { j: 0 }); }, e);
    const h = new THREE.Group(); h.position.y = -L2; e.add(h); make((k) => { k.add(sph(1, 14, 10), L.skin, 0, -0.012, 0, { s: [0.039, 0.068, 0.053], j: 0 }); k.add(caps(0.017, 0.034), L.skin, -sd * 0.022, 0.006, 0.04, { rx: -0.7, j: 0 }); }, h);
    const f = make((k) => k.add(caps(0.0165, 0.06), L.skin, 0, -0.086, 0.012, { j: 0 }), h); return { s, e, h, f, sd };
  });
  F.legs = [-1, 1].map((sd) => {
    const s = new THREE.Group(); s.position.set(sd * 0.088, HIP, 0); F.root.add(s); if (L.legs) make((k) => k.add(taper(0.088, 0.07, TH), L.legs, 0, 0, 0, { j: 0 }), s);
    const e = new THREE.Group(); e.position.y = -TH; s.add(e); make((k) => k.add(taper(L.legs ? 0.069 : 0.045, L.legs ? 0.058 : 0.04, SN - 0.04), L.legs || (L.female ? K.mixHex(L.robe, '#000000', 0.3) : '#E9DFCC'), 0, 0, 0, { j: 0 }), e); if (robe && !L.female) make((k) => k.add(taper(0.049, 0.046, SN * 0.42), K.mixHex(L.robe, '#000000', 0.06), 0, 0, 0, { j: 0 }), e);   // a bent knee under the robe has the colour of the robe
    const h = new THREE.Group(); h.position.y = -SN; e.add(h); make((k) => k.add(rbox(0.095, 0.075, 0.215, 0.035, 2), L.shoe || (L.female ? '#3A2E33' : '#5A4030'), 0, -0.005, 0.045, { j: 0 }), h); return { s, e, h, sd };
  });
  if (robe) F.skirt = skirt(L.robe, F.root);
  if (L.old) { F.cane = make((k) => { k.add(cyl(0.014, 0.012, 0.8, 8), '#7A5232', 0, 0.4, 0); k.add(tor(0.045, 0.014, 8, 14, Math.PI), '#7A5232', 0, 0.8, 0.045, { ry: Math.PI / 2 }); }, F.root); }
  F.shadow = blob(F.root, 0.95, 0.75, 0.5);
  F.root.traverse((o) => { if (o.isMesh && o !== F.shadow) (F.meshes ??= []).push(o); });
  return F;
}

// ================================================================ posing
// per gesture, for the near and the far arm: [pitch, out, twist, elbow] (absolute; null = from the pose), or a reach:
// {to:[out, up, forward]} in the torso's frame (out = to that arm's own side), {head:[..]} in the head's frame; bend = where the elbow goes
const IDLE = [null, 0.13, 0.35, null], R = (to, bend = [0.7, -1, -0.35], wr = 0) => ({ to, bend, wr }), HD = (hd, bend, wr = 0) => ({ head: hd, bend, wr });
const HANDS = {
  phone: { n: R([-0.03, 0.42, 0.3], [0.7, -1, -0.2], -0.3) }, think: { n: R([-0.12, 0.6, 0.2], [0.35, -1, 0.25], -0.4), f: R([-0.12, 0.2, 0.2]) }, chest: { n: R([-0.16, 0.36, 0.17], [1, -0.7, 0], 0) },
  wave_small: { n: [0.55, 0.6, -0.35, 2.0], osc: ['out', 0.16, 9] }, wave_big: { n: [2.85, 0.3, 0, 0.25], osc: ['out', 0.3, 9] },
  open: { n: [0.62, 0.72, -0.2, 0.75], f: [0.62, 0.72, -0.2, 0.75], wr: 0.5 }, shake: { n: [1.12, -0.12, 0.1, 0.35], osc: ['pitch', 0.1, 13] }, sad: { n: [0.1, 0.03, 0.4, 0.12], f: [0.1, 0.03, 0.4, 0.12] },
  point: { n: [1.5, 0.05, 0, 0.04], finger: 1 }, talk: { n: [0.55, 0.3, 0.12, 1.25], f: [0.3, 0.2, 0.3, 0.7], live: 1 }, head_in_hands: { n: HD([0.165, 0.045, 0.05], [0.9, -0.5, 0.7], -0.3), f: HD([0.165, 0.045, 0.05], [0.9, -0.5, 0.7], -0.3) },
  shrug: { n: [0.35, 0.5, -0.95, 1.55], f: [0.35, 0.5, -0.95, 1.55], wr: 0.7 }, celebrate: { n: [2.75, 0.42, 0, 0.3], f: [2.75, 0.42, 0, 0.3], osc: ['pitch', 0.16, 10] },
  cross_arms: { n: R([-0.31, 0.33, 0.2], [1, -0.8, 0.5]), f: R([-0.29, 0.27, 0.165], [1, -0.8, 0.5]) }, carry: { n: R([-0.03, 0.17, 0.32]), f: R([-0.03, 0.17, 0.32]) },
  give: { n: [1.15, -0.02, 0.1, 0.28], wr: 0.4 }, reach: { n: [1.12, -0.02, 0.1, 0.36], wr: 0.4 }, read: { n: R([-0.09, 0.27, 0.32]), f: R([-0.09, 0.27, 0.32]) }, drink: { n: R([-0.19, 0.6, 0.23], [0.9, -0.7, 0.2]) },
  type: { n: R([-0.09, 0.12, 0.35]), f: R([-0.09, 0.12, 0.35]), live: 2 }, clap: { n: R([-0.18, 0.4, 0.29]), f: R([-0.18, 0.4, 0.29]), osc: ['clap', 0.07, 14] },
  push: { n: [1.5, 0, 0, 0.1], f: [1.5, 0, 0, 0.1], wr: -1.1, brace: 1 }, pull: { n: [1.3, 0, 0, 0.45], f: [1.3, 0, 0, 0.45], brace: -1 }, beckon: { n: [1.0, 0.25, 0.1, 1.1], osc: ['elbow', 0.5, 7] }, stop: { n: [1.4, 0.05, 0, 0.18], wr: -1.35 }, nod: { soft: 1 }, shake_head: { soft: 1 },
  hug: { n: R([-0.09, 0.42, 0.43], [1, -0.35, 0]), f: R([-0.08, 0.27, 0.42], [1, -0.35, 0]) }, pat: { n: [1.15, -0.02, 0.1, 0.42], osc: ['pitch', 0.1, 7] }, hold_hand: { n: [0.62, 0.02, 0.2, 0.12] }, help_up: { n: [1.0, 0.02, 0, 0.14], f: [0.9, 0.02, 0, 0.18], wr: 0.3 },
  cradle: { n: R([-0.2, 0.15, 0.25], [0.9, -1, -0.3]), f: R([-0.1, 0.24, 0.25], [0.9, -1, -0.3]) }, eat: { n: R([-0.17, 0.6, 0.24], [0.9, -0.8, 0.1]), live: 3 }, pour: { n: R([-0.02, 0.44, 0.38], [0.9, -0.5, 0], 0.9), f: R([-0.08, 0.2, 0.34]) }, knock: { n: [1.3, 0, 0, 1.0], osc: ['elbow', 0.24, 15] },
  drive: { n: R([-0.075, 0.37, 0.4], [0.9, -1, 0]), f: R([-0.075, 0.37, 0.4], [0.9, -1, 0]) }, write: { n: R([-0.1, 0.13, 0.35]), f: R([-0.1, 0.12, 0.3]), live: 4 }, work: { n: [0.95, 0.04, 0.1, 0.42], f: [0.95, 0.04, 0.1, 0.42], osc: ['pitch', 0.34, 3.6], brace: 0.6 },
  wipe_tears: { n: HD([0.045, -0.005, 0.2], [0.8, -1, 0.1], -0.3) }, startle: { n: [0.5, 0.55, -0.5, 2.05], f: [0.5, 0.55, -0.5, 2.05], wr: -0.5 }, call_out: { n: HD([0.12, -0.06, 0.19], [1, -0.5, 0.1]), f: HD([0.12, -0.06, 0.19], [1, -0.5, 0.1]) }, listen: { soft: 1 }, look_up: { soft: 1 }, doze: { n: R([-0.13, 0.08, 0.2]), f: R([-0.12, 0.1, 0.22]) },
};
const LYING = { n: R([-0.15, 0.2, 0.175], [1, -0.3, -0.45]), f: R([-0.12, 0.27, 0.18], [1, -0.3, -0.45]) };   // on the back: the hands rest on the blanket
// how a thing is carried when nothing else is going on
export const TWO = new Set(['gift', 'suitcase_', 'ball', 'bag', 'laptop', 'stones', 'toolbox_', 'crown', 'book_stand', 'plant', 'trophy', 'calendar', 'clock', 'heart', 'hourglass', 'device', 'pedestal', 'frame', 'puzzle', 'battery', 'prayer_rug', 'cage', 'baby', 'tray', 'basket', 'cloak', 'firewood', 'scroll', 'packet', 'helmet', 'dough']);
const LOWH = new Set(['suitcase', 'toolbox', 'lantern', 'misbaha', 'sword', 'shield', 'balloon', 'chain', 'magnet']);
const _E = new THREE.Euler(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _M = new THREE.Matrix4(), _Q = new THREE.Quaternion();
const armFK = (q, sd, p, o, tw) => q.setFromEuler(_E.set(-p, -sd * tw, sd * o, 'XZY'));
function armIK(q, sd, T, bend) {                            // T relative to the shoulder; returns the elbow angle
  const d = Math.min(L1 + L2 - 0.004, Math.max(0.09, T.length())); _x.copy(T).normalize(); const a = (L1 * L1 + d * d - L2 * L2) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  _z.set(sd * bend[0], bend[1], bend[2]); _z.addScaledVector(_x, -_z.dot(_x)).normalize(); _a.copy(_x).multiplyScalar(a).addScaledVector(_z, h);   // the elbow
  _d.copy(_x).multiplyScalar(d).sub(_a); _y.copy(_a).normalize(); const e = Math.acos(K.clamp(_y.dot(_d) / _d.length(), -1, 1)); _d.addScaledVector(_y, -_d.dot(_y)).normalize(); _y.negate();
  _x.crossVectors(_y, _d); q.setFromRotationMatrix(_M.makeBasis(_x, _y, _d)); return e;
}
const weight = (t, a, b) => K.sm(Math.min(K.clamp((t - a) / 0.34), K.clamp((b - t) / 0.34)));
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();

// a = the actor of the view, A = its record in the scene (gesture times); S2 = {seat: height of the seat in m or null, camYaw, surface: {y, z} for typing,
// ride: {yaw, wheel} = the seat of a car, bed: where it lies (layDown)}
export function posePerson(F, a, A, v, S2) {
  const { pose: p, ks } = a, t = v.t, sit = a.sit, floor = a.seatH < 30, run = a.run * a.walking, yawTurn = K.lerp(0.62, 0.42, a.walking);
  const lie = smooth(0, 1, a.lie || 0), s = ks * (1 - 0.07 * lie); F.root.scale.setScalar(s); F.root.position.set(S2.x ?? (a.x - 540) / 300, 0, S2.z);
  const ride = S2.ride, face = ride ? 1 : a.flip;   // on the seat of a car the body looks ahead, only the head turns
  F.root.rotation.set(0, ride ? ride.yaw : face * (Math.PI / 2 - yawTurn) + S2.camYaw * 0.35, 0);
  const low = sit > 0.01 ? 0 : K.clamp((p.drop || 0) / 62);
  // legs: the thigh and knee angles of the pose; the hips are as high as the longer leg allows, so the feet stay on the ground
  let brace = 0, gw = 0; const G = (A?.gest || []).map(([g0, g1, n]) => [n, weight(t, g0, g1)]).filter((g) => g[1] > 0 && HANDS[g[0]]); for (const [n, w] of G) { if (!HANDS[n].soft) gw = Math.max(gw, w); brace += (HANDS[n].brace || 0) * w; }
  const lx = floor ? sit : 0, L = [[p.tNear, p.kNear], [p.tFar, p.kFar]]; brace *= (1 - sit) * (1 - lie); const hug = G.some(([n]) => n === 'hug'); if (low) [[1.5, 1.6], [0.2, 1.77]].forEach((q, i) => { const l = L[hug || a.knelt ? 1 - i : i]; l[0] = K.lerp(l[0], q[0], low); l[1] = K.lerp(l[1], q[1], low); });   // on one knee (with a child in the arms, on the knee nearer to the viewer)
  if (hug) F.root.rotation.y += a.flip * 0.5 * gw;   // breast to breast
  if (brace) { L[0][0] = K.lerp(L[0][0], brace > 0 ? -0.38 : 0.4, Math.abs(brace)); L[1][0] = K.lerp(L[1][0], brace > 0 ? 0.42 : -0.25, Math.abs(brace)); L[1][1] = K.lerp(L[1][1], brace > 0 ? 0.4 : 0.1, Math.abs(brace)); }
  const ext = Math.max(...L.map(([th, kn]) => TH * Math.cos(th) + SN * Math.cos(th - kn))) + 0.045, seatY = floor ? 0.115 : (S2.seat ?? 0.32) / s + 0.085;
  const hipY = K.lerp(ext + (p.bob || 0) * U1 * (a.walking > 0.5 ? 0.35 * run : 0.5), seatY, sit), nearR = (face + 1) / 2;
  F.legs.forEach((g, i) => {
    const near = i === 0 ? nearR : 1 - nearR, th = K.lerp(L[1][0], L[0][0], near), kn = K.lerp(L[1][1], L[0][1], near), side = g.sd;
    g.s.position.set(side * 0.088, hipY, 0); g.s.rotation.set(-K.lerp(th, 1.42, lx), side * -0.5 * lx, side * (0.02 + 0.98 * lx), 'XZY'); g.e.rotation.x = K.lerp(kn, 2.45, lx); g.h.rotation.x = K.lerp((th - kn) * 0.85, 0.5, Math.max(lx, lie)) + 0.45 * lie;
  });
  // body: lean, a twist of the shoulders with the step and the talk, the head
  F.hips.position.y = hipY; const tw = 0.1 * Math.sin(a.phase) * a.walking + 0.07 * Math.sin(t * 3.1 + a.seed) * a.talk; F.hips.rotation.set(K.lerp(p.lean * 1.15, 0.17, lie), tw, 0.02 * Math.sin(t * 0.7 + a.seed), 'YXZ');
  let hy = 0; for (const [n, w] of G) if (n === 'shake_head') hy += Math.sin((t + a.seed) * 8) * 0.55 * w; else if (n === 'think') hy += 0.18 * w; else if (n === 'talk') hy += 0.1 * Math.sin(t * 2.3 + a.seed) * w;
  F.head.rotation.set(K.clamp(p.head * 1.05 + (p.nod || 0) * 1.15, -0.4, 0.62), hy * (1 - 0.5 * lie) + lie * (S2.bed ? S2.bed.hd * 0.6 : 0) + (ride && a.flip < 0.99 ? K.lerp(0.12, -1.35, (1 - a.flip) / 2) : 0.12 * a.flip * (1 - a.walking)), 0.35 * p.head * (hy ? 0 : 0.2)); F.head.position.set(0, HEAD - (p.shrug > 0 ? 0.02 * p.shrug : 0), 0.012 + 0.02 * Math.max(0, p.head));
  // arms
  const held = a.held[0], hk = held?.kind, two = held && TWO.has(hk); let hw = 0;
  if (held) { const H = v.S.props?.[held.id]?.holder || [], i = H.reduce((m, h, j) => (h[0] <= t ? j : m), 0); hw = i <= 0 ? 1 : K.sm(K.clamp((t - H[i][0]) / 0.35)); hw *= 1 - gw; }
  const shy = (p.shrug || 0) > 0 ? 0.045 * p.shrug : 0.018 * (p.shrug || 0);
  F.arms.forEach((g, i) => {
    const near = (i === 0 ? nearR : 1 - nearR) > 0.5, sd = g.sd, key = near ? 'n' : 'f'; g.s.position.set(sd * SX, SH + shy, 0);
    const pit = near ? p.aNear : p.aFar, elb = near ? p.eNear : p.eFar; const wide = F.L.shawl ? 0.13 : F.L.bisht ? 0.04 : 0, walkOut = 0.13 + 0.03 * a.walking + wide; armFK(qa, sd, G.length ? K.lerp(pit, 0.08, gw * (1 - a.walking)) : pit, walkOut, 0.35); let e = G.length ? K.lerp(elb, 0.18, gw * (1 - a.walking)) : elb, wr = 0, fin = 0;
    const apply = (h, w, osc, live) => {
      if (!h || w <= 0) return; let e2;
      if (Array.isArray(h)) { let [pp, oo, tt, ee] = h; if (osc) { const o = Math.sin((t + a.seed) * osc[2]) * osc[1]; if (osc[0] === 'out') oo += o; if (osc[0] === 'pitch') pp += o; if (osc[0] === 'elbow') ee += o; }
        if (live === 1) { const q = t + a.seed + (near ? 0 : 1.7); ee += 0.38 * Math.sin(q * 5.2) * (0.6 + 0.4 * Math.sin(q * 1.7)); pp += 0.14 * Math.sin(q * 3.4); oo += 0.12 * Math.sin(q * 2.6); }
        armFK(qb, sd, pp, oo + wide * (pp < 0.8 ? 1 : 0), tt); e2 = ee; }
      else { if (h.head) { F.head.updateMatrix(); _b.set(sd * h.head[0], h.head[1], h.head[2]).multiplyScalar(F.L.kid ? 1.17 : 1).applyMatrix4(F.head.matrix); } else _b.set(sd * (SX + h.to[0]), h.to[1], h.to[2]);
        if (live === 3) { const q = smooth(0.2, 0.8, 0.5 + 0.5 * Math.sin((t + a.seed) * 2.4)); _b.y = K.lerp(_b.y, 0.2, q); _b.z = K.lerp(_b.z, 0.34, q); }
        if (live === 2 || live === 4) { if (S2.surface && sit > 0.5) { _b.y = (S2.surface.y / s - hipY) + 0.05; _b.z = K.clamp((Math.abs(S2.surface.x - a.x) / 300 - 0.18) / s * 1.15, 0.34, 0.5); } if (live === 2) _b.y += 0.016 * Math.max(0, Math.sin(t * 17 + (near ? 0 : 2.4))); else if (near) { _b.x += sd * 0.035 * Math.sin(t * 1.3); _b.z += 0.012 * Math.sin(t * 11); } }
        if (osc?.[0] === 'clap') _b.x -= sd * (0.055 + osc[1] * Math.sin(t * osc[2]) * 0.8 - 0.05);
        _b.x -= sd * SX; _b.y -= SH + shy; e2 = armIK(qb, sd, _b, h.bend); }
      qa.slerp(qb, w); e = K.lerp(e, e2, w); wr = K.lerp(wr, h.wr || 0, w);
    };
    if (lie > 0) apply(LYING[key], lie); else if (S2.ride?.wheel) apply(HANDS.drive[key], 1);
    if (hw > 0) { if (two) apply(R([-0.04, 0.17, 0.3]), hw); else if (near && LOWH.has(hk)) apply(hk === 'balloon' ? [0.5, 0.12, 0.2, 1.3] : [0.06 + 0.4 * (pit - 0.08) * a.walking, 0.16, 0.2, 0.12], hw); else if (near) apply([0.42, 0.06, 0.32, 1.42], hw); }
    for (const [n, w] of G) { const H = HANDS[n], h = H[key]; if (h) { apply(h, w, H.osc, H.live); if (H.wr) wr = K.lerp(wr, H.wr, w); if (H.finger && near) fin = w; } }
    if (F.cane && !near && !(G.some(([n, w]) => HANDS[n].f && w > 0.05)) && !(two && hw > 0)) { const cz = 0.2 + 0.1 * Math.sin(a.phase) * a.walking, cy = K.lerp(0.83, 0.62, sit) ; _a.set(sd * 0.27, cy, cz + 0.12 * sit); F.hips.updateMatrix(); _b.copy(_a).applyMatrix4(_M.copy(F.hips.matrix).invert()); _b.x -= sd * SX; _b.y -= SH + shy; e = armIK(qa, sd, _b, [0.6, -1, -0.8]); }
    g.s.quaternion.copy(qa); g.e.rotation.x = -e; g.h.rotation.x = wr; g.f.visible = fin > 0.3;
    if (near) { F.near = g; F.hw = hw; } else F.far = g;
  });
  if (F.cane) { F.cane.visible = !(two && hw > 0.5) && lie < 0.3; const sd = F.far.sd, cz = 0.2 + 0.1 * Math.sin(a.phase) * a.walking, cy = K.lerp(0.83, 0.62, sit); F.cane.position.set(sd * 0.27, 0, cz + 0.12 * sit); F.cane.scale.set(1, cy / 0.83, 1); F.cane.rotation.x = 0.06; }
  if (F.tail) { F.tail.scale.set(1 + 0.12 * sit, K.lerp(1, floor ? 0.16 : 0.48, sit), 1 + 0.42 * a.walking + 0.3 * sit); F.tail.rotation.x = -p.lean * 1.15; }
  if (F.skirt) shapeSkirt(F, hipY, sit, floor, a);
  F.shadow.scale.set(K.lerp(0.95, 1.2, lx), 1, K.lerp(0.75, 1.15, sit)); F.shadow.position.z = 0.2 * sit;
  F.twoHands = a.two || (two && hw > 0.5); if (lie > 0 && S2.bed) layDown(F, a, S2.bed, lie, s, hipY, v);
}

// lying on the back: the figure turns round its hips and they move onto the bed. B = {x, y (mattress), z, yaw, hd: the side of the pillow
// (-1 left), head: its distance from the middle of the bed, w: width of the blanket, col, fold}
const _P = new THREE.Vector3(), _B = new THREE.Vector3(), LQ = new THREE.Quaternion();
function layDown(F, a, B, u, s, hipY, v) {
  const c = Math.cos(B.yaw), n = Math.sin(B.yaw), off = B.hd * (B.head - 0.8 * s); _B.set(B.x + c * off, B.y + 0.12 * s, B.z - n * off);
  _M.makeBasis(_x.set(0, 0, B.hd), _y.set(B.hd, 0, 0), _z.set(0, 1, 0)); LQ.setFromEuler(_E.set(0, B.yaw, 0, 'XYZ')).multiply(_Q.setFromRotationMatrix(_M)).multiply(_Q.setFromEuler(_E.set(0, B.hd * 0.2, 0, 'XYZ')));
  _P.copy(F.root.position); _P.y += hipY * s; _P.lerp(_B, u); _P.y += 0.14 * Math.sin(u * Math.PI); F.root.quaternion.slerp(LQ, u); F.root.position.copy(_P).sub(_a.set(0, hipY * s, 0).applyQuaternion(F.root.quaternion)); F.shadow.visible = u < 0.3;
  const q = (F.quilts ??= {})[B.w + B.col] ??= quilt(B, F.root.parent), k = smooth(0.4, 1, a.lie); q.visible = k > 0.02 && a.alpha > 0.5; F.quilt = q; q.position.set(_B.x - B.hd * 1.02 * s * (1 - k) * c, B.y + 0.004, _B.z + B.hd * 1.02 * s * (1 - k) * n); q.rotation.y = B.yaw + (B.hd < 0 ? Math.PI : 0); q.scale.set(Math.max(0.02, s * k), (0.35 + 0.65 * k) * K.lerp(s, 1, 0.2) * (1 + 0.025 * Math.sin(v.tau * 1.9 + a.seed)), 1);
}
// the blanket: a cloth over a sleeper (+x = towards the head, 0 = the hips), turned over at the chest, hanging down at both sides
function quilt(B, parent) {
  const M = 40, N = 30, P = [], I = [], C = [], h = B.w / 2, c0 = new THREE.Color(B.col), c1 = new THREE.Color(B.fold), at = (x) => K.keyed([[-1.02, 0], [-0.97, 0.12], [-0.89, 0.285], [-0.77, 0.25], [-0.45, 0.26], [0, 0.295], [0.34, 0.3]], x);
  for (let i = 0; i <= M; i++) { const x = -1.02 + 1.36 * i / M, fold = x > 0.2, col = fold ? c1 : c0; for (let j = 0; j <= N; j++) { const w = (j / N - 0.5) * (B.w + 0.34), a = Math.abs(w), out = Math.max(0, a - h), g = Math.exp(-((w / K.lerp(0.28, 0.29, smooth(-0.4, 0.2, x))) ** 4)), y = at(x) * g + 0.012 + (fold ? 0.014 : 0) + 0.008 * Math.sin(x * 9 + w * 14) * (1 - g); P.push(x, y - out * 1.0 - 0.05 * smooth(0, 0.05, out), Math.sign(w) * (Math.min(a, h) + 0.055 * smooth(0, 0.06, out) + 0.012 * Math.sin(x * 21) * smooth(0, 0.1, out))); const f = 1 - 0.14 * smooth(0, 0.17, out); C.push(col.r * f, col.g * f, col.b * f); } }
  for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(P.filter((_, i) => i % 3 !== 1).map((q) => q * 0.6), 2)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, mats().d); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}

const pt = (F, i, u, out) => { const g = F.legs[i]; out.set(0, -Math.min(1, u * 2) * TH, 0); if (u > 0.5) { _a.set(0, -(u - 0.5) * 2 * SN * 0.93, 0).applyQuaternion(g.e.quaternion); out.add(_a); } return out.applyQuaternion(g.s.quaternion).add(g.s.position); };
const V = Array.from({ length: 8 }, () => new THREE.Vector3());
function shapeSkirt(F, hipY, sit, floor, a) {
  const pos = F.skirt.geometry.attributes.position, fem = F.L.female, [pr, pl, c, s, tan, d, w, q] = V, fl = floor ? sit : 0; let n = 0;
  const mid = (u, o) => { if (u < 0) { o.set(0, -u, 0).applyQuaternion(F.hips.quaternion); o.y += hipY; return o; } pt(F, 0, u, pr); pt(F, 1, u, pl); return o.addVectors(pr, pl).multiplyScalar(0.5); };
  for (let i = 0; i < RN; i++) {
    const u0 = i / (RN - 1), u = K.lerp(-0.13, fem ? 1 : 0.97, u0); c.set(0, 0, 0); for (const du of [-0.09, 0, 0.09]) c.add(mid(Math.max(-0.13, Math.min(1, u + du)), q)); c.multiplyScalar(1 / 3);
    mid(Math.max(-0.13, u - 0.12), tan); mid(Math.min(1, u + 0.12), q); tan.subVectors(q, tan).normalize(); d.set(0, tan.z, -tan.y).normalize();               // d = front of the cloth
    if (u >= 0) { pt(F, 0, u, pr); pt(F, 1, u, pl); s.subVectors(pr, pl).multiplyScalar(0.5); } else s.set(-0.088, 0, 0);
    const ra = (fem ? K.lerp(0.182, 0.2, u0) : K.lerp(0.186, 0.142, u0)) - 0.05 * (1 - u0) * 0 , rb = fem ? K.lerp(0.14, 0.205, u0) : K.lerp(0.142, 0.165, u0), sep = s.dot(d), up = s.dot(tan);
    const A1 = (u < 0.02 ? ra : Math.max(ra, ra * 0.72 + Math.abs(s.x))) * (1 - 0.3 * (a.lie || 0)), B1 = rb * (1 - 0.12 * sit) * (1 - 0.7 * (a.lie || 0)) + Math.abs(sep) * 0.92;
    for (let j = 0; j <= RM; j++) {
      const th = j / RM * Math.PI * 2, sn = Math.sin(th), cs = Math.cos(th), f = 1 + 0.035 * u0 * Math.sin(th * 7 + a.seed + 0.6 * a.walking * Math.sin(a.phase + u0 * 3));
      w.copy(c); w.x += sn * A1 * f; w.addScaledVector(d, cs * B1 * f); if (sep) w.addScaledVector(tan, up * Math.sign(sep) * cs * 0.75);
      if (fl > 0) { const y = K.lerp(hipY + 0.12, 0.03, Math.pow(u0, 0.75)), aa = K.lerp(0.18, 0.45, Math.pow(u0, 0.7)), bb = K.lerp(0.14, 0.33, Math.pow(u0, 0.7)); w.lerp(q.set(sn * aa * f, y, cs * bb * f + 0.15 * u0), fl); }
      w.y = Math.max(0.02, w.y); pos.setXYZ(n++, w.x, w.y, w.z);
    }
  }
  pos.needsUpdate = true; const g = F.skirt.geometry; g.computeVertexNormals(); const nr = g.attributes.normal;   // close the seam
  for (let i = 0; i < RN; i++) { const a0 = i * (RM + 1), b0 = a0 + RM; _a.set(nr.getX(a0) + nr.getX(b0), nr.getY(a0) + nr.getY(b0), nr.getZ(a0) + nr.getZ(b0)).normalize(); nr.setXYZ(a0, _a.x, _a.y, _a.z); nr.setXYZ(b0, _a.x, _a.y, _a.z); }
}

// the place for a held thing, in world space: between the hands, or in the near hand; returns its position in `out`
export function heldPoint(F, out, low = 0) {
  F.root.updateMatrixWorld(true);
  if (F.twoHands) { F.near.h.getWorldPosition(out); F.far.h.getWorldPosition(_b); return out.add(_b).multiplyScalar(0.5); }
  _b.set(0, -0.035 - low, 0.03); return out.copy(_b).applyMatrix4(F.near.h.matrixWorld);
}
export const headPoint = (F, out) => { F.root.updateMatrixWorld(true); return F.head.getWorldPosition(out); };
