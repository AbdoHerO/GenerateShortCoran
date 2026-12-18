// « بدون رياء » reminder reels: renderAt(t) draws one 1080x1920 frame of a kind:"reminder" render_data.json
// (contract: docs/without_riyaa/SPEC.md) as a pure function of t (no randomness, no clock).
// Text rule: every string drawn comes from render_data (cards, cover, brand) exactly as given; lines are only
// wrapped (and very long texts shown on consecutive pages). This file contains no Arabic or English sentence; the
// only generated text is the benefit counter (n / of, in Arabic-Indic digits, from the data numbers) and the
// joining ": " of the grade label and grade.
// Picture rule: symbols only. The motifs listed in render_data are drawn by motifs.js; everything else is abstract
// geometry (8-point star lattice, gold frame, motes, stars). No people, no faces, nothing for Allah, never the
// Prophet (peace be upon him) in any form, nothing literal of the unseen.
import { TAU, clamp, lerp, prog, ease, hash, rgba } from './util.js';
import { drawMotifs, PLACES } from './motifs.js';

const W = 1080, H = 1920;
const SAFE = { x0: 70, x1: 1010, y0: 220, y1: 1700 };   // SPEC.md: nothing may leave it
const MAXW = 916;            // text column, centred: x 82..998 (inside SAFE)
const BOTTOM = SAFE.y1 - 12; // lowest ink of any card (room for the entrance offset)
const AR = '"Scheherazade New"', RUQ = '"Aref Ruqaa"', EN = '"Montserrat", "Scheherazade New"';
// the motif stage: centre and scale of the motif, top of the text area under it (level 0 = big symbol)
const LEVELS = [
  { cx: 540, cy: 545, s: 1.0, top: 806 },
  { cx: 540, cy: 425, s: 0.66, top: 616 },
  { cx: 540, cy: 334, s: 0.42, top: 452 },
];
const BIAS = 0.34;   // short cards sit a little above the middle of their area (the app's caption covers the bottom)
const SCALES = [1, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76, 0.72, 0.68, 0.64, 0.6, 0.56, 0.52, 0.48];

const THEMES = {
  ivory: {
    sky: ['#fdfaf3', '#f7f0e2', '#efe4cf'], paper: '#f8f2e6', grain: 0.04, vignette: 'rgba(110,80,30,0.16)',
    pattern: '#b08a43', patternA: 0.11, halo: '#fffdf7', haloA: 0.95,
    text: '#1f4d3f', en: '#3c4d45', muted: '#7b7c68', gold: '#b08a43', goldText: '#8c6a2c', goldHi: '#d9b56c', brand: '#1f4d3f',
    ring: '#b08a43', chip: 'rgba(255,252,245,0.94)', chipLine: '#b08a43', frame: '#b08a43',
    mote: '#c19a52', moteA: 0.55, stars: 0,
  },
  night: {
    sky: ['#09131f', '#0d2030', '#11313b'], paper: '#0e2231', grain: 0.05, vignette: 'rgba(0,0,0,0.45)',
    pattern: '#d9b56c', patternA: 0.065, halo: '#d9b56c', haloA: 0.17,
    text: '#f4ede0', en: '#ddd6c6', muted: '#a9b0a4', gold: '#d9b56c', goldText: '#e4c47c', goldHi: '#f0d595', brand: '#e6cb86',
    ring: '#d9b56c', chip: 'rgba(13,31,43,0.9)', chipLine: '#d9b56c', frame: '#d9b56c',
    mote: '#f0dca8', moteA: 0.6, stars: 120,
  },
  dawn: {
    sky: ['#f6cbb3', '#f9e2c8', '#f1ca8c'], paper: '#f9e4c9', grain: 0.04, vignette: 'rgba(150,80,30,0.17)',
    pattern: '#a0703a', patternA: 0.09, halo: '#fff8e8', haloA: 0.9,
    text: '#1f4d3f', en: '#33493d', muted: '#79633f', gold: '#94702f', goldText: '#7a5a20', goldHi: '#c99a45', brand: '#1f4d3f',
    ring: '#a37a35', chip: 'rgba(255,248,236,0.9)', chipLine: '#a37a35', frame: '#a37a35',
    mote: '#fff6dc', moteA: 0.85, stars: 0,
  },
};

let D, cv, ctx, TH, bg, latt, paper, scratch, sx, MSTYLE;
const TILE = 168;
let PAGES = [], GROUPS = [], OUTRO = null, HOOK = null, COVER = null, BEATS = [];
let motifT, motifP, coverT, coverP, coverEnd = 1, brandW = 0, progressTicks = [];
const R = (window.R = { ready: false, fontsOk: {}, warnings: [], report: [], init, renderAt, get duration() { return D?.duration; } });

async function init(data) {
  D = data;
  if (D.kind !== 'reminder') throw new Error('reminder.html renders render_data of kind "reminder" only');
  cv = document.getElementById('c'); ctx = cv.getContext('2d');
  // probe strings come from the data (this file holds no text of its own)
  const pa = D.brand?.ar || 'x', pe = D.brand?.en || 'x';
  const specs = [[`64px ${AR}`, pa], [`700 64px ${RUQ}`, pa], [`500 30px ${EN}`, pe], [`600 30px ${EN}`, pe]];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f] of specs) R.fontsOk[f] = document.fonts.check(f);
  TH = THEMES[D.theme] || THEMES.ivory;
  MSTYLE = { stroke: '#1f4d3f', ring: TH.ring, ringHi: TH.goldHi };
  scratch = new OffscreenCanvas(W, 460); sx = scratch.getContext('2d');
  buildBackground();
  layoutAll();
  buildMotifs();
  R.ready = true;
}

// ================================================================ text measurement & wrapping
const MC = new Map();
const fnt = (size, fam, wt) => `${wt ? wt + ' ' : ''}${+size.toFixed(1)}px ${fam}`;
function measure(font, s, dir = 'rtl', ls = 0) {
  const k = `${font}|${dir}|${ls}|${s}`;
  let v = MC.get(k);
  if (!v) {
    ctx.font = font; ctx.direction = dir; ctx.letterSpacing = `${ls}px`;
    const m = ctx.measureText(s);
    v = { w: m.width, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent };
    ctx.letterSpacing = '0px';
    MC.set(k, v);
  }
  return v;
}
// paragraphs of words: whitespace only is dropped (a line break "\n" / "\r\n" in the source is kept as a paragraph break)
const paras = (text) => String(text ?? '').split(/[\r\n]+/).map((p) => p.split(/[ \t\f\v]+/).filter(Boolean)).filter((p) => p.length);

function greedyBreaks(ws, sp, maxW) {
  const out = []; let a = 0, cw = 0;
  for (let i = 0; i < ws.length; i++) {
    if (i > a && cw + sp + ws[i] > maxW) { out.push([a, i]); a = i; cw = ws[i]; } else cw += (i > a ? sp : 0) + ws[i];
  }
  out.push([a, ws.length]);
  return out;
}
// the same number of lines, as even as possible (centred text reads best without a short last line)
function balancedBreaks(ws, sp, maxW, L) {
  const n = ws.length, P = [0];
  for (const w of ws) P.push(P[P.length - 1] + w);
  const lw = (a, b) => P[b] - P[a] + sp * (b - a - 1);
  const INF = 1e30, cost = [...Array(L + 1)].map(() => new Float64Array(n + 1).fill(INF)), nxt = [...Array(L + 1)].map(() => new Int32Array(n + 1));
  for (let i = 0; i < n; i++) { const w = lw(i, n); if (w <= maxW) cost[1][i] = (maxW - w) ** 2; }
  for (let l = 2; l <= L; l++) {
    for (let i = 0; i <= n - l; i++) {
      for (let j = i + 1; j <= n - l + 1; j++) {
        const w = lw(i, j);
        if (w > maxW) break;
        const c = (maxW - w) ** 2 + cost[l - 1][j];
        if (c < cost[l][i]) { cost[l][i] = c; nxt[l][i] = j; }
      }
    }
  }
  if (cost[L][0] >= INF) return null;
  const out = []; let i = 0;
  for (let l = L; l > 1; l--) { const j = nxt[l][i]; out.push([i, j]); i = j; }
  out.push([i, n]);
  return out;
}
function wrapLines(text, fam, wt, size, dir, maxW, balanced) {
  const ref = fnt(100, fam, wt), k = size / 100, f = fnt(size, fam, wt), sp = measure(ref, ' ', dir).w * k;
  const lines = []; let ok = true;
  paras(text).forEach((words, pi) => {
    const ws = words.map((w) => measure(ref, w, dir).w * k);
    if (Math.max(...ws) > maxW) ok = false;
    let br = greedyBreaks(ws, sp, maxW * 0.985);
    if (balanced && br.length > 1) br = balancedBreaks(ws, sp, maxW * 0.985, br.length) || br;
    br.forEach(([a, b], li) => {
      const s = words.slice(a, b).join(' '), m = measure(f, s, dir);
      if (m.w > maxW) ok = false;
      lines.push({ s, w: m.w, asc: m.asc, desc: m.desc, para: li === 0 && pi > 0 });
    });
  });
  return { lines, ok, font: f };
}

// ================================================================ items (layout units of a card page)
// text: {k:'text', role, fam, wt, size, dir, lh, anim, lines:[{s,w,asc,desc,y}], h}
const norm = (s) => String(s ?? '').split(/[ \t\r\n\f\v]+/).filter(Boolean).join(' ');
function textItem(text, o) {
  if (!text || !String(text).trim()) return null;
  const { lines, ok, font } = wrapLines(text, o.fam, o.wt, o.size, o.dir || 'rtl', o.maxW || MAXW, o.balanced !== false);
  // integrity: the drawn lines are exactly the source words, in order (only whitespace may differ)
  if (lines.map((l) => l.s).join(' ') !== norm(text)) R.warnings.push(`text changed by wrapping: ${String(text).slice(0, 40)}`);
  const rtl = (o.dir || 'rtl') === 'rtl';
  let y = 0;
  lines.forEach((ln, i) => {
    if (i === 0) y = Math.max(ln.asc, o.size * (rtl ? 0.92 : 0.76));
    else {
      const p = lines[i - 1];
      // diacritics never touch the line above: at least the measured ink of both lines plus a margin
      y += Math.max(o.size * o.lh, p.desc + ln.asc + o.size * 0.12) + (ln.para ? o.size * 0.45 : 0);
    }
    ln.y = y;
  });
  const last = lines[lines.length - 1];
  return { k: 'text', ...o, dir: o.dir || 'rtl', font, lines, ok, h: y + Math.max(last.desc, o.size * (rtl ? 0.34 : 0.24)) };
}
const gap = (h) => ({ k: 'gap', h });
const orn = (w = 150) => ({ k: 'orn', w, h: 18 });

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);
// a label pill (benefit / explanation heading), optionally with the counter «n / of»
function pillItem(c, counter) {
  const fa = fnt(38, AR), fe = fnt(20, EN, 600), lsE = 2.5;
  const lab = measure(fa, c.label_ar || '', 'rtl');
  let cw = 0;
  if (counter) {
    const maxN = arNum(c.of), sl = measure(fa, '/', 'rtl').w;
    cw = measure(fa, maxN, 'rtl').w * 2 + sl + 24;
  }
  const pad = 36, ph = 70, pw = pad * 2 + lab.w + (counter ? 54 + cw : 0);
  const en = c.label_en ? measure(fe, c.label_en, 'ltr', lsE) : null;
  return { k: 'pill', c, counter, fa, fe, lsE, labW: lab.w, cw, pw, ph, en, h: ph + (en ? 44 : 0), ok: pw <= MAXW && (!en || en.w <= MAXW) };
}
function gradeItem(c, s) {
  const text = c.grade_label_ar ? `${c.grade_label_ar}: ${c.grade_ar}` : c.grade_ar;
  if (!text) return null;
  const size = Math.max(32, Math.round(40 * s)), f = fnt(size, AR), m = measure(f, text, 'rtl');
  return { k: 'grade', text, f, size, w: m.w + 64, h: size * 1.62, ok: m.w + 64 <= MAXW };
}
// the cover chip: cover.label_ar ◆ cover.label_en
function chipItem(cv) {
  const fa = fnt(38, AR), fe = fnt(21, EN, 600), lsE = 2.5;
  const a = measure(fa, cv.label_ar || '', 'rtl'), e = cv.label_en ? measure(fe, cv.label_en, 'ltr', lsE) : { w: 0 };
  const pw = 40 + a.w + (cv.label_en ? 50 + e.w : 0) + 40;
  return { k: 'chip', cv, fa, fe, lsE, aw: a.w, ew: e.w, pw, ph: 68, h: 68, ok: pw <= MAXW, cover: true };
}

const sz = (base, s, min) => Math.max(min, Math.round(base * s));
const BUILD = {
  hook: (c, s) => [
    textItem(c.ar, { role: 'text', fam: RUQ, wt: 700, size: sz(104, s, 56), lh: 1.34, anim: 'words' }),
    gap(30 * s), orn(170), gap(28 * s),
    textItem(c.en, { role: 'en', fam: EN, wt: 500, size: sz(33, s, 24), lh: 1.44, dir: 'ltr', anim: 'lines' }),
  ],
  hadith: (c, s, ch, first) => [
    first ? textItem(c.intro_ar, { role: 'muted', fam: AR, size: sz(39, s, 30), lh: 1.5, anim: 'fade' }) : null,
    first && c.intro_ar ? gap(18 * s) : null,
    textItem(ch.ar, { role: 'text', fam: AR, size: sz(64, s, 40), lh: 1.72, anim: 'wipe' }),
    gap(30 * s), orn(), gap(30 * s),
    textItem(ch.en, { role: 'en', fam: EN, wt: 500, size: sz(30, s, 24), lh: 1.46, dir: 'ltr', anim: 'lines' }),
  ],
  benefit: (c, s, ch) => [
    pillItem(c, true), gap(44 * s),
    textItem(ch.ar, { role: 'text', fam: AR, size: sz(64, s, 40), lh: 1.68, anim: 'wipe' }),
    gap(30 * s), orn(110), gap(28 * s),
    textItem(ch.en, { role: 'en', fam: EN, wt: 500, size: sz(32, s, 24), lh: 1.46, dir: 'ltr', anim: 'lines' }),
  ],
  explain: (c, s, ch) => [
    pillItem(c, false), gap(42 * s),
    textItem(ch.ar, { role: 'text', fam: AR, size: sz(58, s, 40), lh: 1.64, anim: 'wipe' }),
    gap(28 * s), orn(110), gap(26 * s),
    textItem(ch.en, { role: 'en', fam: EN, wt: 500, size: sz(29, s, 24), lh: 1.46, dir: 'ltr', anim: 'lines' }),
  ],
  source: (c, s) => {
    const refs = (Array.isArray(c.refs_ar) ? c.refs_ar : []).map((r) => textItem(r, { role: 'muted', fam: AR, size: sz(37, s, 28), lh: 1.5, anim: 'fade' }));
    const gradeEn = c.grade_en ? (c.grade_label_en ? `${c.grade_label_en}: ${c.grade_en}` : c.grade_en) : null;
    return [
      textItem(c.attribution_ar, { role: 'text', fam: RUQ, wt: 700, size: sz(70, s, 44), lh: 1.34, anim: 'fade' }),
      gap(26 * s), gradeItem(c, s), gap(26 * s),
      ...refs.flatMap((r, i) => (i ? [gap(4 * s), r] : [r])),
      gap(28 * s), orn(130), gap(28 * s),
      textItem(c.credit_ar, { role: 'muted', fam: AR, size: sz(33, s, 26), lh: 1.45, anim: 'fade' }),
      gap(22 * s),
      textItem(c.attribution_en, { role: 'en', fam: EN, wt: 500, size: sz(28, s, 22), lh: 1.42, dir: 'ltr', anim: 'fade' }),
      gap(8 * s),
      textItem(gradeEn, { role: 'gold', fam: EN, wt: 600, size: sz(27, s, 22), lh: 1.42, dir: 'ltr', anim: 'fade' }),
      gap(14 * s),
      textItem(c.credit_en, { role: 'muted', fam: EN, wt: 500, size: sz(23, s, 20), lh: 1.4, dir: 'ltr', anim: 'fade' }),
    ];
  },
};

// stack items top-down; y = position without the cover-only items, yc = with them (cover frame)
function stack(list) {
  const items = []; let y = 0, yc = 0, ok = true;
  for (const it of list) {
    if (!it) continue;
    if (it.ok === false) ok = false;
    if (it.k !== 'gap') items.push({ ...it, y, yc });
    if (!it.cover) y += it.h;
    yc += it.h;
  }
  // trailing gaps do not count
  let h = y, hc = yc;
  for (let i = list.length - 1; i >= 0 && (!list[i] || list[i].k === 'gap'); i--) if (list[i]) { h -= list[i].h; hc -= list[i].h; }
  return { items, h, hc, ok };
}
const avail = (lv) => BOTTOM - LEVELS[lv].top;

// split a long text into P chunks near equal lengths, preferring paragraph and sentence ends
function splitText(text, P, isAr) {
  const toks = [];
  paras(text).forEach((ws, pi) => ws.forEach((w, wi) => toks.push({ w, para: pi > 0 && wi === 0 })));
  const n = toks.length;
  if (n < P * 3) return null;
  const strong = isAr ? /[.!؟?:]["»”)]*$/ : /[.!?]["”’)\]]*$/, mid = isAr ? /[؛;]["»”)]*$/ : /[;:]["”’)\]]*$/, weak = isAr ? /[،,]["»”)]*$/ : /,["”’)\]]*$/;
  const cum = [0];
  for (const t of toks) cum.push(cum[cum.length - 1] + t.w.length + 1);
  const total = cum[n], cuts = [];
  for (let k = 1; k < P; k++) {
    const target = (total * k) / P, lo = (cuts[cuts.length - 1] ?? 0) + 2, hi = n - (P - k) * 2;
    let best = -1, bs = Infinity;
    for (let x = lo; x <= hi; x++) {
      const prev = toks[x - 1].w;
      const pen = toks[x].para ? 0 : strong.test(prev) ? 0.02 : mid.test(prev) ? 0.06 : weak.test(prev) ? 0.1 : 0.16;
      const sc = Math.abs(cum[x] - target) / total + pen;
      if (sc < bs) { bs = sc; best = x; }
    }
    if (best < 0) return null;
    cuts.push(best);
  }
  const b = [0, ...cuts, n];
  return b.slice(0, -1).map((a, k) => toks.slice(a, b[k + 1]).map((t, i) => (t.para && i > 0 ? '\n' : '') + t.w).join(' ').replace(/ \n/g, '\n'));
}

function fitCard(c, minLevel = 0) {
  const build = BUILD[c.type];
  const whole = { ar: c.ar, en: c.en };
  // a long text prefers consecutive pages to a single page in very small type (under ~42 px Arabic)
  const paged = c.type === 'hadith' || c.type === 'benefit' || c.type === 'explain';
  // (the hadith itself stays on one page down to ~42 px, so the narration is read in one piece)
  const tries = c.type === 'hook' ? [[0, 0.6], [1, 0.52], [2, 0]] : c.type === 'source' ? [[0, 0.6], [1, 0.5], [2, 0]]
    : c.type === 'hadith' ? [[0, 0.8], [1, 0.7], [2, 0.66]] : [[0, 0.8], [1, 0.72], [2, 0.76]];
  const coverH = (st) => (c.type === 'hook' && COVER ? st.hc : st.h);
  for (const [lv, sLo] of tries) {
    if (lv < minLevel) continue;
    for (const s of SCALES) {
      if (s < sLo - 1e-9) break;
      const st = stack(withCover(c, build(c, s, whole, true)));
      if (st.ok && coverH(st) <= avail(lv)) return { level: lv, s, pages: [{ ...st, ch: whole }] };
    }
  }
  if (paged) {
    let best = null;
    for (let P = 2; P <= 10; P++) {
      const ar = splitText(c.ar, P, true), en = splitText(c.en, P, false);
      if (!ar || !en) continue;
      if (norm(ar.join(' ')) !== norm(c.ar) || norm(en.join(' ')) !== norm(c.en)) { R.warnings.push(`text changed by paging (${c.type})`); continue; }
      // pages keep the bigger symbol (level 1) when they fit there in full-size type
      for (const [lv, sLo] of [[Math.max(1, minLevel), 0.88], [2, 0]]) {
        let hit = null;
        for (const s of SCALES) {
          if (s < sLo - 1e-9) break;
          const pages = ar.map((x, k) => ({ ...stack(build(c, s, { ar: x, en: en[k] }, k === 0)), ch: { ar: x, en: en[k] } }));
          if (pages.every((p) => p.ok && p.h <= avail(lv))) { hit = { level: lv, s, pages }; break; }
        }
        if (hit) { if (!best || hit.s > best.s || (hit.s === best.s && hit.level < best.level)) best = hit; break; }
      }
      if (best && best.s >= 0.72) break;
    }
    if (best && best.s >= 0.66) return best;
    // no good split: one page in the smallest type that fits
    for (const s of SCALES) {
      const st = stack(build(c, s, whole, true));
      if (st.ok && st.h <= avail(2)) return { level: 2, s, pages: [{ ...st, ch: whole }] };
    }
    if (best) return best;
  }
  const s = SCALES[SCALES.length - 1], st = stack(withCover(c, build(c, s, whole, true)));
  R.warnings.push(`${c.type} card at ${c.start}s does not fit the safe area (${Math.round(coverH(st))} px > ${avail(2)} px)`);
  return { level: 2, s, pages: [{ ...st, ch: whole }] };
}
// the hook carries the cover chip above it while the cover frame is shown (same strings as the cover)
function withCover(c, items) {
  return c.type === 'hook' && COVER?.cont ? [chipItem(D.cover), gap(34), ...items].map((x, i) => (i < 2 && x ? { ...x, cover: true } : x)) : items;
}

const PAGED_GROUP = { benefit: true, explain: true };
function layoutAll() {
  const cards = (D.cards || []).filter((c) => BUILD[c.type] || c.type === 'outro');
  OUTRO = cards.find((c) => c.type === 'outro') || null;
  const hook = cards.find((c) => c.type === 'hook');
  coverEnd = hook ? hook.start : (cards[0]?.start ?? 1);
  // continuity: when the cover shows the hook's own strings, the cover IS the hook at rest (no repeated reveal)
  if (D.cover) COVER = { cont: !!hook && D.cover.title_ar === hook.ar && (D.cover.title_en || '') === (hook.en || '') };
  const fits = cards.map((c) => (BUILD[c.type] ? fitCard(c) : null));
  // a run of benefits keeps one stage: same motif level, same heading position
  for (let i = 0; i < cards.length; i++) {
    if (!PAGED_GROUP[cards[i].type]) continue;
    let j = i;
    while (j + 1 < cards.length && cards[j + 1].type === cards[i].type && cards[j + 1].label_ar === cards[i].label_ar) j++;
    const lv = Math.max(...fits.slice(i, j + 1).map((f) => f.level));
    for (let k = i; k <= j; k++) if (fits[k].level < lv) fits[k] = fitCard(cards[k], lv);
    i = j;
  }
  // pages with times; groups share the heading and the vertical anchor
  PAGES = []; GROUPS = [];
  let g = null;
  cards.forEach((c, ci) => {
    const f = fits[ci];
    if (!f) return;
    const key = PAGED_GROUP[c.type] ? `${c.type}|${c.label_ar}` : `card${ci}`;
    if (!g || g.key !== key) { g = { key, pages: [], level: f.level }; GROUPS.push(g); }
    const wts = f.pages.map((p) => (p.ch.ar || '').length + 0.55 * (p.ch.en || '').length + 1);
    const tot = wts.reduce((a, b) => a + b, 0);
    let t = c.start;
    f.pages.forEach((p, k) => {
      const t1 = k === f.pages.length - 1 ? c.end : t + ((c.end - c.start) * wts[k]) / tot;
      const pg = { c, ci, k, n: f.pages.length, t0: t, t1, level: f.level, s: f.s, items: p.items, h: p.h, hc: p.hc, group: g };
      PAGES.push(pg); g.pages.push(pg);
      t = t1;
    });
    R.report.push({ type: c.type, start: c.start, end: c.end, level: f.level, scale: f.s, pages: f.pages.length,
      sizes: [...new Set(f.pages[0].items.filter((x) => x.k === 'text').map((x) => x.size))] });
  });
  for (const gr of GROUPS) {
    const maxH = Math.max(...gr.pages.map((p) => p.h)), lv = gr.pages[0].level, top = LEVELS[lv].top;
    gr.top = top + Math.max(0, (avail(lv) - maxH) * BIAS);
    gr.t0 = gr.pages[0].t0; gr.t1 = gr.pages[gr.pages.length - 1].t1;
    gr.pill = gr.pages[0].items.find((x) => x.k === 'pill') || null;
    for (const pg of gr.pages) {
      pg.top = gr.top;
      if (pg.c.type === 'hook' && COVER?.cont) pg.topC = top + Math.max(0, (avail(lv) - pg.hc) * BIAS);
      // bounds check: nothing leaves the safe area
      const bot = pg.top + pg.h, wide = pg.items.some((it) => (it.lines || []).some((ln) => ln.w > MAXW));
      if (pg.top < SAFE.y0 || bot > BOTTOM + 0.5 || wide) R.warnings.push(`${pg.c.type} page ${pg.k + 1} outside the safe area`);
    }
  }
  for (const pg of PAGES) schedule(pg);
  HOOK = PAGES.find((p) => p.c.type === 'hook') || null;
  if (COVER && !COVER.cont) {
    // cover strings differ from the hook: the cover is its own block that fades out as the hook comes in
    const lv = HOOK ? HOOK.level : 0;
    let st = null;
    for (const s of SCALES) {
      st = stack([chipItem(D.cover), gap(34), ...BUILD.hook({ ar: D.cover.title_ar, en: D.cover.title_en }, s)]);
      if (st.ok && st.hc <= avail(lv)) break;
    }
    COVER.items = st.items.map((x) => ({ ...x, y: x.yc }));
    COVER.top = LEVELS[lv].top + Math.max(0, (avail(lv) - st.hc) * BIAS);
    if (!st.ok || st.hc > avail(lv)) R.warnings.push('cover title does not fit');
  }
  progressTicks = cards.filter((c) => c.type !== 'hook').map((c) => c.start / D.duration);
  BEATS.sort((a, b) => a - b);
  ctx.font = fnt(50, RUQ, 700); ctx.direction = 'rtl';
  brandW = ctx.measureText(D.brand?.ar || '').width;
}

// reveal times (absolute seconds) for every item of a page
function schedule(pg) {
  const dur = pg.t1 - pg.t0;
  const cont = pg.c.type === 'hook' && COVER?.cont;
  let cur = pg.t0 + 0.14;
  const nA = pg.items.filter((x) => x.anim === 'wipe').reduce((a, x) => a + x.lines.length, 0);
  const nE = pg.items.filter((x) => x.anim === 'lines').reduce((a, x) => a + x.lines.length, 0);
  const budget = Math.max(1.2, dur * 0.4);
  const stA = clamp((budget * 0.7) / Math.max(1, nA), 0.16, 0.55), stE = clamp((budget * 0.25) / Math.max(1, nE), 0.05, 0.14);
  const pillShared = pg.group.pages[0] !== pg;
  for (const it of pg.items) {
    if (cont) { it.at = -10; (it.lines || []).forEach((ln) => (ln.at = -10)); continue; }
    if (it.k === 'pill') { it.at = cur; if (!pillShared) cur += 0.32; continue; }
    if (it.k === 'orn') { it.at = cur; cur += 0.12; continue; }
    if (it.k === 'grade' || it.k === 'chip') { it.at = cur; cur += 0.16; continue; }
    if (it.anim === 'wipe') {
      it.lines.forEach((ln, i) => { ln.at = cur + i * stA; BEATS.push(ln.at); });
      cur += it.lines.length * stA * 0.8 + 0.1;
    } else if (it.anim === 'lines') {
      it.lines.forEach((ln, i) => (ln.at = cur + i * stE));
      cur += it.lines.length * stE + 0.15;
    } else if (it.anim === 'words') {
      it.at = cur; cur += Math.min(1.4, it.lines.reduce((a, l) => a + l.s.split(' ').length, 0) * 0.07) + 0.3;
    } else {
      it.at = cur; cur += 0.11 + 0.04 * it.lines.length;
    }
  }
  BEATS.push(pg.t0 + 0.05);
}

// ================================================================ motifs
function buildMotifs() {
  // render_data gives motif times in seconds ("at": [1.2]); motifs.js resolves [x, 0] through T.at
  const sec = (a) => (Array.isArray(a) && Number.isFinite(Number(a[0])) ? [Number(a[0]), 0] : Number.isFinite(a) ? [a, 0] : undefined);
  const list = (D.motifs || []).map((m) => ({ ...m, at: sec(m.at), until: m.until ? sec(m.until) : undefined }));
  const words = () => BEATS.map((s) => ({ s, sacred: false }));
  motifT = { start: 0, end: D.duration, at: (r) => r[0], words: words() };
  motifP = { motifs: list };
  // the cover shows the first motif complete; it dissolves as the video starts and the motif draws itself again
  const m0 = list.slice().sort((a, b) => a.at[0] - b.at[0])[0];
  if (m0 && D.cover) {
    coverT = { start: -10, end: coverEnd + 0.5, at: (r) => r[0], words: [] };
    coverP = { motifs: [{ ...m0, at: [-10, 0], until: [coverEnd + 0.5, 0], exit: 'dissolve' }] };
  }
}

function levelAt(t) {
  if (!PAGES.length) return LEVELS[0];
  let i = 0;
  while (i + 1 < PAGES.length && t >= PAGES[i + 1].t0 - 0.35) i++;
  const cur = LEVELS[PAGES[i].level];
  let res = cur;
  if (i > 0) {
    const prev = LEVELS[PAGES[i - 1].level], p = ease.inOutCubic(prog(t, PAGES[i].t0 - 0.35, PAGES[i].t0 + 0.45));
    res = mixLevel(prev, cur, p);
  }
  if (OUTRO && t > OUTRO.start - 0.35) res = mixLevel(res, LEVELS[0], ease.inOutCubic(prog(t, OUTRO.start - 0.35, OUTRO.start + 0.45)));
  return res;
}
const mixLevel = (a, b, p) => ({ cx: lerp(a.cx, b.cx, p), cy: lerp(a.cy, b.cy, p), s: lerp(a.s, b.s, p), top: lerp(a.top, b.top, p) });

// the logo's double ring around the symbol, slowly turning, with its square and diamond (geometry only)
function drawRing(t, L) {
  const a = 0.75;
  ctx.save();
  ctx.translate(L.cx, L.cy); ctx.scale(L.s, L.s);
  const R = 238;
  ctx.globalAlpha = a;
  ctx.strokeStyle = rgba(TH.ring, 0.85); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
  ctx.strokeStyle = rgba(TH.ring, 0.4); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, 0, R - 12, 0, TAU); ctx.stroke();
  ctx.save(); ctx.rotate(t * 0.06);
  ctx.strokeStyle = rgba(TH.ring, 0.22); ctx.lineWidth = 1.2;
  const q = (R - 12) * 0.86;
  ctx.strokeRect(-q * 0.7071, -q * 0.7071, q * 1.4142, q * 1.4142);
  ctx.rotate(Math.PI / 4); ctx.strokeRect(-q * 0.7071, -q * 0.7071, q * 1.4142, q * 1.4142);
  ctx.restore();
  ctx.save(); ctx.rotate(-t * 0.09);
  diamond(0, -R, 10, TH.gold); diamond(0, R, 10, TH.gold);
  diamond(-R, 0, 4.5, TH.gold); diamond(R, 0, 4.5, TH.gold);
  ctx.restore();
  ctx.restore();
}

function drawMotifLayer(t, L) {
  drawRing(t, L);
  ctx.save();
  ctx.translate(L.cx, L.cy); ctx.scale(L.s, L.s); ctx.translate(-PLACES.center[0], -PLACES.center[1]);
  if (coverP && t < coverEnd + 0.25) {
    ctx.save(); ctx.globalAlpha = 1 - ease.inOutSine(prog(t, coverEnd, coverEnd + 0.22));
    drawMotifs(ctx, t, coverT, coverP, true, MSTYLE);
    ctx.restore();
  }
  drawMotifs(ctx, t, motifT, motifP, false, MSTYLE);
  ctx.restore();
}

// ================================================================ background (static part cached)
function buildBackground() {
  bg = new OffscreenCanvas(W, H);
  const b = bg.getContext('2d');
  const g = b.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, TH.sky[0]); g.addColorStop(0.5, TH.sky[1]); g.addColorStop(1, TH.sky[2]);
  b.fillStyle = g; b.fillRect(0, 0, W, H);
  // paper grain
  const n = new OffscreenCanvas(540, 960), nx = n.getContext('2d'), img = nx.createImageData(540, 960);
  for (let i = 0; i < 540 * 960; i++) { const v = hash(i * 2 + 17) * 255; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
  nx.putImageData(img, 0, 0);
  b.save(); b.globalAlpha = TH.grain; b.globalCompositeOperation = 'overlay'; b.drawImage(n, 0, 0, W, H); b.restore();
  // vignette
  const v = b.createRadialGradient(W / 2, H * 0.46, H * 0.3, W / 2, H * 0.46, H * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, TH.vignette);
  b.fillStyle = v; b.fillRect(0, 0, W, H);
  // the 8-point star lattice tile
  const P = TILE, tile = new OffscreenCanvas(P, P), tx = tile.getContext('2d');
  tx.strokeStyle = TH.pattern; tx.lineWidth = 1.7; tx.lineJoin = 'miter';
  // 8-point stars on a square lattice, joined tip to tip by small squares (khatam lattice)
  const star = (x, y, R, r) => {
    tx.beginPath();
    for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 8, rr = i % 2 ? r : R; tx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    tx.closePath(); tx.stroke();
  };
  for (const [x, y] of [[0, 0], [P, 0], [0, P], [P, P], [P / 2, P / 2]]) { star(x, y, P * 0.27, P * 0.2); star(x, y, P * 0.12, P * 0.09); }
  tx.beginPath();
  for (const [x, y] of [[P / 2, 0], [0, P / 2], [P, P / 2], [P / 2, P]]) { const d = P * 0.075; tx.moveTo(x, y - d); tx.lineTo(x + d, y); tx.lineTo(x, y + d); tx.lineTo(x - d, y); tx.closePath(); }
  tx.stroke();
  // pre-rendered layers (a pattern fill or a big gradient per frame costs ~30 ms in headless Chrome)
  latt = new OffscreenCanvas(W + P, H + P);
  const lx = latt.getContext('2d');
  lx.fillStyle = lx.createPattern(tile, 'repeat'); lx.fillRect(0, 0, W + P, H + P);
  paper = new OffscreenCanvas(W, 1420);
  const px = paper.getContext('2d'), pl = px.createRadialGradient(W / 2, 710, 60, W / 2, 710, 640);
  pl.addColorStop(0, rgba(TH.paper, 0.78)); pl.addColorStop(0.6, rgba(TH.paper, 0.45)); pl.addColorStop(1, rgba(TH.paper, 0));
  px.fillStyle = pl; px.fillRect(0, 0, W, 1420);
}

function drawBackground(t, L) {
  ctx.drawImage(bg, 0, 0);
  // drifting lattice (slow diagonal drift with a gentle sway)
  const ox = (((t * 9 + Math.sin(t * 0.21) * 14) % TILE) + TILE) % TILE, oy = (t * 5.5) % TILE;
  ctx.globalAlpha = TH.patternA; ctx.drawImage(latt, ox - TILE, oy - TILE); ctx.globalAlpha = 1;
  // a calm paper light over the text area (keeps the lattice away from the words)
  ctx.drawImage(paper, 0, 500);
  // halo behind the symbol, breathing
  const hr = 210 + 260 * L.s, ha = TH.haloA * (0.82 + 0.18 * Math.sin(t * 0.9));
  const hg = ctx.createRadialGradient(L.cx, L.cy, 10, L.cx, L.cy, hr);
  hg.addColorStop(0, rgba(TH.halo, ha)); hg.addColorStop(1, rgba(TH.halo, 0));
  ctx.fillStyle = hg; ctx.fillRect(L.cx - hr, L.cy - hr, hr * 2, hr * 2);
  if (TH.stars) drawStars(t);
  drawMotes(t);
}
function drawStars(t) {
  ctx.save();
  for (let i = 0; i < TH.stars; i++) {
    const x = 50 + hash(i * 7 + 3) * (W - 100), y = 60 + Math.pow(hash(i * 7 + 4), 1.4) * 1250;
    const tw = 0.5 + 0.5 * Math.sin(t * (0.7 + hash(i * 7 + 5) * 1.8) + i * 2.1);
    // the sky is above the words: stars thin out and stay small over the text area
    const low = clamp((y - 560) / 360), s = (0.7 + hash(i * 7 + 6) * 1.6) * (1 - 0.5 * low);
    const a = (0.25 + 0.75 * tw) * (1 - 0.8 * low);
    if (s > 2.1) sparkle(x, y, s * 3.2, a * 0.9, '#fff7e0');
    else { ctx.globalAlpha = a * 0.85; ctx.fillStyle = '#fff7e0'; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
function drawMotes(t) {
  ctx.save();
  ctx.fillStyle = TH.mote;
  for (let i = 0; i < 34; i++) {
    const sp = 12 + hash(i * 5 + 1) * 26, span = H + 120;
    const y = H + 60 - ((hash(i * 5 + 2) * span + t * sp) % span);
    const x = hash(i * 5 + 3) * W + Math.sin(t * (0.25 + hash(i * 5 + 4) * 0.35) + i) * 28;
    const tw = 0.5 + 0.5 * Math.sin(t * (1 + hash(i * 9) * 1.6) + i * 1.3), r = 1.6 + hash(i * 11) * 2.8;
    ctx.globalAlpha = TH.moteA * (0.3 + 0.7 * tw);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
function sparkle(x, y, r, a, col) {
  if (a <= 0.01) return;
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}
function diamond(x, y, r, fill, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = fill;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// thin double gold frame (as the logo's double ring) with two sparks travelling along it
function drawFrame(t) {
  const m = 30, w = W - 2 * m, h = H - 2 * m;
  ctx.save();
  ctx.strokeStyle = rgba(TH.frame, 0.8); ctx.lineWidth = 2;
  ctx.strokeRect(m, m, w, h);
  ctx.strokeStyle = rgba(TH.frame, 0.35); ctx.lineWidth = 1;
  ctx.strokeRect(m + 11, m + 11, w - 22, h - 22);
  for (const [x, y] of [[W / 2, m], [W / 2, H - m]]) diamond(x, y, 11, TH.gold);
  for (const [x, y] of [[m, m], [W - m, m], [m, H - m], [W - m, H - m]]) diamond(x, y, 6, TH.gold);
  const per = 2 * (w + h);
  for (const k of [0, 0.5]) {
    let d = (((t * 0.028 + k) % 1) + 1) % 1 * per, x, y;
    if (d < w) { x = m + d; y = m; } else if ((d -= w) < h) { x = m + w; y = m + d; } else if ((d -= h) < w) { x = m + w - d; y = m + h; } else { d -= w; x = m; y = m + h - d; }
    const gg = ctx.createRadialGradient(x, y, 0, x, y, 26);
    gg.addColorStop(0, rgba(TH.goldHi, 0.9)); gg.addColorStop(1, rgba(TH.goldHi, 0));
    ctx.globalAlpha = 1; ctx.fillStyle = gg; ctx.fillRect(x - 26, y - 26, 52, 52);
    sparkle(x, y, 9, 0.95, '#fffaf0');
  }
  ctx.restore();
}

// brand «بدون رياء» / "Without Riyaa" and the progress bar
function drawHeader(t, a) {
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.direction = 'rtl'; ctx.font = fnt(50, RUQ, 700); ctx.fillStyle = TH.brand;
  ctx.fillText(D.brand?.ar || '', W / 2, 124);
  if (D.brand?.en) {
    ctx.direction = 'ltr'; ctx.font = fnt(17, EN, 600); ctx.letterSpacing = '6px'; ctx.fillStyle = TH.gold;
    ctx.fillText(D.brand.en, W / 2 + 3, 162); ctx.letterSpacing = '0px';
  }
  // flanking ornaments
  const y = 104, x0 = brandW / 2 + 34, x1 = x0 + 120;
  ctx.strokeStyle = rgba(TH.gold, 0.7); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(W / 2 - x0, y); ctx.lineTo(W / 2 - x1, y); ctx.moveTo(W / 2 + x0, y); ctx.lineTo(W / 2 + x1, y); ctx.stroke();
  diamond(W / 2 - x1 - 8, y, 6, TH.gold); diamond(W / 2 + x1 + 8, y, 6, TH.gold);
  ctx.restore();
}
function drawProgress(t) {
  const x0 = 250, x1 = 830, y = 196, p = clamp(t / D.duration);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(TH.gold, 0.22); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  for (const k of progressTicks) { ctx.fillStyle = rgba(TH.gold, k <= p ? 0.9 : 0.4); ctx.beginPath(); ctx.arc(lerp(x0, x1, k), y, 3.2, 0, TAU); ctx.fill(); }
  // reading direction: the bar fills from the right
  const xp = lerp(x1, x0, p);
  ctx.strokeStyle = TH.gold; ctx.lineWidth = 3;
  if (p > 0.001) { ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(xp, y); ctx.stroke(); }
  diamond(xp, y, 6.5, TH.gold);
  ctx.restore();
}

// ================================================================ cards
const roleCol = (r) => ({ text: TH.text, en: TH.en, muted: TH.muted, gold: TH.goldText }[r] || TH.text);

function drawOrn(cx, y, w, p, a) {
  if (a <= 0.01 || p <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= a;
  const half = (w / 2) * p;
  ctx.strokeStyle = rgba(TH.gold, 0.85); ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 18, y); ctx.lineTo(cx - 18 - half, y); ctx.moveTo(cx + 18, y); ctx.lineTo(cx + 18 + half, y); ctx.stroke();
  diamond(cx, y, 8 * ease.outBack(p), TH.gold);
  if (p > 0.9) { diamond(cx - 24 - half, y, 3.5, TH.gold); diamond(cx + 24 + half, y, 3.5, TH.gold); }
  ctx.restore();
}

function pillPath(x, y, w, h) { ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); }
function drawPill(it, y, t, a, counter) {
  if (a <= 0.01) return;
  const pop = ease.outBack(prog(t, it.at, it.at + 0.45)), sc = lerp(0.9, 1, pop), x = W / 2 - it.pw / 2;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.translate(W / 2, y + it.ph / 2); ctx.scale(sc, sc); ctx.translate(-W / 2, -(y + it.ph / 2));
  ctx.fillStyle = TH.chip; pillPath(x, y, it.pw, it.ph); ctx.fill();
  ctx.strokeStyle = rgba(TH.chipLine, 0.9); ctx.lineWidth = 2; pillPath(x, y, it.pw, it.ph); ctx.stroke();
  ctx.strokeStyle = rgba(TH.chipLine, 0.35); ctx.lineWidth = 1; pillPath(x + 6, y + 6, it.pw - 12, it.ph - 12); ctx.stroke();
  const by = y + it.ph / 2 + 13;
  ctx.textBaseline = 'alphabetic'; ctx.direction = 'rtl'; ctx.font = it.fa; ctx.fillStyle = TH.text; ctx.textAlign = 'right';
  const xr = x + it.pw - 36;
  ctx.fillText(it.c.label_ar || '', xr, by);
  if (it.counter && counter) {
    const dx = xr - it.labW - 27;
    ctx.strokeStyle = rgba(TH.gold, 0.7); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(dx, y + 18); ctx.lineTo(dx, y + it.ph - 18); ctx.stroke();
    // counter «n / of»: n on the right (read first), the total on the left
    const cx = dx - 27 - it.cw / 2;
    const drawCount = (n, of, al, dy) => {
      if (al <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= al;
      ctx.beginPath(); ctx.rect(cx - it.cw / 2 - 6, y + 6, it.cw + 12, it.ph - 12); ctx.clip();
      ctx.textAlign = 'center'; ctx.fillStyle = TH.gold;
      const sl = measure(it.fa, '/', 'rtl').w, nw = measure(it.fa, arNum(n), 'rtl').w, ow = measure(it.fa, arNum(of), 'rtl').w;
      const tw = nw + ow + sl + 24, left = cx - tw / 2;
      ctx.fillText(arNum(of), left + ow / 2, by + dy);
      ctx.fillStyle = rgba(TH.gold, 0.6); ctx.fillText('/', left + ow + 12 + sl / 2, by + dy);
      ctx.fillStyle = TH.text; ctx.fillText(arNum(n), left + ow + 24 + sl + nw / 2, by + dy);
      ctx.restore();
    };
    const p = counter.prev ? ease.inOutCubic(prog(t, counter.t, counter.t + 0.5)) : 1;
    if (counter.prev && p < 1) drawCount(counter.prev.n, counter.prev.of, 1 - p, -40 * p);
    drawCount(counter.cur.n, counter.cur.of, p, 40 * (1 - p));
  }
  ctx.restore();
  if (it.en) {
    ctx.save();
    ctx.globalAlpha = a * ease.outCubic(prog(t, it.at + 0.15, it.at + 0.6));
    ctx.direction = 'ltr'; ctx.textAlign = 'center'; ctx.font = it.fe; ctx.letterSpacing = `${it.lsE}px`; ctx.fillStyle = TH.gold;
    ctx.fillText(it.c.label_en, W / 2 + it.lsE / 2, y + it.ph + 34);
    ctx.letterSpacing = '0px';
    ctx.restore();
  }
}
function drawChip(it, y, a) {
  if (a <= 0.01) return;
  const x = W / 2 - it.pw / 2;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = TH.chip; pillPath(x, y, it.pw, it.ph); ctx.fill();
  ctx.strokeStyle = TH.chipLine; ctx.lineWidth = 2; pillPath(x, y, it.pw, it.ph); ctx.stroke();
  const by = y + it.ph / 2 + 12;
  ctx.textBaseline = 'alphabetic';
  ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.font = it.fa; ctx.fillStyle = TH.text;
  ctx.fillText(it.cv.label_ar || '', x + it.pw - 40, by);
  if (it.cv.label_en) {
    diamond(x + it.pw - 40 - it.aw - 25, y + it.ph / 2, 6, TH.gold);
    ctx.direction = 'ltr'; ctx.textAlign = 'left'; ctx.font = it.fe; ctx.letterSpacing = `${it.lsE}px`; ctx.fillStyle = TH.gold;
    ctx.fillText(it.cv.label_en, x + 40, y + it.ph / 2 + 8);
    ctx.letterSpacing = '0px';
  }
  ctx.restore();
}
function drawGrade(it, y, t, a) {
  const p = ease.outBack(prog(t, it.at, it.at + 0.5)), al = a * clamp(prog(t, it.at, it.at + 0.3));
  if (al <= 0.01) return;
  const h = it.h, x = W / 2 - it.w / 2;
  ctx.save(); ctx.globalAlpha = al;
  ctx.translate(W / 2, y + h / 2); ctx.scale(lerp(0.85, 1, p), lerp(0.85, 1, p)); ctx.translate(-W / 2, -(y + h / 2));
  ctx.fillStyle = rgba(TH.goldHi, 0.22); pillPath(x, y, it.w, h); ctx.fill();
  ctx.strokeStyle = TH.gold; ctx.lineWidth = 2; pillPath(x, y, it.w, h); ctx.stroke();
  ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = it.f; ctx.fillStyle = TH.text;
  ctx.fillText(it.text, W / 2, y + h / 2 + it.size * 0.3);
  ctx.restore();
}

// one line revealed right-to-left through a soft ink wipe (rendered on the scratch canvas)
function wipeLine(it, ln, by, p, a) {
  const pad = Math.ceil(it.size * 0.5), top = Math.floor(by - ln.asc - pad), hh = Math.min(scratch.height, Math.ceil(ln.asc + ln.desc + 2 * pad));
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalCompositeOperation = 'source-over'; sx.globalAlpha = 1;
  sx.clearRect(0, 0, W, hh);
  sx.font = it.font; sx.direction = 'rtl'; sx.textAlign = 'center'; sx.textBaseline = 'alphabetic'; sx.fillStyle = roleCol(it.role);
  sx.fillText(ln.s, W / 2, by - top);
  const F = 180, xr = W / 2 + ln.w / 2 + 24, xl = W / 2 - ln.w / 2 - 24 - F, e = lerp(xr, xl, p);
  const g = sx.createLinearGradient(e, 0, e + F, 0);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
  sx.globalCompositeOperation = 'destination-in'; sx.fillStyle = g; sx.fillRect(0, 0, W, hh);
  sx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = a; ctx.drawImage(scratch, 0, 0, W, hh, 0, top, W, hh);
}
// a gold light passing over a line (title shimmer)
function shimmerLine(it, ln, by, p, a) {
  if (p <= 0 || p >= 1 || a <= 0.01) return;
  const pad = Math.ceil(it.size * 0.5), top = Math.floor(by - ln.asc - pad), hh = Math.min(scratch.height, Math.ceil(ln.asc + ln.desc + 2 * pad));
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalCompositeOperation = 'source-over'; sx.globalAlpha = 1;
  sx.clearRect(0, 0, W, hh);
  sx.font = it.font; sx.direction = it.dir; sx.textAlign = 'center'; sx.textBaseline = 'alphabetic'; sx.fillStyle = '#000';
  sx.fillText(ln.s, W / 2, by - top);
  const x = lerp(W / 2 + ln.w / 2 + 160, W / 2 - ln.w / 2 - 160, p);
  const g = sx.createLinearGradient(x - 140, 0, x + 140, 0);
  g.addColorStop(0, rgba(TH.goldHi, 0)); g.addColorStop(0.5, rgba(TH.goldHi, 1)); g.addColorStop(1, rgba(TH.goldHi, 0));
  sx.globalCompositeOperation = 'source-in'; sx.fillStyle = g; sx.fillRect(0, 0, W, hh);
  sx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = a; ctx.drawImage(scratch, 0, 0, W, hh, 0, top, W, hh);
}

function drawText(it, y0, t, a, pg) {
  ctx.font = it.font; ctx.direction = it.dir; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '0px';
  const col = roleCol(it.role);
  it.lines.forEach((ln, i) => {
    const by = y0 + ln.y;
    if (it.anim === 'wipe') {
      const p = ease.inOutSine(prog(t, ln.at, ln.at + 0.75));
      if (p <= 0.001) return;
      if (p >= 0.999) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillText(ln.s, W / 2, by); return; }
      wipeLine(it, ln, by + (1 - p) * 6, p, a);
      return;
    }
    if (it.anim === 'lines') {
      const p = ease.outCubic(prog(t, ln.at, ln.at + 0.55));
      if (p <= 0.001) return;
      ctx.globalAlpha = a * p; ctx.fillStyle = col; ctx.fillText(ln.s, W / 2, by + (1 - p) * 16);
      return;
    }
    if (it.anim === 'words' && it.at > -5) {
      // kinetic words, in reading order (right to left)
      const words = ln.s.split(' '), sp = measure(it.font, ' ', 'rtl').w;
      let xr = W / 2 + ln.w / 2, wi0 = it.lines.slice(0, i).reduce((s, l) => s + l.s.split(' ').length, 0);
      ctx.textAlign = 'right'; ctx.fillStyle = col;
      words.forEach((w, j) => {
        const ww = measure(it.font, w, 'rtl').w, ta = it.at + (wi0 + j) * 0.07, p = ease.outCubic(prog(t, ta, ta + 0.5));
        if (p > 0.001) {
          ctx.save(); ctx.globalAlpha = a * p;
          const cx = xr - ww / 2, sc = lerp(0.82, 1, ease.outBack(prog(t, ta, ta + 0.5)));
          ctx.translate(cx, by - it.size * 0.3 + (1 - p) * 26); ctx.scale(sc, sc); ctx.translate(-cx, -(by - it.size * 0.3));
          ctx.fillText(w, xr, by); ctx.restore();
        }
        xr -= ww + sp;
      });
      ctx.textAlign = 'center';
      return;
    }
    const p = it.at > -5 ? ease.outCubic(prog(t, it.at + i * 0.06, it.at + i * 0.06 + 0.55)) : 1;
    if (p <= 0.001) return;
    ctx.globalAlpha = a * p; ctx.fillStyle = col; ctx.fillText(ln.s, W / 2, by + (1 - p) * 16);
  });
  // the title's gold light (hook shown from the cover: the motion the reveal would have given)
  if (it.anim === 'words' && it.at <= -5) {
    const s0 = coverEnd + 0.35;
    it.lines.forEach((ln, i) => shimmerLine(it, ln, y0 + ln.y, prog(t, s0 + i * 0.18, s0 + i * 0.18 + 1.3), a * 0.85));
  }
  ctx.globalAlpha = 1;
}

function drawItems(items, top, topC, coverMix, t, a, dy, pg, skipPill) {
  for (const it of items) {
    if (skipPill && it.k === 'pill') continue;
    let y = top + it.y + dy, al = a;
    if (topC != null) {
      y = lerp(topC + it.yc, top + it.y, coverMix) + dy;
      if (it.cover) { y = topC + it.yc + dy - 30 * coverMix; al = a * (1 - coverMix); }
    }
    if (al <= 0.01) continue;
    switch (it.k) {
      case 'text': drawText(it, y, t, al, pg); break;
      case 'orn': drawOrn(W / 2, y + it.h / 2, it.w, it.at > -5 ? ease.inOutCubic(prog(t, it.at, it.at + 0.7)) : 1, al); break;
      case 'grade': drawGrade(it, y, t, al); break;
      case 'chip': drawChip(it, y, al); break;
      case 'pill': drawPill(it, y, t, al, null); break;
      default: break;
    }
  }
}

function drawPages(t) {
  for (const pg of PAGES) {
    const cont = pg.c.type === 'hook' && COVER?.cont;
    if ((!cont && t < pg.t0 - 0.05) || t > pg.t1 + 0.02) continue;
    const ex = ease.inCubic(prog(t, pg.t1 - 0.42, pg.t1)), a = 1 - ex, dy = -20 * ex;
    const mix = cont ? ease.inOutCubic(prog(t, coverEnd + 0.05, coverEnd + 0.8)) : 0;
    ctx.save();
    drawItems(pg.items, pg.top, cont ? pg.topC : null, mix, t, a, dy, pg, !!pg.group.pill);
    ctx.restore();
  }
  // shared headings: enter once, stay over the pages of their group, the counter rolls on a new card
  for (const g of GROUPS) {
    if (!g.pill || t < g.t0 - 0.05 || t > g.t1 + 0.02) continue;
    const ex = ease.inCubic(prog(t, g.t1 - 0.42, g.t1));
    let i = 0;
    while (i + 1 < g.pages.length && t >= g.pages[i + 1].t0) i++;
    const pg = g.pages[i];
    let j = i; while (j > 0 && g.pages[j - 1].c === pg.c) j--;
    const prevPg = j > 0 ? g.pages[j - 1] : null;
    const counter = g.pill.counter ? { cur: { n: pg.c.n, of: pg.c.of }, prev: prevPg ? { n: prevPg.c.n, of: prevPg.c.of } : null, t: pg.c.start } : null;
    const pill = { ...g.pill, at: g.pages[0].items.find((x) => x.k === 'pill').at };
    drawPill(pill, g.top + pill.y - 20 * ex, t, 1 - ex, counter);
  }
}

function drawCover(t) {
  if (!COVER || COVER.cont || !COVER.items) return;
  const a = 1 - ease.inOutSine(prog(t, coverEnd, coverEnd + 0.4));
  if (a <= 0.01) return;
  ctx.save();
  drawItems(COVER.items.map((x) => ({ ...x, at: -10, lines: x.lines?.map((l) => ({ ...l, at: -10 })) })), COVER.top, null, 0, t, a, -30 * (1 - a), null, false);
  ctx.restore();
}

function drawOutro(t) {
  if (!OUTRO || t < OUTRO.start) return;
  const os = OUTRO.start, a1 = ease.outCubic(prog(t, os + 0.2, os + 1.0)), a2 = ease.outCubic(prog(t, os + 0.55, os + 1.2));
  const lv = LEVELS[0], cy = lv.top + (avail(0) - 250) * 0.3 + 150;
  ctx.save();
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.globalAlpha = a1; ctx.direction = 'rtl'; ctx.font = fnt(150, RUQ, 700); ctx.fillStyle = TH.brand;
  const sc = lerp(0.92, 1, a1);
  ctx.save(); ctx.translate(W / 2, cy - 50); ctx.scale(sc, sc); ctx.fillText(D.brand?.ar || '', 0, 50); ctx.restore();
  ctx.strokeStyle = rgba(TH.gold, 0.85); ctx.lineWidth = 2;
  const g = ease.inOutCubic(prog(t, os + 0.4, os + 1.3)) * 150, yl = cy + 62;
  ctx.globalAlpha = a2;
  ctx.beginPath(); ctx.moveTo(W / 2 - 22, yl); ctx.lineTo(W / 2 - 22 - g, yl); ctx.moveTo(W / 2 + 22, yl); ctx.lineTo(W / 2 + 22 + g, yl); ctx.stroke();
  diamond(W / 2, yl, 9, TH.gold);
  if (D.brand?.en) {
    ctx.direction = 'ltr'; ctx.font = fnt(25, EN, 600); ctx.letterSpacing = '9px'; ctx.fillStyle = TH.gold;
    ctx.fillText(D.brand.en, W / 2 + 4.5, yl + 70 + (1 - a2) * 14); ctx.letterSpacing = '0px';
  }
  ctx.restore();
}

// ================================================================ frame
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over'; ctx.letterSpacing = '0px';
  ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.setLineDash([]); ctx.textAlign = 'start'; ctx.direction = 'ltr'; ctx.textBaseline = 'alphabetic';
  const L = levelAt(t);
  drawBackground(t, L);
  drawFrame(t);
  drawHeader(t, OUTRO ? 1 - ease.inOutSine(prog(t, OUTRO.start, OUTRO.start + 0.6)) : 1);
  drawProgress(t);
  drawMotifLayer(t, L);
  drawPages(t);
  drawCover(t);
  drawOutro(t);
}
