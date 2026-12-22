// 2D layer at full 1080×1920 over the 3D: cover title block, word-by-word captions, the brand pill.
// Words come only from render_data.words (never retyped). Arabic is drawn word by word (never split letters).
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const easeOut = (u) => 1 - Math.pow(1 - clamp(u), 4);

export const INK = '#FFF4E2', ACCENT = '#FFB547', PLATE = 'rgba(16,12,22,0.46)';
export const CAP = { font: '800 {px}px Tajawal', px: 68, minPx: 52, maxW: 860, cy: 1466, x0: 108, x1: 972 };

// group the words: break after a full stop, else at the planned phrase boundaries (2–5 words)
export function groupWords(words, plan) {
  const ok = plan && plan.flat().length === words.length && plan.flat().every((v, i) => v === i);
  if (ok) return plan.map((ix) => ix.map((i) => ({ ...words[i], i })));
  const out = []; let cur = [];
  words.forEach((w, i) => {
    cur.push({ ...w, i });
    const stop = /[.!؟?]$/.test(w.w), gap = words[i + 1] ? words[i + 1].s - w.e : 9;
    if (stop || cur.length >= 4 || gap > 0.35) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
}

export function makeOverlay(canvas, data, logo, plan) {
  const ctx = canvas.getContext('2d');
  const groups = groupWords(data.words, plan);
  const cover = data.cover ?? 1.0, D = data.duration;
  // timing of each group: in at the first word, out before the next group (or after a hold)
  groups.forEach((g, k) => {
    const next = groups[k + 1];
    g.tin = g[0].s - 0.06;
    g.tout = next ? Math.min(next[0].s - 0.05, g[g.length - 1].e + 0.75) : D - 0.3;
    if (!next) g.tout = Math.max(g.tout, g[g.length - 1].e + 0.6);
  });
  // layout each group once (RTL: the first word sits at the right)
  const layouts = groups.map((g) => {
    let px = CAP.px, lines;
    // prefer one line: shrink a little (down to 58 px) before wrapping
    for (let p2 = CAP.px; p2 >= 58; p2 -= 2) { ctx.font = CAP.font.replace('{px}', p2); if (ctx.measureText(g.map((w) => w.w).join(' ')).width * 1.02 <= CAP.maxW) { px = p2; break; } }
    for (;;) {
      ctx.font = CAP.font.replace('{px}', px);
      const sp = ctx.measureText(' ').width * 1.05;
      lines = [[]]; let w = 0;
      for (const wd of g) {
        const ww = ctx.measureText(wd.w).width;
        if (lines[lines.length - 1].length && w + sp + ww > CAP.maxW) { lines.push([]); w = 0; }
        const L = lines[lines.length - 1]; if (L.length) w += sp; L.push({ wd, ww }); w += ww;
      }
      if (lines.length <= 2 || px <= CAP.minPx) break;
      px -= 4;
    }
    ctx.font = CAP.font.replace('{px}', px);
    const sp = ctx.measureText(' ').width * 1.05, lh = px * 1.32;
    const items = []; let maxW = 0;
    lines.forEach((L, li) => {
      const tot = L.reduce((a, b) => a + b.ww, 0) + sp * (L.length - 1); maxW = Math.max(maxW, tot);
      let x = 540 + tot / 2; // right edge
      const y = CAP.cy + (li - (lines.length - 1) / 2) * lh;
      for (const it of L) { items.push({ ...it, x: x - it.ww, y }); x -= it.ww + sp; }
    });
    return { px, items, w: maxW, h: lines.length * lh, lines: lines.length };
  });

  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  function drawCaptions(t) {
    for (let k = 0; k < groups.length; k++) {
      const g = groups[k], L = layouts[k];
      if (t < g.tin || t >= g.tout) continue;
      const a = ss(g.tin, g.tin + 0.12, t) * (1 - ss(g.tout - 0.16, g.tout, t));
      if (a <= 0.001) continue;
      // soft plate sized to the text
      const pw = L.w + 64, ph = L.h + 26, px = 540 - pw / 2, py = CAP.cy - ph / 2 - 4;
      ctx.save(); ctx.globalAlpha = a;
      ctx.shadowColor = 'rgba(8,6,14,0.55)'; ctx.shadowBlur = 30;
      ctx.fillStyle = PLATE; roundRect(px, py, pw, ph, 30); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.font = CAP.font.replace('{px}', L.px); ctx.textBaseline = 'middle'; ctx.direction = 'rtl'; ctx.textAlign = 'left';
      const exitBlur = ss(g.tout - 0.16, g.tout, t) * 6;
      for (let j = 0; j < L.items.length; j++) {
        const it = L.items[j], w = it.wd;
        const tIn = w.s - 0.03;
        if (t < tIn) continue;
        const u = clamp((t - tIn) / 0.13);
        const next = g[j + 1];
        const cur = t < (next ? next.s : g.tout) && t >= w.s - 0.03;
        const blur = (1 - easeOut(u)) * 6 + exitBlur;
        ctx.globalAlpha = a * easeOut(u);
        ctx.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : 'none';
        ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
        ctx.fillStyle = cur ? ACCENT : INK;
        ctx.fillText(w.w, it.x, it.y); // textAlign left: x is the word's visual left edge
      }
      ctx.restore();
    }
  }

  function drawPill(t) {
    const a = ss(cover, cover + 0.35, t);
    if (a <= 0) return;
    const w = 272, h = 62, x = 540 - w / 2, y = 47;
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(18,14,26,0.5)'; roundRect(x, y, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,160,0.32)'; ctx.lineWidth = 1.5; roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, h / 2); ctx.stroke();
    const r = 21, cx = x + 14 + r, cy = y + h / 2;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(logo, cx - r, cy - r, r * 2, r * 2); ctx.restore();
    ctx.font = '600 25px Montserrat'; ctx.fillStyle = '#FFEBD2'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.direction = 'ltr';
    ctx.fillText(data.handle || '@without_riya2', cx + r + 12, cy + 1);
    ctx.restore();
  }

  function drawCover(t) {
    if (t >= cover + 0.05) return;
    // the title block holds dead still, then blurs out line by line as the hammer falls
    const outA = (k) => 1 - ss(cover - 0.2 + k * 0.05, cover - 0.04 + k * 0.05, t);
    const outB = (k) => ss(cover - 0.2 + k * 0.05, cover - 0.04 + k * 0.05, t) * 8;
    ctx.save();
    // a soft dark plate behind the title (radial, local, no full-screen gradient)
    const g = ctx.createRadialGradient(540, 470, 40, 540, 470, 470);
    g.addColorStop(0, 'rgba(14,10,22,0.62)'); g.addColorStop(0.55, 'rgba(14,10,22,0.36)'); g.addColorStop(1, 'rgba(14,10,22,0)');
    ctx.globalAlpha = outA(0); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1000); // the gradient fades to nothing inside this box
    ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.textBaseline = 'middle';
    const line = (txt, font, color, y, k, glow) => {
      ctx.globalAlpha = outA(k); const b = outB(k); ctx.filter = b > 0.3 ? `blur(${b.toFixed(1)}px)` : 'none';
      ctx.font = font; ctx.fillStyle = color;
      if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 38; } else { ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14; }
      ctx.fillText(txt, 540, y);
    };
    line(data.series, '700 48px Tajawal', '#FFD49C', 318, 0);
    line(data.title, '700 172px "Aref Ruqaa"', '#FFF1DA', 462, 1, 'rgba(255,140,50,0.55)');
    // a small ornament: a hairline with a diamond (ember gold)
    ctx.globalAlpha = outA(2); ctx.filter = 'none'; ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,190,110,0.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(390, 590); ctx.lineTo(522, 590); ctx.moveTo(558, 590); ctx.lineTo(690, 590); ctx.stroke();
    ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.moveTo(540, 580); ctx.lineTo(550, 590); ctx.lineTo(540, 600); ctx.lineTo(530, 590); ctx.closePath(); ctx.fill();
    line(data.credit, '500 38px Tajawal', '#F6E7D2', 646, 3);
    ctx.restore();
  }

  return {
    groups, layouts,
    draw(t) {
      ctx.clearRect(0, 0, 1080, 1920);
      drawCover(t);
      drawPill(t);
      if (t >= cover) drawCaptions(t);
    },
    // layout checks for R.warnings: caption plates stay inside the title-safe area
    check() {
      const warn = [];
      layouts.forEach((L, k) => { if (L.w + 64 > CAP.x1 - CAP.x0 + 40) warn.push(`caption group ${k} too wide (${Math.round(L.w)} px)`); });
      return warn;
    },
  };
}
