// Podcast reels renderer (series «علاقات»): renderAt(t) draws one 1080x1920 frame of a kind:"podcast" render_data
// (written by pipeline/podcast_prepare.py from a storyboard, docs/podcast_reels/STORYBOARD.md) as a pure function
// of t. Faceless puppets (puppet.js) act in sets with props (podcast_world.js); the guest's voice is the soundtrack.
// Text rule: this file types no sentence. It draws the transcript words (captions, labels), digits (counters) and
// the strings given in render_data (title, series, credit) exactly as given.
import { TAU, clamp, lerp, prog, ease, hash, rgba, mixHex, env } from './util.js';
import { drawPuppet, idlePose, walkPose, blendPose, gestureOver, seatLegs, keyed, distance, roundRect, TWO_HANDS, BONE } from './puppet.js';
import { STYLES, SETS, SEATS, begin, drawProp, drawHandProp, HAND_PROPS, skinFor, kindScale, glow, cloud } from './podcast_world.js';

const W = 1080, H = 1920;
let D, cv, ctx, S, SC = [], PH = [], LAYER = null, LAYER2 = null, TEX = {};
const R = (window.R = { ready: false, fontsOk: {}, warnings: [], init, renderAt, get duration() { return D?.duration; } });
const AR_UI = '"Tajawal"', AR_BIG = '"Lalezar"', AR_BOOK = '"Scheherazade New"', AR_RUQ = '"Aref Ruqaa"';
const lin = (u) => u;
const sm = (u) => u * u * (3 - 2 * u);

// ================================================================ init and timeline compilation
async function init(data) {
  D = data;
  if (D.kind !== 'podcast') throw new Error('podcast.html renders render_data of kind "podcast" only');
  S = STYLES[D.style];
  if (!S) throw new Error('unknown style ' + D.style);
  cv = document.getElementById('c'); ctx = cv.getContext('2d');
  const probe = [D.title, D.series, D.credit, ...D.words.map((w) => w.w)].join(' ') || 'x';
  const specs = [[`700 60px ${AR_UI}`, probe], [`800 60px ${AR_UI}`, probe], [`60px ${AR_BIG}`, probe], [`60px ${AR_BOOK}`, probe], [`700 60px ${AR_RUQ}`, probe]];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f] of specs) R.fontsOk[f] = document.fonts.check(f);
  compile();
  // words marked hide (a Quran quote or a hand-marked hadith quote) are heard but never shown as captions
  PH = phrases(D.words.filter((w) => !w.hide));
  buildTextures();
  R.ready = true;
}

function ramp(keys, t, v, dur) {
  const cur = keyed(keys, t);
  while (keys.length && keys[keys.length - 1][0] > t) keys.pop();
  keys.push([t, cur], [t + Math.max(0.01, dur), v]);
}
const OFF_L = -260, OFF_R = 1340;

function compile() {
  const n = D.scenes.length, end = D.clip_duration;
  SC = D.scenes.map((sc, i) => {
    const t0 = sc.at, t1 = i + 1 < n ? D.scenes[i + 1].at : end + 10;
    const sceneSeats = sc.set === 'home' ? SEATS.home.map(([x, h]) => ({ x: x + 0, h })) : [];
    const props = {};
    for (const p of sc.props || []) {
      props[p.id] = { id: p.id, kind: p.kind, s: p.s ?? 1, dir: p.dir ?? 1, x: [[t0, p.x ?? 540]], y: [[t0, p.y ?? 0]], st: [[t0, p.state ?? (p.kind === 'gears' ? 1 : 0)]],
        a: [[t0, p.hidden ? 0 : 1]], holder: [[t0, p.held_by || null]], x2: p.x2, y2: p.y2, front: p.kind === 'bars' };
      if (p.kind === 'chair' || p.kind === 'bench') sceneSeats.push({ x: p.x ?? 540, h: 60 * (p.s ?? 1) });
    }
    const actors = {};
    for (const [id, c] of Object.entries(sc.cast || {})) {
      const meta = D.cast[id] || { kind: 'man', look: 1 };
      const kind = meta.kind || 'man';
      actors[id] = { id, kind, skin: skinFor(D.style, kind, meta.look), ks: kindScale(kind), seed: hash(id.charCodeAt(0) * 13) * 6,
        x: [[t0, c.x ?? 540]], dir: [[t0, c.dir ?? 1]], gest: [], sit: [[t0, c.pose === 'sit' ? 1 : 0]], kneel: [[t0, c.pose === 'kneel' ? 1 : 0]],
        a: [[t0, c.hidden ? 0 : 1]], runs: [], talks: [], seatH: 60, elder: kind === 'elder' || kind === 'elder_woman' };
      const A = actors[id];
      if (c.pose === 'sit') A.seatH = seatHeight(sc, sceneSeats, c.x ?? 540);
    }
    // a cast member named by a beat but not placed in the scene starts off stage (hidden) and comes on with enter/show
    for (const b of sc.beats || []) for (const who of [b.who, b.from, b.to]) {
      if (!who || actors[who] || !D.cast[who]) continue;
      const kind = D.cast[who].kind || 'man';
      actors[who] = { id: who, kind, skin: skinFor(D.style, kind, D.cast[who].look), ks: kindScale(kind), seed: hash(who.charCodeAt(0) * 13) * 6,
        x: [[t0, OFF_R]], dir: [[t0, -1]], gest: [], sit: [[t0, 0]], kneel: [[t0, 0]], a: [[t0, 0]], runs: [], talks: [], seatH: 60, elder: kind === 'elder' || kind === 'elder_woman' };
    }
    const cam = { z: [[t0, sc.camera?.z ?? 1]], x: [[t0, sc.camera?.x ?? 540]] };
    const ui = { bubbles: [], fx: [], labels: [], counters: [], shakes: [], moods: [] };
    const curDir = (A, t) => { let d = A.dir[0][1]; for (const [tk, v] of A.dir) if (tk <= t) d = v; return d; };
    const setDir = (A, t, d) => { if (curDir(A, t) !== d) A.dir.push([t, d]); };
    const walk = (A, t, x, dur, run = false) => {
      const cur = keyed(A.x, t);
      const sp = (run ? 330 : A.elder ? 105 : 150) * A.ks ** 0.5;
      const d = dur ?? Math.max(0.5, Math.abs(x - cur) / sp);
      if (Math.abs(x - cur) > 2) setDir(A, t, x > cur ? 1 : -1);
      ramp(A.x, t, x, d);
      if (run) A.runs.push([t, t + d]);
      // standing up first if seated
      if (keyed(A.sit, t) > 0.01) ramp(A.sit, t - 0.01, 0, 0.5);
      if (keyed(A.kneel, t) > 0.01) ramp(A.kneel, t - 0.01, 0, 0.5);
      return d;
    };
    for (const b of (sc.beats || []).slice().sort((p, q) => p.at - q.at)) {
      const t = b.at, A = actors[b.who], dur = b.dur;
      switch (b.do) {
        case 'walk_to': if (A) walk(A, t, b.x, dur); break;
        case 'run_to': if (A) walk(A, t, b.x, dur, true); break;
        case 'enter': if (A) { const x0 = b.from === 'right' ? OFF_R : OFF_L; while (A.x.length && A.x[A.x.length - 1][0] >= t) A.x.pop(); A.x.push([t - 0.001, x0]); ramp(A.a, t - 0.01, 1, 0.01); A.dir.push([t - 0.001, b.from === 'right' ? -1 : 1]); walk(A, t, b.x ?? 540, dur); } break;
        case 'exit': if (A) { const d = walk(A, t, b.to === 'right' ? OFF_R : OFF_L, dur); ramp(A.a, t + d - 0.2, 0, 0.2); } break;
        case 'turn': if (A) A.dir.push([t, -curDir(A, t)]); break;
        case 'face': if (A) setDir(A, t, b.dir >= 0 ? 1 : -1); break;
        case 'gesture': if (A) A.gest.push([t, t + (dur ?? 1.6), b.g]); break;
        case 'talk': if (A) { A.gest.push([t, t + (dur ?? 2), 'talk']); A.talks.push([t, t + (dur ?? 2)]); } break;
        case 'pose': if (A) {
          if (b.p === 'sit') { A.seatH = seatHeight(sc, sceneSeats, keyed(A.x, t)); ramp(A.sit, t, 1, 0.6); ramp(A.kneel, t, 0, 0.4); }
          else if (b.p === 'kneel') { ramp(A.kneel, t, 1, 0.6); ramp(A.sit, t, 0, 0.4); }
          else { ramp(A.sit, t, 0, 0.55); ramp(A.kneel, t, 0, 0.55); }
        } break;
        case 'show': if (A) ramp(A.a, t, 1, dur ?? 0.4); else if (props[b.id]) ramp(props[b.id].a, t, 1, dur ?? 0.4); break;
        case 'hide': if (A) ramp(A.a, t, 0, dur ?? 0.4); else if (props[b.id]) ramp(props[b.id].a, t, 0, dur ?? 0.4); break;
        case 'prop': if (props[b.id]) ramp(props[b.id].st, t, b.state, dur ?? 1.0); break;
        case 'move': if (props[b.id]) { if (b.x !== undefined) ramp(props[b.id].x, t, b.x, dur ?? 1.0); if (b.y !== undefined) ramp(props[b.id].y, t, b.y, dur ?? 1.0); } break;
        case 'hold': if (props[b.id]) props[b.id].holder.push([t, b.who]); break;
        case 'drop': if (props[b.id]) { props[b.id].holder.push([t, null]); props[b.id].x.push([t, b.x ?? keyed(actors[b.who]?.x || [[0, 540]], t)]); props[b.id].y.push([t, 0]); } break;
        case 'give': {
          const F = actors[b.from], To = actors[b.to];
          if (F) F.gest.push([t, t + 1.1, 'give']);
          if (To) To.gest.push([t + 0.15, t + 1.25, 'reach']);
          if (props[b.id]) props[b.id].holder.push([t + 0.6, b.to]);
        } break;
        case 'bubble': ui.bubbles.push({ t0: t, t1: t + (dur ?? 1.6), who: b.who, icon: b.icon }); break;
        case 'mood': ui.moods.push({ t, to: b.to, dur: dur ?? 1.0 }); break;
        case 'camera': if (b.z !== undefined) ramp(cam.z, t, b.z, dur ?? 1.5); if (b.x !== undefined) ramp(cam.x, t, b.x, dur ?? 1.5); break;
        case 'fx': ui.fx.push({ t0: t, t1: t + (dur ?? 2), kind: b.kind }); break;
        case 'label': ui.labels.push({ t0: t, t1: t + (dur ?? 2), text: b.text, x: b.x ?? 540, y: b.y ?? 700 }); break;
        case 'counter': ui.counters.push({ t0: t, t1: t + (dur ?? 2.5), n: b.n }); break;
        case 'shake_screen': ui.shakes.push({ t0: t, t1: t + (dur ?? 0.4) }); break;
        default: R.warnings.push(`unknown verb ${b.do}`);
      }
    }
    for (const A of Object.values(actors)) { A.dir.sort((p, q) => p[0] - q[0]); for (const P2 of Object.values(props)) P2.holder.sort((p, q) => p[0] - q[0]); }
    return { ...sc, t0, t1, actors, props, cam, ui };
  });
  // moods across the whole clip: each scene starts at its mood; mood beats ramp
  D.moodKeys = {};
  for (const m of ['cold', 'warm', 'night', 'dim', 'dusk', 'dawn', 'gray']) D.moodKeys[m] = [[0, 0]];
  for (const sc of SC) {
    for (const m of Object.keys(D.moodKeys)) { const k = D.moodKeys[m]; ramp(k, sc.t0, sc.mood === m ? 1 : 0, 0.02); }
    for (const mb of sc.ui.moods) for (const m of Object.keys(D.moodKeys)) ramp(D.moodKeys[m], mb.t, mb.to === m ? 1 : 0, mb.dur);
  }
}
function seatHeight(sc, seats, x) {
  if (sc.set === 'majlis') return 14;
  const near = seats.filter((s) => Math.abs(s.x - x) < 140).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  return near ? 60 : 14;
}

// ================================================================ frame
function renderAt(t) {
  t = clamp(t, 0, D.duration);
  const tc = t - D.cover;              // clip time (audio)
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, W, H);
  // the cover (thumbnail) shows the film's key moment (thumb_at), slowly alive, under the title; then the film starts
  const tw = t < D.cover ? (D.thumb_at ?? 0) + t * 0.3 : clamp(tc, -10, D.clip_duration + 10);
  const i = sceneIndex(Math.max(0, Math.min(tw, D.clip_duration - 0.001)));
  const sc = SC[i];
  const trD = TR_DUR[sc.transition] ?? 0;
  const tIn = tw - sc.t0;
  if (i > 0 && trD > 0 && tIn >= 0 && tIn < trD) transition(sc.transition, tIn / trD, SC[i - 1], sc, tw);
  else drawWorld(ctx, sc, tw, t);
  moodOverlay(tw);
  for (const s2 of [sc]) drawFx(s2, tw);
  drawLabels(sc, tw);
  drawCounters(sc, tw);
  CAPTION[D.style](tc);
  FRAME[D.style]?.(t);
  if (t < D.cover + 0.4) drawCover(t);
  if (tc > D.clip_duration - 0.1) drawOutro(tc - D.clip_duration);
}
function sceneIndex(t) { let i = 0; for (let k = 0; k < SC.length; k++) if (t >= SC[k].t0) i = k; return i; }

// the world of one scene (set, extras, props, cast, bubbles) under its camera
function drawWorld(g, sc, t, tGlobal) {
  begin(g, D.style, t);
  const z = keyed(sc.cam.z, t, sm), fx = keyed(sc.cam.x, t, sm);
  let shx = 0, shy = 0;
  for (const s of sc.ui.shakes) { const e = env(t, s.t0, s.t1, 0.05, 0.2); if (e > 0) { shx += Math.sin(t * 70) * 14 * e; shy += Math.cos(t * 83) * 10 * e; } }
  const coverPush = tGlobal < D.cover ? 1.06 - 0.06 * (tGlobal / D.cover) : 1;
  const fy = S.gy - 160 * S.s;
  g.save();
  g.translate(540 + shx, fy + shy); g.scale(z * coverPush, z * coverPush); g.translate(-fx, -fy);
  SETS[sc.set]?.(sc.variant || {});
  drawExtras(g, sc, t);
  const props = Object.values(sc.props);
  for (const p of props) if (!p.front && !holderAt(p, t)) drawLooseProp(g, p, t);
  const acts = Object.values(sc.actors).map((A) => [A, actorState(A, t)]).sort((p, q) => (q[1].drop || 0) - (p[1].drop || 0));
  for (const [A, st] of acts) if (st.alpha > 0.01) drawActor(g, A, st, sc, t);
  for (const p of props) if (p.front && !holderAt(p, t)) drawLooseProp(g, p, t);
  for (const [A, st] of acts) if (st.alpha > 0.01) { drawTalkArcs(g, A, st, t); }
  drawBubbles(g, sc, t);
  g.restore();
  if (S.painted) { g.globalAlpha = 0.5; g.drawImage(TEX.strokes, -((t * 8) % 200), 0); g.globalAlpha = 1; }
}
function holderAt(p, t) { let h = null; for (const [tk, v] of p.holder) if (tk <= t) h = v; return h; }
function drawLooseProp(g, p, t) {
  const a = keyed(p.a, t);
  if (a <= 0.01) return;
  g.save(); g.globalAlpha *= a; begin(g, D.style, t);
  if (p.kind === 'rope') drawRope(g, keyed(p.x, t), keyed(p.y, t), p.x2 ?? 900, p.y2 ?? 0, t);
  else drawProp(p.kind, keyed(p.x, t), keyed(p.y, t), p.s, keyed(p.st, t), p.dir);
  g.restore();
}
function drawRope(g, x1, y1, x2, y2, t) {
  g.strokeStyle = S.silhouette ? '#e8c17a' : '#b08a5a'; g.lineWidth = 6; g.lineCap = 'round';
  const sag = 60 + Math.sin(t * 1.7) * 8;
  g.beginPath(); g.moveTo(x1, S.gy - y1); g.quadraticCurveTo((x1 + x2) / 2, S.gy - (y1 + y2) / 2 + sag, x2, S.gy - y2); g.stroke();
}

// faceless passers-by far behind, for life
function drawExtras(g, sc, t) {
  const n = clamp(sc.extras | 0, 0, 4);
  for (let i = 0; i < n; i++) {
    const sp = 60 + hash(i * 7 + sc.t0 * 3) * 50, dir = i % 2 ? 1 : -1;
    const x = dir > 0 ? ((t * sp + hash(i * 11) * 1600) % 1700) - 300 : 1400 - ((t * sp + hash(i * 13) * 1600) % 1700);
    const kind = ['man', 'woman', 'man', 'elder'][i % 4];
    const sk = skinFor(D.style, kind, 1 + (i % 4));
    const pose = walkPose(idlePose(t, i), t * sp / 20, 1);
    g.save(); g.globalAlpha = S.silhouette ? 0.5 : 0.55;
    drawPuppet(g, { ...pose, x, y: S.gy - 90, s: S.s * 0.5, dir, flipK: dir }, { ...sk, shadow: null }, t);
    g.restore();
  }
}

// ---------------------------------------------------------------- actors
function actorState(A, t) {
  const x = keyed(A.x, t), xp = keyed(A.x, t - 1 / 30);
  const speed = Math.abs(x - xp) * 30;
  let dir = A.dir[0][1], flipK = dir;
  for (let i = 1; i < A.dir.length; i++) {
    const [tk, d] = A.dir[i];
    if (t >= tk) { const u = clamp((t - tk) / 0.24); flipK = u < 1 ? lerp(dir, d, sm(u)) : d; dir = d; }
  }
  const walking = clamp(speed / (55 * A.ks));
  const run = A.runs.some(([a, b]) => t >= a && t <= b) ? 1 : 0;
  const phase = distance(A.x, t) / (34 * A.ks * (S.s / 1.95));
  let pose = idlePose(t, A.seed);
  pose = walkPose(pose, phase, walking, run);
  for (const [t0, t1, name] of A.gest) {
    const w = Math.min(clamp((t - t0) / 0.3), clamp((t1 - t) / 0.3));
    if (w > 0) pose = blendPose(pose, gestureOver(name, t + A.seed), sm(w));
  }
  if (A.elder) pose.lean += 0.07;
  const sit = keyed(A.sit, t) * (1 - walking), kneel = keyed(A.kneel, t) * (1 - walking);
  pose = seatLegs(pose, sit, kneel, A.seatH);
  const two = A.gest.some(([t0, t1, g]) => TWO_HANDS.has(g) && t >= t0 && t <= t1);
  return { ...pose, x, dir, flipK, alpha: keyed(A.a, t), two };
}
const RIM = [{ col: 'rgba(255,200,130,1)', side: 1 }, { col: 'rgba(160,200,255,0.9)', side: -1 }];
function drawActor(g, A, st, sc, t) {
  const held = Object.values(sc.props).filter((p) => holderAt(p, t) === A.id);
  const drawHeld = held.length ? (c, hands, pose) => {
    for (const p of held) {
      const h = st.two ? { x: (hands.near.x + hands.far.x) / 2, y: (hands.near.y + hands.far.y) / 2 } : hands.near;
      drawHandProp(c, p.kind, h.x, h.y, keyed(p.st, t));
    }
  } : null;
  const p = { ...st, y: S.gy, s: S.s * A.ks };
  if (!S.silhouette) { begin(g, D.style, t); drawPuppet(g, p, A.skin, t, drawHeld); return; }
  // night: the figure on its own layer, then a rim light that touches only the figure
  LAYER ??= new OffscreenCanvas(W, H);
  const L = LAYER.getContext('2d');
  L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, W, H);
  L.setTransform(g.getTransform());
  drawPuppet(L, { ...p, alpha: 1 }, A.skin, t, drawHeld);
  const rim = RIM[(A.id.charCodeAt(0) + (st.x > 540 ? 0 : 1)) % 2];
  L.globalCompositeOperation = 'source-atop';
  const s = p.s, x0 = p.x + rim.side * 50 * s, x1 = p.x - rim.side * 6 * s;
  const gr = L.createLinearGradient(x0, 0, x1, 0);
  gr.addColorStop(0, rim.col); gr.addColorStop(1, 'rgba(0,0,0,0)');
  L.fillStyle = gr; L.fillRect(p.x - 140 * s, p.y - 360 * s, 280 * s, 380 * s);
  L.globalCompositeOperation = 'source-over';
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = st.alpha; g.drawImage(LAYER, 0, 0); g.restore();
}
function headPos(A, st) {
  const s = S.s * A.ks;
  return { x: st.x + (st.flipK || st.dir) * 6 * s, y: S.gy - (BONE.hipY + BONE.torso + 42 - (st.drop || 0)) * s };
}
function drawTalkArcs(g, A, st, t) {
  for (const [t0, t1] of A.talks) {
    const e = env(t, t0, t1, 0.2, 0.2);
    if (e <= 0) continue;
    const h = headPos(A, st), d = st.dir, s = S.s * A.ks;
    g.save(); g.strokeStyle = rgba(S.silhouette ? '#e8c17a' : S.ink === '#fffaf0' ? '#fffaf0' : S.accent, 0.8 * e); g.lineWidth = 5; g.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const ph = ((t * 2.2 + k / 3) % 1);
      g.globalAlpha = (1 - ph) * e;
      g.beginPath(); g.arc(h.x + d * 40 * s, h.y + 6 * s, (14 + ph * 30) * s, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); g.stroke();
    }
    g.restore();
  }
}

// ---------------------------------------------------------------- bubbles (icons over a head)
function drawBubbles(g, sc, t) {
  for (const b of sc.ui.bubbles) {
    const e = env(t, b.t0, b.t1, 0.28, 0.3, ease.outBack);
    if (e <= 0) continue;
    const A = sc.actors[b.who];
    let x = 540, y = 700;
    if (A) { const st = actorState(A, t); const h = headPos(A, st); x = h.x; y = h.y - 110 * S.s * A.ks; }
    y += Math.sin(t * 3) * 6;
    g.save(); g.translate(x, y); g.scale(e * 1.25, e * 1.25);
    g.fillStyle = S.bubble; g.beginPath(); g.roundRect(-62, -58, 124, 104, 40); g.fill();
    g.beginPath(); g.moveTo(-8, 44); g.lineTo(0, 66); g.lineTo(14, 44); g.closePath(); g.fill();
    if (S.bubbleLine !== 'rgba(0,0,0,0)') { g.strokeStyle = S.bubbleLine; g.lineWidth = 3.5; g.beginPath(); g.roundRect(-62, -58, 124, 104, 40); g.stroke(); }
    ICON[b.icon]?.(g, t);
    g.restore();
  }
}
const IC = (g, col, w = 7) => { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; };
const heartPath = (g, r, y = 0) => { g.beginPath(); g.moveTo(0, y + r * 0.35); g.bezierCurveTo(r, y - r * 0.3, r * 0.5, y - r, 0, y - r * 0.45); g.bezierCurveTo(-r * 0.5, y - r, -r, y - r * 0.3, 0, y + r * 0.35); };
const ICON = {
  dots(g, t) { for (let i = 0; i < 3; i++) { g.fillStyle = S.silhouette ? '#e8c17a' : '#7d6b5a'; g.beginPath(); g.arc(-28 + i * 28, -6 - Math.max(0, Math.sin(t * 6 - i)) * 8, 9, 0, TAU); g.fill(); } },
  heart(g, t) { g.fillStyle = '#e8504a'; heartPath(g, 34 * (1 + 0.08 * Math.sin(t * 8)), 0); g.fill(); },
  heart_broken(g) { g.fillStyle = '#9a8a8a'; heartPath(g, 34, 0); g.fill(); IC(g, S.bubble, 6); g.beginPath(); g.moveTo(0, -16); g.lineTo(-8, -2); g.lineTo(6, 6); g.lineTo(0, 12); g.stroke(); },
  question(g) { IC(g, '#3b82c4', 8); g.beginPath(); g.arc(0, -18, 16, -Math.PI, 0.4); g.quadraticCurveTo(0, -2, 0, 8); g.stroke(); g.beginPath(); g.arc(0, 24, 5, 0, TAU); g.fill(); },
  exclaim(g) { IC(g, '#e8590c', 9); g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 6); g.stroke(); g.beginPath(); g.arc(0, 24, 6, 0, TAU); g.fill(); },
  check(g) { IC(g, '#2f9e44', 10); g.beginPath(); g.moveTo(-26, -4); g.lineTo(-6, 16); g.lineTo(28, -24); g.stroke(); },
  cross(g) { IC(g, '#e03131', 10); g.beginPath(); g.moveTo(-22, -26); g.lineTo(22, 18); g.moveTo(22, -26); g.lineTo(-22, 18); g.stroke(); },
  sun(g, t) { IC(g, '#f59f00', 6); g.beginPath(); g.arc(0, -4, 14, 0, TAU); g.fill(); g.save(); g.translate(0, -4); g.rotate(t); for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); g.beginPath(); g.moveTo(0, -22); g.lineTo(0, -32); g.stroke(); } g.restore(); },
  snow(g, t) { IC(g, '#4dabf7', 5); g.save(); g.translate(0, -4); g.rotate(t * 0.5); for (let i = 0; i < 6; i++) { g.rotate(TAU / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -30); g.moveTo(0, -18); g.lineTo(8, -26); g.moveTo(0, -18); g.lineTo(-8, -26); g.stroke(); } g.restore(); },
  money(g) { g.fillStyle = '#5c9a5b'; g.beginPath(); g.roundRect(-36, -26, 72, 40, 6); g.fill(); g.fillStyle = '#d3f9d8'; g.beginPath(); g.arc(0, -6, 10, 0, TAU); g.fill(); },
  clock(g, t) { IC(g, '#495057', 5); g.beginPath(); g.arc(0, -4, 30, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(0, -4); g.lineTo(Math.cos(t * 4) * 20, -4 + Math.sin(t * 4) * 20); g.moveTo(0, -4); g.lineTo(0, -20); g.stroke(); },
  idea(g, t) { glowC(g, 0, -10, 50, '#ffe066', 0.5 + 0.3 * Math.sin(t * 6)); g.fillStyle = '#ffd43b'; g.beginPath(); g.arc(0, -12, 22, 0, TAU); g.fill(); g.fillStyle = '#adb5bd'; g.fillRect(-10, 10, 20, 14); },
  star(g, t) { g.fillStyle = '#fcc419'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 14 : 34, a = i / 10 * TAU - Math.PI / 2 + Math.sin(t * 3) * 0.1; g.lineTo(Math.cos(a) * r, -4 + Math.sin(a) * r); } g.closePath(); g.fill(); },
  zzz(g, t) { IC(g, '#748ffc', 5); for (let i = 0; i < 3; i++) { const s = 8 + i * 4, x = -20 + i * 18, y = 10 - i * 16 - (t * 10 % 6); g.beginPath(); g.moveTo(x - s, y - s); g.lineTo(x + s, y - s); g.lineTo(x - s, y + s); g.lineTo(x + s, y + s); g.stroke(); } },
  phone(g) { g.fillStyle = '#343a40'; g.beginPath(); g.roundRect(-16, -34, 32, 58, 6); g.fill(); g.fillStyle = '#9fd3ff'; g.fillRect(-11, -28, 22, 42); },
  chat(g) { g.fillStyle = '#74c0fc'; g.beginPath(); g.roundRect(-34, -30, 68, 44, 14); g.fill(); g.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-16 + i * 16, -8, 5, 0, TAU); g.fill(); } },
  angry(g, t) { IC(g, '#e03131', 5); g.beginPath(); for (let i = 0; i < 26; i++) { const a = i * 0.9 + t * 3, r = 10 + (i % 5) * 5; g.lineTo(Math.cos(a) * r, -4 + Math.sin(a) * r * 0.7); } g.stroke(); },
  gift(g) { g.fillStyle = '#e8504a'; g.fillRect(-26, -22, 52, 40); g.fillStyle = '#ffd43b'; g.fillRect(-5, -22, 10, 40); g.fillRect(-30, -30, 60, 10); },
  home(g) { g.fillStyle = '#c98c3a'; g.beginPath(); g.moveTo(-32, -2); g.lineTo(0, -34); g.lineTo(32, -2); g.fill(); g.fillRect(-24, -4, 48, 30); g.fillStyle = S.bubble; g.fillRect(-7, 8, 14, 18); },
  eye_off(g) { IC(g, '#495057', 6); g.beginPath(); g.moveTo(-34, -4); g.quadraticCurveTo(0, -36, 34, -4); g.quadraticCurveTo(0, 28, -34, -4); g.stroke(); g.beginPath(); g.moveTo(-28, -30); g.lineTo(28, 22); g.stroke(); },
  plus(g) { IC(g, '#2f9e44', 10); g.beginPath(); g.moveTo(0, -30); g.lineTo(0, 22); g.moveTo(-26, -4); g.lineTo(26, -4); g.stroke(); },
  minus(g) { IC(g, '#e03131', 10); g.beginPath(); g.moveTo(-26, -4); g.lineTo(26, -4); g.stroke(); },
  up(g) { IC(g, '#2f9e44', 9); g.beginPath(); g.moveTo(0, 22); g.lineTo(0, -30); g.moveTo(-18, -12); g.lineTo(0, -30); g.lineTo(18, -12); g.stroke(); },
  down(g) { IC(g, '#e03131', 9); g.beginPath(); g.moveTo(0, -30); g.lineTo(0, 22); g.moveTo(-18, 4); g.lineTo(0, 22); g.lineTo(18, 4); g.stroke(); },
};
function glowC(g, x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ---------------------------------------------------------------- transitions between scenes
const TR_DUR = { cut: 0, fade: 0.6, wipe: 0.65, iris: 0.7, slide: 0.6, rewind: 0.9, zoom: 0.6, page: 0.7 };
function transition(kind, u, prev, next, t) {
  LAYER2 ??= new OffscreenCanvas(W, H);
  const L = LAYER2.getContext('2d');
  L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, W, H);
  drawWorld(L, prev, t, 99);
  drawWorld(ctx, next, t, 99);
  const e = ease.inOutCubic(u);
  ctx.save();
  switch (kind) {
    case 'fade': ctx.globalAlpha = 1 - e; ctx.drawImage(LAYER2, 0, 0); break;
    case 'wipe': { const x = W * e; ctx.beginPath(); ctx.rect(0, 0, W - x, H); ctx.clip(); ctx.drawImage(LAYER2, 0, 0); ctx.restore(); ctx.save(); ctx.fillStyle = rgba(S.accent, 0.9); ctx.fillRect(W - x - 6, 0, 12, H); break; }
    case 'iris': { ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(540, 900, 1300 * e, 0, TAU, true); ctx.clip(); ctx.drawImage(LAYER2, 0, 0); break; }
    case 'slide': ctx.drawImage(LAYER2, W * e, 0); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(W * e, 0, W, H); ctx.clip(); ctx.fillStyle = '#000'; ctx.globalAlpha = 0.15 * (1 - e); ctx.fillRect(0, 0, W, H); break;
    case 'zoom': ctx.globalAlpha = 1 - e; ctx.translate(540, 900); ctx.scale(1 + e * 0.6, 1 + e * 0.6); ctx.translate(-540, -900); ctx.drawImage(LAYER2, 0, 0); break;
    case 'page': { const x = W * (1 - e); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x + 200, 0); ctx.lineTo(x - 200, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip(); ctx.drawImage(LAYER2, 0, 0); ctx.restore(); ctx.save(); const gr = ctx.createLinearGradient(x - 60, 0, x + 60, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(0,0,0,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); break; }
    case 'rewind': {
      if (u < 0.5) ctx.drawImage(LAYER2, 0, 0);
      const a = Math.sin(u * Math.PI);
      ctx.fillStyle = rgba(S.silhouette ? '#0b1020' : '#fff8e8', 0.85 * a); ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 12; i++) { ctx.fillStyle = rgba(S.silhouette ? '#e8c17a' : '#7a2b2b', 0.12 * a); ctx.fillRect(0, (i * 173 + u * 2400) % H, W, 4); }
      ctx.strokeStyle = rgba(S.silhouette ? '#e8c17a' : '#7a2b2b', 0.9 * a); ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(540, 860, 70, -Math.PI * 0.2 - u * 6, Math.PI * 1.3 - u * 6); ctx.stroke();
      for (const dx of [-26, 14]) { ctx.beginPath(); ctx.moveTo(540 + dx + 20, 834); ctx.lineTo(540 + dx - 10, 860); ctx.lineTo(540 + dx + 20, 886); ctx.stroke(); }
      break;
    }
    default: break;
  }
  ctx.restore();
}

// ---------------------------------------------------------------- mood (colour grade as emotion)
function moodOverlay(t) {
  const m = {}; for (const [k, keys] of Object.entries(D.moodKeys)) m[k] = clamp(keyed(keys, t, sm));
  ctx.save();
  const night = S.silhouette ? m.night * 0.3 : m.night;
  if (m.cold > 0) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = rgba('#5a8cff', 0.45 * m.cold); ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = rgba('#808080', 0.35 * m.cold); ctx.fillRect(0, 0, W, H); }
  if (m.warm > 0) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = rgba('#ff9a3c', 0.4 * m.warm); ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; glowC(ctx, 760, 500, 900, '#ffd58a', 0.18 * m.warm); }
  if (night > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba('#2a3570', 0.6 * night); ctx.fillRect(0, 0, W, H); }
  if (m.dim > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba('#6b6b78', 0.45 * m.dim); ctx.fillRect(0, 0, W, H); }
  if (m.dusk > 0) { ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgba('#7b3fa0', 0.6 * m.dusk)); g.addColorStop(1, rgba('#ff7a3c', 0.5 * m.dusk)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  if (m.dawn > 0) { ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgba('#ffb3c7', 0.5 * m.dawn)); g.addColorStop(1, rgba('#ffd27a', 0.5 * m.dawn)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  if (m.gray > 0) { ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = rgba('#808080', 0.85 * m.gray); ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}

// ---------------------------------------------------------------- particles (screen space)
function drawFx(sc, t) {
  for (const f of sc.ui.fx) {
    const e = env(t, f.t0, f.t1, 0.4, 0.5);
    if (e <= 0) continue;
    FX[f.kind]?.(t, e, f);
  }
}
const FX = {
  snow(t, e) { for (let i = 0; i < 70; i++) { const sp = 60 + hash(i * 3) * 90, x = hash(i * 5) * W + Math.sin(t * 1.3 + i) * 20, y = ((hash(i * 11) * H + t * sp) % (H + 40)) - 20; ctx.fillStyle = rgba('#ffffff', 0.8 * e); ctx.beginPath(); ctx.arc(x, y, 2 + hash(i * 17) * 4, 0, TAU); ctx.fill(); } },
  rain(t, e) { ctx.strokeStyle = rgba('#a5c8ff', 0.55 * e); ctx.lineWidth = 2; for (let i = 0; i < 90; i++) { const x = hash(i * 7) * W, y = ((hash(i * 13) * H + t * 1400) % (H + 80)) - 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 34); ctx.stroke(); } },
  motes(t, e) { for (let i = 0; i < 45; i++) { const sp = 30 + hash(i * 23) * 50, x = hash(i * 29) * W + Math.sin(t + i) * 14, y = H - ((hash(i * 31) * H + t * sp) % (H + 40)); ctx.fillStyle = rgba(S.lamp, 0.55 * e * (0.5 + 0.5 * Math.sin(t * 2 + i))); ctx.beginPath(); ctx.arc(x, y, 2 + hash(i * 37) * 3, 0, TAU); ctx.fill(); } },
  sparkle(t, e) { for (let i = 0; i < 24; i++) { const u = ((t * 0.6 + hash(i * 13)) % 1), a = hash(i * 7) * TAU, r = 60 + u * 360; const x = 540 + Math.cos(a) * r, y = 1000 + Math.sin(a) * r * 0.7 - u * 80; ctx.fillStyle = rgba('#fff1c4', (1 - u) * e); ctx.beginPath(); ctx.arc(x, y, 5 * (1 - u) + 2, 0, TAU); ctx.fill(); } },
  hearts(t, e) { for (let i = 0; i < 14; i++) { const u = ((t * 0.35 + hash(i * 5)) % 1), x = 160 + hash(i * 7) * 760 + Math.sin(t * 2 + i) * 20, y = 1350 - u * 900; ctx.save(); ctx.translate(x, y); ctx.globalAlpha = e * (1 - u); ctx.fillStyle = '#ff6b81'; heartPath(ctx, 20 + hash(i) * 14, 0); ctx.fill(); ctx.restore(); } },
  confetti(t, e) { const cols = ['#ff6b6b', '#ffd43b', '#51cf66', '#4dabf7', '#cc5de8']; for (let i = 0; i < 80; i++) { const sp = 150 + hash(i * 3) * 220, x = hash(i * 5) * W + Math.sin(t * 2 + i) * 30, y = ((hash(i * 11) * H + t * sp) % (H + 40)) - 20; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillStyle = rgba(cols[i % 5], e); ctx.fillRect(-6, -3, 12, 6); ctx.restore(); } },
  lanterns(t, e, f) { for (let i = 0; i < 16; i++) { const u = (((t - f.t0) * 0.07 + hash(i * 5)) % 1), x = 80 + hash(i * 7) * 920 + Math.sin(t + i) * 10, y = 1500 - u * 1400; ctx.fillStyle = rgba('#ffcf7a', e * (1 - u) * 0.9); ctx.beginPath(); ctx.roundRect(x - 10, y - 13, 20, 24, 5); ctx.fill(); glowC(ctx, x, y, 44, '#ffcf7a', 0.4 * e * (1 - u)); } },
  dust(t, e) { for (let i = 0; i < 40; i++) { const x = (hash(i * 3) * W + t * (10 + hash(i) * 20)) % W, y = 400 + hash(i * 5) * 1200 + Math.sin(t + i) * 20; ctx.fillStyle = rgba('#e9d8b4', 0.5 * e); ctx.beginPath(); ctx.arc(x, y, 1.5 + hash(i * 7) * 2.5, 0, TAU); ctx.fill(); } },
  leaves(t, e) { for (let i = 0; i < 26; i++) { const sp = 80 + hash(i * 3) * 80, x = hash(i * 5) * W + Math.sin(t * 1.5 + i) * 60, y = ((hash(i * 11) * H + t * sp) % (H + 40)) - 20; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.fillStyle = rgba(['#c98c3a', '#b5654a', '#86a45e'][i % 3], 0.85 * e); ctx.beginPath(); ctx.ellipse(0, 0, 14, 6, 0, 0, TAU); ctx.fill(); ctx.restore(); } },
  stars(t, e) { for (let i = 0; i < 30; i++) { const x = hash(i * 3) * W, y = 200 + hash(i * 5) * 900, tw = Math.max(0, Math.sin(t * (2 + hash(i) * 3) + i)); ctx.fillStyle = rgba('#fff3bf', e * tw); ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 3 : 10, a = k / 8 * TAU; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.fill(); } },
  speedlines(t, e) { ctx.strokeStyle = rgba(S.silhouette ? '#ffffff' : '#ffffff', 0.6 * e); for (let i = 0; i < 30; i++) { const y = hash(i * 7) * H, x = W - ((t * 2200 + hash(i * 3) * 2000) % 2400); ctx.lineWidth = 2 + hash(i) * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 160 + hash(i * 5) * 200, y); ctx.stroke(); } },
  glow(t, e) { glowC(ctx, 540, 1000, 700, '#ffe3a3', 0.35 * e); },
  smoke(t, e) { for (let i = 0; i < 18; i++) { const u = ((t * 0.25 + hash(i * 5)) % 1), x = 200 + hash(i * 7) * 700 + Math.sin(t + i) * 30, y = 1500 - u * 1000; ctx.fillStyle = rgba('#8a8a92', 0.3 * e * (1 - u)); ctx.beginPath(); ctx.arc(x, y, 40 + u * 90, 0, TAU); ctx.fill(); } },
};

// ---------------------------------------------------------------- labels (transcript words) and counters (digits)
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);
function drawLabels(sc, t) {
  for (const l of sc.ui.labels) {
    const e = env(t, l.t0, l.t1, 0.3, 0.3, ease.outBack);
    if (e <= 0) continue;
    // labels stay between the caption zone and the floor
    ctx.save(); ctx.translate(clamp(l.x, 200, 880), clamp(l.y, 620, 1480)); ctx.scale(e, e);
    ctx.font = `800 54px ${AR_UI}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(l.text).width + 60;
    ctx.fillStyle = S.bubble; ctx.beginPath(); ctx.roundRect(-w / 2, -44, w, 88, 26); ctx.fill();
    if (S.bubbleLine !== 'rgba(0,0,0,0)') { ctx.strokeStyle = S.bubbleLine; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.fillStyle = S.silhouette ? S.hi : S.ink === '#fffaf0' ? '#3a2d27' : S.ink; ctx.fillText(l.text, 0, 4);
    ctx.restore();
  }
}
function drawCounters(sc, t) {
  for (const c of sc.ui.counters) {
    const e = env(t, c.t0, c.t1, 0.35, 0.3, ease.outBack);
    if (e <= 0) continue;
    ctx.save(); ctx.translate(900, 720); ctx.scale(e, e); ctx.rotate(Math.sin(t * 2) * 0.04);
    ctx.fillStyle = S.hi; ctx.beginPath(); ctx.arc(0, 0, 84, 0, TAU); ctx.fill();
    ctx.strokeStyle = S.line || S.accent; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = S.silhouette ? '#0b1020' : '#1b1b1b'; ctx.font = `110px ${AR_BIG}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(arNum(c.n), 0, 10);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- captions (the transcript, one phrase at a time)
function phrases(ws) {
  const out = []; let cur = [];
  for (const w of ws) {
    const len = cur.reduce((a, b) => a + b.w.length, 0);
    if (cur.length && (cur.length >= 4 || len > 20 || w.s - cur[cur.length - 1].e > 0.35)) { out.push(cur); cur = []; }
    cur.push(w);
  }
  if (cur.length) out.push(cur);
  return out.map((p, i) => ({ words: p, t0: p[0].s - 0.15, t1: i + 1 < out.length ? Math.min(out[i + 1][0].s - 0.15, p[p.length - 1].e + 1.2) : p[p.length - 1].e + 1.0 }));
}
const norm = (w) => w.replace(/[^\u0621-\u064A]/g, '');
const isKey = (w) => { const n = norm(w); return (D.emphasis || []).some((k) => n === norm(k) || (norm(k).length > 3 && n.includes(norm(k)))); };
function curPhrase(t) { return PH.find((p) => t >= p.t0 && t < p.t1); }
function measureWords(words, font) {
  ctx.font = font; const sp = ctx.measureText(' ').width;
  const ws = words.map((w) => ({ ...w, wd: ctx.measureText(w.w).width }));
  return { ws, sp, total: ws.reduce((a, b) => a + b.wd, 0) + sp * (ws.length - 1) };
}
function lineRTL(words, font, cx, y, paint, maxW = 900) {
  let m = measureWords(words, font), f = font;
  if (m.total > maxW) { const px = parseFloat(font.match(/(\d+)px/)[1]) * maxW / m.total; f = font.replace(/\d+px/, `${Math.floor(px)}px`); m = measureWords(words, f); }
  let x = cx + m.total / 2;
  m.ws.forEach((w, i) => { paint(w, x - w.wd, y, i, f); x -= w.wd + m.sp; });
  return m.total;
}
const CAPTION = {
  parchment(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.12, 0.18, 0.12);
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = 'alphabetic';
    lineRTL(p.words, `700 70px ${AR_UI}`, 540, 420, (w, x, y, i, f) => {
      const on = t >= w.s - 0.05;
      if (isKey(w.w) && on) { const u = ease.outCubic(prog(t, w.s - 0.05, w.s + 0.3)); ctx.fillStyle = rgba(S.hi, 0.75); ctx.fillRect(x - 6, y - 54, (w.wd + 12) * u, 66); }
      ctx.font = f; ctx.fillStyle = on ? S.ink : rgba(S.ink, 0.28); ctx.fillText(w.w, x, y);
    });
    ctx.restore();
  },
  flat(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.1, 0.1, 0.12);
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = 'alphabetic';
    lineRTL(p.words, `92px ${AR_BIG}`, 540, 430, (w, x, y, i, f) => {
      const u = prog(t, w.s - 0.12, w.s + 0.16);
      if (u <= 0) return;
      const sc = ease.outBack(u);
      ctx.save(); ctx.translate(x + w.wd / 2, y - 30); ctx.scale(sc, sc); ctx.translate(-(x + w.wd / 2), -(y - 30));
      ctx.font = f; ctx.fillStyle = isKey(w.w) ? S.hi : S.ink; ctx.fillText(w.w, x, y);
      ctx.restore();
    });
    ctx.restore();
  },
  night(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.1, 0.25, 0.15);
    const font = `700 60px ${AR_UI}`;
    const m = measureWords(p.words, font);
    ctx.save(); ctx.globalAlpha = a;
    const w = Math.min(980, Math.max(360, m.total + 90)), x = 540 - w / 2, y = 300;
    ctx.fillStyle = 'rgba(12,18,34,0.55)'; roundRect(ctx, x, y, w, 124, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(232,193,122,0.55)'; ctx.lineWidth = 2; roundRect(ctx, x, y, w, 124, 26); ctx.stroke();
    lineRTL(p.words, font, 540, y + 82, (wd, xx, yy, i, f) => {
      const on = t >= wd.s - 0.05;
      ctx.font = f; ctx.fillStyle = isKey(wd.w) && on ? S.hi : on ? S.ink : 'rgba(243,234,214,0.3)';
      if (isKey(wd.w) && on) { ctx.shadowColor = S.hi; ctx.shadowBlur = 18; }
      ctx.fillText(wd.w, xx, yy); ctx.shadowBlur = 0;
    }, 900);
    ctx.restore();
  },
  painterly(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.2, 0.3, 0.2);
    ctx.save(); ctx.textBaseline = 'alphabetic';
    // a soft dark band keeps the light text readable on bright painted skies and walls
    const m = measureWords(p.words, `72px ${AR_BOOK}`), bw = Math.min(1000, m.total + 140);
    const band = ctx.createLinearGradient(0, 360, 0, 520);
    band.addColorStop(0, 'rgba(25,15,8,0)'); band.addColorStop(0.3, `rgba(25,15,8,${0.42 * a})`); band.addColorStop(0.7, `rgba(25,15,8,${0.42 * a})`); band.addColorStop(1, 'rgba(25,15,8,0)');
    ctx.fillStyle = band; ctx.beginPath(); ctx.roundRect(540 - bw / 2, 360, bw, 160, 60); ctx.fill();
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16;
    lineRTL(p.words, `72px ${AR_BOOK}`, 540, 460, (w, x, y, i, f) => {
      const u = prog(t, w.s - 0.2, w.s + 0.2);
      ctx.globalAlpha = a * (0.35 + 0.65 * u);
      ctx.font = f; ctx.fillStyle = isKey(w.w) && u > 0.5 ? S.hi : S.ink; ctx.fillText(w.w, x, y - (1 - u) * 8);
    });
    ctx.restore();
  },
  doodle(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.1, 0.15, 0.1);
    const font = `800 60px ${AR_UI}`;
    const m = measureWords(p.words, font);
    ctx.save(); ctx.globalAlpha = a;
    const w = Math.min(1000, Math.max(420, m.total + 100)), x = 540 - w / 2, y = 1560;
    ctx.fillStyle = '#ffffff'; roundRect(ctx, x, y, w, 132, 22); ctx.fill();
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 4; roundRect(ctx, x + (hash(Math.floor(t * 8)) - 0.5) * 2, y, w, 132, 22); ctx.stroke();
    lineRTL(p.words, font, 540, y + 90, (wd, xx, yy, i, f) => {
      const on = t >= wd.s - 0.05;
      ctx.font = f; ctx.fillStyle = on ? (isKey(wd.w) ? '#e8590c' : '#1b1b1b') : '#bdbdbd'; ctx.fillText(wd.w, xx, yy);
    }, 920);
    ctx.restore();
  },
};

// ---------------------------------------------------------------- style frames
function buildTextures() {
  const g = new OffscreenCanvas(W, H), x = g.getContext('2d');
  for (let i = 0; i < 26000; i++) {
    const px = hash(i * 3) * W, py = hash(i * 7 + 1) * H, v = hash(i * 11 + 2);
    x.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.05 + v * 0.05})` : `rgba(90,60,30,${0.03 + v * 0.05})`;
    x.fillRect(px, py, 1 + hash(i) * 2, 1 + hash(i + 9) * 2);
  }
  TEX.grain = g;
  const p = new OffscreenCanvas(W + 200, H), y = p.getContext('2d');
  for (let i = 0; i < 420; i++) {
    const px = hash(i * 13) * (W + 200), py = hash(i * 17 + 3) * 1200, l = 60 + hash(i * 19) * 160;
    y.strokeStyle = `rgba(255,255,255,${0.012 + hash(i * 23) * 0.03})`; y.lineWidth = 18 + hash(i * 29) * 30; y.lineCap = 'round';
    y.beginPath(); y.moveTo(px, py); y.quadraticCurveTo(px + l / 2, py - 6 + hash(i) * 12, px + l, py + (hash(i * 31) - 0.5) * 10); y.stroke();
  }
  TEX.strokes = p;
}
const FRAME = {
  parchment(t) {
    ctx.globalAlpha = 0.55; ctx.drawImage(TEX.grain, 0, 0); ctx.globalAlpha = 1;
    ctx.strokeStyle = '#7a2b2b'; ctx.lineWidth = 3; ctx.strokeRect(22, 22, W - 44, H - 44); ctx.lineWidth = 1.5; ctx.strokeRect(34, 34, W - 68, H - 68);
    for (const [x, y] of [[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.3); ctx.fillStyle = '#7a2b2b';
      for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.beginPath(); ctx.ellipse(0, -7, 3.5, 7, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
    ctx.fillStyle = '#7a2b2b'; ctx.font = `700 54px ${AR_RUQ}`; ctx.textAlign = 'center'; if (t > D.cover + 0.3) ctx.fillText(D.series, 540, 170); ctx.textAlign = 'start';
    ctx.strokeStyle = '#7a2b2b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(440, 196); ctx.lineTo(640, 196); ctx.stroke();
  },
  flat(t) { ctx.fillStyle = 'rgba(31,90,69,0.2)'; ctx.fillRect(140, 1840, 800, 8); ctx.fillStyle = '#1f5a45'; ctx.fillRect(140, 1840, 800 * clamp(t / D.duration), 8); ctx.font = `44px ${AR_BIG}`; ctx.textAlign = 'center'; ctx.fillStyle = '#1f5a45'; if (t > D.cover + 0.3) ctx.fillText(D.series, 540, 200); ctx.textAlign = 'start'; },
  night(t) { const v = ctx.createRadialGradient(540, 960, 500, 540, 960, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.font = `700 40px ${AR_RUQ}`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(232,193,122,0.85)'; if (t > D.cover + 0.3) ctx.fillText(D.series, 540, 220); ctx.textAlign = 'start'; },
  painterly(t) { const v = ctx.createRadialGradient(540, 900, 400, 540, 900, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,0,0.42)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 0.35; ctx.drawImage(TEX.grain, 0, 0); ctx.globalAlpha = 1; ctx.font = `44px ${AR_BOOK}`; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,250,240,0.85)'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 10; if (t > D.cover + 0.3) ctx.fillText(D.series, 540, 230); ctx.shadowBlur = 0; ctx.textAlign = 'start'; },
  doodle(t) {
    for (let i = 0; i < 12; i++) { const on = i < Math.floor(clamp(t / D.duration) * 12) + 1; ctx.fillStyle = on ? '#ffd43b' : '#ffffff'; ctx.fillRect(300 + i * 40, 150, 30, 30); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3; ctx.strokeRect(300 + i * 40, 150, 30, 30); }
    ctx.font = `800 46px ${AR_UI}`; ctx.textAlign = 'center'; ctx.fillStyle = '#1b1b1b'; if (t > D.cover + 0.3) ctx.fillText(D.series, 540, 250); ctx.textAlign = 'start';
  },
};

// ---------------------------------------------------------------- cover and ending
function titleFont() { return D.style === 'flat' ? `120px ${AR_BIG}` : D.style === 'doodle' ? `800 112px ${AR_UI}` : D.style === 'painterly' ? `120px ${AR_BOOK}` : `700 118px ${AR_RUQ}`; }
function drawCover(t) {
  // thumbnail layout: the title block sits in the sky at the top, the key moment of the film stays visible below
  const a = t < D.cover ? 1 : 1 - (t - D.cover) / 0.4;
  if (a <= 0) return;
  const dark = S.silhouette || D.style === 'painterly';
  const bg = dark ? '#0b1020' : '#fffaf0';
  ctx.save(); ctx.globalAlpha = a;
  const g = ctx.createLinearGradient(0, 0, 0, 820);
  g.addColorStop(0, rgba(bg, 0.92)); g.addColorStop(0.62, rgba(bg, 0.86)); g.addColorStop(1, rgba(bg, 0));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 820);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ink = dark ? '#fff3dd' : S.ink === '#fffaf0' ? '#2a211d' : S.ink;
  const acc = dark ? '#e8c17a' : S.accent;
  ctx.font = `700 54px ${AR_RUQ}`; ctx.fillStyle = acc; ctx.fillText(D.series, 540, 250);
  ctx.strokeStyle = acc; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(400, 300); ctx.lineTo(680, 300); ctx.stroke();
  let f = titleFont(); ctx.font = f; const w = ctx.measureText(D.title).width;
  if (w > 960) { f = f.replace(/\d+px/, `${Math.floor(parseFloat(f.match(/(\d+)px/)[1]) * 960 / w)}px`); ctx.font = f; }
  ctx.fillStyle = ink; ctx.fillText(D.title, 540, 420);
  ctx.font = `700 40px ${AR_UI}`; ctx.fillStyle = rgba(ink, 0.82); ctx.fillText(D.credit, 540, 545);
  ctx.restore();
}
function drawOutro(u) {
  const a = clamp(u / 0.5);
  if (a <= 0) return;
  const dark = S.silhouette || D.style === 'painterly';
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = rgba(dark ? '#0b1020' : '#fffaf0', 0.8); ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 96px ${AR_RUQ}`; ctx.fillStyle = dark ? '#e8c17a' : S.accent; ctx.fillText(D.series, 540, 880);
  ctx.font = `700 42px ${AR_UI}`; ctx.fillStyle = dark ? '#fff3dd' : '#3a2d27'; ctx.fillText(D.credit, 540, 1000);
  ctx.restore();
}
