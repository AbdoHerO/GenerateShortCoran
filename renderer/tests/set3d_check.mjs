// 3D sets: the camera must never see past the edge of a plate (an empty corner). Checks every 0.2 s of the film.
//   node renderer/tests/set3d_check.mjs --data data/story_movie/<id>/render_data.json
// It also looks for OPENINGS over the whole frame (story3d.js `look`): a thin strip of sky or of nothing where the plates should meet, for instance an open joint
// of a hull or a seam between a mountain and the sea. The sky itself, and the sky under an overhanging bow, does not count. Every place is printed with its plate,
// its time and its box, and the check fails: look at it. (Leaves or a lattice can have true holes of this kind: say so in the report, never widen the rule.)
// GAP: in a shot with a live sea ('water') and a sky, this check does not see where a plate ends (sea and sky fill the hole): look at the left and right edges by eye.
// SIDES: the plate's own left or right edge stands in the picture above the horizon (a hill or the plain that breaks off beside a strip of sky). The corner check above does
// not see it, it counts only below the horizon. A house or a rock near the side is not named: the place must lie where the plate really ends (its camera, `look.view`).
// REST: in the YouTube version of a story the scene is longer than the video (timewarp); the lines above end at the video's length, this one looks at the seconds after it.
// SIDES and REST are printed with the time in the VIDEO; they do not change the result (exit code) of the check: look at every place, then move the camera or say why not.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { launchBrowser } from '../browser.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), DATA = process.argv[process.argv.indexOf('--data') + 1];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] ?? 'application/octet-stream' });
  if (p.endsWith('/renderer/js/story3d.js')) return r.end(fs.readFileSync(p, 'utf8').replace('look.at = `${S.set}/${S.id}`;', '$& look.view = { st, cam, id: S.id };'));      // for SIDES: the camera of the picture, handed out only here
  fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r));
const d = JSON.parse(fs.readFileSync(path.join(ROOT, DATA), 'utf8')), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 1080, height: 1920 } });
let died; const dead = new Promise((r) => (died = r)); page.on('pageerror', (e) => { console.log('page error: ' + e.message); died(true); });
await page.goto(`http://127.0.0.1:${srv.address().port}/renderer/parable.html?export=1&data=${encodeURIComponent(DATA)}`);
if (await Promise.race([dead, page.waitForFunction('window.R && window.R.ready', null, { timeout: 45000 }).then(() => false, () => true)])) { console.log('SET3D FAILED: the scene did not start'); await b.close(); process.exit(1); }
const STEP = process.argv.includes('--step') ? +process.argv[process.argv.indexOf('--step') + 1] : 0.2;      // seconds between two pictures; 0.2 before an export
const END = Math.max(d.duration, d.timewarp ? d.scene_data.duration : 0);
const { bad, open, seen, side, views, rest } = await page.evaluate(async ([scene, dur, step, end]) => { const m = (await import(`./js/parables/${scene}.js`)).default, { look } = await import('./js/story3d.js'), bad = [], open = {}, side = [], rest = []; let seen = 0, views = 0;
  const sides = (t) => { const v = look.view, x = look.cv?.[1]; if (!v || !x) return; views++; const m = v.st.meta(v.id);
    for (const s of [-1, 1]) { const e = [15, 40, 150, 1e4].map((z) => { const q = v.st.project(v.cam, m.p.map((a, i) => a + z * (m.f[i] + s * m.tan[0] * m.r[i]))).x; return s < 0 ? q : 1080 - q; }), hi = Math.min(540, Math.max(...e)); if (hi < 1) continue;      // how far inside the picture the plate ends, for things at 15 m to very far
      const w = Math.ceil(hi) + 16, a = x.getImageData(s < 0 ? 0 : 1080 - w, 0, w, 1920).data, top = Array.from({ length: w }, (_, k) => { const c = s < 0 ? k : w - 1 - k; for (let y = 0; y < 1920; y++) if (a[(y * w + c) * 4 + 3] > 128) return y; return 1920; });
      let px = 0, y = 0; for (let k = Math.max(0, Math.floor(Math.min(...e)) - 10); k < Math.min(w - 4, hi + 10); k++) if (top[k] - top[k + 4] > 16) { px = k + 3; y = top[k + 4]; } if (px) side.push([t, look.at, s < 0 ? 'left' : 'right', px, y]); } };
  for (let t = 0; t < dur; t += step) { look.slits = null; const e = m.empty(t); if (e > 0) bad.push([+t.toFixed(2), +(e * 100).toFixed(2)]); if (!look.slits) continue; seen++;
    if (look.slits.length) { const o = (open[look.at] ??= { from: t, to: t, pictures: 0, most: 0, long: [0, 0, 0, 0, 0], when: t }); o.to = t; o.pictures++; o.most = Math.max(o.most, look.slits.length); for (const s of look.slits) if (Math.max(s[2], s[3]) > Math.max(o.long[2], o.long[3])) { o.long = s; o.when = t; } } sides(t); }
  for (let t = Math.ceil(dur / step) * step; t < end; t += step) { look.slits = null; const e = m.empty(t); if (e > 0) rest.push([t, look.at, `empty ${(e * 100).toFixed(2)} %`]); if (look.slits?.length) rest.push([t, look.at, `opening ${look.slits[0][2]} x ${look.slits[0][3]} px at x ${look.slits[0][0]}, y ${look.slits[0][1]}`]); if (look.slits) sides(t); }
  return { bad, open, seen, side, views, rest }; }, [d.scene, d.duration, STEP, END]);
await b.close(); srv.close();
for (const [at, o] of Object.entries(open)) console.log(`OPENING ${at}: ${o.pictures} pictures between ${o.from.toFixed(1)} and ${o.to.toFixed(1)} s, at most ${o.most} at once; the longest ${o.long[2]} x ${o.long[3]} px at x ${o.long[0]}, y ${o.long[1]}, t ${o.when.toFixed(1)}`);
if (!seen) console.log('OPENINGS NOT CHECKED: this scene does not use story3d.js');
const film = (t) => { const w = d.timewarp; if (!w) return t; const i = Math.max(1, w.findIndex(([, b], k) => k && t <= b)), [a0, b0] = w[i - 1], [a1, b1] = w[i]; return a0 + (t - b0) * (a1 - a0) / (b1 - b0); }, group = (l) => { const g = []; for (const [t, at, what, px = 0, y = 0] of l) { const key = px ? `${at} ${what}` : at, q = g.findLast((o) => o.key === key); if (q && t - q.to < 2.5 * STEP) { q.to = t; q.n++; if (px > q.px) Object.assign(q, { px, y, when: t }); } else g.push({ key, what, from: t, to: t, when: t, px, y, n: 1 }); } return g; };
const S2 = group(side), R2 = group(rest), sec = (t) => film(t).toFixed(1);
if (!views) console.log('SIDES NOT CHECKED: no camera of story3d.js'); else if (!S2.length) console.log(`SIDES OK: no plate ends inside the picture above the horizon, ${views} pictures`);
for (const o of S2) console.log(`SIDE ${o.key}: ${sec(o.from)} to ${sec(o.to)} s, up to ${o.px} px wide at ${sec(o.when)} s, y ${o.y}`);
if (END > d.duration + STEP) console.log(R2.length ? `REST of the scene (after ${sec(d.duration)} s of the video): ` + R2.map((o) => `${o.key} ${sec(o.from)} to ${sec(o.to)} s ${o.what}`).join('; ') : `REST OK: the scene after ${sec(d.duration)} s of the video too`);
const n = Object.keys(open).length;
console.log([bad.length ? 'EMPTY CORNERS (t, % of the lower frame): ' + JSON.stringify(bad) : '', n ? `OPENINGS in ${n} plate(s), see above` : ''].filter(Boolean).join(' | ') || `SET3D OK: the camera never sees past a plate${seen ? `, no opening in ${seen} pictures` : ''}`); process.exit(bad.length || n ? 1 : 0);
