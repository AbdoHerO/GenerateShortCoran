// «سينما ثنائية ونصف الأبعاد» (cinematic 2.5D multiplane): painting toolkit and the painted planes of the three sets.
// Every plane is painted once at load into offscreen canvases (one per lighting variant and per depth-of-field blur
// level), then composited per frame under a multiplane camera (parallax + dolly). Pure functions of seeded random.
export const W = 1080, H = 1920, TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const ease = {
  io2: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  o2: (t) => 1 - (1 - t) * (1 - t),
  o3: (t) => 1 - Math.pow(1 - t, 3),
  o4: (t) => 1 - Math.pow(1 - t, 4),
  i2: (t) => t * t,
  i3: (t) => t * t * t,
  expo: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  sine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  back: (t, s = 1.4) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  lin: (t) => t,
};

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash(a, b = 0, c = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  h = Math.imul(h, 2246822519);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}
export function n1(x, seed = 0) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return hash(i, seed) * (1 - u) + hash(i + 1, seed) * u;
}
export const fbm1 = (x, s = 0) => 0.55 * n1(x, s) + 0.3 * n1(x * 2.13, s + 17) + 0.15 * n1(x * 4.37, s + 31);

export function hex2rgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function rgba(h, a = 1) {
  const [r, g, b] = hex2rgb(h);
  return `rgba(${r},${g},${b},${a})`;
}
export function mixc(h1, h2, t) {
  const a = hex2rgb(h1), b = hex2rgb(h2);
  return '#' + a.map((v, i) => clamp(Math.round(lerp(v, b[i], t)), 0, 255).toString(16).padStart(2, '0')).join('');
}
export function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

// soft painted blob: radial falloff ellipse
export function blob(x, cx, cy, rx, ry, col, a = 1, rot = 0, hard = 0) {
  x.save();
  x.translate(cx, cy);
  x.rotate(rot);
  x.scale(1, ry / rx);
  const g = x.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, rgba(col, a));
  g.addColorStop(clamp(0.2 + hard * 0.6, 0, 0.95), rgba(col, a * (0.62 + hard * 0.3)));
  g.addColorStop(0.62 + hard * 0.3, rgba(col, a * 0.18));
  g.addColorStop(1, rgba(col, 0));
  x.fillStyle = g;
  x.fillRect(-rx, -rx, 2 * rx, 2 * rx);
  x.restore();
}
// brush dabs (elongated translucent ellipses) — the painted texture
export function dabs(x, R, n, bx, by, bw, bh, cols, smin, smax, o = {}) {
  const ang = o.ang ?? 0, angJ = o.angJ ?? 0.5, amin = o.amin ?? 0.04, amax = o.amax ?? 0.14, el = o.el ?? 3.5;
  for (let i = 0; i < n; i++) {
    const px = bx + R() * bw, py = by + R() * bh, s = smin + R() * (smax - smin);
    x.globalAlpha = amin + R() * (amax - amin);
    x.fillStyle = cols[Math.floor(R() * cols.length)];
    x.beginPath();
    x.ellipse(px, py, s, Math.max(0.6, s / el), ang + (R() - 0.5) * angJ, 0, TAU);
    x.fill();
  }
  x.globalAlpha = 1;
}
// rounded / jittered polygon path from points (closed), smoothed with quadratic midpoints
export function smoothPath(pts, closed = true, p = new Path2D()) {
  const n = pts.length;
  if (!closed) {
    p.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      p.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    p.lineTo(pts[n - 1][0], pts[n - 1][1]);
    return p;
  }
  const m0 = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2];
  p.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    p.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  }
  p.closePath();
  return p;
}
export function poly(pts, p = new Path2D()) {
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]);
  p.closePath();
  return p;
}
export function jit(pts, R, a) {
  return pts.map(([x, y]) => [x + (R() - 0.5) * a, y + (R() - 0.5) * a]);
}
export function rrect(x, X, Y, w, h, r) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + w, Y, X + w, Y + h, r);
  x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r);
  x.arcTo(X, Y, X + w, Y, r);
  x.closePath();
}
// paint inside a path: clip, then blobs + dabs of the palette
export function texIn(x, path, R, box, cols, o = {}) {
  x.save();
  x.clip(path);
  const [bx, by, bw, bh] = box;
  const nb = o.blobs ?? Math.round((bw * bh) / 26000) + 3;
  for (let i = 0; i < nb; i++) blob(x, bx + R() * bw, by + R() * bh, (o.br ?? 60) * (0.5 + R()), (o.br ?? 60) * (0.4 + R() * 0.8), cols[i % cols.length], o.ba ?? 0.35, R() * 3);
  const nd = o.dabs ?? Math.round((bw * bh) / 700);
  dabs(x, R, nd, bx, by, bw, bh, cols, o.smin ?? 3, o.smax ?? 14, { ang: o.ang ?? 0, angJ: o.angJ ?? 0.6, amin: o.amin ?? 0.05, amax: o.amax ?? 0.16, el: o.el ?? 3 });
  x.restore();
}

// tileable value-noise texture as dark-alpha or light-alpha speckle (used to "canvas-grain" painted planes)
export function noiseTile(size, cell, seed, col = [0, 0, 0], amp = 0.35, oct = 4, bias = 0) {
  const c = cv(size, size), x = c.getContext('2d'), img = x.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) {
    for (let xx = 0; xx < size; xx++) {
      let v = 0, a = 0.5, cs = cell, tot = 0;
      for (let o = 0; o < oct; o++) {
        const n = Math.max(1, Math.round(size / cs)), gx = (xx / size) * n, gy = (y / size) * n;
        const ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
        const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
        const h00 = hash(ix % n, iy % n, seed + o), h10 = hash((ix + 1) % n, iy % n, seed + o);
        const h01 = hash(ix % n, (iy + 1) % n, seed + o), h11 = hash((ix + 1) % n, (iy + 1) % n, seed + o);
        v += a * ((h00 * (1 - ux) + h10 * ux) * (1 - uy) + (h01 * (1 - ux) + h11 * ux) * uy);
        tot += a;
        a *= 0.5;
        cs /= 2;
      }
      v = clamp(v / tot + bias, 0, 1);
      const k = (y * size + xx) * 4;
      d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2];
      d[k + 3] = Math.round(clamp((v - 0.35) * 2.2, 0, 1) * amp * 255);
    }
  }
  x.putImageData(img, 0, 0);
  return c;
}
let TEX = null;
export function textures() {
  if (TEX) return TEX;
  TEX = {
    dark: noiseTile(256, 64, 11, [18, 12, 8], 0.42),
    light: noiseTile(256, 48, 23, [255, 236, 210], 0.16),
    fine: noiseTile(128, 8, 37, [10, 8, 6], 0.3, 2),
  };
  return TEX;
}
// canvas texture over everything already painted (keeps the alpha)
export function canvasTex(x, box, k = 1, scale = 1) {
  const T = textures();
  x.save();
  x.globalCompositeOperation = 'source-atop';
  for (const [tile, a, sc] of [[T.dark, 0.55 * k, 3 * scale], [T.light, 0.5 * k, 2.2 * scale], [T.fine, 0.35 * k, 1.5 * scale]]) {
    const p = x.createPattern(tile, 'repeat');
    p.setTransform(new DOMMatrix([sc, 0, 0, sc, 0, 0]));
    x.globalAlpha = a;
    x.fillStyle = p;
    x.fillRect(box[0], box[1], box[2], box[3]);
  }
  x.restore();
}

// ---------------------------------------------------------------- multiplane camera
// cam = { cx, cy, k, cz, rx, ry }: (cx, cy) the hero-plane point at the frame centre, k the lens zoom, cz the dolly
// (fraction of the hero distance), (rx, ry) the authoring camera of the set. A plane at depth Z (hero = 1) is painted as
// the authoring camera sees it; planeM gives its screen transform: true parallax for moves, true depth for dollies.
export function planeM(cam, Z) {
  const d = Math.max(0.05, Z - cam.cz), a = Z / d, b = 1 / d, s = cam.k * a;
  return { s, tx: W / 2 + cam.k * (b * (cam.rx - cam.cx) - a * cam.rx), ty: H / 2 + cam.k * (b * (cam.ry - cam.cy) - a * cam.ry) };
}
export const proj = (m, u, v) => [m.s * u + m.tx, m.s * v + m.ty];
export function setM(x, m) {
  x.setTransform(m.s, 0, 0, m.s, m.tx, m.ty);
}

export class Layer {
  constructor(o) {
    Object.assign(this, { variants: ['base'], blurs: [0], res: 1, bres: 0.5, light: null }, o);
    this.img = {};
  }
  build() {
    const { x0, y0, w, h, res } = this;
    const base = cv(w * res, h * res), bx = base.getContext('2d');
    bx.setTransform(res, 0, 0, res, -x0 * res, -y0 * res);
    this.paint(bx, rng(this.seed ?? 7));
    for (const v of this.variants) {
      let c = base;
      if (this.light) {
        c = cv(w * res, h * res);
        const x = c.getContext('2d');
        x.drawImage(base, 0, 0);
        x.setTransform(res, 0, 0, res, -x0 * res, -y0 * res);
        this.light(x, v, this);
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.globalCompositeOperation = 'destination-in';
        x.globalAlpha = 1;
        x.drawImage(base, 0, 0);
        x.globalCompositeOperation = 'source-over';
        if (this.after) {
          x.setTransform(res, 0, 0, res, -x0 * res, -y0 * res);
          this.after(x, v, this);
        }
      }
      this.img[v] = this.blurs.map((b) => {
        if (!b) return c;
        const r2 = this.bres * res, c2 = cv(w * r2, h * r2), x2 = c2.getContext('2d');
        // blur with a margin so the plane edge does not darken
        x2.filter = `blur(${(b * r2).toFixed(2)}px)`;
        x2.drawImage(c, 0, 0, c2.width, c2.height);
        x2.filter = 'none';
        return c2;
      });
    }
    return this;
  }
  // f: focus index (0 = sharpest level, fractional values cross-fade two blur levels); mix: [[variant, alpha], …]
  draw(x, cam, f = 0, mix = null, alpha = 1, op = 'source-over') {
    if (alpha <= 0.002) return;
    const m = planeM(cam, this.Z);
    setM(x, m);
    x.globalCompositeOperation = op;
    const fi = clamp(f, 0, this.blurs.length - 1), i0 = Math.floor(fi), fr = fi - i0;
    for (const [v, a] of mix || [[this.variants[0], 1]]) {
      if (a <= 0.004) continue;
      const lv = this.img[v];
      x.globalAlpha = clamp(a * alpha, 0, 1);
      x.drawImage(lv[i0], this.x0, this.y0, this.w, this.h);
      if (fr > 0.02 && lv[i0 + 1]) {
        x.globalAlpha = clamp(a * alpha * fr, 0, 1);
        x.drawImage(lv[i0 + 1], this.x0, this.y0, this.w, this.h);
      }
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  }
}

// light pass helper: multiply the plane by a radial light map (stops = [[pos, hex], …])
export function lightMul(x, L, cx, cy, r, stops, sy = 1) {
  x.save();
  x.globalCompositeOperation = 'multiply';
  x.scale(1, sy);
  const g = x.createRadialGradient(cx, cy / sy, 0, cx, cy / sy, r);
  for (const [p, c] of stops) g.addColorStop(p, c);
  x.fillStyle = g;
  x.fillRect(L.x0 - 5, L.y0 / sy - 5, L.w + 10, L.h / sy + 10);
  x.restore();
}
export function glowAdd(x, cx, cy, rx, ry, col, a, op = 'lighter') {
  x.save();
  x.globalCompositeOperation = op;
  blob(x, cx, cy, rx, ry, col, a);
  x.restore();
}

// ================================================================= shared painted motifs
const PALM = ['#1c2228', '#232a2c', '#2b3030'];
export function palm(x, R, bx, by, h, lean, col = '#1f262b', lit = '#d7a46a', litA = 0.5) {
  // trunk
  const top = [bx + lean * h, by - h];
  x.strokeStyle = col;
  x.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const t0 = i / 14, t1 = (i + 1) / 14;
    const p0 = [bx + lean * h * t0 * t0, by - h * t0], p1 = [bx + lean * h * t1 * t1, by - h * t1];
    x.lineWidth = lerp(h * 0.06, h * 0.035, t0);
    x.beginPath();
    x.moveTo(p0[0], p0[1]);
    x.lineTo(p1[0], p1[1]);
    x.stroke();
  }
  // fronds
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI / 2 + (i - 5) * 0.32 + (R() - 0.5) * 0.2, L = h * (0.32 + R() * 0.12);
    const droop = 0.55 + R() * 0.3;
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const s = k / 10;
      const ang = a + Math.sign(Math.cos(a)) * droop * s * s * 1.4;
      pts.push([top[0] + Math.cos(ang) * L * s, top[1] + Math.sin(a) * L * s * 0.6 + s * s * L * droop * 0.7]);
    }
    x.strokeStyle = PALM[i % 3];
    x.lineWidth = h * 0.012;
    x.beginPath();
    x.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts) x.lineTo(p[0], p[1]);
    x.stroke();
    // leaflets
    for (let k = 2; k < 10; k++) {
      const p = pts[k], q = pts[k + 1], dx = q[0] - p[0], dy = q[1] - p[1], dl = Math.hypot(dx, dy) || 1;
      const nx = -dy / dl, ny = dx / dl, ll = h * 0.05 * (1 - k / 12);
      x.lineWidth = h * 0.006;
      x.beginPath();
      x.moveTo(p[0], p[1]);
      x.lineTo(p[0] + nx * ll + dx * 0.4, p[1] + ny * ll + h * 0.02);
      x.moveTo(p[0], p[1]);
      x.lineTo(p[0] - nx * ll + dx * 0.4, p[1] - ny * ll + h * 0.02);
      x.stroke();
    }
  }
  if (litA > 0) {
    x.save();
    x.globalCompositeOperation = 'source-atop';
    blob(x, top[0] + h * 0.15, top[1] - h * 0.05, h * 0.35, h * 0.25, lit, litA);
    x.restore();
  }
}

// mosque seen from outside at golden hour (sun side s=+1 lights the right faces). Returns the minaret lantern point.
export function mosque(x, R, xd, yb, s, o = {}) {
  const mdx = o.mdx ?? -360 * s, sun = o.sun ?? 1;
  const LIT = o.lit ?? '#f3cf98', MID = o.mid ?? '#c8936c', SH = o.sh ?? '#5f5068', DEEP = o.deep ?? '#3b3249', WIN = '#ffd88e';
  const hgrad = (x0, x1, a = 1) => {
    const g = x.createLinearGradient(x0, 0, x1, 0);
    const c = sun > 0 ? [SH, MID, LIT] : [LIT, MID, SH];
    g.addColorStop(0, c[0]);
    g.addColorStop(0.55, c[1]);
    g.addColorStop(1, c[2]);
    return g;
  };
  // minaret
  const xm = xd + mdx;
  const mw = 58 * s, mh = 820 * s;
  x.fillStyle = hgrad(xm - 44 * s, xm + 44 * s);
  x.fillRect(xm - 42 * s, yb - 260 * s, 84 * s, 260 * s); // square base
  x.fillStyle = hgrad(xm - mw / 2, xm + mw / 2);
  x.fillRect(xm - mw / 2, yb - 620 * s, mw, 370 * s); // shaft
  // base string courses
  x.fillStyle = rgba(DEEP, 0.5);
  x.fillRect(xm - 44 * s, yb - 266 * s, 88 * s, 8 * s);
  // gallery with corbels
  x.fillStyle = hgrad(xm - 50 * s, xm + 50 * s);
  x.fillRect(xm - 48 * s, yb - 640 * s, 96 * s, 22 * s);
  for (let i = -3; i <= 3; i++) {
    x.fillStyle = rgba(DEEP, 0.45);
    x.beginPath();
    x.arc(xm + i * 13 * s, yb - 618 * s, 6 * s, 0, Math.PI);
    x.fill();
  }
  x.fillStyle = rgba(DEEP, 0.55);
  for (let i = -4; i <= 4; i++) x.fillRect(xm + i * 11 * s - 1.5 * s, yb - 662 * s, 3 * s, 22 * s);
  x.fillRect(xm - 48 * s, yb - 664 * s, 96 * s, 4 * s);
  // upper shaft
  x.fillStyle = hgrad(xm - 22 * s, xm + 22 * s);
  x.fillRect(xm - 21 * s, yb - 760 * s, 42 * s, 122 * s);
  // lantern pavilion
  x.fillStyle = hgrad(xm - 26 * s, xm + 26 * s);
  x.fillRect(xm - 25 * s, yb - 812 * s, 50 * s, 54 * s);
  x.fillStyle = rgba('#2a1f22', 0.85);
  x.beginPath();
  x.moveTo(xm - 9 * s, yb - 764 * s);
  x.lineTo(xm - 9 * s, yb - 792 * s);
  x.arc(xm, yb - 792 * s, 9 * s, Math.PI, 0);
  x.lineTo(xm + 9 * s, yb - 764 * s);
  x.closePath();
  x.fill();
  // cap + finial
  x.fillStyle = hgrad(xm - 30 * s, xm + 30 * s);
  x.beginPath();
  x.moveTo(xm - 31 * s, yb - 812 * s);
  x.quadraticCurveTo(xm - 18 * s, yb - 850 * s, xm, yb - 900 * s);
  x.quadraticCurveTo(xm + 18 * s, yb - 850 * s, xm + 31 * s, yb - 812 * s);
  x.closePath();
  x.fill();
  x.strokeStyle = rgba(LIT, 0.9);
  x.lineWidth = 2.5 * s;
  x.beginPath();
  x.moveTo(xm, yb - 900 * s);
  x.lineTo(xm, yb - 935 * s);
  x.stroke();
  x.fillStyle = LIT;
  x.beginPath();
  x.arc(xm, yb - 930 * s, 4 * s, 0, TAU);
  x.fill();
  // hall
  const hw = 330 * s, hh = 200 * s;
  x.fillStyle = hgrad(xd - hw, xd + hw);
  x.fillRect(xd - hw, yb - hh, 2 * hw, hh);
  for (let xx = xd - hw; xx < xd + hw - 4; xx += 26 * s) {
    x.beginPath();
    x.moveTo(xx, yb - hh);
    x.lineTo(xx + 4 * s, yb - hh - 14 * s);
    x.lineTo(xx + 9 * s, yb - hh - 18 * s);
    x.lineTo(xx + 14 * s, yb - hh - 14 * s);
    x.lineTo(xx + 18 * s, yb - hh);
    x.closePath();
    x.fill();
  }
  // arched windows glowing
  for (let i = -3; i <= 3; i++) {
    const wx = xd + i * 84 * s, wy = yb - 70 * s;
    x.fillStyle = rgba('#2a1d1f', 0.9);
    x.beginPath();
    x.moveTo(wx - 16 * s, wy + 40 * s);
    x.lineTo(wx - 16 * s, wy - 20 * s);
    x.arc(wx, wy - 20 * s, 16 * s, Math.PI, 0);
    x.lineTo(wx + 16 * s, wy + 40 * s);
    x.closePath();
    x.fill();
    x.fillStyle = rgba(WIN, 0.75);
    x.beginPath();
    x.moveTo(wx - 10 * s, wy + 36 * s);
    x.lineTo(wx - 10 * s, wy - 20 * s);
    x.arc(wx, wy - 20 * s, 10 * s, Math.PI, 0);
    x.lineTo(wx + 10 * s, wy + 36 * s);
    x.closePath();
    x.fill();
    blob(x, wx, wy, 40 * s, 52 * s, '#ffc46a', 0.25);
  }
  // drum
  x.fillStyle = hgrad(xd - 150 * s, xd + 150 * s);
  x.fillRect(xd - 150 * s, yb - hh - 70 * s, 300 * s, 72 * s);
  for (let i = -4; i <= 4; i++) {
    x.fillStyle = rgba(i * sun > 1 ? '#3a2a26' : DEEP, 0.6);
    x.fillRect(xd + i * 30 * s - 5 * s, yb - hh - 56 * s, 10 * s, 30 * s);
  }
  // dome
  const dr = 168 * s, dyb = yb - hh - 70 * s;
  const dg = x.createRadialGradient(xd + sun * 70 * s, dyb - 150 * s, 10 * s, xd, dyb - 60 * s, dr * 1.25);
  dg.addColorStop(0, '#fbe2b2');
  dg.addColorStop(0.35, LIT);
  dg.addColorStop(0.7, MID);
  dg.addColorStop(1, SH);
  x.fillStyle = dg;
  x.beginPath();
  x.moveTo(xd - dr, dyb);
  x.bezierCurveTo(xd - dr * 1.05, dyb - dr * 0.95, xd - dr * 0.35, dyb - dr * 1.25, xd, dyb - dr * 1.42);
  x.bezierCurveTo(xd + dr * 0.35, dyb - dr * 1.25, xd + dr * 1.05, dyb - dr * 0.95, xd + dr, dyb);
  x.closePath();
  x.fill();
  // dome ribs
  x.save();
  x.clip();
  x.strokeStyle = rgba(DEEP, 0.18);
  x.lineWidth = 2.5 * s;
  for (let i = -5; i <= 5; i++) {
    x.beginPath();
    x.moveTo(xd + i * dr * 0.19, dyb);
    x.quadraticCurveTo(xd + i * dr * 0.12, dyb - dr * 1.0, xd, dyb - dr * 1.42);
    x.stroke();
  }
  x.restore();
  x.strokeStyle = LIT;
  x.lineWidth = 3 * s;
  x.beginPath();
  x.moveTo(xd, dyb - dr * 1.42);
  x.lineTo(xd, dyb - dr * 1.42 - 40 * s);
  x.stroke();
  x.beginPath();
  x.arc(xd, dyb - dr * 1.42 - 14 * s, 6 * s, 0, TAU);
  x.fillStyle = LIT;
  x.fill();
  // crescent finial
  x.beginPath();
  x.arc(xd, dyb - dr * 1.42 - 50 * s, 12 * s, 0, TAU);
  x.arc(xd + 5 * s, dyb - dr * 1.42 - 53 * s, 10 * s, 0, TAU, true);
  x.fill('evenodd');
  // sun rim on the lit side of dome and minaret
  x.strokeStyle = rgba('#ffe7b8', 0.7);
  x.lineWidth = 3 * s;
  x.beginPath();
  x.moveTo(xd + sun * dr, dyb);
  x.bezierCurveTo(xd + sun * dr * 1.05, dyb - dr * 0.95, xd + sun * dr * 0.35, dyb - dr * 1.25, xd, dyb - dr * 1.42);
  x.stroke();
  x.fillStyle = rgba('#ffe7b8', 0.6);
  x.fillRect(xm + sun * (mw / 2 - 3 * s) - 1.5 * s, yb - 620 * s, 3 * s, 370 * s);
  return { lantern: [xm, yb - 785 * s], dome: [xd, dyb - dr], minaretX: xm };
}

// mud-brick flat-roof house block (dusk); faces: front lit by sun side, top edge rim
export function house(x, R, x0, y0, w, h, o = {}) {
  const face = o.face ?? '#5b4b55', lit = o.lit ?? '#e0a46c', rim = o.rim ?? 0.7, side = o.side ?? 0, sideCol = o.sideCol ?? '#3d3546';
  x.fillStyle = face;
  x.fillRect(x0, y0, w, h);
  if (side) {
    x.fillStyle = sideCol;
    x.beginPath();
    x.moveTo(x0 + (side > 0 ? w : 0), y0);
    x.lineTo(x0 + (side > 0 ? w + side : side), y0 + Math.abs(side) * 0.25);
    x.lineTo(x0 + (side > 0 ? w + side : side), y0 + h);
    x.lineTo(x0 + (side > 0 ? w : 0), y0 + h);
    x.closePath();
    x.fill();
  }
  // parapet
  x.fillStyle = face;
  x.fillRect(x0 - 3, y0 - 10, w + 6, 12);
  // texture
  const p = new Path2D();
  p.rect(x0, y0 - 10, w, h + 10);
  texIn(x, p, R, [x0, y0 - 10, w, h + 10], [face, '#6a5862', '#4a3e4a', '#7a6260'], { br: Math.min(w, h) * 0.3, ba: 0.3, dabs: Math.round((w * h) / 500), smax: 9 });
  // windows
  const nw = o.win ?? Math.max(1, Math.floor(w / 70));
  for (let i = 0; i < nw; i++) {
    if (R() < 0.35) continue;
    const wx = x0 + ((i + 0.5) / nw) * w - 9, wy = y0 + h * (0.25 + R() * 0.3);
    const litw = R() < (o.lamp ?? 0.4);
    x.fillStyle = litw ? '#ffcf86' : '#251d26';
    x.fillRect(wx, wy, 18, 24);
    if (litw) blob(x, wx + 9, wy + 12, 40, 40, '#ffb35c', 0.3);
  }
  // top rim of low sun
  x.fillStyle = rgba(lit, rim);
  x.fillRect(x0 - 3, y0 - 10, w + 6, 3.5);
  if (o.litFace) {
    x.save();
    x.globalAlpha = o.litFace;
    const g = x.createLinearGradient(x0, y0, x0 + w, y0);
    g.addColorStop(0, rgba(lit, 0));
    g.addColorStop(1, rgba(lit, 0.8));
    x.fillStyle = g;
    x.fillRect(x0, y0 - 10, w, h + 10);
    x.restore();
  }
}

// dusk sky with a low sun glow (radial — no full-screen linear gradients, they band under H.264)
export function duskSky(x, R, X0, Y0, w, h, sun, o = {}) {
  x.fillStyle = o.top ?? '#152638';
  x.fillRect(X0, Y0, w, h);
  blob(x, sun[0] - w * 0.25, Y0 + h * 0.1, w * 0.9, h * 0.5, o.teal ?? '#24525f', 0.85);
  blob(x, sun[0] + w * 0.2, Y0 + h * 0.15, w * 0.6, h * 0.35, '#2b4660', 0.6);
  x.save();
  x.translate(sun[0], sun[1]);
  x.scale(1.7, 0.75);
  const r = o.r ?? 1250;
  const g = x.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, 'rgba(255,240,200,1)');
  g.addColorStop(0.06, 'rgba(255,214,140,0.98)');
  g.addColorStop(0.2, 'rgba(244,168,98,0.85)');
  g.addColorStop(0.38, 'rgba(205,122,110,0.55)');
  g.addColorStop(0.62, 'rgba(110,98,128,0.28)');
  g.addColorStop(1, 'rgba(40,60,90,0)');
  x.fillStyle = g;
  x.fillRect(-r, -r, 2 * r, 2 * r);
  x.restore();
  // painted clouds: long streaks, lit undersides
  for (let i = 0; i < (o.clouds ?? 26); i++) {
    const cy = Y0 + h * (0.08 + R() * 0.5), cx = X0 + R() * w, L = 120 + R() * 380;
    const near = 1 - Math.min(1, Math.hypot(cx - sun[0], cy - sun[1]) / 1100);
    blob(x, cx, cy, L, 14 + R() * 22, mixc('#6c6a86', '#f3b07a', near), 0.35 + near * 0.35, (R() - 0.5) * 0.08);
    blob(x, cx + 20, cy + 8, L * 0.7, 6 + R() * 8, mixc('#d48a78', '#ffd9a0', near), 0.25 + near * 0.5, (R() - 0.5) * 0.06);
  }
  dabs(x, R, Math.round((w * h) / 900), X0, Y0, w, h, ['#3c5a6e', '#6b6c88', '#2a4458', '#c58a7c'], 8, 40, { ang: 0, angJ: 0.12, amin: 0.02, amax: 0.07, el: 7 });
}
