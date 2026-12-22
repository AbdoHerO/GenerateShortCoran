// «سينما ثنائية ونصف الأبعاد»: the painted planes of the three sets (forge at dusk, alley at golden hour, office).
// Coordinates are the authoring camera's view (1080x1920 at zoom 1, centre 540,960) of each plane.
import {
  TAU, clamp, lerp, rgba, mixc, blob, dabs, texIn, canvasTex, Layer, lightMul, glowAdd, poly, smoothPath, jit, rrect,
  palm, mosque, house, duskSky,
} from './cine_cinematic_25d_paint.js';

// ------------------------------------------------------------------ forge geometry shared with the per-frame drawing
export const FG = {
  win: { x0: 520, x1: 820, cx: 670, cy: 560, r: 150, y1: 830 },
  door: { x0: 900, x1: 1200, y0: 530, y1: 1212 },
  peg: [850, 760],
  fire: [110, 972],
  hood: { y: 880 },
  smith: [440, 1400],
  anvilX: 440,
  mosque: { xd: 960, yb: 962, s: 0.6, mdx: -320 },
  horizon: 900,
};
export const WALL_Z = 1.6, OUT_Z = 8, MID_Z = 3.5, HEARTH_Z = 1.3, FG_Z = 0.55;

function stoneCourses(x, R, X0, X1, Y0, Y1, cols) {
  for (let y = Y0; y < Y1;) {
    const hg = 54 + R() * 34;
    let xx = X0 - R() * 120;
    while (xx < X1) {
      const bw = 120 + R() * 190;
      const j = () => (R() - 0.5) * 6;
      const x0 = xx + 4 + j(), y0 = y + 3 + j(), x1 = xx + bw - 4 + j(), y1 = y + hg - 3 + j(), r = 10 + R() * 8;
      const p = new Path2D();
      p.moveTo(x0 + r, y0);
      p.lineTo(x1 - r, y0 + j() * 0.5);
      p.quadraticCurveTo(x1, y0, x1, y0 + r);
      p.lineTo(x1 + j() * 0.5, y1 - r);
      p.quadraticCurveTo(x1, y1, x1 - r, y1);
      p.lineTo(x0 + r, y1 + j() * 0.5);
      p.quadraticCurveTo(x0, y1, x0, y1 - r);
      p.lineTo(x0 + j() * 0.5, y0 + r);
      p.quadraticCurveTo(x0, y0, x0 + r, y0);
      p.closePath();
      x.fillStyle = rgba(cols[Math.floor(R() * cols.length)], 0.55 + R() * 0.3);
      x.fill(p);
      x.save();
      x.clip(p);
      blob(x, x0 + (x1 - x0) * R(), y0 + (y1 - y0) * R(), bw * 0.4, hg * 0.5, R() < 0.5 ? '#b29a84' : '#5e4a3a', 0.35);
      x.fillStyle = 'rgba(255,236,214,0.09)';
      x.fillRect(x0, y0, x1 - x0, 5);
      x.fillStyle = 'rgba(20,12,8,0.22)';
      x.fillRect(x0, y1 - 7, x1 - x0, 7);
      x.restore();
      x.strokeStyle = 'rgba(28,18,12,0.5)';
      x.lineWidth = 4.5;
      x.stroke(p);
      xx += bw;
    }
    y += hg;
  }
}

function woodBeam(x, R, X0, Y0, w, h, col = '#4a3324') {
  x.fillStyle = col;
  x.fillRect(X0, Y0, w, h);
  const p = new Path2D();
  p.rect(X0, Y0, w, h);
  texIn(x, p, R, [X0, Y0, w, h], ['#5a3f2b', '#3a281b', '#2c1e15', '#6b4a32'], { br: h * 0.6, ba: 0.35, dabs: Math.round((w * h) / 120), smin: 4, smax: 22, ang: w > h ? 0 : Math.PI / 2, angJ: 0.06, el: 8, amax: 0.22 });
  x.fillStyle = 'rgba(0,0,0,0.35)';
  x.fillRect(X0, Y0 + h - 6, w, 6);
}

function ironTool(x, kind, X, Y, s = 1) {
  x.strokeStyle = '#25211f';
  x.fillStyle = '#25211f';
  x.lineCap = 'round';
  x.lineWidth = 7 * s;
  if (kind === 'tongs') {
    x.beginPath();
    x.moveTo(X, Y);
    x.lineTo(X - 10 * s, Y + 210 * s);
    x.moveTo(X, Y);
    x.lineTo(X + 12 * s, Y + 205 * s);
    x.stroke();
    x.beginPath();
    x.arc(X, Y + 4 * s, 7 * s, 0, TAU);
    x.fill();
  } else if (kind === 'hammer') {
    x.strokeStyle = '#4a3222';
    x.lineWidth = 11 * s;
    x.beginPath();
    x.moveTo(X, Y);
    x.lineTo(X, Y + 170 * s);
    x.stroke();
    x.fillStyle = '#2a2624';
    x.fillRect(X - 30 * s, Y + 150 * s, 60 * s, 30 * s);
  } else if (kind === 'shoe') {
    x.lineWidth = 9 * s;
    x.beginPath();
    x.arc(X, Y + 30 * s, 26 * s, Math.PI * 0.85, Math.PI * 2.15, true);
    x.stroke();
  }
  // hook
  x.strokeStyle = '#1c1816';
  x.lineWidth = 4 * s;
  x.beginPath();
  x.moveTo(X, Y - 14 * s);
  x.lineTo(X, Y);
  x.stroke();
}

// ================================================================ FORGE planes
export function forgeLayers() {
  const L = {};
  const W0 = FG.win, D0 = FG.door;

  // ---- outside (dusk town, mosque) seen through the window and the door
  L.out = new Layer({
    name: 'out', Z: OUT_Z, x0: -150, y0: 120, w: 1950, h: 1600, res: 1, blurs: [0, 5, 12], seed: 101,
    paint(x, R) {
      duskSky(x, R, -150, 120, 1950, 1600, [1460, 870], { r: 1350, clouds: 30 });
      // far haze band at the horizon
      blob(x, 900, 950, 1300, 70, '#e9a77a', 0.4);
      // distant roofs behind the mosque
      for (let i = 0; i < 18; i++) {
        const hx = -150 + i * 115 + R() * 40, hw = 90 + R() * 80, hh = 60 + R() * 70;
        house(x, R, hx, 955 - hh * 0.6, hw * 0.7, hh * 0.6 + 30, { face: '#6a5562', lit: '#f0b27a', rim: 0.6, win: 1, lamp: 0.5 });
      }
      const M = FG.mosque;
      this.lantern = mosque(x, R, M.xd, M.yb, M.s, { mdx: M.mdx, sun: 1 }).lantern;
      // palms
      palm(x, R, 360, 965, 190, 0.12, '#2a2a30', '#f0b27a', 0.4);
      palm(x, R, 1290, 965, 210, -0.1, '#2a2a30', '#f0b27a', 0.5);
      // alley ground lit by the low sun
      x.fillStyle = '#7a5e52';
      x.fillRect(-150, 962, 1950, 760);
      texIn(x, (() => { const p = new Path2D(); p.rect(-150, 962, 1950, 760); return p; })(), R, [-150, 962, 1950, 760],
        ['#8a6a58', '#6a5050', '#9a7458', '#5a4650'], { br: 120, ba: 0.4, dabs: 1800, smax: 18, el: 6, ang: 0, angJ: 0.1 });
      for (let i = 0; i < 9; i++) blob(x, -100 + i * 230 + R() * 80, 990 + R() * 400, 160, 14, '#f2b47c', 0.35);
      for (let i = 0; i < 7; i++) blob(x, -50 + i * 280 + R() * 60, 1040 + R() * 400, 200, 22, '#3a3046', 0.35);
    },
  });

  // ---- near houses and alley walls outside (seen through the window low and through the door). Ground y 1043.
  L.mid = new Layer({
    name: 'mid', Z: MID_Z, x0: 250, y0: 420, w: 1450, h: 1180, res: 1, blurs: [0, 4, 10], seed: 202,
    paint(x, R) {
      const gy = 1043;
      // low rooftops in the window view
      for (let i = 0; i < 7; i++) {
        const hx = 330 + i * 92 + R() * 30, hh = 190 + R() * 70;
        house(x, R, hx, gy - hh, 100 + R() * 50, hh, { face: '#3f3846', lit: '#e8a46c', rim: 0.8, win: 1, lamp: 0.6 });
      }
      // alley ground toward the mosque
      x.fillStyle = '#7a5c52';
      x.fillRect(250, gy - 4, 1450, 600);
      const gp = new Path2D();
      gp.rect(250, gy - 4, 1450, 600);
      texIn(x, gp, R, [250, gy - 4, 1450, 600], ['#8a6a58', '#5c4648', '#9a7458', '#4e3c44'], { br: 70, ba: 0.4, dabs: 1400, smax: 12, el: 5, ang: 0, angJ: 0.1 });
      for (let i = 0; i < 6; i++) blob(x, 968 + (R() - 0.5) * 120, gy + 30 + i * 30, 90 + i * 30, 7 + i * 2, '#f6c088', 0.5);
      blob(x, 968, gy + 200, 260, 120, '#2e2836', 0.35);
      // alley walls framing the path to the mosque (door view)
      house(x, R, 640, 650, 258, gy - 650, { face: '#4a3f4c', lit: '#f0b27a', rim: 0.9, side: 22, sideCol: '#6d5a5e', win: 3, lamp: 0.5 });
      house(x, R, 1040, 610, 330, gy - 610, { face: '#53464f', lit: '#f6be86', rim: 0.9, side: -26, sideCol: '#8a6a62', win: 3, lamp: 0.5, litFace: 0.25 });
      // a lantern bracket on the right wall
      x.strokeStyle = '#1c1a1e';
      x.lineWidth = 4;
      x.beginPath();
      x.moveTo(1042, 800);
      x.lineTo(1014, 800);
      x.lineTo(1014, 814);
      x.stroke();
      x.fillStyle = '#ffd690';
      x.fillRect(1006, 814, 16, 22);
      blob(x, 1014, 825, 60, 60, '#ffb25a', 0.45);
      // a palm leaning over the alley
      palm(x, R, 1250, 640, 260, -0.25, '#26252c', '#f0b27a', 0.5);
    },
  });

  // ---- back wall: plaster and stone, beams, window, door, shelf, peg, tools (variants dark / fire-lit)
  const wallStops = {
    lit: [[0, '#ffe6c0'], [0.16, '#ffbc7c'], [0.4, '#b77b5e'], [0.7, '#5d4e54'], [1, '#383c48']],
    dark: [[0, '#7c8a92'], [0.45, '#4c575f'], [1, '#2b3238']],
  };
  L.wall = new Layer({
    name: 'wall', Z: WALL_Z, x0: -520, y0: -300, w: 2420, h: 1730, res: 1, variants: ['dark', 'lit'], blurs: [0, 5], seed: 303,
    paint(x, R) {
      const X0 = -520, Y0 = -300, X1 = 1900, Y1 = 1430;
      x.fillStyle = '#8a7362';
      x.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      for (let i = 0; i < 80; i++) blob(x, X0 + R() * (X1 - X0), Y0 + R() * (Y1 - Y0), 120 + R() * 320, 100 + R() * 240, ['#9a8270', '#76604f', '#685444', '#a8907c', '#806a58'][i % 5], 0.45, R() * 3);
      stoneCourses(x, R, X0, X1, 520, 1260, ['#9a8270', '#86705e', '#7a6452', '#a48c78', '#6e5a4a']);
      // plaster patches over the stones
      for (let i = 0; i < 26; i++) blob(x, X0 + R() * (X1 - X0), 380 + R() * 900, 80 + R() * 160, 50 + R() * 120, '#9c8676', 0.5, R() * 3, 0.4);
      dabs(x, R, 9000, X0, Y0, X1 - X0, Y1 - Y0, ['#a28a76', '#6a5646', '#8c7460', '#5a4838', '#b39a84'], 4, 26, { ang: 0, angJ: 0.5, amin: 0.03, amax: 0.11, el: 3.2 });
      // cracks
      x.strokeStyle = 'rgba(30,20,14,0.35)';
      x.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        let px = X0 + R() * (X1 - X0), py = 300 + R() * 900;
        x.beginPath();
        x.moveTo(px, py);
        for (let k = 0; k < 6; k++) { px += (R() - 0.5) * 40; py += 10 + R() * 26; x.lineTo(px, py); }
        x.stroke();
      }
      // soot: ceiling and above the hearth
      blob(x, 600, -250, 1700, 520, '#140e0b', 0.85);
      blob(x, 100, 300, 520, 700, '#140e0b', 0.8);
      blob(x, 100, 700, 380, 380, '#1a120e', 0.6);
      for (let i = 0; i < 40; i++) blob(x, -100 + R() * 420, 200 + R() * 500, 20 + R() * 40, 80 + R() * 140, '#1a120e', 0.25);
      // floor junction shadow
      blob(x, 700, 1225, 2000, 110, '#1a120e', 0.65);
      // ceiling: rafters and the main beam
      for (let i = 0; i < 16; i++) {
        const bx = X0 + i * 160 + R() * 40;
        woodBeam(x, R, bx, Y0, 34, 410, '#2e2018');
      }
      woodBeam(x, R, X0, 110, X1 - X0, 92, '#3d2a1d');
      x.fillStyle = 'rgba(0,0,0,0.35)';
      x.fillRect(X0, 202, X1 - X0, 26);
      // --- window: stone arch voussoirs, reveal, sill, open shutter
      const w = W0;
      for (let i = 0; i < 13; i++) {
        const a0 = Math.PI + (i / 13) * Math.PI, a1 = Math.PI + ((i + 1) / 13) * Math.PI;
        x.beginPath();
        x.arc(w.cx, w.cy, w.r + 46, a0, a1);
        x.arc(w.cx, w.cy, w.r, a1, a0, true);
        x.closePath();
        x.fillStyle = ['#a8927e', '#988270', '#b29c86'][i % 3];
        x.fill();
        x.strokeStyle = 'rgba(30,20,14,0.45)';
        x.lineWidth = 3;
        x.stroke();
      }
      x.fillStyle = '#9c8672';
      x.fillRect(w.x0 - 40, w.cy, 40, w.y1 - w.cy + 30);
      x.fillRect(w.x1, w.cy, 40, w.y1 - w.cy + 30);
      // sill
      x.fillStyle = '#b9a28a';
      x.fillRect(w.x0 - 50, w.y1, w.x1 - w.x0 + 100, 26);
      x.fillStyle = 'rgba(0,0,0,0.35)';
      x.fillRect(w.x0 - 50, w.y1 + 26, w.x1 - w.x0 + 100, 10);
      // reveal (inner right jamb lit by the sky)
      const rev = new Path2D();
      rev.moveTo(w.x1 - 34, w.y1);
      rev.lineTo(w.x1 - 34, w.cy);
      rev.arc(w.cx, w.cy, w.r - 34, 0, -Math.PI / 2, true);
      rev.lineTo(w.cx, w.cy - w.r);
      rev.arc(w.cx, w.cy, w.r, -Math.PI / 2, 0);
      rev.lineTo(w.x1, w.y1);
      rev.closePath();
      x.fillStyle = '#9fb2b4';
      x.fill(rev);
      texIn(x, rev, R, [w.cx, w.cy - w.r, w.r, w.y1 - w.cy + w.r], ['#b8c6c2', '#8a9ea2', '#c8b8a0'], { br: 40, ba: 0.4, dabs: 300, smax: 8 });
      // open shutter on the left
      woodBeam(x, R, w.x0 - 98, w.cy - 110, 56, w.y1 - w.cy + 100, '#4e3626');
      x.fillStyle = '#1e1714';
      for (const yy of [w.cy - 80, w.y1 - 50]) x.fillRect(w.x0 - 102, yy, 64, 9);
      // --- door: wooden lintel, stone jambs, threshold
      const d = D0;
      x.fillStyle = '#9a8470';
      x.fillRect(d.x0 - 34, d.y0, 34, d.y1 - d.y0);
      x.fillRect(d.x1, d.y0, 34, d.y1 - d.y0);
      for (let yy = d.y0; yy < d.y1; yy += 72) {
        x.strokeStyle = 'rgba(30,20,14,0.4)';
        x.lineWidth = 3;
        x.strokeRect(d.x0 - 34, yy, 34, 72);
        x.strokeRect(d.x1, yy, 34, 72);
      }
      woodBeam(x, R, d.x0 - 60, d.y0 - 52, d.x1 - d.x0 + 120, 54, '#4a3222');
      x.fillStyle = '#7d6a5a';
      x.fillRect(d.x0 - 40, d.y1, d.x1 - d.x0 + 80, 22);
      // --- peg
      x.fillStyle = '#3b281b';
      x.beginPath();
      x.ellipse(FG.peg[0], FG.peg[1], 11, 9, 0, 0, TAU);
      x.fill();
      x.fillStyle = 'rgba(0,0,0,0.3)';
      x.beginPath();
      x.ellipse(FG.peg[0] + 8, FG.peg[1] + 10, 12, 6, 0.4, 0, TAU);
      x.fill();
      // --- shelf with clay pots and a small lamp
      woodBeam(x, R, 1250, 455, 150, 16, '#4a3222');
      for (const [px, pw, ph, c] of [[1272, 30, 44, '#8a5a3c'], [1312, 40, 58, '#7a4c34'], [1362, 26, 36, '#946446']]) {
        const pg = x.createLinearGradient(px - pw / 2, 0, px + pw / 2, 0);
        pg.addColorStop(0, mixc(c, '#ffffff', 0.12));
        pg.addColorStop(1, mixc(c, '#000000', 0.5));
        x.fillStyle = pg;
        x.beginPath();
        x.ellipse(px, 455 - ph / 2, pw / 2, ph / 2, 0, 0, TAU);
        x.fill();
        x.fillRect(px - pw / 4, 455 - ph - 4, pw / 2, 8);
      }
      // --- hanging tools right of the door and horseshoes on the left
      woodBeam(x, R, 1390, 700, 260, 16, '#3d2a1d');
      ironTool(x, 'tongs', 1420, 716, 0.75);
      ironTool(x, 'hammer', 1490, 716, 0.75);
      ironTool(x, 'tongs', 1560, 716, 0.7);
      ironTool(x, 'hammer', 1620, 716, 0.65);
      for (let i = 0; i < 4; i++) ironTool(x, 'shoe', -430 + i * 70, 640 + (i % 2) * 20, 0.8);
      canvasTex(x, [X0, Y0, X1 - X0, Y1 - Y0], 1);
      // holes: window opening and door opening
      x.globalCompositeOperation = 'destination-out';
      const hole = new Path2D();
      hole.moveTo(w.x0, w.y1);
      hole.lineTo(w.x0, w.cy);
      hole.arc(w.cx, w.cy, w.r, Math.PI, Math.PI * 1.5);
      hole.arc(w.cx, w.cy, w.r - 34, Math.PI * 1.5, 0);
      hole.lineTo(w.x1 - 34, w.y1);
      hole.closePath();
      x.fill(hole);
      x.fillRect(d.x0, d.y0, d.x1 - d.x0, d.y1 - d.y0);
      x.globalCompositeOperation = 'source-over';
    },
    light(x, v, L) {
      if (v === 'lit') {
        lightMul(x, L, FG.fire[0], FG.fire[1], 1500, wallStops.lit, 0.8);
        glowAdd(x, FG.fire[0] + 80, 880, 620, 420, '#ff7a2a', 0.22);
      } else lightMul(x, L, W0.cx, 600, 1700, wallStops.dark, 1);
      // cool sky light falling on the wall below the window, and on the sill
      glowAdd(x, W0.cx - 40, W0.y1 + 90, 280, 140, '#7a9aa6', 0.16, 'screen');
      glowAdd(x, (D0.x0 + D0.x1) / 2, D0.y1 - 20, 260, 60, '#ffb070', 0.12, 'screen');
    },
  });

  // ---- hearth: hood, brick forge, fire pot, bellows, coal (variants dark / fire-lit)
  L.hearth = new Layer({
    name: 'hearth', Z: HEARTH_Z, x0: -560, y0: -300, w: 1120, h: 1760, res: 1, variants: ['dark', 'lit'], blurs: [0, 5], seed: 404,
    paint(x, R) {
      // hood and chimney
      const hood = smoothPath([[-250, 885], [-235, 840], [-60, 420], [20, 120], [30, -300], [200, -300], [210, 120], [300, 420], [450, 840], [465, 885]]);
      x.fillStyle = '#6a5446';
      x.fill(hood);
      texIn(x, hood, R, [-250, -300, 720, 1190], ['#7a6252', '#4a3a30', '#5e4a3c', '#36291f'], { br: 90, ba: 0.45, dabs: 2200, smax: 18 });
      x.save();
      x.clip(hood);
      blob(x, 110, -150, 380, 700, '#120c09', 0.85);
      blob(x, 110, 870, 420, 90, '#2a1d16', 0.5);
      x.restore();
      woodBeam(x, R, -262, 860, 740, 40, '#3a2618');
      // hearth body: bricks
      const bodyP = new Path2D();
      bodyP.rect(-205, 975, 630, 330);
      x.fillStyle = '#6a4434';
      x.fill(bodyP);
      x.save();
      x.clip(bodyP);
      for (let row = 0, y = 985; y < 1305; row++, y += 30) {
        for (let xx = -205 - (row % 2) * 32; xx < 425; xx += 64) {
          x.fillStyle = ['#8a5640', '#7a4a36', '#94604a', '#6e4232'][Math.floor(R() * 4)];
          x.fillRect(xx + 3, y + 2, 58, 25);
        }
      }
      x.restore();
      texIn(x, bodyP, R, [-205, 975, 630, 330], ['#8a5a44', '#4a2e22', '#a0705a', '#3a241a'], { br: 70, ba: 0.4, dabs: 1100, smax: 10 });
      // top slab of the hearth
      x.fillStyle = '#5a4034';
      x.fillRect(-215, 958, 650, 26);
      // hearth top surface (clay) and the fire pot recess (the fire is drawn over it per frame)
      x.fillStyle = '#4a352a';
      x.beginPath();
      x.moveTo(-215, 962);
      x.lineTo(-170, 930);
      x.lineTo(390, 930);
      x.lineTo(435, 962);
      x.closePath();
      x.fill();
      x.fillStyle = '#140a07';
      x.beginPath();
      x.ellipse(FG.fire[0], FG.fire[1] - 14, 128, 22, 0, 0, TAU);
      x.fill();
      x.strokeStyle = 'rgba(120,80,60,0.6)';
      x.lineWidth = 6;
      x.stroke();
      // coal lumps around the pot
      for (let i = 0; i < 60; i++) {
        const a = R() * TAU, rr = 120 + R() * 70;
        x.fillStyle = ['#1c1410', '#2a1e18', '#141010'][i % 3];
        x.beginPath();
        x.ellipse(FG.fire[0] + Math.cos(a) * rr, FG.fire[1] - 4 + Math.sin(a) * 14, 10 + R() * 12, 6 + R() * 6, R(), 0, TAU);
        x.fill();
      }
      // bellows (leather between two boards), nozzle into the hearth side
      const bel = smoothPath([[-520, 1000], [-250, 1035], [-205, 1050], [-250, 1070], [-520, 1140], [-540, 1070]]);
      x.fillStyle = '#5e3e2a';
      x.fill(bel);
      texIn(x, bel, R, [-540, 1000, 340, 140], ['#7a5238', '#3e281a', '#8a6244'], { br: 40, ba: 0.45, dabs: 260, smax: 10 });
      x.strokeStyle = 'rgba(20,12,8,0.6)';
      x.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        x.beginPath();
        x.moveTo(-480 + i * 55, 1012 + i * 6);
        x.quadraticCurveTo(-470 + i * 55, 1070, -480 + i * 55, 1128 - i * 10);
        x.stroke();
      }
      woodBeam(x, R, -560, 990, 330, 18, '#4a3222');
      woodBeam(x, R, -560, 1132, 330, 18, '#4a3222');
      x.strokeStyle = '#2a2420';
      x.lineWidth = 16;
      x.beginPath();
      x.moveTo(-230, 1055);
      x.lineTo(-195, 1050);
      x.stroke();
      // poker and shovel leaning on the right side
      x.strokeStyle = '#221d1a';
      x.lineWidth = 8;
      x.beginPath();
      x.moveTo(430, 1300);
      x.lineTo(470, 900);
      x.moveTo(455, 1300);
      x.lineTo(510, 930);
      x.stroke();
      x.fillStyle = '#221d1a';
      x.beginPath();
      x.moveTo(500, 930);
      x.lineTo(530, 880);
      x.lineTo(520, 940);
      x.closePath();
      x.fill();
      // coal heap at the base
      for (let i = 0; i < 90; i++) {
        const px = 240 + R() * 230, py = 1300 - R() * R() * 60;
        x.fillStyle = ['#17110e', '#221914', '#0f0c0a', '#2a201a'][i % 4];
        x.beginPath();
        x.ellipse(px, py, 9 + R() * 12, 6 + R() * 7, R(), 0, TAU);
        x.fill();
      }
      canvasTex(x, [-560, -300, 1120, 1760], 0.9);
    },
    light(x, v, L) {
      if (v === 'lit') {
        lightMul(x, L, FG.fire[0], FG.fire[1] - 30, 1000, [[0, '#fff2d4'], [0.18, '#ffc07a'], [0.42, '#b06a4c'], [1, '#2e2a30']], 0.85);
        glowAdd(x, FG.fire[0], 870, 360, 120, '#ff8a3a', 0.55);
        glowAdd(x, FG.fire[0], 975, 300, 60, '#ffb050', 0.45);
      } else lightMul(x, L, 300, 700, 1500, [[0, '#55606a'], [1, '#2a2e34']], 1);
    },
  });

  // ---- floor (packed earth, scale, soot) — drawn over the wall base with a feathered top edge
  L.floor = new Layer({
    name: 'floor', Z: 1.15, x0: -700, y0: 1150, w: 2900, h: 1250, res: 0.75, variants: ['dark', 'lit'], blurs: [0, 5], seed: 505,
    paint(x, R) {
      x.fillStyle = '#6a5848';
      x.fillRect(-700, 1150, 2900, 1250);
      for (let i = 0; i < 70; i++) blob(x, -700 + R() * 2900, 1200 + R() * 1150, 120 + R() * 260, 40 + R() * 80, ['#7a6654', '#5a483a', '#4a3a2e', '#86705c'][i % 4], 0.45);
      dabs(x, R, 7000, -700, 1150, 2900, 1250, ['#8a7460', '#4e3e30', '#6e5a48', '#3a2e24'], 3, 18, { ang: 0, angJ: 0.3, amin: 0.04, amax: 0.14, el: 4 });
      for (let i = 0; i < 2200; i++) {
        x.fillStyle = R() < 0.7 ? 'rgba(20,14,10,0.5)' : 'rgba(200,180,150,0.25)';
        x.fillRect(-700 + R() * 2900, 1200 + R() * 1150, 1.5 + R() * 3, 1 + R() * 2);
      }
      blob(x, 110, 1310, 520, 80, '#1a120e', 0.6);
      blob(x, 760, 1420, 340, 60, '#1a120e', 0.5);
      x.strokeStyle = '#2a2320';
      x.lineWidth = 7;
      for (const [a, b, c, d] of [[980, 1520, 1060, 1510], [1000, 1535, 1050, 1550], [-120, 1540, -40, 1560]]) {
        x.beginPath();
        x.moveTo(a, b);
        x.lineTo(c, d);
        x.stroke();
      }
      blob(x, 700, 1240, 2400, 50, '#120c09', 0.55);
      canvasTex(x, [-700, 1150, 2900, 1250], 1);
      // feather the top edge so it melts into the wall base under parallax
      x.save();
      x.globalCompositeOperation = 'destination-out';
      const g = x.createLinearGradient(0, 1205, 0, 1262);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(-700, 1150, 2900, 113);
      x.fillStyle = '#000';
      x.fillRect(-700, 1140, 2900, 66);
      x.restore();
    },
    light(x, v, L) {
      if (v === 'lit') lightMul(x, L, FG.fire[0], 1320, 1400, [[0, '#ffdcae'], [0.25, '#d48a5c'], [0.6, '#6a4e48'], [1, '#2c2a30']], 0.5);
      else lightMul(x, L, 800, 1300, 1600, [[0, '#5e6870'], [1, '#2a2e34']], 0.5);
    },
  });

  // ---- light shafts from the window (volumetric, pre-blurred), drawn with screen
  const dir = [-0.7, 0.71];
  const beams = [
    { s: [590, 560], w0: 44, len: 1050, a: 0.85 },
    { s: [660, 520], w0: 70, len: 1150, a: 1.0 },
    { s: [728, 600], w0: 40, len: 1100, a: 0.7 },
    { s: [770, 700], w0: 54, len: 1000, a: 0.8 },
  ];
  L.beams = beams.map((b) => ({ ...b, d: dir }));
  L.shafts = new Layer({
    name: 'shafts', Z: 1.2, x0: -300, y0: 250, w: 1400, h: 1450, res: 0.5, blurs: [0], seed: 606,
    paint(x, R) {
      const n = [-dir[1], dir[0]];
      x.filter = 'blur(10px)';
      for (const b of beams) {
        const e = [b.s[0] + dir[0] * b.len, b.s[1] + dir[1] * b.len], w1 = b.w0 * 2.6;
        const g = x.createLinearGradient(b.s[0], b.s[1], e[0], e[1]);
        g.addColorStop(0, `rgba(255,226,180,${0.95 * b.a})`);
        g.addColorStop(0.35, `rgba(255,214,160,${0.55 * b.a})`);
        g.addColorStop(1, 'rgba(255,200,150,0)');
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(b.s[0] + n[0] * b.w0, b.s[1] + n[1] * b.w0);
        x.lineTo(e[0] + n[0] * w1, e[1] + n[1] * w1);
        x.lineTo(e[0] - n[0] * w1, e[1] - n[1] * w1);
        x.lineTo(b.s[0] - n[0] * b.w0, b.s[1] - n[1] * b.w0);
        x.closePath();
        x.fill();
      }
      x.filter = 'none';
      // light pool where the shafts land on the floor
      blob(x, -40, 1330, 380, 80, '#ffd6a0', 0.3);
    },
  });

  // ---- haze / smoke under the beams
  L.haze = new Layer({
    name: 'haze', Z: 1.25, x0: -600, y0: -300, w: 2700, h: 1500, res: 0.4, blurs: [0], seed: 707,
    paint(x, R) {
      x.filter = 'blur(18px)';
      for (let i = 0; i < 70; i++) {
        const px = -600 + R() * 2700, py = -250 + Math.pow(R(), 1.6) * 1300;
        blob(x, px, py, 120 + R() * 260, 50 + R() * 120, ['#8a7a70', '#6a6260', '#a08a78'][i % 3], 0.18 + R() * 0.2, (R() - 0.5) * 0.5);
      }
      for (let i = 0; i < 24; i++) blob(x, 110 + (R() - 0.5) * 200, 860 - R() * 700, 40 + R() * 70, 90 + R() * 120, '#7a6a64', 0.22);
      x.filter = 'none';
    },
  });

  // ---- foreground: quench barrel (bottom left) and a lit hanging lantern (top right), always out of focus
  L.fg = new Layer({
    name: 'fg', Z: FG_Z, x0: -500, y0: -420, w: 2000, h: 2900, res: 0.5, bres: 1, blurs: [10, 20], seed: 808,
    paint(x, R) {
      // barrel
      const bx = -40, by = 1640;
      const body = new Path2D();
      body.moveTo(bx - 260, by);
      body.quadraticCurveTo(bx - 300, by + 400, bx - 250, by + 820);
      body.lineTo(bx + 250, by + 820);
      body.quadraticCurveTo(bx + 300, by + 400, bx + 260, by);
      body.closePath();
      const g = x.createLinearGradient(bx - 300, 0, bx + 300, 0);
      g.addColorStop(0, '#2a1c14');
      g.addColorStop(0.45, '#6a4430');
      g.addColorStop(0.75, '#3a261a');
      g.addColorStop(1, '#160f0b');
      x.fillStyle = g;
      x.fill(body);
      x.save();
      x.clip(body);
      for (let i = -6; i <= 6; i++) {
        x.strokeStyle = 'rgba(15,10,7,0.6)';
        x.lineWidth = 4;
        x.beginPath();
        x.moveTo(bx + i * 42, by);
        x.quadraticCurveTo(bx + i * 48, by + 400, bx + i * 42, by + 820);
        x.stroke();
      }
      for (const hy of [by + 90, by + 420]) {
        x.fillStyle = '#1a1614';
        x.fillRect(bx - 320, hy, 640, 34);
        x.fillStyle = 'rgba(255,150,80,0.35)';
        x.fillRect(bx - 320, hy, 640, 4);
      }
      x.restore();
      x.fillStyle = '#120c0a';
      x.beginPath();
      x.ellipse(bx, by, 262, 46, 0, 0, TAU);
      x.fill();
      x.fillStyle = '#2a3238';
      x.beginPath();
      x.ellipse(bx, by + 6, 236, 36, 0, 0, TAU);
      x.fill();
      blob(x, bx + 40, by + 4, 120, 16, '#ff9a4a', 0.55);
      blob(x, bx - 90, by + 10, 60, 8, '#9fc8d0', 0.4);
      // pile of iron bars at the bottom right
      for (let i = 0; i < 7; i++) {
        x.strokeStyle = ['#2a2422', '#3a3230', '#1e1a18'][i % 3];
        x.lineWidth = 26;
        x.lineCap = 'round';
        x.beginPath();
        x.moveTo(1080 + i * 18, 2000 - i * 22);
        x.lineTo(1480 + i * 10, 1900 - i * 30);
        x.stroke();
        x.strokeStyle = 'rgba(255,150,80,0.35)';
        x.lineWidth = 4;
        x.beginPath();
        x.moveTo(1080 + i * 18, 1988 - i * 22);
        x.lineTo(1480 + i * 10, 1888 - i * 30);
        x.stroke();
      }
      // hanging lantern with chain
      const lx = 1010, ly = 120;
      x.strokeStyle = '#1a1412';
      x.lineWidth = 6;
      x.beginPath();
      x.moveTo(lx, -420);
      x.lineTo(lx, ly - 70);
      x.stroke();
      x.fillStyle = '#231914';
      x.beginPath();
      x.moveTo(lx - 46, ly - 70);
      x.lineTo(lx + 46, ly - 70);
      x.lineTo(lx + 30, ly - 100);
      x.lineTo(lx - 30, ly - 100);
      x.closePath();
      x.fill();
      x.fillStyle = '#ffcc80';
      x.fillRect(lx - 38, ly - 70, 76, 130);
      x.fillStyle = '#231914';
      for (const xx of [-40, -4, 32]) x.fillRect(lx + xx, ly - 70, 8, 130);
      x.fillRect(lx - 50, ly + 60, 100, 20);
      blob(x, lx, ly, 170, 190, '#ffb050', 0.6);
      blob(x, lx, ly - 5, 60, 70, '#fff0c8', 0.9);
    },
  });
  return L;
}

// ================================================================ EXTERIOR (alley at golden hour). Eye level y 760: ground at depth Z is y = 760 + 900 / Z
export const EX = { vp: [540, 760], sun: [812, 728], G: 900, mosque: { xd: 600, yb: 862, s: 0.75, mdx: -330 } };
export function extLayers() {
  const L = {};
  L.sky = new Layer({
    name: 'sky', Z: 30, x0: -500, y0: -420, w: 2100, h: 1700, res: 0.6, blurs: [0], seed: 1101,
    paint(x, R) {
      duskSky(x, R, -500, -420, 2100, 1700, EX.sun, { r: 1450, clouds: 36 });
      blob(x, EX.sun[0], EX.sun[1], 300, 210, '#ffd28a', 0.65);
      blob(x, EX.sun[0], EX.sun[1], 80, 80, '#fff6dc', 1, 0, 0.6);
    },
  });
  L.mosque = new Layer({
    name: 'mosque', Z: 9, x0: -300, y0: -120, w: 1700, h: 1300, res: 1, blurs: [0, 4], seed: 1202,
    paint(x, R) {
      x.fillStyle = '#9a7262';
      x.fillRect(-300, 856, 1700, 330);
      blob(x, 600, 870, 1100, 60, '#f6be86', 0.55);
      for (let i = 0; i < 15; i++) {
        const hx = -300 + i * 118 + R() * 30, hh = 50 + R() * 80;
        if (hx > 230 && hx < 930) continue;
        house(x, R, hx, 862 - hh, 96 + R() * 60, hh, { face: '#6e5866', lit: '#ffcf96', rim: 0.85, win: 1, lamp: 0.5 });
      }
      const M = EX.mosque;
      this.info = mosque(x, R, M.xd, M.yb, M.s, { mdx: M.mdx, sun: 1, lit: '#f6d6a2', mid: '#c4907a', sh: '#6a5a74' });
      palm(x, R, 985, 866, 270, -0.08, '#3a3440', '#ffd090', 0.5);
      palm(x, R, 150, 866, 230, 0.1, '#3a3440', '#ffd090', 0.4);
      glowAdd(x, M.xd + 140, M.yb - 300, 170, 200, '#ffd48a', 0.35, 'screen');
    },
  });
  L.far = new Layer({
    name: 'far', Z: 5, x0: -400, y0: 300, w: 1900, h: 1000, res: 1, blurs: [0, 3], seed: 1303,
    paint(x, R) {
      house(x, R, -220, 500, 440, 440, { face: '#4f4552', lit: '#ffc68c', rim: 0.9, side: 60, sideCol: '#5e4f5a', win: 4, lamp: 0.5 });
      house(x, R, 860, 470, 540, 470, { face: '#574955', lit: '#ffcf96', rim: 0.9, side: -70, sideCol: '#9a7468', win: 4, lamp: 0.5, litFace: 0.25 });
    },
  });
  L.ground = new Layer({
    name: 'ground', Z: 2, x0: -900, y0: 740, w: 2900, h: 1600, res: 0.7, blurs: [0], seed: 1606,
    paint(x, R) {
      const vp = EX.vp;
      x.fillStyle = '#6a5050';
      x.fillRect(-900, 740, 2900, 1600);
      // cobbles in true perspective rows (equal physical depth steps)
      for (let z = 7; z > 0.7; z -= 0.05 * z) {
        const y = vp[1] + EX.G / z, hh = Math.max(1.5, (EX.G * 0.05) / z) * 0.9, half = 760 / z + 60;
        const n = Math.max(6, Math.round(half / 26 * z * 0.2) + 8);
        for (let k = -n; k <= n; k++) {
          const cx = vp[0] + (k / n) * half * 1.6 + ((Math.round(z * 37) % 2) * half) / n;
          x.fillStyle = ['#74585a', '#6a5050', '#7a5e58', '#644b4d'][Math.floor(R() * 4)];
          x.beginPath();
          x.ellipse(cx, y, (half / n) * 0.8, hh * 0.34, 0, 0, TAU);
          x.fill();
        }
      }
      dabs(x, R, 3000, -900, 760, 2900, 1580, ['#8a6a5a', '#4e3c40', '#9e7a62'], 4, 22, { ang: 0, angJ: 0.2, amin: 0.04, amax: 0.12, el: 5 });
      // warm sun streaks crossing the path, cool shadow near the walls
      for (const z of [5.5, 3.8, 2.9, 2.2, 1.7, 1.3]) blob(x, vp[0] + 40, vp[1] + EX.G / z, 320 / z + 160, 60 / z + 6, '#ffc890', 0.5);
      blob(x, 80, 1500, 700, 500, '#2c2a3c', 0.45);
      blob(x, 1100, 1500, 500, 500, '#2c2a3c', 0.3);
    },
  });
  const facade = (x, R, x0, w, y0, h, sideSign, o = {}) => {
    house(x, R, x0, y0, w, h, { face: o.face ?? '#463c4a', lit: '#ffc890', rim: 1, win: o.win ?? 3, lamp: 0.35, litFace: o.litFace ?? 0 });
    const dx = x0 + w * (sideSign > 0 ? 0.58 : 0.18), dy = y0 + h - 330;
    x.fillStyle = '#2a2026';
    x.beginPath();
    x.moveTo(dx, y0 + h);
    x.lineTo(dx, dy + 60);
    x.arc(dx + 60, dy + 60, 60, Math.PI, 0);
    x.lineTo(dx + 120, y0 + h);
    x.closePath();
    x.fill();
    x.fillStyle = '#5a3a28';
    x.fillRect(dx + 10, dy + 70, 100, y0 + h - dy - 70);
    const bw = Math.min(170, w * 0.5), bxx = x0 + (w - bw) / 2 + sideSign * w * 0.12, byy = y0 + h * 0.3;
    x.fillStyle = '#4a3020';
    x.fillRect(bxx, byy, bw, 190);
    x.strokeStyle = 'rgba(20,12,8,0.7)';
    x.lineWidth = 3;
    for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(bxx + (i / 8) * bw, byy); x.lineTo(bxx + (i / 8) * bw, byy + 190); x.stroke(); }
    for (let j = 1; j < 9; j++) { x.beginPath(); x.moveTo(bxx, byy + (j / 9) * 190); x.lineTo(bxx + bw, byy + (j / 9) * 190); x.stroke(); }
    blob(x, bxx + bw / 2, byy + 95, bw * 0.4, 70, '#ffb060', 0.35);
    const lx = x0 + (sideSign > 0 ? w - 30 : 30), ly = y0 + h * 0.55;
    x.fillStyle = '#ffd690';
    x.fillRect(lx - 10, ly, 20, 28);
    blob(x, lx, ly + 14, 70, 70, '#ffb25a', 0.5);
  };
  L.alley2 = new Layer({
    name: 'alley2', Z: 2.6, x0: -500, y0: 60, w: 2100, h: 1100, res: 1, blurs: [0, 3], seed: 1404,
    paint(x, R) {
      facade(x, R, -380, 640, 160, 946, 1);
      facade(x, R, 790, 700, 120, 986, -1, { litFace: 0.3, face: '#4e4250' });
    },
  });
  L.alley1 = new Layer({
    name: 'alley1', Z: 1.5, x0: -800, y0: -420, w: 2700, h: 1820, res: 0.8, blurs: [0, 4], seed: 1505,
    paint(x, R) {
      facade(x, R, -780, 900, -250, 1610, 1, { face: '#3a3240', win: 4 });
      facade(x, R, 960, 920, -300, 1660, -1, { face: '#40363f', win: 4, litFace: 0.2 });
      x.fillStyle = '#7a3a2a';
      x.beginPath();
      x.moveTo(-200, -240);
      x.quadraticCurveTo(540, 10, 1300, -260);
      x.lineTo(1300, -420);
      x.lineTo(-200, -420);
      x.closePath();
      x.fill();
      blob(x, 540, -120, 500, 40, '#ffb070', 0.35);
    },
  });
  // the forge door frame we just came through: blurred dark wood framing
  L.fg = new Layer({
    name: 'fg', Z: 0.6, x0: -700, y0: -500, w: 2500, h: 2900, res: 0.4, bres: 1, blurs: [16], seed: 1707,
    paint(x, R) {
      x.fillStyle = '#1c130e';
      x.fillRect(-700, -500, 640, 2900);
      x.fillRect(1140, -500, 660, 2900);
      x.fillRect(-700, -500, 2500, 360);
      x.fillStyle = 'rgba(255,170,90,0.5)';
      x.fillRect(1140, -140, 14, 2400);
    },
  });
  return L;
}

// ================================================================ OFFICE (same hour, cool grey)
export const OF = { win: { x0: 30, x1: 560, y0: 170, y1: 640 }, clock: [790, 430], clockR: 62 };
export function officeLayers() {
  const L = {};
  L.out = new Layer({
    name: 'out', Z: 12, x0: -300, y0: 0, w: 1300, h: 1000, res: 1, blurs: [3, 8], seed: 2101,
    paint(x, R) {
      duskSky(x, R, -300, 0, 1300, 1000, [420, 720], { r: 900, clouds: 14, top: '#1b2a3a' });
      // towers
      for (let i = 0; i < 16; i++) {
        const tx = -300 + i * 85 + R() * 30, tw = 50 + R() * 70, th = 160 + R() * 420;
        const col = mixc('#24303c', '#3a4858', R());
        x.fillStyle = col;
        x.fillRect(tx, 760 - th, tw, th + 300);
        for (let wy = 760 - th + 12; wy < 1000; wy += 16) for (let wx = tx + 6; wx < tx + tw - 6; wx += 12) {
          if (R() < 0.45) continue;
          x.fillStyle = R() < 0.6 ? 'rgba(255,214,150,0.75)' : 'rgba(170,215,255,0.6)';
          x.fillRect(wx, wy, 6, 8);
        }
      }
      // a small distant minaret between the towers, lit by the last sun
      x.fillStyle = '#c99a78';
      x.fillRect(395, 470, 16, 300);
      x.fillRect(388, 520, 30, 8);
      x.beginPath();
      x.moveTo(392, 470);
      x.lineTo(403, 440);
      x.lineTo(414, 470);
      x.closePath();
      x.fill();
      blob(x, 403, 470, 30, 30, '#ffd29a', 0.45);
    },
  });
  L.wall = new Layer({
    name: 'wall', Z: 2.1, x0: -500, y0: -300, w: 2100, h: 2600, res: 1, blurs: [0, 4], seed: 2202,
    paint(x, R) {
      const X0 = -500, Y0 = -300;
      x.fillStyle = '#7b848c';
      x.fillRect(X0, Y0, 2100, 2000);
      for (let i = 0; i < 40; i++) blob(x, X0 + R() * 2100, Y0 + R() * 2000, 200 + R() * 300, 150 + R() * 250, ['#868f97', '#6c757d', '#8e969c'][i % 3], 0.4);
      dabs(x, R, 3500, X0, Y0, 2100, 2000, ['#8e979e', '#6a737b', '#9aa2a8'], 6, 30, { ang: Math.PI / 2, angJ: 0.2, amin: 0.03, amax: 0.08, el: 5 });
      // ceiling and a fluorescent panel
      x.fillStyle = '#5c646c';
      x.fillRect(X0, Y0, 2100, 330);
      x.fillStyle = '#e8f4ff';
      x.fillRect(180, -40, 520, 34);
      blob(x, 440, 0, 600, 160, '#d8ecff', 0.5);
      // window frame with mullions and half-lowered blinds
      const w = OF.win;
      x.fillStyle = '#5a636b';
      x.fillRect(w.x0 - 26, w.y0 - 26, w.x1 - w.x0 + 52, w.y1 - w.y0 + 52);
      x.fillStyle = '#9aa3aa';
      x.fillRect(w.x0 - 34, w.y1 + 18, w.x1 - w.x0 + 68, 20);
      // shelf with binders on the right
      x.fillStyle = '#4c545b';
      x.fillRect(930, 760, 520, 16);
      for (let i = 0; i < 14; i++) {
        x.fillStyle = ['#3e5a6e', '#6a7480', '#2e3e4c', '#8a96a0', '#4a5a66'][i % 5];
        x.fillRect(950 + i * 30, 620 + (i % 3) * 8, 26, 140 - (i % 3) * 8);
      }
      // a framed abstract print
      x.fillStyle = '#2f363c';
      x.fillRect(980, 240, 300, 220);
      x.fillStyle = '#a8b4bc';
      x.fillRect(994, 254, 272, 192);
      blob(x, 1080, 350, 90, 60, '#5e7c90', 0.8);
      blob(x, 1170, 320, 60, 50, '#c4a082', 0.6);
      // clock rim shadow (the clock itself is drawn per frame)
      blob(x, OF.clock[0] + 8, OF.clock[1] + 10, 80, 80, '#2a3036', 0.5);
      // floor / carpet
      x.fillStyle = '#3a4048';
      x.fillRect(X0, 1350, 2100, 950);
      dabs(x, R, 2500, X0, 1350, 2100, 950, ['#444b54', '#30363d'], 3, 10, { amin: 0.1, amax: 0.25 });
      blob(x, 600, 1360, 1400, 60, '#1e2328', 0.6);
      canvasTex(x, [X0, Y0, 2100, 2600], 0.6);
      // cold light from the window on the wall, the screen glow is drawn per frame
      glowAdd(x, 300, 700, 500, 260, '#b8c8d6', 0.18, 'screen');
      x.globalCompositeOperation = 'destination-out';
      x.fillRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0);
      x.globalCompositeOperation = 'source-over';
      // blinds over the top third (drawn after the hole so they sit in the window)
      for (let y = w.y0; y < w.y0 + 150; y += 14) {
        x.fillStyle = 'rgba(200,208,214,0.92)';
        x.fillRect(w.x0, y, w.x1 - w.x0, 10);
        x.fillStyle = 'rgba(80,90,98,0.6)';
        x.fillRect(w.x0, y + 10, w.x1 - w.x0, 2);
      }
      // mullion
      x.fillStyle = '#5a636b';
      x.fillRect((w.x0 + w.x1) / 2 - 8, w.y0, 16, w.y1 - w.y0);
    },
  });
  L.fg = new Layer({
    name: 'fg', Z: 0.6, x0: -500, y0: 0, w: 2100, h: 2400, res: 0.4, bres: 1, blurs: [14], seed: 2303,
    paint(x, R) {
      // potted plant leaves bottom right
      for (let i = 0; i < 16; i++) {
        const a = -Math.PI / 2 + (R() - 0.5) * 2.2, L2 = 260 + R() * 260;
        x.fillStyle = ['#25342c', '#2e4034', '#1c2822'][i % 3];
        x.beginPath();
        x.ellipse(1180 + Math.cos(a) * L2 * 0.5, 1900 + Math.sin(a) * L2 * 0.5, L2 * 0.5, 40, a, 0, TAU);
        x.fill();
      }
      x.fillStyle = '#2a2e33';
      x.fillRect(1050, 1950, 300, 400);
    },
  });
  return L;
}
