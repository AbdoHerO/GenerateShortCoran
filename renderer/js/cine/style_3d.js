// diorama_3d: the podcast world as a handmade miniature, filmed with a macro lens (docs/podcast_reels/CINEMATIC_ENGINE.md).
// This file: renderer, camera, light and moods, what stands where, post processing (soft contact shade, depth of field, grade).
// Helpers: style_3d_kit.js (clay, shapes), style_3d_people.js, style_3d_props.js, style_3d_sets.js, style_3d_wide.js (the sides of a wide film).
// draw() is a pure function of v. Units: 300 stage px = 1 m, one step of depth = 1.1 m back.
// LOOK: blue dusk #6F86C6 against one warm light #FF8A3D; plaster #CDB092; text #FFF4E2; one accent #FFB547.
import { THREE, K, PX, STEP, X, U, mats, make, sky, glow, setGlow, addMat, patchTex, shaftTex, blob, rbox, cyl, smooth, seeded } from './style_3d_kit.js';
import { makePerson, posePerson, heldPoint } from './style_3d_people.js';
import { PROP, HANG, WALL, HOLD, TOP, card } from './style_3d_props.js';
import { THINGS } from './style_3d_things.js';
import { SETS, seatFor } from './style_3d_sets.js';
import { PLACES } from './style_3d_places.js';
import { lightwell, WELL } from './style_3d_well.js';
import { TOYS } from './style_3d_toys.js';
import { dress } from './style_3d_wide.js';
import { idlePose, walkPose } from '../puppet.js';
import { VIEW, FX } from './core.js';

// the picture is drawn at 3/4 size: 810 x 1440 for the portrait frame, 1440 x 810 for a wide one. Both are windows on the same stage
// at the same scale: a person has the same size and the same place in both (x0, y0 = the window's corner, OC = the optical centre)
const WIDE = VIEW.wide, { x0: VX, y0: VY, w: VW, h: VH } = VIEW, GW = VW * 0.75, GH = VH * 0.75, OC = VH / 2 - (760 - VY), FAR = 200, NEAR = 0.12;
let rtP, R, scene, cam, SKY, hemi, key, fill, rim, pts, rtS, rtB, rtC, rtB2, rtC2, rtA, rtA2, post, quad, P = {}, gl, FPS, DATA, TALE;   // TALE: a film of the true stories (id e05r, e05w); the finished podcast reels keep every pixel
const C = (h) => new THREE.Color(h), V3 = () => new THREE.Vector3();

// ================================================================ moods: the hour of the day, outside and in a room
// key: colour, strength, azimuth (0 = from the viewer, + = from the right), elevation; lamp: how far the lamps are on
const MOOD = {
  day: { out: ['#FFF0D6', 3.3, -42, 46], sky: ['#BFD6F4', '#BFA283', 1.75], in: ['#FFEBCB', 2.5, -46, 40], isky: ['#D3DFF0', '#B08E70', 1.7], dome: ['#F4E7CF', '#BFDAE8', '#86B6DE', '#4E88C4'], sun: ['#FFF0CC', 0.9], pat: ['#FFEBC2', 1.0], rim: ['#FFF6E4', 0.45], lamp: 0.06, star: 0, moon: 0, exp: 0.9, sat: 1.06, lum: 1 },
  warm: { out: ['#FFC285', 3.2, -52, 28], sky: ['#D9C7C4', '#B07E56', 1.45], in: ['#FFCB98', 2.35, -48, 34], isky: ['#DCCBC6', '#84604E', 1.45], dome: ['#FFD39A', '#F6C693', '#B9B9BE', '#6C8CB4'], sun: ['#FFCB85', 1], pat: ['#FFB25E', 1.1], rim: ['#FFC98A', 0.65], lamp: 0.62, star: 0, moon: 0, exp: 0.94, sat: 1.0, lum: 0.85 },
  cold: { out: ['#C6D6EE', 1.9, -38, 42], sky: ['#93ABCF', '#5C6472', 1.6], in: ['#C6D6EE', 2.1, -46, 40], isky: ['#A0B4D2', '#626A78', 1.75], dome: ['#C9D2DA', '#AAB8C7', '#8093AA', '#566C88'], sun: ['#DDE8F4', 0.25], pat: ['#B9D0F2', 0.5], rim: ['#D4E4FA', 0.55], lamp: 0.12, star: 0, moon: 0, exp: 0.88, sat: 0.72, lum: 0.72 },
  night: { out: ['#A3B8F2', 2.0, 34, 42], sky: ['#5A70BC', '#453C58', 1.7], in: ['#FFAC5E', 1.55, 44, 34], isky: ['#4E63AE', '#2D2438', 1.15], dome: ['#4C4B80', '#2F3A70', '#1B2652', '#0D1534'], sun: ['#000000', 0], pat: ['#7E9CEB', 0.5], rim: ['#86A4F4', 0.8], lamp: 1, star: 1, moon: 1, exp: 1.0, sat: 1.08, lum: 0.14 },
  dim: { out: ['#B4B0CC', 1.2, -40, 40], sky: ['#6E79A6', '#473C46', 1.4], in: ['#E9A46C', 0.9, 44, 38], isky: ['#5E6892', '#38292C', 1.0], dome: ['#8A7480', '#5F5F80', '#3E4668', '#262C4A'], sun: ['#000000', 0], pat: ['#8E94B8', 0.22], rim: ['#A2AEE0', 0.45], lamp: 0.5, star: 0.15, moon: 0, exp: 0.9, sat: 0.9, lum: 0.26 },
  dusk: { out: ['#FFA665', 1.75, 62, 22], sky: ['#7D97E2', '#5C4C58', 1.8], in: ['#FFA560', 1.75, 48, 32], isky: ['#738CD6', '#4C3C44', 1.55], dome: ['#F9AF6E', '#D98583', '#66659E', '#2B3563'], sun: ['#FF9E58', 1], pat: ['#FF9552', 0.9], rim: ['#FFAE74', 0.75], lamp: 0.92, star: 0.25, moon: 0.0, exp: 0.98, sat: 1.02, lum: 0.42 },
  dawn: { out: ['#FFBE8C', 2.5, -62, 22], sky: ['#B3BFE8', '#97705E', 1.55], in: ['#FFCB9C', 2.1, -52, 30], isky: ['#B9C3E6', '#93705E', 1.45], dome: ['#FFDBA8', '#F7B7A2', '#A4A9D2', '#6480B4'], sun: ['#FFD29A', 1], pat: ['#FFC288', 1.05], rim: ['#FFD6AC', 0.7], lamp: 0.22, star: 0.08, moon: 0, exp: 0.95, sat: 1.06, lum: 0.72 },
  gray: { out: ['#DADDE2', 1.35, -30, 58], sky: ['#B4BAC4', '#7A7674', 1.75], in: ['#DCDFE4', 1.35, -40, 46], isky: ['#B2B8C2', '#7C7672', 1.65], dome: ['#CFD1D3', '#BBBFC5', '#9CA3AD', '#7C848F'], sun: ['#FFFFFF', 0.1], pat: ['#E2E6EC', 0.32], rim: ['#EDF0F4', 0.35], lamp: 0.1, star: 0, moon: 0, exp: 0.86, sat: 0.38, lum: 0.7 },
};
for (const m of Object.values(MOOD)) for (const k of ['out', 'in', 'sky', 'isky', 'dome', 'sun', 'pat', 'rim']) m[k] = m[k].map((x) => (typeof x === 'string' ? C(x) : x));
const M = { key: C('#fff'), sky: C('#fff'), gnd: C('#fff'), hor: C('#fff'), mid: C('#fff'), up: C('#fff'), zen: C('#fff'), sun: C('#fff'), pat: C('#fff'), rim: C('#fff') };
function mixMood(mood, room) {
  const N = ['ki', 'az', 'el', 'hi', 'si', 'pi', 'ri', 'lamp', 'star', 'moon', 'exp', 'sat', 'lum'], c = ['key', 'sky', 'gnd', 'hor', 'mid', 'up', 'zen', 'sun', 'pat', 'rim']; for (const n of N) M[n] = 0; for (const n of c) M[n].setRGB(0, 0, 0);
  let sum = 0; for (const n of Object.keys(MOOD)) sum += mood[n] || 0; if (sum < 1e-3) { mood = { day: 1 }; sum = 1; }
  const add = (a, b, w) => { a.r += b.r * w; a.g += b.g * w; a.b += b.b * w; };
  for (const [n, m] of Object.entries(MOOD)) { const w = (mood[n] || 0) / sum; if (!w) continue; const k = room ? m.in : m.out, h = room ? m.isky : m.sky;
    add(M.key, k[0], w); M.ki += k[1] * w; M.az += k[2] * w; M.el += k[3] * w; add(M.sky, h[0], w); add(M.gnd, h[1], w); M.hi += h[2] * w; add(M.hor, m.dome[0], w); add(M.mid, m.dome[1], w); add(M.up, m.dome[2], w); add(M.zen, m.dome[3], w);
    add(M.sun, m.sun[0], w * m.sun[1]); M.si += m.sun[1] * w; add(M.pat, m.pat[0], w); M.pi += m.pat[1] * w; add(M.rim, m.rim[0], w); M.ri += m.rim[1] * w; for (const q of ['lamp', 'star', 'moon', 'exp', 'sat', 'lum']) M[q] += m[q] * w; }
  return M;
}

// ================================================================ sets, people and props are built when a scene first needs them
const ALL = { ...SETS, ...PLACES, lightwell }, KINDS = { ...THINGS, ...TOYS, ...WELL, ...PROP }, sets = {}, people = new Map(), things = new Map(), extrasG = new THREE.Group(), stageG = new THREE.Group(), autoG = new Map();
// a scene in which someone lies in the bed of the place gets the place with its bed turned along the stage
const sleeps = (S) => (S._sleeps ??= Object.values(S.actors).some((A) => A.lie.some(([, q]) => q > 0.5)));
function getSet(set, S) {
  const turn = set === 'mountain' ? !!S?.variant?.dry : set === 'old_room' ? !!S?.variant?.plain : ['shop', 'market', 'shore', 'farm'].includes(set) ? !!S?.variant?.old : (set === 'bedroom' || set === 'hospital') && sleeps(S), name = turn ? set + '~' : set; if (sets[name]) return sets[name]; const W = sets[name] = (ALL[set] || SETS.void)(turn); if (WIDE) dress(set, W); W.name = set; W.g.visible = false; scene.add(W.g);
  for (const p of W.patch || []) { const z = (p.z ?? W.wallZ), t = 1.12, sh = -0.32, n = p.n || 1; W.beam ??= [];
    for (let i = 0; i < n; i++) { const cx = p.x + (i - (n - 1) / 2) * (p.gap || 0), y0 = p.y - p.h / 2, y1 = p.y + p.h / 2, w = p.w / 2, fx = (y) => cx + sh * y * t, fz = (y) => z + y * t;
      const q = (pts4, tex, a, ro) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts4.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2)); g.setIndex([0, 2, 1, 1, 2, 3]); const m = new THREE.Mesh(g, addMat('#fff', tex)); m.userData.a = a; m.renderOrder = ro; W.g.add(m); W.beam.push(m); };
      q([[fx(y0) - w, 0.047, fz(y0)], [fx(y0) + w, 0.047, fz(y0)], [fx(y1) - w, 0.047, fz(y1)], [fx(y1) + w, 0.047, fz(y1)]], patchTex(), 0.62, 2);
      q([[cx - w, y1, z + 0.12], [cx + w, y1, z + 0.12], [fx(y1) - w * 1.1, 0.05, fz(y1)], [fx(y1) + w * 1.1, 0.05, fz(y1)]], shaftTex(), 0.15, 4); q([[cx - w, y0 + p.h * 0.5, z + 0.12], [cx + w, y0 + p.h * 0.5, z + 0.12], [fx(p.y) - w * 1.1, 0.05, fz(p.y)], [fx(p.y) + w * 1.1, 0.05, fz(p.y)]], shaftTex(), 0.13, 4); } }
  return W;
}
const cnt = {}; const slot = (kind) => `${kind}#${(cnt[kind] = (cnt[kind] || 0) + 1)}`;
function person(kind, look) { const k = slot(kind + look); let F = people.get(k); if (!F) { people.set(k, F = makePerson(kind, look)); stageG.add(F.root); } F.root.visible = true; return F; }
function thing(kind, look = '') {
  const k = slot(kind + look); let T = things.get(k); if (!T) { T = (KINDS[kind] || (() => card(kind)))(look); T.root = new THREE.Group(); T.root.add(T.g); stageG.add(T.root); T.set?.(0.8, { t: 1, tau: 1, p: { x: 540, y: 0, dir: 1 }, S: { t0: 0, props: {} }, M }); T.root.updateMatrixWorld(true);
    const b = new THREE.Box3(), q = new THREE.Box3(); T.g.traverse((o) => { if (o.isMesh && !(o.material.blending === THREE.AdditiveBlending)) b.union(q.setFromObject(o)); }); T.w = Math.min(2.6, b.max.x - b.min.x); T.d = Math.min(1.4, b.max.z - b.min.z); T.h = b.max.y; T.shadow = blob(T.root, T.w * 1.45 + 0.1, T.d * 1.5 + 0.12, 0.42);
    T.thr = make((q2) => { for (const s of [-1, 1]) q2.add(cyl(0.0045, 0.0045, 6, 5), '#E8DCC4', s * Math.max(0.02, T.w * 0.22), 3, -0.02, { m: 'n', j: 0 }); }, T.root); things.set(k, T); }
  T.root.visible = true; return T;
}
const auto = (key, fn) => { const k = slot('auto' + key); let g = autoG.get(k); if (!g) { g = make(fn); g.userData.shadow = blob(g, 1.2, 1.0, 0.45); stageG.add(g); autoG.set(k, g); } g.visible = true; return g; };

// ================================================================ camera: the point (cam.x, cam.y) sits at (540, 760); its distance follows the zoom
const T0 = V3(), EL = [[-1, -3], [0, 8], [1, 27], [2, 52]];
const zOf = (W, d, pad = 0.1) => { const z = -(d || 0) * STEP; return W.room || W.clamp ? Math.max(z, W.wallZ + pad) : z; };
function setCamera(v, W) {
  const c = v.cam, ln = W.lens?.(c.z), z = Math.max(0.3, c.z) * (ln ? ln[0] : 1), D = 6.9 / z ** 0.72, f = 300 * z * D, p = K.clamp(c.pitch, -1, 2); let el = 8; for (let i = 0; i < 3; i++) if (p >= EL[i][0]) el = K.lerp(EL[i][1], EL[i + 1][1], p - EL[i][0]); if (p > -0.5 && p < 0.5) el *= K.lerp(1, 0.6, smooth(1.3, 2.4, z));
  const yaw = K.clamp(c.side, -1.6, 1.6) * 0.29; el *= Math.PI / 180; const rw = W.row?.(c.depth); T0.set(X(c.x), c.y * PX + (ln ? ln[1] : 0) + (rw ? rw.y : 0), rw ? rw.z : zOf(W, c.depth)); cam.position.set(T0.x + D * Math.sin(yaw) * Math.cos(el), Math.max(0.2, T0.y + D * Math.sin(el)), T0.z + D * Math.cos(yaw) * Math.cos(el));
  cam.fov = 2 * Math.atan(VH / 2 / f) * 180 / Math.PI; cam.aspect = VW / VH; cam.setViewOffset(VW, VH, 0, OC, VW, VH); cam.lookAt(T0); cam.updateMatrixWorld(true); cam.userData = { yaw, f, D, el }; return cam;
}
const _p = V3(), _q = V3(), _w = V3();
function toScreen(x, y, z) { _p.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); const d = -_p.z; _p.applyMatrix4(cam.projectionMatrix); return { x: VX + (_p.x + 1) * VW / 2, y: VY + (1 - _p.y) * VH / 2, d, k: cam.userData.f / Math.max(0.05, d) / 300 }; }

// ================================================================ frame
const deg = Math.PI / 180, SEATTOP = { chair: 0.345, bench: 0.325, wheelchair: 0.4 }, BIGY = 90;
const builtIn = (W, x) => W.seats?.find((q) => Math.abs(q.x - x) < 80);   // the place has its own seat there
function sits(S) { return (S._sits ??= Object.values(S.actors).flatMap((A) => A.sit.filter(([, s]) => s > 0.5).map(([t]) => ({ id: A.id, x: K.keyed(A.x, t), dir: A.dir.reduce((d, [tk, q]) => (tk <= t + 0.01 ? q : d), A.dir[0][1]), h: A.seatH, depth: A.depth, ks: A.ks })))); }
const BASEW = { table: 170, desk: 250, pedestal: 110, bed: 330, bench: 230, stairs: 230, chair: 55, tv: 170, crate: 110, stretcher: 330 }, bases = (S) => (S._bases ??= Object.values(S.props).filter((p) => BASEW[p.kind]));
// where someone who lies down in this scene lies: on the bed or stretcher of the storyboard, on the bed of the place, or on a mattress
const BEDS = { bed: { y: 0.4, head: 0.74, w: 0.98, yaw: -0.2, col: '#5F87A8', fold: '#F1E6D0' }, stretcher: { y: 0.66, head: 0.74, w: 0.62, yaw: -0.12, col: '#7FA9A4', fold: '#FBF8F0' } };
function bedOf(S, W, A, v) {
  const L = A.lie.filter(([, q]) => q > 0.5); if (!L.length) return null; const t = L.reduce((m, [q]) => (q - 1 <= v.t ? q : m), L[0][0]), x = K.keyed(A.x, t), n = Object.values(S.props).filter((p) => BEDS[p.kind] && Math.abs(K.keyed(p.x, t) - x) < 300).sort((a, b) => Math.abs(K.keyed(a.x, t) - x) - Math.abs(K.keyed(b.x, t) - x))[0], p = n && v.byId[n.id];
  if (p) { const B = BEDS[p.kind]; return { ...B, hd: -1, x: X(p.x), y: (B.y + p.y * PX) * p.s, z: zOf(W, p.depth, 0.34), head: B.head * p.s, yaw: B.yaw * p.dir + cam.userData.yaw * 0.25 }; }
  if (W.beds && Math.abs(W.beds.x - X(x)) < 1.4) return { yaw: 0, ...W.beds }; const low = A.seatH < 30; return { own: low ? 'mat' : 'cot', x: X(x), y: low ? 0.13 : 0.36, z: zOf(W, A.depth, 0.5), yaw: 0, hd: -(A.dir.reduce((d, [tk, q]) => (tk <= t + 0.01 ? q : d), A.dir[0][1])), head: 0.72, w: 0.8, col: '#7A5478', fold: '#F1E6D0' };
}
// in the lane of old_town the roofs reach to the edge of the picture: there the stars of a beat are those of the sky itself, not dots before the houses
const inSky = (v) => TALE && v.set === 'old_town', starry = (S, v) => (inSky(v) ? Math.max(0, ...S.ui.fx.filter((f) => f.kind === 'stars').map((f) => K.env(v.t, f.t0, f.t1, 0.5, 0.6))) : 0);
// the props whose state the storyboard says
const given = (S) => (S._given ??= new Set([...(DATA.scenes[S.i].props || []).filter((p) => p.state !== undefined).map((p) => p.id), ...(S.beats || []).filter((b) => b.do === 'prop').map((b) => b.id)]));
// a prop as the storyboard wrote it: its "look", "count"
const spec = (S, id) => (S._spec ??= new Map((DATA.scenes[S.i].props || []).map((p) => [p.id, p]))).get(id) || {};
// who was on his knees before a hug stays there while the two come together (the timeline moves both, which would make him get up and walk)
function kneeling(S, a, v) {
  const A = S.actors[a.id], H = (A._knelt ??= TALE ? A.gest.filter(([g0, , n]) => n === 'hug' && K.keyed(A.low, g0 - 0.32) > 0.98) : []); if (!H.length) return a;
  return H.some(([g0, g1]) => v.t > g0 - 0.31 && v.t < g1 - 0.1) ? { ...a, knelt: 1, walking: 0, run: 0, pose: { ...a.pose, drop: 62, lean: a.pose.lean + 0.1 * a.walking } } : { ...a, knelt: 1 };   // knelt: on the knee nearer to the viewer from the start
}
// things put down at a height with nothing under them get a small table or a wooden block
function supports(S) {
  if (S._sup) return S._sup; const out = [];
  for (const p of Object.values(S.props)) { if (p.y.some(([, y]) => y !== p.y[0][1]) || p.kind === 'rope' || p.kind === 'fly' || p.kind === 'balloon' || p.kind === 'bars' || p.kind === 'plane') continue; const y = p.y[0][1], x = p.x[0][1]; if (y < 18 || y > 380 || p.x.some(([, q]) => Math.abs(q - x) > 60)) continue; if (['sun', 'moon', 'cloud', 'heart'].includes(p.kind) || (HANG.has(p.kind) && y > BIGY)) continue;
    if (bases(S).some((b) => b !== S.props[p.id] && Math.abs(b.x[0][1] - x) < BASEW[b.kind] * b.s && Math.abs(b.depth - p.depth) < 0.8)) continue; const m = out.find((o) => Math.abs(o.x - x) < 170 && o.y === y && o.depth === p.depth); if (m) { m.x0 = Math.min(m.x0, x); m.x1 = Math.max(m.x1, x); m.x = (m.x0 + m.x1) / 2; } else out.push({ x, x0: x, x1: x, y, depth: p.depth, kind: p.kind, s: p.s, id: p.id }); }
  return (S._sup = out);
}
const EXTRA = { street: [-2.2, 1], market: [-3.5, 1], garden: [-3.3, 1], shore: [-1.45, 0.8], mosque_out: [-4.3, 1], road: [-6.5, 0.8], desert: [-6, 0.7], rooftop: null, farm: [-8.3, 0.25], old_town: [-2.15, 0.2], hall: [-2.85, 0.12], river: [-0.62, 0.12] };
if (WIDE) Object.assign(EXTRA, { street: [-2.1, 0.3], market: [-3.35, 0.4], shore: [-1.15, 0.18], mosque_out: [-4.25, 0.25] });   // their way is seen from end to end: it keeps clear of the shops, the boat and the steps

function draw(g, S, v) {
  const W = getSet(v.set, S), room = !!W.room; mixMood(v.t > S.t1 - 1e-4 ? { [S.ui.moods.length ? S.ui.moods[S.ui.moods.length - 1].to : S.mood || 'day']: 1 } : v.mood, room || W.stage); const L = K.clamp(v.light, 0, 1.3), amb = 0.28 + 0.72 * L, lamp = M.lamp * L; setCamera(v, W); W.live?.(v); const cd = cam.userData;
  for (const k in cnt) cnt[k] = 0; for (const s of Object.values(sets)) s.g.visible = s === W; for (const f of people.values()) { f.root.visible = false; if (f.quilt) f.quilt.visible = false; } for (const t of things.values()) t.root.visible = false; for (const a of autoG.values()) a.visible = false;

  // light: one key with shadows, sky and ground, a soft fill, a cool or warm edge from behind, up to three lamps (in a wide film one more at each side)
  if (W.stage) { M.ki = M.ki * 0.75 + 1.15; M.az = K.lerp(M.az, -38, 0.75); M.el = 50; M.hi = M.hi * 0.8 + 0.25; }
  if (W.row) { M.az *= 0.5; M.el = K.lerp(M.el, 64, 0.8); }   // into the light shaft it falls from above
  const th = M.az * deg, el = M.el * deg; key.color.copy(M.key); key.intensity = M.ki * L; key.target.position.set(T0.x * 0.55, 0.7, room ? -0.9 : -1.2); key.position.set(Math.sin(th) * Math.cos(el), Math.sin(el), Math.cos(th) * Math.cos(el)).multiplyScalar(13).add(key.target.position);
  const sr = room ? (WIDE ? 6.5 : 4.8) : WIDE ? 8.6 : 5.2, st = WIDE ? (room ? 5.5 : 6) : sr; if (key.shadow.camera.right !== sr) { Object.assign(key.shadow.camera, { left: -sr, right: sr, top: st, bottom: -st }); key.shadow.camera.updateProjectionMatrix(); }
  hemi.color.copy(M.sky); hemi.groundColor.copy(M.gnd); hemi.intensity = M.hi * amb; fill.color.copy(M.sky).lerp(M.key, 0.25); fill.intensity = (room ? 0.7 : 0.55) * amb; fill.position.set(-Math.sin(th) * 4, 2.2, 6);
  rim.color.copy(M.rim); rim.intensity = M.ri * 1.5 * (0.4 + 0.6 * L); rim.position.set(-Math.sin(th) * 5, 4.5, -6); U.rim.value.copy(M.rim).multiplyScalar(0.55 * M.ri * amb);
  const src = W.lamps.slice(0, 2).map((q) => [q.x, q.y, q.z, 5.2 * q.k * lamp * (WIDE ? smooth(0.06, 0.3, lamp) : 1)]); if (WIDE) for (const q of W.side) src.push([q.x, q.y, q.z, 4.2 * q.k * smooth(0.12, 0.6, lamp)]);
  mats().l.color.setRGB(0.2 + 0.12 * M.lum, 0.24 + 0.14 * M.lum, 0.32 + 0.16 * M.lum).lerp(C1.setRGB(1.75, 1.5, 1.2), smooth(0, 0.9, lamp)); mats().w.color.setScalar(0.45 + 0.75 * L);
  const fl = K.flicker(v.tau, 7); W.lamps.forEach((q, i) => { if (q.g) setGlow(q.g, 0.62 * lamp * (0.96 + 0.04 * fl)); }); W.small.forEach((q) => { if (q.userData.win) q.material.color.copy(M.pat); setGlow(q, q.userData.win ? 0.7 * M.pi * L : q.userData.always ? L : 0.75 * lamp); });
  for (const q of W.winGlow || []) { q.material.color.copy(M.pat); setGlow(q, 0.42 * M.pi * L); } W.beam?.forEach((m) => { m.material.color.copy(M.pat); m.material.opacity = m.userData.a * M.pi * L; }); if (W.cone) { W.cone.material.color.copy(M.key); W.cone.material.opacity = 0.2 * L; W.cone.position.x = 0; }
  if (W.ceil) W.ceil.visible = cam.position.y < W.ceilY;

  // sky and air
  const su = SKY.material.uniforms, dk = W.stage ? 0.0 : 1; su.hor.value.copy(M.hor); su.mid.value.copy(M.mid); su.up.value.copy(M.up); su.zen.value.copy(M.zen); su.sunC.value.copy(M.sun); su.star.value = M.star * (1 + 0.9 * starry(S, v)); su.moon.value = M.moon; su.k.value = 0.35 + 0.65 * L; su.sunDir.value.set(M.az < 0 ? -0.16 : 0.17, Math.sin(Math.max(6, M.el - 14) * deg), -1).normalize();
  if (W.stage) { for (const n of ['hor', 'mid', 'up', 'zen']) su[n].value.set('#1d1830').lerp(M.zen, 0.12).multiplyScalar(0.6); su.sunC.value.setRGB(0, 0, 0); su.star.value = su.moon.value = 0; }
  scene.fog.color.copy(W.stage ? su.hor.value : M.hor).lerp(M.mid, 0.35 * dk).multiplyScalar(su.k.value); scene.fog.near = W.stage ? 6.2 : room ? 14 : 9; scene.fog.far = W.stage ? 17 : room ? 60 : W.name === 'shore' || W.name === 'mountain' ? 60 : 44; SKY.position.copy(cam.position);
  W.update?.(v, M);

  // people
  const fig = {}, seats = sits(S), byX = (p) => seats.find((s) => Math.abs(s.x - p.x) < 150 && Math.abs(s.depth - p.depth) < 0.9);
  for (const a of v.actors) {
    const bed = bedOf(S, W, S.actors[a.id], v), F = person(a.kind, a.look), near = v.props.find((p) => !p.holder && SEATTOP[p.kind] && Math.abs(p.x - a.x) < 150), top = near ? SEATTOP[near.kind] * near.s + near.y * PX : a.seatH < 30 ? null : (builtIn(W, a.x)?.top ?? 0.33);
    const work = v.props.find((p) => !p.holder && ['laptop', 'desk', 'table', 'book', 'phone'].includes(p.kind) && (p.x - a.x) * a.dir > 30 && Math.abs(p.x - a.x) < 270 && (p.kind === 'desk' || p.kind === 'table' || p.y > 60)), bs = a.sit > 0 && !near && builtIn(W, a.x), row = W.row?.(a.depth), z = row ? row.z : K.lerp(zOf(W, a.depth, 0.5) + (near ? 0.02 : 0), bs ? bs.z : 0, bs ? smooth(0, 1, a.sit) : 0);
    const eg = bed && !near && Math.abs(X(a.x) - bed.x) < 1.4 ? Math.max(a.sit, smooth(0, 0.3, a.lie)) : 0;   // who gets up from the bed sits on its edge
    const tiny = a.gesture === 'hug' && a.ks < 0.8 && v.actors.some((b) => b.gesture === 'hug' && b.ks > 0.8 && Math.abs(b.x - a.x) < 130) ? K.clamp((a.pose.aNear - 0.5) / 0.8) : 0;   // a child in the arms of a grown-up stays in sight
    posePerson(F, kneeling(S, a, v), S.actors[a.id], v, { x: (eg ? K.lerp(X(a.x), bed.x + 0.12, eg) : X(a.x)) - 0.13 * a.flip * tiny, seat: eg ? bed.y - 0.03 : top, z: eg ? K.lerp(z, bed.z + bed.w / 2 - 0.12, eg) : z + 0.1 * tiny, camYaw: cd.yaw, ride: bs && bs.yaw ? bs : null, bed, surface: work && work.kind !== 'book' && work.kind !== 'phone' ? { y: work.kind === 'laptop' ? work.y * PX + 0.02 : 0.5 + work.y * PX, x: work.x } : null }); fig[a.id] = F; if (W.bob) F.root.position.y += W.bob; if (row) F.root.position.y += row.y + 1.5 * (1 - a.ks);   // (behind a window a child stands on a stool)
   
    if (a.seatH < 30 && (W.name === 'majlis' || W.name === 'mosque_in')) F.root.position.y += (W.name === 'majlis' ? 0.08 : 0.0) * a.sit; fade(F, a.alpha);
  }
  for (const s of seats) { const has = Object.values(S.props).some((p) => SEATTOP[p.kind] && Math.abs(p.x[0][1] - s.x) < 150); const bd = bedOf(S, W, S.actors[s.id], v); if (has || builtIn(W, s.x) || (bd && Math.abs(X(s.x) - bd.x) < 1.4) || (s.h < 30 && W.name !== 'majlis' && !W.floorSeat)) continue; const kd = s.h < 30 ? 'floor' : v.set, fn = seatFor(kd) || seatFor('bedroom'); if (seats.find((q) => Math.abs(q.x - s.x) < 40) !== s) continue; const q = auto('seat' + kd, fn); q.position.set(X(s.x), 0.012 * (kd === 'floor' ? 1 : 0), zOf(W, s.depth, 0.5)); q.rotation.y = s.dir * (Math.PI / 2 - 0.62) + cd.yaw * 0.35; q.userData.shadow.scale.set(1.35, 1, 1.25); }

  for (const a of v.actors) { const B = a.alpha > 0.5 && bedOf(S, W, S.actors[a.id], v); if (!B || !B.own) continue; const q = auto(B.own, B.own === 'mat' ? (k) => { k.add(rbox(1.95, 0.12, 0.84, 0.05, 2), '#8E3040', 0, 0.06, 0); k.add(rbox(1.96, 0.03, 0.85, 0.012), '#DDA543', 0, 0.06, 0, { j: 0 }); k.add(rbox(0.36, 0.12, 0.6, 0.06, 2), '#F3EBDA', 0.76, 0.16, 0); }
    : (k) => { k.add(rbox(2.02, 0.12, 0.86, 0.03), '#8A5A3A', 0, 0.16, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) k.add(cyl(0.035, 0.028, 0.12, 8), '#5F3C28', x * 0.92, 0.06, z * 0.36); k.add(rbox(1.96, 0.16, 0.82, 0.06, 2), '#F3EBDA', 0, 0.28, 0); k.add(rbox(0.08, 0.62, 0.9, 0.035, 2), '#8A5A3A', 1.02, 0.35, 0); k.add(rbox(0.36, 0.14, 0.62, 0.065, 2), '#FBF6EA', 0.76, 0.41, 0, { rz: -0.2 }); }); q.position.set(B.x, 0, B.z); q.rotation.y = B.hd < 0 ? Math.PI : 0; q.userData.shadow.scale.set(2, 1, 1.05); }

  // props
  let lit = null; const place = (p, held) => {
    const sp = spec(S, p.id), T = thing(p.kind, TOYS[p.kind] ? sp.look : p.kind === 'shoes' ? sp.tone : undefined), ks = p.alpha < 1 ? p.alpha * (1 + 0.22 * Math.sin(p.alpha * Math.PI)) : 1; T.g.rotation.set(0, 0, 0); T.g.scale.setScalar(1); T.g.position.set(0, T.up || 0, 0); T.set?.(p.state, { t: v.t, tau: v.tau, p, S, M, held: !!held, spec: sp, given: given(S).has(p.id), sky: TALE && !room && !W.stage }); T.root.scale.setScalar(Math.max(0.001, p.s * ks)); T.root.rotation.set(0, 0, 0); T.shadow.visible = !held; T.thr.visible = false; let z = zOf(W, p.depth, 0.34);
    if (held) { const F = fig[p.holder], a = v.byId[p.holder], H = HOLD[p.kind] || [0.7, 0.15, 0, 0, 0.04]; heldPoint(F, _w); const yaw = F.root.rotation.y; T.root.scale.multiplyScalar(H[0] * (a.ks < 0.8 ? 0.8 : 1)); T.root.rotation.set(H[2] ? -H[2] * Math.cos(H[3]) : 0, yaw + H[3], 0, 'YXZ'); if (H[2]) T.root.rotation.x = H[3] === Math.PI ? H[2] : -H[2]; if (T.near && yaw > 0) T.root.scale.x *= -1;   // (near: its +x end, the head of a baby, on the side of the viewer)
      _q.set(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(H[4]); T.root.position.copy(_w).add(_q); T.root.position.y -= H[1] * T.root.scale.y / H[0]; if (T.lift) T.root.position.y += T.lift;
      const hs = S.props[p.id].holder, i = hs.reduce((m, h, j) => (h[0] <= v.t ? j : m), 0), pr = i > 0 ? fig[hs[i - 1][1]] : null, u = i > 0 ? K.sm(K.clamp((v.t - hs[i][0]) / 0.28)) : 1; if (pr && u < 1) { heldPoint(pr, _w); _w.y -= H[1] * p.s; T.root.position.lerpVectors(_w, _q.copy(T.root.position), u); }
    } else {
      let y = p.y * PX, wallM = room && z <= W.wallZ + 0.36 && WALL.has(p.kind); const s = byX(p); let yaw = (T.yaw ?? -0.2) * (T.side ? 1 : p.dir); if ((p.kind === 'chair' || p.kind === 'wheelchair') && s) yaw = s.dir * (Math.PI / 2 - 0.62) + cd.yaw * 0.35; else if (p.kind === 'chair') yaw = p.dir * (Math.PI / 2 - 0.75); if (p.kind === 'bench' || p.kind === 'table' || p.kind === 'desk') yaw = -0.08 * p.dir;
      if (p.kind === 'laptop' || p.kind === 'book_stand') { const u = v.actors.filter((a) => Math.abs(a.x - p.x) < 300 && Math.abs(a.depth - p.depth) < 0.9).sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0]; yaw = u ? (u.x < p.x ? -1.02 : 1.02) : -0.3 * p.dir; } if (T.side && p.dir < 0) yaw = Math.PI - yaw; if (HANG.has(p.kind)) yaw = -0.08 * p.dir; if (wallM) { yaw = 0; z = W.wallZ + 0.07; }
      if (T.abs) yaw = 0; if (T.wide) z += 0; const sw = !T.abs && W.swim?.(X(p.x), y, z, T.h * p.s, v.tau, X(p.x)); if (sw) y += sw[0]; T.root.position.set(X(p.x), y, z); if (sw) T.root.rotation.z = sw[1]; const far = TALE && p.kind === 'moon' && !room && !W.stage; T.root.rotation.y = yaw + (wallM || T.abs || T.wide ? 0 : cd.yaw * 0.25);
      const air = ['sun', 'moon', 'cloud', 'heart'].includes(p.kind), hang = !far && !wallM && HANG.has(p.kind) && (air || p.y > BIGY) && !(TALE && p.kind === 'window'); T.thr.visible = hang; if (hang) T.thr.position.y = (TOP[p.kind] ?? T.h) - 0.02; T.shadow.visible = !sw && !hang && !wallM && !T.abs && !T.wide && !far; T.shadow.material.opacity = T.shadow.userData.a * (0.6 + 0.4 * L) * (T.foot ?? 1); T.shadow.position.y = 0.012 / T.root.scale.y;
      if (far) { T.root.position.set((p.x - 540) / 2070, Math.tan(K.lerp(5.5, 12, K.clamp((p.y - 500) / 500)) * deg), -1).multiplyScalar(70).add(cam.position); T.root.scale.multiplyScalar(8); T.root.rotation.y = 0; }   // the moon out of doors stands in the sky behind the roofs
      const hs = S.props[p.id].holder, i = hs.reduce((m, h, j) => (h[0] <= v.t ? j : m), 0), pr = i > 0 ? fig[hs[i - 1][1]] : null, u = i > 0 ? K.clamp((v.t - hs[i][0]) / 0.3) : 1; if (pr && u < 1) { heldPoint(pr, _w); T.root.position.lerpVectors(_w, _q.set(X(p.x), y, z), u * u); T.shadow.visible = false; }
    }
    if (T.light && p.state > 0.04 && !lit) lit = [T.root.position.x + (T.ahead || 0) * p.s * (p.dir || 1), T.root.position.y + T.light * T.root.scale.y, T.root.position.z + (T.ahead ? 0.8 : 0.22), (held ? 1.0 : 3.3) * K.clamp(p.state) * (0.5 + 0.5 * L)];
  };
  for (const p of v.props) if (!p.holder || fig[p.holder]) place(p, p.holder);
  for (const o of supports(S)) { const p = v.byId[o.id]; if (!p || p.alpha < 0.02 || p.holder) continue; const w = Math.max(1, things.get(`${o.kind}#1`)?.w || 1), low = o.y < BIGY, q = low ? auto('block', (k) => { k.add(cyl(0.5, 0.52, 1, 34), '#A8794E', 0, 0.5, 0); k.add(cyl(0.505, 0.505, 0.08, 34), '#C4935F', 0, 0.95, 0); }) : auto('table', (k) => { k.add(rbox(1, 0.05, 0.62, 0.022, 2), '#C08D5C', 0, 0.975, 0); k.add(rbox(0.86, 0.07, 0.48, 0.012), '#9A6540', 0, 0.92, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) k.add(cyl(0.03, 0.022, 0.92, 8), '#9A6540', x * 0.42, 0.46, z * 0.22); });
    const h = o.y * PX; let xa = X(o.x0) - 0.5, xb = X(o.x1) + 0.5; if (!low) for (const s of seats) if (Math.abs(s.depth - o.depth) < 0.8) { if (X(s.x) < X(o.x0) && X(s.x) + 0.38 > xa) { xa = Math.min(X(s.x) + 0.38, X(o.x0) - 0.1); xb += 0.1; } if (X(s.x) > X(o.x1) && X(s.x) - 0.38 < xb) { xb = Math.max(X(s.x) - 0.38, X(o.x1) + 0.1); xa -= 0.1; } }
    q.position.set(low ? X(o.x) : (xa + xb) / 2, 0, zOf(W, o.depth, 0.4) - (low ? 0 : 0.04)); q.scale.set(low ? Math.min(2.4, w * 1.15) : (xb - xa) * 1.0, h, low ? Math.min(1.5, Math.max(0.7, w * 0.8)) : 1); q.rotation.y = -0.06; q.userData.shadow.position.y = 0.012 / h; }

  // people passing far behind; in a corridor (W.walk) two of them come and go along it. Nobody is seen while he is right behind
  // a head of the story: his headgear would seem to belong to it
  const pass = (F, x, z, a = 1) => { if (TALE) { const q = toScreen(x, 1.4, z); for (const b of v.actors) { const p = fig[b.id].root.position, e = toScreen(p.x, 1.4, p.z); a = Math.min(a, 1 - b.alpha * (1 - smooth(0.3, 0.62, Math.abs(q.x - e.x) / (e.k * 300)))); } } fade(F, a); if (a < 0.02) F.root.visible = false; };
  if (W.walk && v.extras) for (let i = 0; i < Math.min(2, v.extras); i++) { const { x, z0, z1 } = W.walk, d = i ? -1 : 1, u = (((seeded(i, 53) + d * 0.5 * v.tau / (z1 - z0)) % 1) + 1) % 1, z = K.lerp(z0, z1, u), ph = z * 300 / 34 * d, F = person(['woman', 'man'][i], 2 + i); posePerson(F, { x: 540 + (x + d * 0.4) * 300, flip: 1, dir: 1, ks: 1, walking: 1, run: 0, sit: 0, seatH: 60, seed: i, phase: ph, talk: 0, held: [], pose: walkPose(idlePose(v.tau, i), ph, 1, 0) }, null, v, { z, camYaw: 0 }); F.root.rotation.y = d > 0 ? 0 : Math.PI; pass(F, x + d * 0.4, z, smooth(0, 0.07, u) * smooth(1, 0.93, u)); }
  const ex = EXTRA[v.set]; if (ex && v.extras) for (let i = 0; i < Math.min(4, v.extras); i++) { const d = i % 2 ? 1 : -1, sp = 0.42 + 0.14 * seeded(i, 51), span = WIDE ? 11.6 - 2 * ex[0] : 9, x = ((((seeded(i, 52) * span + d * sp * v.tau) % span) + span) % span) - span / 2, F = person(['man', 'man', 'woman', 'elder'][i], (i * 2 + 2) % 4 + 1), ph = x * 300 / 34; posePerson(F, { x: 540 + x * 300, flip: d, dir: d, ks: 1, walking: 1, run: 0, sit: 0, seatH: 60, seed: i, phase: ph * d, talk: 0, held: [], pose: walkPose(idlePose(v.tau, i), ph * d, 1, 0) }, null, v, { z: ex[0] - 0.45 * i * ex[1], camYaw: 0 }); if (WIDE && W.ground) F.root.position.y += W.ground(x, ex[0] - 0.45 * i * ex[1]); pass(F, x, ex[0] - 0.45 * i * ex[1]); }

  // the near pieces stay at the edge of the frame, whatever the camera does
  for (const f of W.fg) { f.g.position.x = f.side * f.x; const e = toScreen(f.side * (f.x - f.w), 0.5, f.z), lim = f.side > 0 ? VIEW.x1 - 151.2 : VX + 151.2, over = f.side > 0 ? lim - e.x : e.x - lim; f.g.visible = e.d > 0.9 && cd.D > 2.6; if (over > 0) f.g.position.x += f.side * over / (e.k * 300); }

  // lamps: the lit thing on stage first, then the lamps of the place
  const all = lit ? [lit, ...src] : src; pts.forEach((p, i) => { const q = all[i]; p.intensity = q ? q[3] : 0; if (q) p.position.set(q[0], q[1], q[2]); });
  render(v, W, L); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(gl, VX, VY, VW, VH);
}
const C1 = C('#fff');
const FADES = new Map();
function fade(F, a) {                                     // a person who appears or leaves: all parts share one sample mask, so nothing shows through
  const on = a < 0.985; if (!on && !F.faded) return; F.faded = on;
  for (const m of F.meshes) { m.userData.mat ??= m.material; if (!on) { m.material = m.userData.mat; m.castShadow = m.userData.cs ?? m.castShadow; continue; } m.userData.cs ??= m.castShadow; const key = F.root.uuid + m.userData.mat.uuid; let f = FADES.get(key); if (!f) { const base = m.userData.mat; f = base.clone(); f.alphaToCoverage = true; f.customProgramCacheKey = () => base.customProgramCacheKey() + 'fade';
      f.onBeforeCompile = (s) => { base.onBeforeCompile(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a = clamp(opacity * 1.25 - 0.125 + (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) - 0.5) * 0.25, 0.0, 1.0);\n#include <opaque_fragment>'); }; FADES.set(key, f); } f.opacity = a; m.material = f; m.castShadow = a > 0.6 && m.userData.cs; }
  F.shadow.material.opacity = F.shadow.userData.a * (on ? a : 1);
}

// ================================================================ post: contact shade from the depth buffer, macro depth of field, bloom, grade
function render(v, W, L) {
  const u = post.uniforms, tz = zOf(W, v.focus.depth), cd = cam.userData; _p.set(T0.x, T0.y, tz).applyMatrix4(cam.matrixWorldInverse); const fd = Math.max(0.6, -_p.z);
  R.setRenderTarget(rtS); R.render(scene, cam);
  const pass = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(P.scene, P.cam); };
  P.ao.uniforms.f.value = cd.f / VW; pass(P.ao, rtA); P.blur.uniforms.tex.value = rtA.texture; P.blur.uniforms.dir.value.set(1 / rtA.width, 0); pass(P.blur, rtA2); P.blur.uniforms.tex.value = rtA2.texture; P.blur.uniforms.dir.value.set(0, 1 / rtA.height); pass(P.blur, rtA);
  const bl = (src, a, b, r) => { P.blur.uniforms.tex.value = src.texture; P.blur.uniforms.dir.value.set(r / a.width, 0); pass(P.blur, a); P.blur.uniforms.tex.value = a.texture; P.blur.uniforms.dir.value.set(0, r / a.height); pass(P.blur, b); };
  Object.assign(P.pre.uniforms.fk.value, { x: fd, y: K.lerp(1.5, 5.2, v.focus.k) }); pass(P.pre, rtP); bl(rtP, rtB, rtC, WIDE ? 0.7 : 1); bl(rtC, rtB2, rtC2, 1); bl(rtC2, rtB2, rtC2, 1.6);
  u.focusDist.value = fd; u.dofK.value = K.lerp(1.5, 5.2, v.focus.k); u.tilt.value = K.lerp(0.55, 0.12, v.focus.k); u.exposure.value = M.exp * (W.stage ? 1.05 : W.room ? 1.08 : 1); u.sat.value = M.sat; u.tint.value.copy(M.sky).lerp(C1.set('#ffffff'), 0.82); u.ao.value = W.stage ? 0.7 : 0.85; if (WIDE) { const n = Math.floor(v.t * FPS + 1e-6); u.gr.value.set(seeded(n, 71), seeded(n, 72)); } pass(post, null);
}
function buildPost() {
  const RT = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, ...o }); rtS = RT(GW, GH, { samples: 4, depthBuffer: true, depthTexture: new THREE.DepthTexture(GW, GH) }); const hb = WIDE ? 3 : 2, ha = WIDE ? 4 : 3; rtP = RT(GW / hb, GH / hb); rtB = RT(GW / hb, GH / hb); rtC = RT(GW / hb, GH / hb); rtB2 = RT(GW / 5, GH / 5); rtC2 = RT(GW / 5, GH / 5); rtA = RT(GW / ha, Math.ceil(GH / ha), { type: THREE.UnsignedByteType }); rtA2 = RT(GW / ha, Math.ceil(GH / ha), { type: THREE.UnsignedByteType });
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', mat = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: vs, fragmentShader, depthTest: false, depthWrite: false });
  P.blur = mat({ tex: { value: null }, dir: { value: new THREE.Vector2() } }, `uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv; void main(){ vec4 c = texture2D(tex, vUv) * 0.2270; c += (texture2D(tex, vUv + dir*1.3846) + texture2D(tex, vUv - dir*1.3846)) * 0.3162; c += (texture2D(tex, vUv + dir*3.2308) + texture2D(tex, vUv - dir*3.2308)) * 0.0703; gl_FragColor = c; }`);
  // what is sharp must not bleed into the blur around it: each pixel counts by how much it is out of focus
  P.pre = mat({ tS: { value: rtS.texture }, tD: { value: rtS.depthTexture }, fk: { value: new THREE.Vector2(1, 1) } }, `uniform sampler2D tS, tD; uniform vec2 fk; varying vec2 vUv; void main(){ float z = texture2D(tD, vUv).x, dist = ${(NEAR * FAR).toFixed(4)} / (${FAR.toFixed(1)} - (${FAR.toFixed(1)} - ${NEAR}) * z), c = abs(1.0 / fk.x - 1.0 / dist) * fk.y * fk.x * 0.5, w = 0.004 + smoothstep(0.03, 0.3, c); gl_FragColor = vec4(min(${WIDE ? `(${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `texture2D(tS, vUv + vec2(${(a * 0.75 / GW).toFixed(7)}, ${(b * 0.75 / GH).toFixed(7)})).rgb`).join(' + ')}) * 0.25` : 'texture2D(tS, vUv).rgb'}, vec3(6.0)) * w, w); }`);
  // curvature of the inverse depth over opposite pairs of samples: flat surfaces give exactly 0, corners and contacts turn dark
  const AN = WIDE ? 6 : 7, dirs = Array.from({ length: AN }, (_, k) => `vec3(${Math.cos(k * 2.39996).toFixed(5)}, ${Math.sin(k * 2.39996).toFixed(5)}, ${(0.04 + 0.22 * Math.sqrt((k + 0.5) / AN)).toFixed(5)})`);
  P.ao = mat({ tD: { value: rtS.depthTexture }, f: { value: 1 } }, `uniform sampler2D tD; uniform float f; varying vec2 vUv; ${WIDE ? `const vec3 DIR[${AN}] = vec3[${AN}](${dirs.join(', ')});` : ''} float inv(vec2 p){ float z = texture2D(tD, p).x; return (${FAR.toFixed(1)} - (${FAR.toFixed(1)} - ${NEAR}) * z) / ${(NEAR * FAR).toFixed(4)}; }
    void main(){ float i0 = inv(vUv), d = 1.0 / i0; if (d > 60.0) { gl_FragColor = vec4(1.0); return; } float o = 0.0; float rn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
      ${WIDE ? 'vec2 t = vec2(cos(rn * 2.39996), sin(rn * 2.39996)); ' : ''}for (int k = 0; k < ${AN}; k++) { ${WIDE ? 'float rr = DIR[k].z; vec2 q = vec2(t.x * DIR[k].x - t.y * DIR[k].y, (t.y * DIR[k].x + t.x * DIR[k].y) * ' : 'float a = (float(k) + rn) * 2.39996, rr = 0.04 + 0.22 * sqrt((float(k) + 0.5) / 7.0); vec2 q = vec2(cos(a), sin(a) * '}${(VW / VH).toFixed(4)}) * rr * f / d; float a1 = inv(vUv + q), a2 = inv(vUv - q);
        float m1 = (a1 - i0) * d * d, m2 = (a2 - i0) * d * d; m1 = m1 > 0.0 ? m1 * (1.0 - smoothstep(0.06, 0.2, m1)) : max(m1, -0.5); m2 = m2 > 0.0 ? m2 * (1.0 - smoothstep(0.06, 0.2, m2)) : max(m2, -0.5); o += clamp((m1 + m2) / rr * 0.9 - 0.03, 0.0, 1.0); }
      gl_FragColor = vec4(vec3(1.0 - clamp(o / ${AN}.0 * 1.55, 0.0, 0.85)), 1.0); }`);
  const v1 = () => ({ value: 1 }), noise = new Uint8Array(65536); for (let i = 0; i < 65536; i++) noise[i] = 33 + 190 * seeded(i, 73); const tG = new THREE.DataTexture(noise, 256, 256, THREE.RedFormat); tG.wrapS = tG.wrapT = THREE.RepeatWrapping; tG.needsUpdate = true;
  // (a lamp out of focus bleeds in its own colour, not in red alone: black hair before a lit window turned red)
  // the wide picture carries its own grain (POST), reads the blur only where the lens blurs and takes the root 1 / 2.2 from square roots (half a level off at most)
  const blurs = 'vec4 a4 = texture2D(t1, vUv); vec3 a = a4.rgb / max(a4.a, 1e-4); c = m < 0.45 ? mix(s, a, m / 0.45) : mix(a, b, (m - 0.45) / 0.55);';
  post = mat({ tS: { value: rtS.texture }, t1: { value: rtC.texture }, t2: { value: rtC2.texture }, tA: { value: rtA.texture }, tD: { value: rtS.depthTexture }, focusDist: v1(), dofK: v1(), tilt: v1(), exposure: v1(), sat: v1(), ao: v1(), tint: { value: C('#fff') }, tG: { value: tG }, gr: { value: new THREE.Vector2() } }, `uniform sampler2D tS, t1, t2, tA, tD, tG; uniform float focusDist, dofK, tilt, exposure, sat, ao; uniform vec3 tint; uniform vec2 gr; varying vec2 vUv;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    void main(){ float z = texture2D(tD, vUv).x, dist = ${(NEAR * FAR).toFixed(4)} / (${FAR.toFixed(1)} - (${FAR.toFixed(1)} - ${NEAR}) * z);
      float coc = abs(1.0 / focusDist - 1.0 / dist) * dofK * focusDist * 0.5; float m = smoothstep(0.1, 1.15, coc) * (dist > focusDist ? 0.86 : 1.0); m = max(m, tilt * ${WIDE ? 'smoothstep(0.38, 0.72, abs(vUv.y - 0.54))' : 'smoothstep(0.2, 0.52, abs(vUv.y - 0.585))'});
      vec3 s = texture2D(tS, vUv).rgb, c = s; vec4 b4 = texture2D(t2, vUv); vec3 b = b4.rgb / max(b4.a, 1e-4); ${WIDE ? `if (m > 0.0) { ${blurs} }` : blurs}
      float o = mix(1.0, texture2D(tA, vUv).r, ao); c *= mix(vec3(o), vec3(1.0), vec3(0.12, 0.03, 0.06)); ${WIDE || TALE ? 'float e = max(b.r, max(b.g, b.b)); c += b * (max(e - 0.95, 0.0) / max(e, 0.01))' : 'c += max(b - 0.95, 0.0)'} * 0.3 * smoothstep(0.0, 0.5, b4.a); c *= exposure * tint; c = aces(c * 0.92);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(mix(vec3(l), c, sat), 0.0); ${WIDE ? 'vec3 q = sqrt(c), h = sqrt(q); c = q * 1.065681 + h * 0.066314 - q * h * 0.133008; c += (texture2D(tG, gl_FragCoord.xy / 256.0 + gr).r * 2.0 - 1.0) * 0.045 * min(c, 1.0 - c);' : 'c = pow(c, vec3(1.0 / 2.2));'} gl_FragColor = vec4(c, 1.0); }`);
  P.scene = new THREE.Scene(); P.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false; P.scene.add(quad);
}

export default {
  sets: Object.keys(ALL),
  fx: { stars: (g, v, e) => { if (!inSky(v)) FX.stars(g, v, e); }, rain: (g, v, e) => { if (v.set !== 'lightwell') FX.rain(g, v, e); } },   // (the light shaft has its own rain)
  LOOK: { accent: '#FFB547', ink: '#FFF4E2', plate: 'rgba(28,20,30,0.66)', call: '#FFDCA0', mote: '#FFE2B4', bird: '#3A3140', sweep: '#1A1016', cover: '#160E14', good: '#A9DBA0', bad: '#FF8F73' },
  CAP: { ink: '#FFF4E2', key: '#FFB547', plate: 'rgba(28,19,26,0.6)', edge: 'rgba(255,214,150,0.16)', radius: 34 },
  POST: { grain: WIDE ? 0 : 0.035, vignette: 0.4 },   // (a wide picture has its grain already)
  async init(k, D, scenes) {
    Object.assign(K, k); FPS = D.fps; DATA = D; TALE = /\d[rw]$/.test(D.id); gl = new OffscreenCanvas(GW, GH); R = new THREE.WebGLRenderer({ canvas: gl, antialias: false, preserveDrawingBuffer: true, alpha: false }); R.setPixelRatio(1); R.setSize(GW, GH, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace;
    scene = new THREE.Scene(); scene.fog = new THREE.Fog('#7C6A86', 10, 44); cam = new THREE.PerspectiveCamera(40, VW / VH, NEAR, FAR); SKY = sky(); scene.add(SKY, stageG, extrasG);
    hemi = new THREE.HemisphereLight('#fff', '#fff', 1); key = new THREE.DirectionalLight('#fff', 1); fill = new THREE.DirectionalLight('#fff', 1); rim = new THREE.DirectionalLight('#fff', 1); key.castShadow = true; key.shadow.mapSize.set(...(WIDE ? [1664, 1152] : [1280, 1280])); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.022; key.shadow.radius = 3.2; Object.assign(key.shadow.camera, { near: 2, far: 26, left: -4, right: 4, top: 4, bottom: -4 }); key.shadow.camera.updateProjectionMatrix();
    pts = (WIDE ? [0, 1, 2, 3, 4] : [0, 1, 2]).map(() => new THREE.PointLight('#FFA24E', 0, 7.5, 1.7)); scene.add(hemi, key, key.target, fill, rim, ...pts); buildPost(); for (const S of scenes) getSet(S.set, S);
  },
  draw,
  // the call to prayer always leaves the model's own minaret, whatever point the storyboard gives
  project(v, x, y, depth) { const W = getSet(v.set, v.S); setCamera(v, W); const w = W.minaret && v.waves?.some((q) => q.x === x && q.y === y) ? W.minaret : null, p = w ? toScreen(...w) : toScreen(X(x), y * PX, zOf(W, depth)); return { x: p.x, y: p.y, k: p.k }; },
};
