// Cinematic podcast reels: the shared core (renderer/cine.html). renderAt(t) draws one 1080x1920 frame of a
// kind:"podcast" render_data whose style is one of BACKENDS, as a pure function of t.
// The core owns: the storyboard timeline (cast, props, beats), film shots (wide..detail, cuts inside a scene, tracking,
// focus), the slowed world clock, transitions with a cause, particles, captions, labels, icons, the cover, grain.
// A backend (style_*.js) owns the picture: sets, people, props, light. Contract: docs/podcast_reels/CINEMATIC_ENGINE.md.
// Text rule: this file types no sentence. It draws the transcript words and the strings of render_data as given.
import { TAU, clamp, lerp, prog, ease, hash, rgba, env, hex2rgb, mixHex } from '../util.js';
import { idlePose, walkPose, blendPose, gestureOver, seatLegs, keyed, hands, TWO_HANDS, BONE, POSE } from '../puppet.js';
import * as PW from '../podcast_world.js';

// The stage and the frame. Everything is drawn in STAGE coordinates: the 1080x1920 portrait frame. A desktop film
// (render_data.format "wide", 1920x1080) is a second window on the same stage, at the same scale: x -420..1500, y 300..1380.
// VIEW is that window; contexts made by stageCtx() shift every setTransform, so the code never sees the difference.
export const VIEW = { wide: false, x0: 0, y0: 0, x1: 1080, y1: 1920, w: 1080, h: 1920, cap: 1304 };
export function stageCtx(canvas, opts) {
  const g = canvas.getContext('2d', opts); if (!VIEW.wide || g._stage) return g; g._stage = true;
  const set = g.setTransform.bind(g), get = g.getTransform.bind(g), { x0, y0 } = VIEW;
  g.setTransform = (a, b, c, d, e, f) => (a === undefined ? set(1, 0, 0, 1, -x0, -y0) : typeof a === 'object' ? set(a.a, a.b, a.c, a.d, a.e - x0, a.f - y0) : set(a, b, c, d, e - x0, f - y0));
  g.getTransform = () => { const m = get(); m.e += x0; m.f += y0; return m; };
  g.resetTransform = () => g.setTransform(1, 0, 0, 1, 0, 0); g.resetTransform(); return g;
}
export const W = 1080, H = 1920, CAP_CY = 1304;          // captions end near y 1365: above the name, the caption and the buttons of the apps
export const CHAR_H = 540, VIEW_CY = 760, FLOOR_WIDE = 1090, DROP = 112; // (DROP: every framing is lowered by this many screen px, so the picture fills the frame)
// a standing man, the optical centre, the floor's screen y in a wide shot
const BACKENDS = { cinematic_25d: './style_25d.js', shadow_play: './style_shadow.js', diorama_3d: './style_3d.js', cine_debug: './style_debug.js' };
const R = (window.R = { ready: false, fontsOk: {}, warnings: [], init, renderAt, get duration() { return D?.duration; } });
const sm = (u) => u * u * (3 - 2 * u);
let D, B, ctx, SC = [], PH = [], LA, LB, GRAIN = [], VIG, CLOCK, MAP = null, MARK = null, COVERING = false;

// ================================================================ toolkit handed to the backends
export const cv = (w, h) => new OffscreenCanvas(Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h)));
export const rnd = (i, k = 0) => hash(Math.imul(i | 0, 0x27d4eb2d) ^ Math.imul((k | 0) + 0x165667b1, 0x9e3779b1));
export const n1 = (x, s = 0) => { const i = Math.floor(x), f = x - i; return lerp(rnd(i, s), rnd(i + 1, s), sm(f)); };   // smooth noise 0..1
export const flicker = (t, s = 0) => 0.86 + 0.14 * (0.6 * n1(t * 7, s) + 0.4 * n1(t * 17, s + 5)) * 1.6 - 0.05;
export function glow(g, x, y, r, col, a = 1, op = 'screen', sy = 1) {
  if (a <= 0.003 || r <= 0) return;
  g.save(); g.globalCompositeOperation = op; g.translate(x, y); g.scale(1, sy);
  const k = g.createRadialGradient(0, 0, 0, 0, 0, r);
  k.addColorStop(0, rgba(col, a)); k.addColorStop(0.35, rgba(col, a * 0.42)); k.addColorStop(0.7, rgba(col, a * 0.1)); k.addColorStop(1, rgba(col, 0));
  g.fillStyle = k; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore();
}
// a prop of the old catalogue drawn at the origin (floor point), up = -y, about 1 unit = 1 px at its natural size;
// `skin` is one of the old palettes (parchment = outlined, flat = clean shapes, painterly, night = silhouette)
export function oldProp(g, kind, st, t, skin = 'flat', dir = 1, inHand = false) {
  PW.begin(g, skin, t);
  g.save(); g.translate(0, inHand ? 0 : -PW.STYLES[skin].gy);
  if (inHand) PW.drawHandProp(g, kind, 0, 0, st); else PW.drawProp(kind, 0, 0, 1, st, dir);
  g.restore();
}
// world (x 0..1080, y up from the floor, depth) -> screen for a flat camera. depth: 0 = the actors' lane, + farther, - nearer
export function project(v, x, y, depth = 0) {
  const k = v.cam.z / (1 + depth * 0.16), cx = v.cam.x;
  return { x: 540 + (x - cx) * k + v.cam.side * depth * 40, y: VIEW_CY + (v.cam.y - y) * k - (depth > 0 ? depth * 26 * v.cam.z : 0), k };
}
export const K = { W, H, V: VIEW, stageCtx, TAU, clamp, lerp, prog, ease, hash, rnd, n1, flicker, rgba, hex2rgb, mixHex, env, keyed, sm, cv, glow, oldProp, st, project, hands, BONE, POSE,
  CHAR_H, VIEW_CY, FLOOR_WIDE, CAP_CY, HAND_PROPS: PW.HAND_PROPS, PROP_KINDS: PW.PROP_KINDS };

// ================================================================ init, timeline
async function init(data) {
  D = data;
  if (!BACKENDS[D.style]) throw new Error('unknown cinematic style ' + D.style);
  if (D.format === 'wide') Object.assign(VIEW, { wide: true, x0: -420, y0: 300, x1: 1500, y1: 1380, w: 1920, h: 1080, cap: 1290 });
  MAP = D.map || null;
  B = (await import(BACKENDS[D.style])).default;
  const canvas = document.getElementById('c'); canvas.width = VIEW.w; canvas.height = VIEW.h; ctx = stageCtx(canvas);
  const probe = [D.title, D.series, D.credit, ...D.words.map((w) => w.w)].join(' ') || 'x';
  const specs = ['700 60px "Tajawal"', '800 60px "Tajawal"', '700 60px "Aref Ruqaa"', '60px "Lalezar"'];
  await Promise.all(specs.map((f) => document.fonts.load(f, probe)));
  for (const f of specs) R.fontsOk[f] = document.fonts.check(f);
  LA = cv(VIEW.w, VIEW.h); LB = cv(VIEW.w, VIEW.h);
  if (D.brand?.mark) { MARK = new Image(); MARK.src = '/' + D.brand.mark; await MARK.decode(); }
  compile();
  PH = phrases(D.words.filter((w) => !w.hide));
  await B.init(K, D, SC);
  for (const sc of SC) if (!B.sets.includes(sc.set)) R.warnings.push(`set ${sc.set} is not in ${D.style}`);
  buildPost();
  R.ready = true;
}
function ramp(keys, t, v, dur) {
  const cur = keyed(keys, t);
  while (keys.length && keys[keys.length - 1][0] > t) keys.pop();
  keys.push([t, cur], [t + Math.max(0.01, dur), v]);
}
// off stage: just outside the portrait frame. A wide frame sees farther: whoever enters or leaves walks the same line at the
// same pace, only longer (from WIDE_L / to WIDE_R), and the walk starts earlier or ends later
const OFF_L = -300, OFF_R = 1380, WIDE_L = -760, WIDE_R = 1840, KS = { boy: 0.64, girl: 0.64, elder: 0.96, elder_woman: 0.96 };
const SEAT = { chair: 60, bench: 60, wheelchair: 60 }, SOFT_SEAT = { home: 60, bedroom: 60, hospital: 60, corridor: 60, hall: 60, kitchen: 60, shop: 60, car: 60 };
const mkActor = (id, meta, t0, c) => ({
  id, kind: meta.kind || 'man', look: meta.look || 1, ks: KS[meta.kind] || 1, seed: hash(id.charCodeAt(0) * 13) * 6, depth: c.depth ?? 0, elder: /^elder/.test(meta.kind || ''),
  x: [[t0, c.x ?? 540]], dir: [[t0, c.dir ?? 1]], gest: [], ride: c.ride || null, sit: [[t0, c.pose === 'sit' || c.ride ? 1 : 0]], low: [[t0, c.pose === 'crouch' ? 1 : 0]], lie: [[t0, c.pose === 'lie' ? 1 : 0]], a: [[t0, c.hidden ? 0 : 1]], runs: [], talks: [], seatH: 60 });

// a wide frame would see the start of an entrance: lengthen the walk back to WIDE_L / WIDE_R at the same pace. When the scene
// is too young for that, the actor is already on the way when the scene opens.
function enterWide(A, t, x0, x, d, sceneT0) {
  const far = x0 < 540 ? WIDE_L : WIDE_R, v = Math.abs(x - x0) / Math.max(0.2, d), t1 = Math.max(sceneT0 - 1.05, t - Math.abs(far - x0) / v), k = A.x.findIndex(([tk]) => Math.abs(tk - (t - 0.001)) < 1e-6);
  if (k < 0) return; const from = x0 + Math.sign(far - x0) * v * (t - t1);
  A.x = [...A.x.slice(0, k).filter(([tk]) => tk < t1 - 0.01), [t1 - 0.001, from], ...A.x.slice(k + 1).filter(([tk]) => tk > t + 0.01)]; A.dir[A.dir.length - 1][0] = t1 - 0.001;
  for (const q of A.a) if (Math.abs(q[0] - (t - 0.01)) < 1e-6) q[0] = t1 - 0.02; else if (Math.abs(q[0] - t) < 1e-6) q[0] = t1 - 0.01;
}
// metres walked since the start (puppet.js distance, counted from the first key: a long film stays fast)
const distSince = (keys, t) => { if (t <= keys[0][0]) return 0; let d = 0; const i0 = Math.max(1, Math.floor(keys[0][0] * 30)), n = Math.ceil(Math.max(0, t) * 30); let prev = keyed(keys, (i0 - 1) / 30); for (let i = i0; i <= n; i++) { const v = keyed(keys, Math.min(t, i / 30)); d += Math.abs(v - prev); prev = v; } return d; };

function compile() {
  const end = D.clip_duration;
  SC = D.scenes.map((sc, i) => {
    const t0 = sc.at, t1 = i + 1 < D.scenes.length ? D.scenes[i + 1].at : end + 10, props = {}, actors = {}, seats = [];
    for (const p of sc.props || []) {
      props[p.id] = { id: p.id, kind: p.kind, s: p.s ?? 1, dir: p.dir ?? 1, depth: p.depth ?? 0, x: [[t0, p.x ?? 540]], y: [[t0, p.y ?? 0]], st: [[t0, p.state ?? (p.kind === 'gears' ? 1 : 0)]],
        a: [[t0, p.hidden ? 0 : 1]], holder: [[t0, p.held_by || null]], on: p.on || null, x2: p.x2, y2: p.y2 };   // on: 'head' | 'shoulder' = carried there, not in the hand
      if (SEAT[p.kind]) seats.push([p.x ?? 540, SEAT[p.kind] * (p.s ?? 1)]);
    }
    const seatAt = (x) => { const n = seats.filter((s) => Math.abs(s[0] - x) < 150).sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))[0]; return n ? n[1] : sc.set === 'majlis' || sc.set === 'mosque_in' ? 14 : SOFT_SEAT[sc.set] ?? 14; };
    for (const [id, c] of Object.entries(sc.cast || {})) { actors[id] = mkActor(id, D.cast[id] || {}, t0, c); if (c.pose === 'sit' || c.pose === 'lie') actors[id].seatH = c.seat ?? seatAt(c.x ?? 540); }
    for (const b of sc.beats || []) for (const who of [b.who, b.from, b.to, b.with]) if (who && !actors[who] && D.cast[who]) actors[who] = mkActor(who, D.cast[who], t0, { x: OFF_R, dir: -1, hidden: true });
    const S = { ...sc, i, t0, t1, actors, props, seats, shots: [], focus: [], slow: [], lights: [[t0, sc.light ?? 1]], fears: [[t0, sc.fear ?? 0]], ui: { bubbles: [], fx: [], labels: [], counters: [], shakes: [], moods: [], waves: [] } };
    const c0 = typeof sc.camera === 'string' ? { shot: sc.camera } : sc.camera || {};
    S.shots.push({ t0, cut: true, shot: c0.shot || 'wide', on: c0.on ?? null, angle: c0.angle || 'eye', side: c0.side ?? 0, drift: c0.drift || 'in', dur: 0.01 });
    const curDir = (A, t) => { let d = A.dir[0][1]; for (const [tk, v] of A.dir) if (tk <= t) d = v; return d; };
    const setDir = (A, t, d) => { if (curDir(A, t) !== d) A.dir.push([t, d]); };
    const walk = (A, t, x, dur, run = false) => {
      const cur = keyed(A.x, t), d = dur ?? Math.max(0.5, Math.abs(x - cur) / ((run ? 330 : A.elder ? 105 : 150) * A.ks ** 0.5));
      if (Math.abs(x - cur) > 2) setDir(A, t, x > cur ? 1 : -1);
      ramp(A.x, t, x, d); if (run) A.runs.push([t, t + d]);
      for (const q of [A.sit, A.low, A.lie]) if (keyed(q, t) > 0.01) ramp(q, t - 0.01, 0, 0.5);
      return d;
    };
    for (const b of (sc.beats || []).slice().sort((p, q) => p.at - q.at)) {
      const t = b.at, A = actors[b.who], P = props[b.id], dur = b.dur;
      switch (b.do) {
        case 'walk_to': if (A) walk(A, t, b.x, dur); break;
        case 'run_to': if (A) walk(A, t, b.x, dur, true); break;
        case 'enter': if (A) { const x0 = b.from === 'right' ? OFF_R : OFF_L; while (A.x.length && A.x[A.x.length - 1][0] >= t) A.x.pop(); A.x.push([t - 0.001, x0]); ramp(A.a, t - 0.01, 1, 0.01); A.dir.push([t - 0.001, b.from === 'right' ? -1 : 1]); const d = walk(A, t, b.x ?? 540, dur); if (VIEW.wide) enterWide(A, t, x0, b.x ?? 540, d, t0); } break;
        case 'exit': if (A) { const x1 = b.to === 'right' ? (VIEW.wide ? WIDE_R : OFF_R) : VIEW.wide ? WIDE_L : OFF_L, x0 = keyed(A.x, t), d = walk(A, t, x1, dur && VIEW.wide ? dur * Math.abs(x1 - x0) / Math.max(60, Math.abs((b.to === 'right' ? OFF_R : OFF_L) - x0)) : dur); ramp(A.a, t + d - 0.2, 0, 0.2); } break;
        case 'turn': if (A) A.dir.push([t, -curDir(A, t)]); break;
        case 'face': if (A) setDir(A, t, b.dir >= 0 ? 1 : -1); break;
        case 'gesture': if (A) A.gest.push([t, t + (dur ?? 1.6), b.g]); break;
        case 'talk': if (A) { A.gest.push([t, t + (dur ?? 2), 'talk']); A.talks.push([t, t + (dur ?? 2)]); } break;
        case 'pose': if (A) { if (b.p === 'sit' || b.p === 'lie') A.seatH = b.seat ?? seatAt(keyed(A.x, t));
          for (const [q, p, d] of [[A.sit, 'sit', 0.7], [A.low, 'crouch', 0.6], [A.lie, 'lie', 0.9]]) if (b.p === p) ramp(q, t, 1, dur ?? d); else if (p === 'sit' || keyed(q, t) > 0) ramp(q, t, 0, dur ?? 0.6); } break;
        case 'hug': { const B = actors[b.with]; if (A && B) {   // two people meet: close the distance, face each other, arms round each other (a grown-up crouches to a child)
          const d = dur ?? 3, xa = keyed(A.x, t), xb = keyed(B.x, t), big = Math.max(A.ks, B.ks), gap = 92 * (A.ks + B.ks) / 2, m = (xa + xb) / 2, sg = xa < xb ? 1 : -1;
          for (const [P0, x1, dr] of [[A, m - sg * gap / 2, sg], [B, m + sg * gap / 2, -sg]]) { ramp(P0.x, t, x1, 0.55); setDir(P0, t, dr); P0.gest.push([t + 0.3, t + d, 'hug']); if (P0.ks === big && A.ks !== B.ks && Math.min(A.ks, B.ks) < 0.8) { ramp(P0.low, t + 0.1, 1, 0.5); ramp(P0.low, t + d - 0.1, 0, 0.6); } } } break; }
        case 'show': if (A) ramp(A.a, t, 1, dur ?? 0.4); else if (P) ramp(P.a, t, 1, dur ?? 0.4); break;
        case 'hide': if (A) ramp(A.a, t, 0, dur ?? 0.4); else if (P) ramp(P.a, t, 0, dur ?? 0.4); break;
        case 'prop': if (P) ramp(P.st, t, b.state, dur ?? 1); break;
        case 'move': if (P) { if (b.x !== undefined) ramp(P.x, t, b.x, dur ?? 1); if (b.y !== undefined) ramp(P.y, t, b.y, dur ?? 1); } break;
        case 'hold': if (P) P.holder.push([t, b.who]); break;
        case 'drop': if (P) { P.holder.push([t, null]); P.x.push([t, b.x ?? keyed(A?.x || [[0, 540]], t)]); if (P.on && A) { const y0 = carryY(A, P.on), d = b.fall ?? 0.36; for (let i = 0; i <= 6; i++) P.y.push([t + d * i / 6, lerp(y0, b.y ?? 0, (i / 6) ** 2)]); } else P.y.push([t, b.y ?? 0]); } break;
        case 'give': { const F = actors[b.from], T = actors[b.to]; if (F) F.gest.push([t, t + 1.1, 'give']); if (T) T.gest.push([t + 0.15, t + 1.25, 'reach']); if (P) P.holder.push([t + 0.6, b.to]); } break;
        case 'shot': S.shots.push({ t0: t, cut: b.cut !== false && !dur, shot: b.shot || 'medium', on: b.on ?? null, angle: b.angle || 'eye', side: b.side ?? 0, drift: b.drift || 'in', dur: dur ?? 0.01 }); break;
        case 'focus': S.focus.push({ t0: t, dur: dur ?? 0.7, on: b.on ?? null }); break;
        case 'slow': S.slow.push([t, t + (dur ?? 2), b.to ?? 0.04]); break;
        case 'light': ramp(S.lights, t, b.to, dur ?? 0.8); break;
        case 'fear': ramp(S.fears, t, b.to, dur ?? 1.6); break;
        case 'call': S.ui.waves.push({ t0: t, x: b.x ?? 760, y: b.y ?? 900 }); break;
        case 'bubble': S.ui.bubbles.push({ t0: t, t1: t + (dur ?? 1.6), who: b.who, icon: b.icon }); break;
        case 'mood': S.ui.moods.push({ t, to: b.to, dur: dur ?? 1 }); break;
        case 'fx': S.ui.fx.push({ t0: t, t1: t + (dur ?? 2), kind: b.kind }); break;
        case 'label': S.ui.labels.push({ t0: t, t1: t + (dur ?? 2), text: b.text, x: b.x ?? 540, y: b.y ?? 380 }); break;
        case 'counter': S.ui.counters.push({ t0: t, t1: t + (dur ?? 2.5), n: b.n }); break;
        case 'shake_screen': S.ui.shakes.push({ t0: t, t1: t + (dur ?? 0.4) }); break;
        default: R.warnings.push(`unknown verb ${b.do}`);
      }
    }
    // `ride`: this person sits on that prop for the whole scene and goes where it goes (its `move`)
    for (const A of Object.values(actors)) { const P = A.ride && props[A.ride]; if (P) { const o = keyed(A.x, t0) - keyed(P.x, t0), far = Math.abs(o) > 60 * P.s; A.x = P.x.map(([k, v]) => [k, v + (far ? 0 : o)]); A.seatH = (sc.cast[A.id].seat ?? 138) * P.s; } }
    for (const A of Object.values(actors)) A.dir.sort((p, q) => p[0] - q[0]);
    for (const P of Object.values(props)) P.holder.sort((p, q) => p[0] - q[0]);
    S.shots.forEach((s, k) => (s.t1 = k + 1 < S.shots.length ? S.shots[k + 1].t0 : t1 > end + 5 ? end + 0.5 : t1));
    return S;
  });
  D.moodKeys = {};
  for (const m of MOODS) D.moodKeys[m] = [[0, 0]];
  for (const S of SC) { for (const m of MOODS) ramp(D.moodKeys[m], S.t0, (S.mood || 'day') === m ? 1 : 0, 0.01); for (const b of S.ui.moods) for (const m of MOODS) ramp(D.moodKeys[m], b.t, b.to === m ? 1 : 0, b.dur); }
  // the world clock: 1 = normal speed; a `slow` beat takes it down to `to` and back (everything airborne hangs)
  const dt = 1 / 240, n = Math.ceil((end + 14) / dt), a = new Float32Array(n); let acc = 0;
  const slows = SC.flatMap((S) => S.slow);
  for (let i = 0; i < n; i++) { a[i] = acc; const t = i * dt; let sp = 1; for (const [t0, t1, to] of slows) { const e = sm(prog(t, t0, t0 + 0.35)) * (1 - sm(prog(t, t1 - 0.35, t1))); sp = Math.min(sp, lerp(1, to, e)); } acc += sp * dt; }
  CLOCK = (t) => { const x = clamp(t, 0, end + 13) / dt, i = Math.floor(x); return lerp(a[i], a[Math.min(n - 1, i + 1)], x - i) + Math.min(0, t); };
}
const MOODS = ['day', 'warm', 'cold', 'night', 'dim', 'dusk', 'dawn', 'gray', 'blackout'];     // blackout: only in 2.5D

// ================================================================ what the world looks like at time t
function actorState(A, t, tau) {
  const x = keyed(A.x, t), speed = Math.abs(x - keyed(A.x, t - 1 / 30)) * 30;
  let dir = A.dir[0][1], flip = dir;
  for (let i = 1; i < A.dir.length; i++) { const [tk, d] = A.dir[i]; if (t >= tk) { const u = clamp((t - tk) / 0.26); flip = u < 1 ? lerp(dir, d, sm(u)) : d; dir = d; } }
  const walking = A.ride ? 0 : clamp(speed / (55 * A.ks)), run = A.runs.some(([a, b]) => t >= a && t <= b) ? 1 : 0, phase = distSince(A.x, t) / (34 * A.ks);
  let pose = walkPose(idlePose(tau, A.seed), phase, walking, run), gesture = null;
  for (const [t0, t1, name] of A.gest) {
    const w = Math.min(clamp((t - t0) / 0.34), clamp((t1 - t) / 0.34)); if (w <= 0) continue;
    // anticipation: a small move the other way before the gesture, and a soft overshoot as it lands
    const u = clamp((t - t0) / 0.5), over = 1 + 0.09 * Math.sin(u * Math.PI) * (t1 - t0 > 0.8 ? 1 : 0) - 0.12 * Math.sin(clamp((t - t0) / 0.14) * Math.PI);
    pose = blendPose(pose, gestureOver(name, t + A.seed), clamp(sm(w) * over)); gesture = name;
  }
  if (A.elder) pose.lean += 0.07;
  if (A.ride && speed > 4) pose.lean += 0.03 * Math.sin(keyed(A.x, t) / 21);
  const sit = keyed(A.sit, t) * (1 - walking), low = keyed(A.low, t) * (1 - walking), lie = keyed(A.lie, t);
  pose = seatLegs(pose, sit, 0, A.seatH);
  if (low > 0) Object.assign(pose, { tNear: lerp(pose.tNear, 1.62, low), kNear: lerp(pose.kNear, 1.95, low), tFar: lerp(pose.tFar, 0.35, low), kFar: lerp(pose.kFar, 1.75, low), lean: pose.lean + 0.1 * low, drop: Math.max(pose.drop || 0, 62 * low) });
  const talk = Math.max(0, ...A.talks.map(([a, b]) => env(t, a, b, 0.2, 0.2)));
  return { id: A.id, kind: A.kind, look: A.look, ks: A.ks, seed: A.seed, depth: A.depth, x, dir, flip, walking, run, phase, sit, lie, seatH: A.seatH, pose, talk, gesture, alpha: keyed(A.a, t),
    h: CHAR_H * A.ks, two: A.gest.some(([a, b, g]) => TWO_HANDS.has(g) && t >= a && t <= b), held: [] };
}
// things that move by themselves: how far one step cycle or one wheel turn goes, in stage px at size 1. While such a prop is moved, `state` for its
// drawing is K.st(p) = n + 2 + state / 2.001 with n = 1..24, the 24th parts of the step or the turn (0 = standing). podcast_world.js: gait(st).
const GAIT = { camel: 300, donkey: 210, sheep: 95, cow: 190, cat: 80, bus: 526, pickup: 480, truck: 560, ambulance: 515, bicycle: 643, wheelchair: 620, stretcher: 140 };
function gaitOf(P, t) {
  const L = GAIT[P.kind] * P.s; if (!L) return 0;
  for (let i = 1; i < P.x.length; i++) { const [t0, x0] = P.x[i - 1], [t1, x1] = P.x[i]; if (t > t0 && t < t1 && Math.abs(x1 - x0) > 4) { const u = (keyed(P.x, t) - x0) / (x1 - x0), c = Math.max(1, Math.round(Math.abs(x1 - x0) / L)); return 1 + Math.floor((u * c % 1) * 24); } }
  return 0;
}
function st(p) { return p.gait > 0 ? p.gait + 2 + clamp(p.state) / 2.001 : p.state; }
const carryY = (A, on) => CHAR_H * A.ks * (on === 'head' ? 0.985 : 0.8);     // foot of a thing carried on the head or the shoulder
const holderAt = (p, t) => { let h = null; for (const [tk, v] of p.holder) if (tk <= t) h = v; return h; };
const PROP_H = { door: 520, tree: 520, lamp: 420, clock: 120, window: 300, bed: 180, desk: 200, table: 150, car: 200, signpost: 380, bridge: 200, stairs: 220, ladder: 460, tv: 220, scale: 300, seesaw: 180, cage: 240 };
const SHOT = { wide: 1, full: 1.22, medium: 1.62, close: 2.35, detail: 3.0 };
function shotState(S, s, t, acts, props) {
  let z = SHOT[s.shot] ?? 1, x = 540, y = FLOOR_WIDE - VIEW_CY, depth = 0;
  const ids = s.on == null ? [] : Array.isArray(s.on) ? s.on : [s.on], pts = [];
  for (const id of ids) {
    const A = acts[id], P = props[id];
    if (A) pts.push({ x: A.x + (ids.length < 2 ? A.dir * (VIEW.wide ? 150 / Math.max(1, (SHOT[s.shot] ?? 1) ** 0.6) : 46) : 0), y: A.h * (s.shot === 'close' || s.shot === 'detail' ? 0.8 : s.shot === 'medium' ? 0.66 : 0.55) - (A.pose.drop || 0) * (CHAR_H / 290) * A.ks, depth: A.depth });
    else if (P) pts.push({ x: P.x, y: P.y + (PROP_H[P.kind] ?? 110) * P.s * 0.5, depth: P.depth });
  }
  if (pts.length) {
    x = pts.reduce((a, p) => a + p.x, 0) / pts.length; depth = pts[0].depth;
    const span = Math.max(...pts.map((p) => p.x)) - Math.min(...pts.map((p) => p.x));
    if (pts.length > 1) z = Math.min(z, (VIEW.wide ? 1050 : 700) / Math.max(260, span));
    const yy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
    y = z <= 1.05 ? y : Math.max(yy, 250 / z);
    if (z < 1.3) x = lerp(540, x, 0.6);
  }
  const len = Math.max(0.8, s.t1 - s.t0), u = clamp((t - s.t0) / len, 0, 1.3), k = 0.05 * Math.min(1.6, len / 4);
  if (s.drift === 'in') z *= 1 + k * u; else if (s.drift === 'out') z *= 1 + k * (1 - u);
  const side = s.side + (s.drift === 'left' ? -1 : s.drift === 'right' ? 1 : 0.45) * (u - 0.5) * 0.9;
  if (s.drift === 'left') x -= 60 * (u - 0.5); if (s.drift === 'right') x += 60 * (u - 0.5);
  const pitch = { eye: 0, low: -1, high: 1, top: 2 }[s.angle] ?? 0;
  if (pitch < 0) y += 30; if (pitch > 0) y -= 20;
  if (COVERING && VIEW.wide) x += 330 / z;                 // the cover of a wide film keeps its right half for the title
  return { x, y: y + DROP / z, z, side, pitch, depth };
}
const mixCam = (a, b, u) => { const o = {}; for (const k of Object.keys(b)) o[k] = k === 'z' ? Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)) : lerp(a[k], b[k], u); return o; };
export function view(S, t) {
  const tau = CLOCK(t), acts = {}, props = {};
  for (const A of Object.values(S.actors)) acts[A.id] = actorState(A, t, tau);
  for (const P of Object.values(S.props)) {
    const p = { id: P.id, kind: P.kind, s: P.s, dir: P.dir, depth: P.depth, x: keyed(P.x, t), y: keyed(P.y, t), state: keyed(P.st, t), alpha: keyed(P.a, t), x2: P.x2, y2: P.y2, holder: holderAt(P, t), gait: gaitOf(P, t) };
    if (p.holder && acts[p.holder] && P.on) { const A = acts[p.holder], L = A.h * 0.8 * Math.sin(A.pose.lean || 0);
      p.x = A.x + A.dir * (L + (P.on === 'head' ? 6 : -26) * A.ks); p.y = carryY(A, P.on) - (A.pose.drop || 0) * (CHAR_H / 290) * A.ks + (A.pose.bob || 0) * 0.6; p.dir = A.dir; p.depth = A.depth + (P.on === 'head' ? 0 : 0.01); p.alpha = Math.min(p.alpha, A.alpha); p.holder = null; }
    else if (p.holder && acts[p.holder]) { acts[p.holder].held.push(p); p.x = acts[p.holder].x + acts[p.holder].dir * 60; p.y = 300; p.depth = acts[p.holder].depth; } else p.holder = null;
    props[P.id] = p;
  }
  let cam = null, cur = S.shots[0];
  for (const s of S.shots) { if (t < s.t0 && s !== S.shots[0]) break; const c = shotState(S, s, t, acts, props); cam = !cam || s.cut ? c : mixCam(cam, c, ease.inOutCubic(prog(t, s.t0, s.t0 + s.dur))); cur = s; }
  let shx = 0, shy = 0; for (const s of S.ui.shakes) { const e = env(t, s.t0, s.t1, 0.04, 0.25); shx += Math.sin(t * 61) * 9 * e; shy += Math.cos(t * 73) * 7 * e; }
  cam.x += (shx + (n1(t * 0.35, S.i + 3) - 0.5) * 7) / cam.z; cam.y += (shy + (n1(t * 0.3, S.i + 9) - 0.5) * 6) / cam.z;     // a hand on the camera, barely
  let fd = cam.depth; for (const f of S.focus) if (t >= f.t0) { const o = acts[f.on] || props[f.on], to = o ? o.depth : f.on === 'set' ? 3 : cam.depth; fd = lerp(fd, to, ease.inOutCubic(prog(t, f.t0, f.t0 + f.dur))); }
  // during a transition the leaving scene keeps its own mood (the mood keys belong to the whole film)
  const tm = clamp(t, S.t0 + 0.02, S.t1 - 0.002), mood = {}; for (const m of MOODS) mood[m] = clamp(keyed(D.moodKeys[m], tm, sm));
  const v = { t, tau, S, set: S.set, variant: S.variant || {}, cam, shot: cur.shot, focus: { depth: fd, k: clamp((cam.z - 0.9) / 1.4) }, light: keyed(S.lights, t, sm), mood, extras: S.extras | 0,
    actors: Object.values(acts).filter((a) => a.alpha > 0.01).sort((p, q) => q.depth - p.depth), props: Object.values(props).filter((p) => p.alpha > 0.01).sort((p, q) => q.depth - p.depth), byId: { ...props, ...acts },
    waves: S.ui.waves.map((w) => ({ ...w, k: t - w.t0 })).filter((w) => w.k > 0 && w.k < 4) };
  return v;
}

// ================================================================ frame
const LAST = 0.001;
function renderAt(t) {
  t = clamp(t, 0, D.duration);
  const tc = t - D.cover, ts = storyTime(tc), tw = t < D.cover ? (D.thumb_at ?? 0) + t * 0.35 : clamp(ts, 0, D.clip_duration + 2); COVERING = t < D.cover;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; ctx.clearRect(VIEW.x0, VIEW.y0, VIEW.w, VIEW.h);
  let i = 0; for (let k = 0; k < SC.length; k++) if (Math.min(tw, D.clip_duration - LAST) >= SC[k].t0) i = k;
  const S = SC[i], d = TR[S.transition]?.[0] ?? 0, u = (tw - S.t0) / Math.max(1e-6, d);
  if (i > 0 && d > 0 && u < 1 && t >= D.cover && shown(S.t0, tc)) transition(S.transition, u, SC[i - 1], S, tw); else scene(ctx, S, tw);
  const night = VIEW.wide && t < D.cover && /^j\d/.test(D.id); dread(t, keyed(S.fears, t, sm) * (night ? 0.35 : 1)); post(t); if (night) lift();
  if (t >= D.cover) { cutDip(tc); drawLabels(S, tw); drawCounters(S, tw); captions(ts); }
  if (t < D.cover + 0.45) (VIEW.wide ? drawCoverWide : drawCover)(t);
  if (MARK) { const k = VIEW.wide ? 0.62 : 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(MARK, VIEW.wide ? VIEW.x0 + 34 : 540 - MARK.width / 2, VIEW.wide ? VIEW.y0 + 30 : 46, MARK.width * k, MARK.height * k); }
}
// a reel cut from a long story: MAP = [[out, in, length], ...] (seconds). The film time of the reel -> the time in the story.
// Every picture is a pure function of story time, so a cut in the voice is the same cut in the picture.
const segAt = (tc) => { let m = MAP[0]; for (const q of MAP) if (tc >= q[0]) m = q; return m; };
function storyTime(tc) { if (!MAP) return tc; const [o, i] = segAt(tc); return i + Math.max(0, tc - o); }
const shown = (t0, tc) => !MAP || t0 > segAt(tc)[1] + 0.3;          // was the scene before this one on screen? if not: no transition from it
function cutDip(tc) { if (!MAP) return; for (const [o] of MAP.slice(1)) { const a = 0.9 * clamp(1 - Math.abs(tc - o) / 0.14); if (a > 0) { ctx.fillStyle = `rgba(6,5,8,${a})`; ctx.fillRect(VIEW.x0, VIEW.y0, VIEW.w, VIEW.h); } } }
function scene(g, S, t) {
  const v = view(S, t);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); B.draw(g, S, v); g.restore();
  for (const f of S.ui.fx) { const e = env(t, f.t0, f.t1, 0.5, 0.6); if (e > 0) (B.fx?.[f.kind] || FX[f.kind])?.(g, v, e); }
  if (!B.ownWaves) for (const w of v.waves) callLight(g, v, w);
  bubbles(g, S, v);
}
const proj = (v, x, y, depth) => (B.project || project)(v, x, y, depth);
// the call to prayer: rings of warm light from a minaret, never a person
function callLight(g, v, w) {
  const p = proj(v, w.x, w.y, 6), LK = B.LOOK || {};
  g.save(); g.globalCompositeOperation = 'screen';
  for (let i = 0; i < 4; i++) { const k = w.k - i * 0.34; if (k <= 0) continue; const r = k * 640, a = 0.5 * Math.max(0, 1 - r / 2200) * clamp(k / 0.15), wd = 34 + r * 0.05;
    const gr = g.createRadialGradient(p.x, p.y, Math.max(0, r - wd), p.x, p.y, r + wd); gr.addColorStop(0, rgba(LK.call || '#ffe2ab', 0)); gr.addColorStop(0.5, rgba(LK.call || '#ffe2ab', a)); gr.addColorStop(1, rgba(LK.call || '#ffe2ab', 0));
    g.fillStyle = gr; g.fillRect(VIEW.x0, VIEW.y0, VIEW.w, VIEW.h); }
  g.restore(); glow(g, p.x, p.y, 420, LK.call || '#ffe2ab', 0.5 * env(w.k, 0, 4, 0.2, 1.5));
}

// ================================================================ transitions: each one is something that happens on screen
const TR = { cut: [0], dip: [0.36], whip: [0.34], push: [0.62], light: [1.0], sweep: [0.72], rewind: [0.8] };
function transition(kind, u, P, S, t) {
  const g = ctx, first = u < 0.5, a = stageCtx(LA), { x0: X, y0: Y, w: W, h: H } = VIEW;
  const one = (S2) => { a.setTransform(1, 0, 0, 1, 0, 0); a.globalAlpha = 1; a.globalCompositeOperation = 'source-over'; a.clearRect(X, Y, W, H); scene(a, S2, t); return LA; };
  if (kind === 'dip') { g.drawImage(one(first ? P : S), X, Y); g.fillStyle = `rgba(6,5,8,${0.92 * (1 - Math.abs(u - 0.5) * 2)})`; g.fillRect(X, Y, W, H); return; }
  if (kind === 'light') {
    g.drawImage(one(first ? P : S), X, Y); const k = 1 - Math.abs(u - 0.5) * 2, gut = first ? 0.18 * Math.max(0, Math.sin(u * 46)) : 0.12 * Math.max(0, Math.sin(u * 38));
    g.save(); g.globalCompositeOperation = 'multiply'; const c = Math.round(255 * clamp(1 - k * 1.05 - gut * (1 - k)));
    g.fillStyle = `rgb(${c},${Math.round(c * 0.93)},${Math.round(c * 0.86)})`; g.fillRect(X, Y, W, H); g.restore(); return;
  }
  if (kind === 'whip' || kind === 'rewind') {
    const dir = kind === 'rewind' ? -1 : 1, im = one(first ? P : S), e = first ? ease.inCubic(u * 2) : 1 - ease.outCubic(u * 2 - 1), sh = dir * (first ? -1 : 1) * e * W * (kind === 'rewind' ? 1.2 : 0.8), n = 1 + Math.round(e * 11), sm2 = e * 300;
    for (let i = 0; i < n; i++) { g.globalAlpha = 1 / (i + 1); const x = sh + (n > 1 ? (i / (n - 1) - 0.5) * sm2 : 0); g.drawImage(im, X + x, Y); g.drawImage(im, X + (x > 0 ? x - W : x + W), Y); }
    g.globalAlpha = 1; if (kind === 'rewind') { g.fillStyle = `rgba(255,240,215,${0.16 * e})`; for (let i = 0; i < 14; i++) g.fillRect(X, Y + (i * 173 + u * 2600) % H, W, 3); } return;
  }
  if (kind === 'sweep') {
    g.drawImage(one(first ? P : S), X, Y); const col = B.LOOK?.sweep || '#0b090c', w = W * 1.9, x = X + lerp(-w - 160, W + 160, ease.inOutSine(u)), gr = g.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(0.14, rgba(col, 0.97)); gr.addColorStop(0.5, rgba(col, 1)); gr.addColorStop(0.86, rgba(col, 0.97)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr; g.fillRect(x, Y, w, H); return;
  }
  // push: the camera goes into the lit opening at the centre, which becomes the next place
  g.drawImage(one(S), X, Y); const b = stageCtx(LB), e = ease.inOutCubic(u), r = 30 + 1500 * e ** 1.6, k = 1 + 2.4 * e, cy = VIEW.wide ? 800 : 720;
  b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(X, Y, W, H); const im = (a.setTransform(1, 0, 0, 1, 0, 0), a.clearRect(X, Y, W, H), scene(a, P, t), LA);
  b.setTransform(k, 0, 0, k, 540 - 540 * k, cy - cy * k); b.drawImage(im, X, Y); b.setTransform(1, 0, 0, 1, 0, 0);
  b.globalCompositeOperation = 'destination-out'; const gr = b.createRadialGradient(540, cy, r * 0.55, 540, cy, r); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = gr; b.fillRect(X, Y, W, H);
  g.drawImage(LB, X, Y); glow(g, 540, cy, r * 1.5, B.LOOK?.call || '#ffe2ab', 0.55 * (1 - e));
}

// ================================================================ particles: they live on the slowed clock, in three depths
const drops = (v, n, seed, fn) => { for (let i = 0; i < n; i++) { const d = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0.55; fn(i, d, rnd(i, seed), rnd(i, seed + 1), rnd(i, seed + 2)); } };
const dot = (g, x, y, r, col, a, soft) => { if (soft) return glow(g, x, y, r * 3.2, col, a * 0.7, 'source-over'); g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const wrap = (x, m) => ((x % m) + m) % m;
const VX = () => VIEW.x0, VY = () => VIEW.y0, VW = () => VIEW.w, VH = () => VIEW.h;
export const FX = {
  snow(g, v, e) { drops(v, 90, 11, (i, d, a, b, c) => dot(g, VX() + wrap(a * VW() + Math.sin(v.tau * 0.9 + i) * 26 * d - v.cam.x * 0.1 * d, VW() + 60) - 30, VY() + wrap(b * VH() + v.tau * (60 + 90 * c) * d, VH() + 60) - 30, 2.2 * d + 1, '#ffffff', 0.7 * e, d > 1.5)); },
  rain(g, v, e) { g.save(); g.lineCap = 'round'; drops(v, 110, 13, (i, d, a, b, c) => { const x = VX() + wrap(a * VW() + v.tau * -120 * d, VW() + 80) - 40, y = VY() + wrap(b * VH() + v.tau * (1300 + 500 * c) * d, VH() + 120) - 60; g.strokeStyle = rgba('#b9d2ee', 0.34 * e * Math.min(1, d)); g.lineWidth = 1.2 + d; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7 * d, y + 46 * d); g.stroke(); }); g.restore(); },
  motes(g, v, e) { drops(v, 46, 17, (i, d, a, b, c) => dot(g, VX() + wrap(a * VW() + Math.sin(v.tau * 0.5 + i) * 30, VW()), VY() + VH() * (VIEW.wide ? 1 : 0.75) - wrap(b * VH() * 0.75 + v.tau * (10 + 16 * c) * d, VH() * (VIEW.wide ? 1 : 0.75)), 1.6 * d + 0.8, B.LOOK?.mote || '#ffe6b4', (0.2 + 0.5 * n1(v.tau * 0.8 + i, 3)) * e, d > 1.5)); },
  dust(g, v, e) { drops(v, 60, 19, (i, d, a, b, c) => dot(g, VX() + wrap(a * VW() + v.tau * (26 + 40 * c) * d, VW() + 40) - 20, 500 + b * 900 + Math.sin(v.tau + i) * 16, 1.5 * d + 0.8, '#e8d2a6', 0.42 * e, d > 1.5)); },
  embers(g, v, e) { drops(v, 46, 23, (i, d, a, b, c) => { const u = wrap(b + v.tau * (0.10 + 0.12 * c), 1); dot(g, 200 + a * 700 + Math.sin(v.tau * 2 + i) * 30 * u, 1120 - u * 900, (2.4 * d + 1) * (1 - u * 0.6), '#ffab52', (1 - u) * e, d > 1.5); }); },
  leaves(g, v, e) { drops(v, 26, 29, (i, d, a, b, c) => { const x = VX() + wrap(a * VW() + v.tau * 60 * d + Math.sin(v.tau * 1.3 + i) * 50, VW() + 80) - 40, y = VY() + wrap(b * VH() + v.tau * (70 + 50 * c) * d, VH() + 80) - 40; g.save(); g.translate(x, y); g.rotate(v.tau * (1 + c) + i); g.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(v.tau * 1.7 + i))); g.fillStyle = rgba(['#b5702f', '#c98d3a', '#7f8a45'][i % 3], 0.85 * e); g.beginPath(); g.ellipse(0, 0, 13 * d, 6 * d, 0, 0, TAU); g.fill(); g.restore(); }); },
  stars(g, v, e) { drops(v, 60, 31, (i, d, a, b) => dot(g, VX() + a * VW(), VY() + (VIEW.wide ? 10 + b * 420 : 60 + b * 620), 1.1 + 0.8 * d, '#fff4d8', e * (0.25 + 0.75 * n1(v.tau * 1.4 + i, 5)), false)); },
  smoke(g, v, e) { drops(v, 16, 37, (i, d, a, b, c) => { const u = wrap(b + v.tau * 0.09 * (0.6 + c), 1); glow(g, (VIEW.wide ? 40 + a * 1000 : 240 + a * 620) + Math.sin(v.tau * 0.6 + i) * 60 * u, 1120 - u * 820, 90 + 190 * u, '#a7a3a6', 0.22 * e * Math.sin(u * Math.PI), 'source-over'); }); },
  sparkle(g, v, e) { drops(v, 26, 41, (i, d, a, b, c) => { const u = wrap(b + v.tau * 0.4, 1), an = a * TAU, r = 60 + u * 330; dot(g, 540 + Math.cos(an) * r, 640 + Math.sin(an) * r * 0.7 - u * 60, 2 * d + 1, '#ffeab8', (1 - u) * e, d > 1.5); }); },
  glow(g, v, e) { glow(g, 540, 700, 760, B.LOOK?.call || '#ffe2ab', 0.42 * e); },
  birds(g, v, e) { g.save(); g.strokeStyle = rgba(B.LOOK?.bird || '#2b2a33', 0.75 * e); g.lineWidth = 3; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = VX() + wrap(rnd(i, 43) * VW() + v.tau * (46 + 14 * i), VW() + 200) - 100, y = (VIEW.wide ? 370 : 330) + rnd(i, 44) * 210 + Math.sin(v.tau + i) * 12, w = 13 + 5 * rnd(i, 45), f = Math.sin(v.tau * 7 + i * 2) * 7; g.beginPath(); g.moveTo(x - w, y - f); g.quadraticCurveTo(x - w * 0.4, y - 5, x, y); g.quadraticCurveTo(x + w * 0.4, y - 5, x + w, y - f); g.stroke(); } g.restore(); },
  fog(g, v, e) { drops(v, 9, 47, (i, d, a, b) => glow(g, VX() + wrap(a * 1700 + v.tau * 16 * (1 + d), VW() + 820) - 400, 820 + b * 380, 420, '#dfe4ea', 0.16 * e, 'source-over', 0.42)); },
};

// ================================================================ icons over a head: a small lit plate with one line icon
const P2 = (s) => new Path2D(s);
export const ICON = {
  question: 'M-13,-14 a13,13 0 1 1 18,12 q-5,3 -5,10 M0,20 l0,1', exclaim: 'M0,-26 L0,8 M0,20 l0,1', check: 'M-20,0 L-6,15 L22,-16', cross: 'M-16,-16 L16,16 M16,-16 L-16,16',
  heart: 'M0,20 C-34,-4 -20,-30 0,-12 C20,-30 34,-4 0,20 Z', heart_broken: 'M0,20 C-34,-4 -20,-30 0,-12 C20,-30 34,-4 0,20 Z M0,-12 L-7,-2 L6,5 L0,20', idea: 'M-9,12 L9,12 M-6,20 L6,20 M-8,6 C-24,-8 -14,-28 0,-28 C14,-28 24,-8 8,6 Z',
  clock: 'M22,0 A22,22 0 1 1 -22,0 A22,22 0 1 1 22,0 M0,-13 L0,0 L10,6', money: 'M-24,-13 H24 V13 H-24 Z M7,0 A7,7 0 1 1 -7,0 A7,7 0 1 1 7,0', phone: 'M-11,-24 H11 V24 H-11 Z M-3,17 H3', chat: 'M-24,-18 H24 V10 H-2 L-12,20 V10 H-24 Z', home: 'M-24,0 L0,-22 L24,0 M-16,-6 V20 H16 V-6',
  up: 'M0,22 V-22 M-15,-7 L0,-22 L15,-7', down: 'M0,-22 V22 M-15,7 L0,22 L15,7', star: 'M0,-24 L7,-8 L24,-7 L11,4 L15,21 L0,12 L-15,21 L-11,4 L-24,-7 L-7,-8 Z', dots: 'M-15,0 l0,1 M0,0 l0,1 M15,0 l0,1', plus: 'M0,-18 V18 M-18,0 H18', minus: 'M-18,0 H18',
  sun: 'M10,0 A10,10 0 1 1 -10,0 A10,10 0 1 1 10,0 M0,-24 V-18 M0,18 V24 M-24,0 H-18 M18,0 H24 M-17,-17 L-13,-13 M13,13 L17,17 M17,-17 L13,-13 M-13,13 L-17,17', zzz: 'M-20,-2 H-6 L-20,16 H-6 M4,-20 H20 L4,-2 H20', eye_off: 'M-24,0 Q0,-24 24,0 Q0,24 -24,0 M-18,-18 L18,18', gift: 'M-20,-6 H20 V20 H-20 Z M0,-6 V20 M0,-6 C-18,-26 -22,-6 0,-6 C22,-6 18,-26 0,-6', angry: 'M-18,-8 L-4,-14 L-8,2 L6,-4 L0,14 L18,6', snow: 'M0,-22 V22 M-19,-11 L19,11 M19,-11 L-19,11' };
function bubbles(g, S, v) {
  for (const b of S.ui.bubbles) {
    const e = env(v.t, b.t0, b.t1, 0.3, 0.3, ease.outBack), A = v.byId[b.who]; if (e <= 0 || !A) continue;
    const top = (A.h ?? 160) - (A.pose?.drop || 0) * (CHAR_H / 290) * (A.ks || 1) + 74, p = proj(v, A.x + (A.dir || 1) * 34, top, A.depth), LK = B.LOOK || {};
    const x = clamp(p.x, VIEW.x0 + 150, VIEW.x1 - 150), y = clamp(p.y, VIEW.y0 + (VIEW.wide ? 90 : 230), 1000);
    g.save(); g.translate(x, y + Math.sin(v.t * 2.4) * 4); g.scale(e * 1.25, e * 1.25);
    g.fillStyle = LK.plate || 'rgba(16,12,18,0.62)'; g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.fill(); g.strokeStyle = rgba(LK.accent || '#ffc46a', 0.65); g.lineWidth = 2; g.stroke();
    g.strokeStyle = b.icon === 'cross' || b.icon === 'heart_broken' || b.icon === 'angry' ? LK.bad || '#ff8f73' : b.icon === 'check' || b.icon === 'plus' ? LK.good || '#a9dba0' : LK.ink || '#fff3df';
    g.lineWidth = 5.5; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(P2(ICON[b.icon] || ICON.dots)); g.restore();
  }
}

// ================================================================ words on screen
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩', arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);
const norm = (w) => w.replace(/[^\u0621-\u064A]/g, ''), isKey = (w) => { const n = norm(w); return (D.emphasis || []).some((k) => n === norm(k) || (norm(k).length > 3 && n.includes(norm(k)))); };
const CAP = () => ({ font: '800 {px}px "Tajawal"', px: 74, maxW: 850, lineWords: 4, lineLetters: 24, ink: '#fff3df', dim: 0.3, key: '#ffc46a', plate: 'rgba(10,8,14,0.52)', edge: null, radius: 30, ...(B.CAP || {}), ...(VIEW.wide ? { px: 58, maxW: 1280, lineWords: 7, lineLetters: 42 } : {}) });
function phrases(ws) {
  const out = [], { lineWords, lineLetters } = CAP(), told = ws.some((w) => w.br); let cur = [];      // told: tales_common.break_lines has already chosen the lines
  for (const w of ws) {
    if (told) { cur.push(w); if (w.br) { out.push(cur); cur = []; } continue; }
    const p = cur[cur.length - 1], len = cur.reduce((a, b) => a + b.w.length, 0);
    if (cur.length && (cur.length >= lineWords || len + w.w.length > lineLetters || w.s - p.e > 0.35 || /[.؟?!]$/.test(p.w))) { out.push(cur); cur = []; }
    cur.push(w);
  }
  if (cur.length) out.push(cur);
  return out.map((p, i) => ({ words: p, t0: p[0].s - 0.12, t1: i + 1 < out.length ? Math.min(out[i + 1][0].s - 0.12, p[p.length - 1].e + 1.1) : p[p.length - 1].e + 1.0 }));
}
function captions(t) {
  const p = PH.find((x) => t >= x.t0 && t < x.t1); if (!p) return;
  const c = CAP(), a = Math.min(clamp((t - p.t0) / 0.12), clamp((p.t1 - t) / 0.12)); if (a <= 0) return;
  let px = c.px; const set = () => (ctx.font = c.font.replace('{px}', px)); ctx.save(); set();
  const meas = () => { const sp = ctx.measureText(' ').width, w = p.words.map((x) => ctx.measureText(x.w).width); return [sp, w, w.reduce((m, n) => m + n, 0) + sp * (w.length - 1)]; };
  let [sp, wd, total] = meas(); if (total > c.maxW) { px = Math.floor(px * c.maxW / total); set(); [sp, wd, total] = meas(); }
  const CAP_CY = VIEW.cap; ctx.globalAlpha = a; const bw = total + 76, bh = px * 1.62;
  if (B.capPlate) B.capPlate(ctx, 540, CAP_CY, bw, bh, a); else { ctx.fillStyle = c.plate; ctx.beginPath(); ctx.roundRect(540 - bw / 2, CAP_CY - bh / 2, bw, bh, c.radius); ctx.fill(); if (c.edge) { ctx.strokeStyle = c.edge; ctx.lineWidth = 2; ctx.stroke(); } }
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.direction = 'rtl'; let x = 540 + total / 2; const y = CAP_CY + px * 0.31;
  p.words.forEach((w, i) => { const u = clamp((t - (w.s - 0.08)) / 0.13); x -= wd[i];
    ctx.globalAlpha = a * lerp(c.dim, 1, u); ctx.fillStyle = u > 0 && (isKey(w.w) || (t >= w.s - 0.08 && t < w.e + 0.02)) ? c.key : c.ink; ctx.textAlign = 'right'; ctx.fillText(w.w, x + wd[i], y); x -= sp; });
  ctx.restore();
}
function drawLabels(S, t) {
  const c = CAP();
  for (const l of S.ui.labels) { const e = env(t, l.t0, l.t1, 0.28, 0.25, ease.outBack); if (e <= 0) continue;
    ctx.save(); ctx.translate(clamp(l.x, VIEW.x0 + 230, VIEW.x1 - 230), clamp(l.y, VIEW.y0 + (VIEW.wide ? 120 : 260), 1040)); ctx.scale(lerp(0.9, 1, e), lerp(0.9, 1, e)); ctx.globalAlpha = clamp(e); ctx.font = '800 58px "Tajawal"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    const w = ctx.measureText(l.text).width + 64; if (B.capPlate) B.capPlate(ctx, 0, 0, w, 96, 1); else { ctx.fillStyle = c.plate; ctx.beginPath(); ctx.roundRect(-w / 2, -48, w, 96, 26); ctx.fill(); }
    ctx.fillStyle = c.key; ctx.fillText(l.text, 0, 4); ctx.restore(); }
}
// the cover of a night story is also a small picture among others: its scene is shown clearly lighter than in the film, a scene by day as it is.
// The measure is the mean of the cover's first frame, so that nothing flickers while the cover stands
let liftBy = 0;
function lift() {
  const { x0, y0, w, h } = VIEW, c = cv(ctx.canvas.width, ctx.canvas.height), x = c.getContext('2d'); x.drawImage(ctx.canvas, 0, 0);
  if (!liftBy) { const m = cv(32, 18), q = m.getContext('2d'); q.drawImage(c, 0, 0, 32, 18); const d = q.getImageData(0, 0, 32, 18).data; let a = 0; for (let i = 0; i < d.length; i += 4) a += 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; liftBy = clamp(90 / Math.max(1, a / 576), 1, 1.62); console.log('cover mean', (a / 576).toFixed(0), 'lift', liftBy.toFixed(2)); }
  const u = (liftBy - 1) / 0.62; if (u < 0.05) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `brightness(${liftBy}) contrast(${1 + 0.06 * u}) saturate(${1 + 0.22 * u})`; ctx.drawImage(c, x0, y0, w, h); ctx.restore();
}
function drawCounters(S, t) {
  const c = CAP();
  for (const k of S.ui.counters) { const e = env(t, k.t0, k.t1, 0.3, 0.3); if (e <= 0) continue; const n = Math.round(k.n * ease.outCubic(prog(t, k.t0, k.t0 + 0.7)));
    ctx.save(); ctx.globalAlpha = e; ctx.font = '150px "Lalezar"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = c.key; ctx.fillText(arNum(n), VIEW.wide ? VIEW.x1 - 300 : 860, VIEW.wide ? VIEW.y0 + 220 : 330); ctx.restore(); }
}
function drawCover(t) {
  const a = t < D.cover ? 1 : 1 - (t - D.cover) / 0.45; if (a <= 0) return; const c = CAP(), dk = B.LOOK?.cover || '#0c0910';
  ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(0, 1080, 0, H); g.addColorStop(0, rgba(dk, 0)); g.addColorStop(0.26, rgba(dk, 0.82)); g.addColorStop(1, rgba(dk, 0.96)); ctx.fillStyle = g; ctx.fillRect(0, 1080, W, H - 1080);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
  let px = 158; ctx.font = `700 ${px}px "Aref Ruqaa"`; const w = ctx.measureText(D.title).width; if (w > 930) { px = Math.floor(px * 930 / w); ctx.font = `700 ${px}px "Aref Ruqaa"`; }
  const ys = Math.min(1300, 1474 - ctx.measureText(D.title).actualBoundingBoxAscent - 42), title = ctx.font;   // tall letters stay clear of the series name
  ctx.font = '700 52px "Tajawal"'; ctx.fillStyle = c.key; ctx.fillText(D.series, 540, ys); const sw = ctx.measureText(D.series).width / 2 + 34;
  ctx.strokeStyle = rgba(c.key, 0.7); ctx.lineWidth = 2.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + s * sw, ys); ctx.lineTo(540 + s * (sw + 96), ys); ctx.stroke(); }
  ctx.font = title;
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 26; ctx.fillStyle = c.ink; ctx.fillText(D.title, 540, 1474); ctx.shadowBlur = 0;
  ctx.font = '700 38px "Tajawal"'; ctx.fillStyle = rgba(c.ink, 0.82); ctx.fillText(D.credit, 540, 1604); ctx.restore();
}

// the cover of a desktop film (it is also the YouTube thumbnail): the picture on the left, the title large on the right
function drawCoverWide(t) {
  const a = t < D.cover ? 1 : 1 - (t - D.cover) / 0.45; if (a <= 0) return; const c = CAP(), dk = B.LOOK?.cover || '#0c0910', { x1, y0, h } = VIEW, J = /^j\d/.test(D.id), cx = x1 - (J ? 450 : 480), maxW = J ? 800 : 820;
  ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(x1, 0, x1 - 1330, 0); g.addColorStop(0, rgba(dk, J ? 0.93 : 0.96)); g.addColorStop(J ? 0.56 : 0.62, rgba(dk, J ? 0.74 : 0.84)); g.addColorStop(J ? 0.86 : 1, rgba(dk, 0)); ctx.fillStyle = g; ctx.fillRect(x1 - 1330, y0, 1330, h);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl'; const F = (px) => (ctx.font = `700 ${px}px "Aref Ruqaa"`), wd = (s2) => ctx.measureText(s2).width;
  // one line when it is still large, else the most even split in two
  const ws = D.title.split(' '); let px = J ? 236 : 176, lines = [D.title]; F(px); if (wd(D.title) > maxW && ws.length > 1) { let best = null; for (let i = 1; i < ws.length; i++) { const L = [ws.slice(0, i).join(' '), ws.slice(i).join(' ')], m = Math.max(...L.map(wd)); if (!best || m < best[0]) best = [m, L]; } lines = best[1]; }
  const m = Math.max(...lines.map(wd)); if (m > maxW) { px = Math.floor(px * maxW / m); F(px); } const lh = px * 1.24, mid = y0 + h * 0.5, top = mid - (lines.length - 1) * lh / 2;
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 26; ctx.fillStyle = c.ink; const asc = ctx.measureText(lines[0]).actualBoundingBoxAscent; lines.forEach((l, i) => ctx.fillText(l, cx, top + i * lh)); ctx.shadowBlur = 0;
  const ys = Math.min(top - px * 0.5 - 96, top - asc - 52),   // tall letters (the calligraphic lam) stay clear of the series name
    yc = top + (lines.length - 1) * lh + px * 0.5 + 92; ctx.font = '700 50px "Tajawal"'; ctx.fillStyle = c.key; ctx.fillText(D.series, cx, ys); const sw = wd(D.series) / 2 + 32;
  ctx.strokeStyle = rgba(c.key, 0.7); ctx.lineWidth = 2.5; for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + s2 * sw, ys); ctx.lineTo(cx + s2 * (sw + 110), ys); ctx.stroke(); }
  ctx.font = '700 38px "Tajawal"'; ctx.fillStyle = rgba(c.ink, 0.86); ctx.fillText(D.credit, cx, yc); ctx.restore();
}

// ================================================================ film finish
function buildPost() {
  const P = { grain: 0.05, vignette: 0.42, ...(B.POST || {}) }; B._post = P;
  const { w: W, h: H, wide } = VIEW;
  for (let k = 0; k < 4; k++) { const c = cv(W / 2, H / 2), x = c.getContext('2d'), im = x.createImageData(W / 2, H / 2); for (let i = 0, n = (W / 2) * (H / 2); i < n; i++) { const q = 128 + (hash(i * 7 + k * 91573) - 0.5) * 190; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = q; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); GRAIN.push(c); }
  VIG = cv(W, H); const x = VIG.getContext('2d'); if (wide) { x.setTransform(1.5, 0, 0, 1, 960 - 1.5 * 540, 500 - 820); } const g = wide ? x.createRadialGradient(540, 820, 330, 540, 850, 800) : x.createRadialGradient(540, 820, 520, 540, 860, 1330); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.6, `rgba(5,3,8,${P.vignette * 0.45})`); g.addColorStop(1, `rgba(5,3,8,${P.vignette})`); x.fillStyle = g; x.fillRect(-W, -H, 4 * W, 4 * H);
}
// fear 0..1 (horror stories): the night closes in from the edges and breathes, the colours go cold, mist crawls over the ground.
// Drawn over the world and under the words; nothing in it has a shape.
let MIST;
function dread(t, f) {
  if (!(f > 0.01)) return; const { x0, y0, w, h, wide } = VIEW;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgb(${Math.round(255 - 92 * f)},${Math.round(255 - 62 * f)},${Math.round(255 - 18 * f)})`; ctx.fillRect(x0, y0, w, h);
  if (D.style !== 'shadow_play') {
    if (!MIST) { MIST = cv(1024, 256); const x = MIST.getContext('2d'); for (let i = 0; i < 90; i++) { const cx = hash(i * 17 + 3) * 1024, cy = 90 + hash(i * 31 + 5) * 150, rx = 60 + hash(i * 13 + 9) * 130, ry = 14 + hash(i * 7 + 1) * 34, a = 0.05 + hash(i * 5 + 2) * 0.09; for (const o of [-1024, 0, 1024]) { x.save(); x.translate(cx + o, cy); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(190,205,232,${a})`); g.addColorStop(1, 'rgba(190,205,232,0)'); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); } } }
    ctx.globalCompositeOperation = 'screen';
    for (const [k, sp, yy, sc, a] of [[0, 13, 0.52, 2.1, 0.5], [1, -21, 0.62, 2.7, 0.7], [2, 34, 0.74, 3.4, 0.6]]) { const W2 = 1024 * sc, H2 = 256 * sc * (wide ? 0.62 : 0.8), off = (((t * sp * (0.6 + f) + k * 511) % W2) + W2) % W2; ctx.globalAlpha = a * f * (0.8 + 0.2 * Math.sin(t * 0.7 + k * 2.1)); for (let x = x0 - off; x < x0 + w; x += W2) ctx.drawImage(MIST, x, y0 + h * yy, W2, H2); }
  }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; const cx = x0 + w / 2, cy = y0 + h * 0.52, R = Math.hypot(w, h) / 2, b = 0.02 * Math.sin(t * 1.9) + 0.012 * n1(t * 0.8, 77), g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, 'rgba(2,3,10,0)'); g.addColorStop(clamp(0.52 - 0.2 * f + b), 'rgba(2,3,10,0)'); g.addColorStop(clamp(0.82 - 0.1 * f + b), `rgba(2,3,10,${0.5 * f})`); g.addColorStop(1, `rgba(2,3,10,${0.88 * f})`);
  ctx.translate(cx, cy); ctx.scale(R, R * (wide ? 0.8 : 1)); ctx.fillStyle = g; ctx.fillRect(-2, -2, 4, 4); ctx.restore();
}
function post(t) {
  ctx.drawImage(VIG, VIEW.x0, VIEW.y0); const f = Math.floor(t * D.fps + 1e-6), P = B._post; if (P.grain <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = P.grain; ctx.imageSmoothingEnabled = false; const ox = Math.floor(rnd(f, 71) * 200), oy = Math.floor(rnd(f, 72) * 200); ctx.drawImage(GRAIN[f % 4], VIEW.x0 - ox, VIEW.y0 - oy, VIEW.w + 200, VIEW.h + 200); ctx.restore();
}
