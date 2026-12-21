// h3127 «مثل الجليس الصالح والجليس السوء كحامل المسك ونافخ الكير» : STYLE "landscape" (painted, like reference r09).
// The picture is the hadith's own image. On an open painted plain at the edge of an oasis town stand two stalls:
//   the carrier of musk (حامل المسك): a man sits with him; the seller hands him a little vial (يُحذيك) and a soft golden
//   fragrance drifts to him (ريحًا طيبة);
//   the blower of the bellows (نافخ الكير): a man sits near the forge; each blow of the bellows throws sparks and smoke
//   towards him; he leans away and covers his face with his sleeve (ريحًا خبيثة). Sparks only fly NEAR him: nothing
//   burns, nobody is hurt.
// The camera starts wide on both, goes to the musk, to the forge, back to the musk, then pulls back for the hadith.
// The sky moves from the golden afternoon to sunset. Text: none here (the core draws title, labels, pages, brand).
const MH = 360, GY = 330;                 // man height, ground line (world px at zoom 1)
const XM = 560, XF = -560;                // centres of the musk stall and the forge
const PUMP = { t0: 9.4, period: 1.6 };    // bellows (the sound uses the same entry from render_data.sfx)
let K, D, SKYV, FAR, MID, NEAR, FG, MUSK, FORGE;
// people (world X of their ground point)
const SELLER = { X: XM - 150, facing: 1 }, MANA = { X: XM + 92, facing: -1 }, SMITH = { X: XF + 120, facing: -1 }, MANB = { X: XF + 360, facing: -1 };
const LK = {
  seller: { skin: '#c08f6a', beard: '#6d655d', robe: '#efe7d4', robe2: '#2f6b5f', cloak: true, wrap: '#f4efe4', wrapStyle: 'turban' },
  a: { skin: '#caa07c', beard: '#3a2a20', robe: '#9fb4c6', wrap: '#f3eee3', wrapStyle: 'ghutra' },
  smith: { skin: '#b9845e', beard: '#2a1d16', robe: '#6e4a36', wrap: '#d8c9ab', wrapStyle: 'turban', rolled: true },
  b: { skin: '#c59a76', beard: '#2f2219', robe: '#c8b28a', wrap: '#e8e0cf', wrapStyle: 'ghutra' },
};

// ------------------------------------------------------------------ painting (init)
function paintLayers() {
  const skyO = (stops, cl) => K.paintSky({ w: 2160, h: 1500, stops, seed: 7, paint: 1, dabs: 1.1, clouds: cl });
  SKYV = [
    skyO([[0, '#3e5d93'], [0.32, '#6c8cbb'], [0.6, '#b9b7bd'], [0.8, '#efcf9f'], [1, '#f7dcae']],
      { y0: 0.12, y1: 0.72, cover: 0.55, col: '#8495b9', lit: '#fbe2bd', litBottom: 0.8, sx: 560, sy: 90 }),
    skyO([[0, '#1f2552'], [0.3, '#46457c'], [0.58, '#a3637b'], [0.78, '#ec9a72'], [1, '#f9c48a']],
      { y0: 0.12, y1: 0.72, cover: 0.6, col: '#4a3d6b', lit: '#f5a27c', litBottom: 0.9, sx: 560, sy: 90 }),
  ];
  const far = K.paintRidge({ w: 2400, h: 420, seed: 21, top: 150, amp: 70, cells: 5, stops: [[0, '#a3a5c6'], [0.4, '#8d91b4'], [1, '#7c80a3']], paint: 0.8, rim: { col: '#f6dcc0', a: 0.35, w: 2 } });
  FAR = { variants: [far.c, K.tint(far.c, '#7a5a8c', 0.55)], p: 0.14, x0: -1200, y0: -175, tile: true };
  const mid = K.paintRidge({
    w: 2400, h: 560, seed: 33, top: 110, amp: 18, cells: 8, stops: [[0, '#97a06c'], [0.25, '#7f8a57'], [1, '#5d6842']], paint: 1,
    rim: { col: '#f5e3b0', a: 0.4, w: 2 }, decoTop: (x, ry) => oasis(x, ry),
  });
  MID = { variants: [mid.c, K.tint(mid.c, '#6b4d7a', 0.6)], p: 0.42, x0: -1200, y0: -70, tile: true };
  const near = K.paintRidge({
    w: 2400, h: 1100, seed: 45, top: 40, amp: 8, cells: 6, stops: [[0, '#dcb57c'], [0.05, '#c99f6a'], [0.35, '#a37c54'], [1, '#6a4e37']], paint: 1, dabs: 1.2,
    rim: { col: '#ffe9bf', a: 0.5, w: 2.5 }, deco: (x, ry) => ground(x, ry),
  });
  NEAR = { variants: [near.c, K.tint(near.c, '#7d5a78', 0.55)], p: 1, x0: -1200, y0: GY - 230, tile: true };
  const fg = paintForeground();
  FG = { variants: [fg, K.tint(fg, '#5a3d5c', 0.5)], p: 1.45, x0: -1200, y0: GY + 420, tile: true };
  const m = paintMusk(), f = paintForge();
  MUSK = { variants: [m.c, K.tint(m.c, '#8a6a9a', 0.45)], p: 1, x0: XM - m.c.width / 2, y0: GY + 40 - m.c.height, a: m.a };
  FORGE = { variants: [f.c, K.tint(f.c, '#7a5a8a', 0.45)], p: 1, x0: XF - f.c.width / 2, y0: GY + 40 - f.c.height, a: f.a };
}
// palms and a low town wall with a dome on the far edge of the oasis
function oasis(x, ry) {
  for (let i = 0; i < 34; i++) {
    const px = K.rnd(i, 300) * 2400, base = ry(px) + 6, h = 70 + K.rnd(i, 301) * 90, lean = (K.rnd(i, 302) - 0.5) * 0.4;
    const col = K.shade('#4f5a3a', (K.rnd(i, 303) - 0.5) * 0.2);
    for (const ox of [0, 2400, -2400]) palm(x, px + ox, base, h, lean, col, i);
  }
  // town wall segments
  for (let i = 0; i < 5; i++) {
    const wx = 200 + i * 470 + K.rnd(i, 310) * 120, ww = 140 + K.rnd(i, 311) * 160, wh = 30 + K.rnd(i, 312) * 34, base = ry(wx) + 10;
    x.fillStyle = '#c9b089'; x.fillRect(wx, base - wh, ww, wh);
    x.fillStyle = '#a98f6c'; x.fillRect(wx + ww * 0.7, base - wh, ww * 0.3, wh);
    if (i % 2 === 0) { x.fillStyle = '#d6bf98'; x.beginPath(); x.arc(wx + ww * 0.4, base - wh, 22, Math.PI, 0); x.fill(); }
    for (let k = 0; k < 18; k++) K.dab(x, wx + K.rnd(k, 320 + i) * ww, base - wh + K.rnd(k, 330 + i) * wh, 20, 4, 0, K.shade('#c9b089', (K.rnd(k, 340) - 0.5) * 0.2), 0.4, k);
  }
}
function palm(x, bx, by, h, lean, col, i) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = K.shade(col, -0.15); x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + lean * h * 0.2, by - h * 0.6, tx, ty); x.stroke();
  x.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.3, L = 34 + (k % 3) * 8 + K.rnd(i * 9 + k, 305) * 8;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.35;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 6, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 3, tx, ty); x.fill();
  }
}
// near ground: a trodden path, stones, dry grass (painted on the ground canvas)
function ground(x, ry) {
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 400) * 2400, cy = 215 + K.rnd(i, 401) * 70;
    K.dab(x, cx, cy, 40 + K.rnd(i, 402) * 140, 3 + K.rnd(i, 403) * 6, (K.rnd(i, 404) - 0.5) * 0.05, K.shade('#e2c28e', (K.rnd(i, 405) - 0.5) * 0.15), 0.35, i);
  }
  for (let i = 0; i < 140; i++) {
    const cx = K.rnd(i, 410) * 2400, cy = 50 + Math.pow(K.rnd(i, 411), 0.7) * 1000, r = 3 + K.rnd(i, 412) * 9 * (0.5 + cy / 800);
    x.fillStyle = K.shade('#6f5640', (K.rnd(i, 413) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.6, r * 0.8, 0, 0, K.TAU); x.fill();
    x.fillStyle = 'rgba(255,236,200,0.35)'; x.beginPath(); x.ellipse(cx - r * 0.4, cy - r * 0.35, r * 0.8, r * 0.3, 0, 0, K.TAU); x.fill();
  }
  x.lineCap = 'round';
  for (let i = 0; i < 120; i++) {
    const cx = K.rnd(i, 420) * 2400, cy = 30 + K.rnd(i, 421) * 900, s = 0.6 + cy / 700;
    if (cy > 190 && cy < 300) continue;   // the path stays clear
    x.strokeStyle = K.shade('#8a7a48', (K.rnd(i, 422) - 0.5) * 0.3); x.lineWidth = 2 * s;
    for (let b = 0; b < 6; b++) { const a = -Math.PI / 2 + (b / 5 - 0.5) * 1.2, L = (10 + (b % 3) * 7) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
  }
}
function paintForeground() {
  const [c, x] = K.mk(2400, 420);
  x.filter = 'blur(5px)';
  for (let i = 0; i < 60; i++) {
    const cx = K.rnd(i, 500) * 2400, cy = 120 + K.rnd(i, 501) * 260, s = 0.8 + K.rnd(i, 502) * 1.2;
    if (K.rnd(i, 503) < 0.35) { x.fillStyle = K.shade('#4a3828', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 40, 70 * s, 36 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#5a5030', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 6 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.4, L = (60 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return c;
}
function painted(x, path, stops, y0, y1, seed, n = 60, vary = 0.18, len = [20, 70]) {
  const g = x.createLinearGradient(0, y0, 0, y1);
  for (const [u, col] of stops) g.addColorStop(u, col);
  x.save(); path(); x.fillStyle = g; x.fill(); x.clip();
  for (let i = 0; i < n; i++) {
    const r1 = K.rnd(i, seed), r2 = K.rnd(i, seed + 1);
    const cy = y0 + r2 * (y1 - y0);
    K.dab(x, 0 + r1 * x.canvas.width, cy, len[0] + K.rnd(i, seed + 2) * (len[1] - len[0]), 3 + K.rnd(i, seed + 3) * 6, (K.rnd(i, seed + 4) - 0.5) * 0.2, K.shade(K.stopsAt(stops, r2), (K.rnd(i, seed + 5) - 0.5) * vary), 0.35, i + seed);
  }
  x.restore();
}
// the musk stall: canopy on poles, striped awning, back cloth, shelf of glass bottles, platform with a rug, lantern
function paintMusk() {
  const w = 820, h = 640, gy = h - 40, top = gy - 62;   // platform top (seat height)
  const [c, x] = K.mk(w, h);
  const rect = (x0, y0, x1, y1) => () => { x.beginPath(); x.rect(x0, y0, x1 - x0, y1 - y0); };
  // back cloth with folds
  painted(x, rect(118, 196, 702, top), [[0, '#5e2f2a'], [1, '#3a1d1f']], 196, top, 600, 160, 0.25, [15, 60]);
  x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 3;
  for (let k = 0; k < 12; k++) { const fx = 140 + k * 48; x.beginPath(); x.moveTo(fx, 200); x.quadraticCurveTo(fx + 6, (200 + top) / 2, fx - 2, top); x.stroke(); }
  // shelf with bottles behind the seller
  x.fillStyle = '#6b4329'; for (const sy of [top - 210, top - 140, top - 70]) x.fillRect(140, sy, 200, 9);
  x.fillRect(140, top - 215, 8, 215); x.fillRect(332, top - 215, 8, 215);
  const BOT = ['#c98a3a', '#6f9a74', '#b8607a', '#d8e6e0', '#d9a54a', '#7d6fb0'];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) {
    const bx = 156 + k * 30 + (r % 2) * 6, by = top - 210 + r * 70, bh = 30 + K.rnd(r * 6 + k, 610) * 22, col = BOT[(r * 6 + k * 5) % 6];
    x.fillStyle = col; x.globalAlpha = 0.92; x.beginPath(); x.roundRect(bx, by - bh, 20, bh, 6); x.fill();
    x.fillRect(bx + 6, by - bh - 9, 8, 10); x.globalAlpha = 1;
    x.fillStyle = '#3b2716'; x.fillRect(bx + 5, by - bh - 13, 10, 5);
    x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(bx + 4, by - bh + 5, 3, bh - 10);
  }
  // platform + rug
  painted(x, rect(120, top, 700, gy), [[0, '#8a5a38'], [1, '#5a3822']], top, gy, 620, 60, 0.2, [30, 90]);
  x.strokeStyle = 'rgba(30,15,8,0.5)'; x.lineWidth = 2; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(120, top + k * 15); x.lineTo(700, top + k * 15); x.stroke(); }
  x.fillStyle = '#8e2f2a'; x.fillRect(150, top - 7, 520, 9);
  x.fillStyle = '#8e2f2a'; x.fillRect(250, top, 320, 40);
  x.fillStyle = '#2b3566'; x.fillRect(262, top + 6, 296, 28);
  x.fillStyle = '#e8d6ae'; for (let k = 0; k < 12; k++) { x.beginPath(); x.moveTo(275 + k * 24, top + 20); x.lineTo(285 + k * 24, top + 12); x.lineTo(295 + k * 24, top + 20); x.lineTo(285 + k * 24, top + 28); x.closePath(); x.fill(); }
  x.fillStyle = '#e8d6ae'; for (let k = 0; k < 27; k++) x.fillRect(252 + k * 12, top + 40, 3, 7);
  // cushions
  x.fillStyle = '#7a2e2a'; x.beginPath(); x.ellipse(260, top - 8, 70, 13, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#34406e'; x.beginPath(); x.ellipse(560, top - 8, 70, 13, 0, 0, K.TAU); x.fill();
  // small open musk box on the platform
  x.fillStyle = '#5a3a22'; x.fillRect(372, top - 26, 56, 24); x.fillStyle = '#7a5232'; x.beginPath(); x.moveTo(372, top - 26); x.lineTo(380, top - 50); x.lineTo(434, top - 50); x.lineTo(428, top - 26); x.closePath(); x.fill();
  for (let k = 0; k < 4; k++) { x.fillStyle = BOT[k]; x.beginPath(); x.roundRect(378 + k * 12, top - 38, 9, 14, 3); x.fill(); }
  // poles
  painted(x, rect(104, 120, 122, gy), [[0, '#7a5236'], [1, '#4e3220']], 120, gy, 630, 20);
  painted(x, rect(698, 120, 716, gy), [[0, '#7a5236'], [1, '#4e3220']], 120, gy, 640, 20);
  // striped awning with a scalloped edge
  x.save();
  x.beginPath(); x.moveTo(70, 130); x.quadraticCurveTo(410, 150, 750, 130); x.lineTo(750, 196);
  for (let k = 0; k < 14; k++) { const x1 = 750 - (k + 1) * (680 / 14); x.quadraticCurveTo(x1 + 680 / 28, 226, x1, 196); }
  x.closePath(); x.clip();
  for (let k = 0; k < 18; k++) { x.fillStyle = k % 2 ? '#2e6e6c' : '#efe3c8'; x.fillRect(70 + k * 40, 100, 40, 140); }
  const ag = x.createLinearGradient(0, 120, 0, 226); ag.addColorStop(0, 'rgba(0,0,0,0.25)'); ag.addColorStop(0.5, 'rgba(0,0,0,0)'); ag.addColorStop(1, 'rgba(0,0,0,0.2)');
  x.fillStyle = ag; x.fillRect(60, 100, 700, 140);
  for (let i = 0; i < 160; i++) K.dab(x, 70 + K.rnd(i, 650) * 680, 120 + K.rnd(i, 651) * 100, 20 + K.rnd(i, 652) * 50, 3 + K.rnd(i, 653) * 4, 0.05, K.rnd(i, 654) > 0.5 ? '#ffffff' : '#000000', 0.1, i);
  x.restore();
  x.strokeStyle = '#f7ecd2'; x.lineWidth = 3; x.beginPath(); x.moveTo(70, 132); x.quadraticCurveTo(410, 152, 750, 132); x.stroke();
  // lantern hanging under the awning
  x.strokeStyle = '#3a2a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(410, 205); x.lineTo(410, 230); x.stroke();
  x.fillStyle = '#b8862f'; x.beginPath(); x.moveTo(398, 232); x.lineTo(422, 232); x.lineTo(428, 262); x.lineTo(392, 262); x.closePath(); x.fill();
  x.fillStyle = '#ffe2a0'; x.fillRect(399, 238, 22, 20);
  x.fillStyle = '#8a6122'; x.fillRect(394, 262, 32, 5);
  // painterly texture over everything
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.18; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  return { c, a: { lantern: [410, 248], top, gy, box: [400, top - 40] } };
}
// the forge: stone wall under a lean-to roof, clay furnace with a glowing mouth, coal, tools, a stone seat
function paintForge() {
  const w = 980, h = 700, gy = h - 40;
  const [c, x] = K.mk(w, h);
  // back wall of rough stones, sooty near the furnace
  painted(x, () => { x.beginPath(); x.rect(50, 250, 640, gy - 250); }, [[0, '#6d5c50'], [1, '#54463c']], 250, gy, 700, 240, 0.3, [20, 70]);
  x.save(); x.beginPath(); x.rect(50, 250, 640, gy - 250); x.clip();
  x.strokeStyle = 'rgba(30,20,15,0.45)'; x.lineWidth = 2.5;
  for (let r = 0; r < 7; r++) for (let k = 0; k < 9; k++) { const sx = 50 + k * 76 + (r % 2) * 38, sy = 255 + r * 58; x.beginPath(); x.roundRect(sx, sy, 70, 52, 12); x.stroke(); }
  const soot = x.createRadialGradient(240, 330, 20, 240, 330, 330); soot.addColorStop(0, 'rgba(15,10,8,0.75)'); soot.addColorStop(1, 'rgba(15,10,8,0)');
  x.fillStyle = soot; x.fillRect(50, 250, 640, gy - 250);
  x.restore();
  // tools hanging on the wall
  x.strokeStyle = '#2b2420'; x.lineCap = 'round';
  for (let k = 0; k < 4; k++) {
    const tx = 430 + k * 50; x.lineWidth = 6; x.beginPath(); x.moveTo(tx, 320); x.lineTo(tx + (k % 2 ? 6 : -4), 450); x.stroke();
    x.fillStyle = '#2b2420'; if (k % 2) x.fillRect(tx - 14, 440, 34, 18); else { x.beginPath(); x.moveTo(tx - 4, 450); x.lineTo(tx - 16, 480); x.moveTo(tx - 4, 450); x.lineTo(tx + 8, 482); x.lineWidth = 5; x.stroke(); }
  }
  // posts and the lean-to roof (planks + palm thatch)
  painted(x, () => { x.beginPath(); x.rect(40, 225, 22, gy - 225); }, [[0, '#5e4230'], [1, '#3d2a1e']], 225, gy, 710, 20);
  painted(x, () => { x.beginPath(); x.rect(652, 268, 22, gy - 268); }, [[0, '#5e4230'], [1, '#3d2a1e']], 268, gy, 720, 20);
  painted(x, () => { x.beginPath(); x.moveTo(10, 200); x.lineTo(720, 252); x.lineTo(720, 288); x.lineTo(10, 236); x.closePath(); }, [[0, '#4a3324'], [1, '#2e2018']], 200, 288, 730, 80);
  for (let i = 0; i < 130; i++) { const u = K.rnd(i, 740), px = 10 + u * 710, py = 196 + u * 52 - 18 * K.rnd(i, 741); K.dab(x, px, py, 30 + K.rnd(i, 742) * 50, 3 + K.rnd(i, 743) * 4, 0.07 + (K.rnd(i, 744) - 0.5) * 0.4, K.shade('#6a5a34', (K.rnd(i, 745) - 0.5) * 0.3), 0.7, i); }
  // clay furnace (dome) with chimney hole and mouth
  const fx = 250, fw = 105, fh = 230;
  painted(x, () => { x.beginPath(); x.moveTo(fx - fw, gy); x.bezierCurveTo(fx - fw, gy - fh * 0.9, fx - 40, gy - fh, fx, gy - fh); x.bezierCurveTo(fx + 40, gy - fh, fx + fw, gy - fh * 0.9, fx + fw, gy); x.closePath(); },
    [[0, '#a2704c'], [0.5, '#8a5a3c'], [1, '#5e3c28']], gy - fh, gy, 760, 120, 0.25, [15, 50]);
  const sg = x.createLinearGradient(fx - fw, 0, fx + fw, 0); sg.addColorStop(0, 'rgba(20,10,5,0.45)'); sg.addColorStop(0.6, 'rgba(20,10,5,0)');
  x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = sg; x.fillRect(fx - fw, gy - fh, fw * 2, fh); x.restore();
  x.fillStyle = '#1e120c'; x.beginPath(); x.ellipse(fx, gy - fh + 6, 26, 8, 0, 0, K.TAU); x.fill();
  const mouth = [fx + 62, gy - 92];
  x.fillStyle = '#2a140a'; x.beginPath(); x.ellipse(mouth[0], mouth[1], 30, 38, 0, 0, K.TAU); x.fill();
  // coal heap and an anvil on its stump (left)
  for (let i = 0; i < 26; i++) { x.fillStyle = K.shade('#231c1a', (K.rnd(i, 770) - 0.5) * 0.4); x.beginPath(); x.ellipse(70 + K.rnd(i, 771) * 70, gy - 6 - K.rnd(i, 772) * 26 * (1 - Math.abs(K.rnd(i, 771) - 0.5)), 10, 7, 0, 0, K.TAU); x.fill(); }
  // stone seat for the man sitting near (right, outside the roof)
  painted(x, () => { x.beginPath(); x.ellipse(860, gy - 22, 74, 34, 0, Math.PI, 0); x.rect(786, gy - 22, 148, 22); }, [[0, '#9a9088'], [1, '#6a625c']], gy - 56, gy, 780, 40);
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.16; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  return { c, a: { mouth, chimney: [fx, gy - fh + 4], gy, furnace: [fx, gy - fh * 0.5] } };
}

// ------------------------------------------------------------------ timing & camera
function camAt(t) {
  const cam = K.makeCam();
  cam.x = K.keys(t, [[0, 0], [1.0, 0], [4.2, XM - 20], [9.0, XM + 10], [10.7, XF + 60], [15.3, XF + 80], [17.2, XM - 120], [27.5, XM - 300]]);
  cam.z = K.keys(t, [[0, 0.64], [1.0, 0.64], [4.2, 1.32], [9.0, 1.4], [10.7, 1.26], [15.3, 1.34], [17.2, 0.86], [27.5, 0.66]]);
  cam.hy = K.keys(t, [[0, 1250], [1.0, 1250], [4.2, 980], [15.3, 980], [17.2, 1180], [27.5, 1240]]);
  return cam;
}
const pumpOpen = (t) => {
  if (t < PUMP.t0) return 0.85;
  const q = ((t - PUMP.t0) / PUMP.period) % 1;
  return q < 0.55 ? 1 - K.ease.inOutSine(q / 0.55) : K.ease.inOutSine((q - 0.55) / 0.45);
};
const pumpPower = (t) => {
  if (t < PUMP.t0) return 0.3;
  const q = ((t - PUMP.t0) / PUMP.period) % 1;
  return 0.35 + 0.65 * Math.exp(-(((q - 0.45) / 0.18) ** 2));
};
const flick = (t) => 0.82 + 0.1 * Math.sin(t * 13.1) + 0.06 * Math.sin(t * 7.3 + 1) + 0.04 * Math.sin(t * 23.7 + 2);
// world -> a figure's local units
const toLocal = (fig, X, Y) => [((X - fig.X) * fig.facing) / MH, (Y - GY) / MH];

function setup(k, d) {
  K = k; D = d;
  const b = K.sfx('bellows');
  if (b) { PUMP.t0 = b.offset; PUMP.period = b.period; }
  paintLayers();
}

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), v = K.variantAt(t, [[0, 0], [11.5, 0], [18.5, 1]]);
  const sunset = K.ease.inOutSine(K.prog(t, 11.5, 18.5));
  // sky (horizon-locked, drifting clouds) and the low sun on the right
  K.drawSky(ctx, SKYV, v, { drift: t * 7 + cam.x * 0.03, y: cam.hy + 30 - 1500, h: 1500 });
  const sunY = cam.hy - K.lerp(420, 60, sunset), sunX = 900 - cam.x * 0.02;
  K.glow(ctx, sunX, sunY, 700, K.mix('#ffe2a6', '#ff9a5a', sunset), 0.2);
  K.sun(ctx, sunX, sunY, 34, 0.75 - 0.15 * sunset, { col: K.mix('#fff4d6', '#ffd49a', sunset), halo: K.mix('#ffd9a0', '#ff8a5a', sunset) });
  K.drawLayer(ctx, cam, FAR, v);
  K.haze(ctx, cam.hy - 10, 70, K.mix('#f3d9b4', '#e99d84', sunset), 0.35);
  K.drawLayer(ctx, cam, MID, v);
  K.haze(ctx, cam.hy + 60 * cam.z, 60, K.mix('#f0dcb6', '#d99088', sunset), 0.22);
  K.drawLayer(ctx, cam, NEAR, v);
  // long evening light across the ground
  K.glow(ctx, sunX - 200, cam.hy + 200, 1100, '#ffcf8a', 0.16 * (1 - sunset) + 0.1, 'lighter', 0.25);
  forge(ctx, cam, t, v, sunset);
  musk(ctx, cam, t, v, sunset);
  K.drawLayer(ctx, cam, FG, v);
  K.motes(ctx, t, { n: 40, y0: 500, y1: 1650, col: '#ffe6b8', a: 0.4, r: [1.2, 3], rise: 9, seed: 77 });
}

function amb(sunset) { return { amb: K.mix('#ffe0b0', '#2e2450', sunset), ambA: K.lerp(0.06, 0.32, sunset) }; }

function musk(ctx, cam, t, v, sunset) {
  K.drawLayer(ctx, cam, MUSK, v);
  const [ox, oy, z] = K.proj(cam, MUSK.x0, MUSK.y0, 1);
  if (ox > K.W + 50 || ox + MUSK.variants[0].width * z < -50) return;
  const L = (p) => [ox + p[0] * z, oy + p[1] * z];
  const lan = L(MUSK.a.lantern), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 17 + 1);
  K.glow(ctx, lan[0], lan[1], 420 * z, '#ffc56e', 0.32 * fl);
  K.glow(ctx, lan[0], lan[1], 60 * z, '#fff0c8', 0.7 * fl);
  // gift: the seller hands the man a small vial (5.6 -> 7.4), the man keeps it
  const give = K.ease.inOutSine(K.prog(t, 5.5, 6.6)), back = K.ease.inOutSine(K.prog(t, 7.0, 8.0)), held = t >= 6.9;
  const meet = [(SELLER.X + MANA.X) / 2, GY - 0.47 * MH];
  const sTgt = toLocal(SELLER, meet[0] - 8, meet[1]), aTgt = toLocal(MANA, meet[0] + 8, meet[1] + 2);
  const sRest = [0.19, -0.16 - 0.17], aRest = [0.2, -0.16 - 0.17], aHold = [0.16, -0.5];
  const sHand = [K.lerp(sRest[0], sTgt[0], give * (1 - back)), K.lerp(sRest[1], sTgt[1], give * (1 - back))];
  const aReach = K.ease.inOutSine(K.prog(t, 6.0, 6.8));
  const aHand = held ? [K.lerp(aTgt[0], aHold[0], back), K.lerp(aTgt[1], aHold[1], back)] : [K.lerp(aRest[0], aTgt[0], aReach), K.lerp(aRest[1], aTgt[1], aReach)];
  const am = amb(sunset);
  const [sx, sy, sz] = K.proj(cam, SELLER.X, GY, 1), [ax, ay] = K.proj(cam, MANA.X, GY, 1);
  const pS = K.sitPose({ seat: 0.17, lean: 0.03 + 0.04 * give * (1 - back), hands: [[0.18, -0.34], sHand] });
  K.figure(ctx, sx, sy, MH * sz, SELLER.facing, pS, { ...LK.seller, vial: held ? null : '#d9a54a' }, { dir: 1, rim: '#ffd690', rimA: 0.55, key: '#fff0d0', keyA: 0.18, ...am }, { shadowA: 0.3 });
  const pA = K.sitPose({ seat: 0.17, lean: K.lerp(0.02, -0.05, back) + 0.05 * aReach * (1 - back), hands: [[0.18, -0.34], aHand], headTilt: -0.08 * back });
  K.figure(ctx, ax, ay, MH * sz, MANA.facing, pA, { ...LK.a, vial: held ? '#d9a54a' : null }, { dir: -1, rim: '#ffd690', rimA: 0.6, key: '#fff0d0', keyA: 0.2, ...am }, { shadowA: 0.3 });
  // the pleasant scent: golden ribbons from the musk to the man, with sparkles
  const src = held ? K.proj(cam, MANA.X - 0.16 * MH, GY - 0.5 * MH, 1) : L(MUSK.a.box);
  const dst = K.proj(cam, MANA.X - 0.02 * MH, GY - 0.66 * MH, 1);
  const on = K.env(t, 2.0, 18.0, 1.2, 1.2);
  scent(ctx, t, held ? K.proj(cam, SELLER.X + 0.12 * MH, GY - 0.55 * MH, 1) : src, dst, z, on * (held ? 0.8 : 1));
  if (held) scent(ctx, t + 3, src, dst, z, on * 0.6 * back);
}
function scent(ctx, t, s, e, z, a) {
  if (a <= 0.01) return;
  for (let j = 0; j < 3; j++) {
    const lift = (90 + j * 40) * z;
    for (let i = 0; i <= 22; i++) {
      const u = i / 22, bx = K.lerp(s[0], e[0], u), by = K.lerp(s[1], e[1], u) - Math.sin(Math.PI * u) * lift;
      const wv = Math.sin(u * 7 - t * 2.2 + j * 2.1), px = bx + wv * 14 * z, py = by + Math.cos(u * 5 - t * 1.7 + j) * 10 * z;
      const al = a * 0.1 * Math.sin(Math.PI * u) * (0.55 + 0.45 * Math.sin(u * 9 - t * 3 + j * 1.3));
      K.glow(ctx, px, py, (26 + 12 * Math.sin(u * 3 + j)) * z, '#ffd27a', al);
    }
  }
  ctx.save(); ctx.fillStyle = '#fff3cf';
  for (let k = 0; k < 14; k++) {
    const u = ((t * 0.22 + k / 14) % 1), j = k % 3, lift = (90 + j * 40) * z;
    const px = K.lerp(s[0], e[0], u) + Math.sin(u * 7 - t * 2.2 + j * 2.1) * 14 * z, py = K.lerp(s[1], e[1], u) - Math.sin(Math.PI * u) * lift;
    const al = a * Math.sin(Math.PI * u) * (0.5 + 0.5 * Math.sin(t * 6 + k));
    ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(px, py, 2.4 * z + 0.6, 0, K.TAU); ctx.fill();
    K.glow(ctx, px, py, 12 * z, '#ffe2a0', al * 0.6);
  }
  ctx.restore();
}

function forge(ctx, cam, t, v, sunset) {
  const [ox, oy, z] = K.proj(cam, FORGE.x0, FORGE.y0, 1), cw = FORGE.variants[0].width;
  if (ox > K.W + 400 || ox + cw * z < -400) return;
  const L = (p) => [ox + p[0] * z, oy + p[1] * z];
  const pw = pumpPower(t), fk = flick(t) * (0.55 + 0.45 * pw);
  const mouth = L(FORGE.a.mouth), chim = L(FORGE.a.chimney), gyS = oy + FORGE.a.gy * z;
  // fire light on the ground and the wall (behind the painted forge too)
  K.glow(ctx, mouth[0] + 60 * z, mouth[1], 620 * z, '#ff8a3a', 0.22 * fk);
  K.drawLayer(ctx, cam, FORGE, v);
  K.glow(ctx, mouth[0] - 40 * z, mouth[1] - 40 * z, 480 * z, '#ff7a2a', 0.2 * fk);
  // the mouth: coals and flames
  ctx.save(); ctx.fillStyle = K.mix('#ff8a2a', '#ffe08a', 0.4 * pw); ctx.globalAlpha = 0.9;
  ctx.beginPath(); ctx.ellipse(mouth[0], mouth[1] + 8 * z, 22 * z, 26 * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  for (let i = 0; i < 4; i++) {
    const hh = (26 + 26 * pw + 8 * Math.sin(t * (9 + i * 3) + i)) * z, bx = mouth[0] + (i - 1.5) * 8 * z;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.55; ctx.fillStyle = i % 2 ? '#ffb040' : '#ff7020';
    ctx.beginPath(); ctx.moveTo(bx - 9 * z, mouth[1] + 12 * z); ctx.quadraticCurveTo(bx - 10 * z, mouth[1] - hh * 0.4, bx + Math.sin(t * 7 + i) * 6 * z, mouth[1] - hh);
    ctx.quadraticCurveTo(bx + 10 * z, mouth[1] - hh * 0.4, bx + 9 * z, mouth[1] + 12 * z); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  K.glow(ctx, mouth[0], mouth[1], 110 * z, '#ffb24a', 0.65 * fk);
  K.glow(ctx, mouth[0], mouth[1], 40 * z, '#fff0b0', 0.8 * fk);
  // smoke from the chimney (always) and from the mouth on every blow, carried right by the wind, over the man
  const bX = K.proj(cam, MANB.X, GY, 1)[0];
  K.emit(t, { rate: 2.6, life: 6.5, t0: 0, seed: 801 }, (k, age, u, r) => {
    const x = chim[0] + (age * (55 + 30 * r(1)) + 30 * Math.sin(age * 0.9 + r(2) * 6)) * z, y = chim[1] - (age * (70 + 20 * r(3)) - age * age * 4) * z;
    const rad = (40 + age * 40) * z, a = 0.6 * Math.min(1, age * 2) * (1 - u) ** 1.2;
    K.puff(ctx, x, y, rad, K.mix('#2e2624', '#5e534c', u), a, k, r(4) * 6);
  });
  K.emit(t, { rate: 1 / PUMP.period, life: 4.2, t0: PUMP.t0 + 0.35, seed: 811 }, (k, age, u, r) => {
    const tx = bX - 10 * z, x = K.lerp(mouth[0] + 20 * z, tx, K.ease.outCubic(Math.min(1, age / 2.6))) + age * 6 * z;
    const y = mouth[1] - (age * 34 + 12 * Math.sin(age * 2 + r(1) * 5)) * z - K.ease.outCubic(Math.min(1, age / 2.6)) * 70 * z;
    K.puff(ctx, x, y, (46 + age * 44) * z, K.mix('#4a3e38', '#6e6058', u), 0.55 * Math.min(1, age * 3) * (1 - u), k + 1, r(2) * 6);
  });
  // the bellows: two boards hinged at the nozzle, leather between them; the top board follows the smith's hands
  const op = pumpOpen(t), hin = [FORGE.x0 + 342, FORGE.y0 + FORGE.a.gy - 70], blen = 200;
  const baseA = 0.26, topA = baseA - K.lerp(0.1, 0.5, op);
  const Pw = (X, Y) => K.proj(cam, X, Y, 1).slice(0, 2);
  const bEnd = [hin[0] + Math.cos(baseA) * blen, hin[1] + Math.sin(baseA) * blen], tEnd = [hin[0] + Math.cos(topA) * blen, hin[1] + Math.sin(topA) * blen];
  const h0 = Pw(...hin), b1 = Pw(...bEnd), t1 = Pw(...tEnd), noz = Pw(hin[0] - 40, hin[1] - 18);
  ctx.save();
  ctx.fillStyle = '#4a2f1e'; ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(b1[0], b1[1]);
  for (let k = 0; k <= 6; k++) { const u = k / 6, mx = K.lerp(b1[0], t1[0], u) + (k % 2 ? 10 : 0) * z, my = K.lerp(b1[1], t1[1], u); ctx.lineTo(mx, my); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2 * z; ctx.stroke();
  ctx.lineCap = 'round'; ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 9 * z;
  ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(t1[0], t1[1]); ctx.stroke();
  ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 8 * z; ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(noz[0], noz[1]); ctx.stroke();
  ctx.restore();
  // the smith kneels and works the bellows (both hands on the handle)
  const handle = [tEnd[0] - 6, tEnd[1] - 8];
  const [mx, my, mz] = K.proj(cam, SMITH.X, GY, 1);
  const hl = toLocal(SMITH, handle[0], handle[1]);
  const pSm = K.kneelPose({ lean: 0.22 + 0.12 * (1 - op), hands: [[hl[0] - 0.02, hl[1] + 0.01], hl], headTilt: 0.1 });
  const fireL = { dir: -1, rim: '#ff9a48', rimA: 0.75 * fk + 0.15, key: '#ffb070', keyA: 0.22 * fk, ...amb(sunset) };
  K.figure(ctx, mx, my, MH * mz, SMITH.facing, pSm, LK.smith, fireL, { shadowA: 0.35 });
  // the man sitting near: smoke reaches him -> he leans away and covers his face with his sleeve
  const cover = K.ease.inOutSine(K.prog(t, 12.0, 12.8)), relax = K.ease.inOutSine(K.prog(t, 16.5, 17.5));
  const cv = cover * (1 - relax);
  const [bx, by] = K.proj(cam, MANB.X, GY, 1);
  const pB = K.sitPose({ seat: 0.12, lean: -0.14 * cv, headTilt: 0.1 * cv, hands: [[0.17, -0.3], [K.lerp(0.19, 0.09, cv), K.lerp(-0.29, -0.68, cv)]] });
  pB.bend = [1, -1];
  K.figure(ctx, bx, by, MH * mz, MANB.facing, pB, LK.b, { ...fireL, rimA: 0.5 * fk + 0.1 }, { shadowA: 0.3 });
  // sparks thrown out at every blow, flying towards the man and falling short of him
  K.emit(t, { rate: (1 / PUMP.period) * 14, life: 1.5, t0: PUMP.t0, seed: 821 }, (k, age, u, r) => {
    const q = ((PUMP.t0 + (k / 14) * PUMP.period - PUMP.t0) / PUMP.period) % 1;
    if (q > 0.5) return;           // only during the blow
    const vx = (140 + r(1) * 360) * z, vy = -(220 + r(2) * 380) * z, gr = 640 * z;
    const x = mouth[0] + vx * age, y = mouth[1] + vy * age + 0.5 * gr * age * age;
    if (y > gyS + 4 || x > bx - 40 * z) return;
    const a = (1 - u) * (0.6 + 0.4 * Math.sin(age * 40 + k));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${Math.round(190 - 80 * u)},90,${a})`; ctx.lineWidth = 3 * z + 0.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - vx * 0.045, y - (vy + gr * age) * 0.045); ctx.stroke(); ctx.restore();
    K.glow(ctx, x, y, 18 * z, '#ffb050', a * 0.8);
  });
}

function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'musk') { const [x, , z] = K.proj(cam, SELLER.X, GY, 1), [, ay] = K.proj(cam, XM, MUSK.y0 + 110, 1); return [x + 30 * z, ay - 24]; }
  if (key === 'bellows') { const [x, , z] = K.proj(cam, SMITH.X, GY, 1), [, ry] = K.proj(cam, XF, FORGE.y0 + 190, 1); return [x - 20 * z, ry - 24]; }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [5.953, 5.000], [28.453, 27.500]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'landscape', setup, draw: __twDraw, labelAt,
  labelStyle: 'plain', labelHalo: 0.85,
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.05,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.45, grain: 0.05,
};
