// 3D sets: the camera must never see past the edge of a plate (an empty corner). Checks every 0.2 s of the film.
//   node renderer/tests/set3d_check.mjs --data data/story_movie/<id>/render_data.json
// It also looks for OPENINGS over the whole frame (story3d.js `look`): a thin strip of sky or of nothing where the plates should meet, for instance an open joint
// of a hull or a seam between a mountain and the sea. The sky itself, and the sky under an overhanging bow, does not count. Every place is printed with its plate,
// its time and its box, and the check fails: look at it. (Leaves or a lattice can have true holes of this kind: say so in the report, never widen the rule.)
// GAP: in a shot with a live sea ('water') and a sky, this check does not see where a plate ends (sea and sky fill the hole): look at the left and right edges by eye.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { launchBrowser } from '../browser.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), DATA = process.argv[process.argv.indexOf('--data') + 1];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] ?? 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(0, '127.0.0.1');
await new Promise((r) => srv.on('listening', r));
const d = JSON.parse(fs.readFileSync(path.join(ROOT, DATA), 'utf8')), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 1080, height: 1920 } });
let died; const dead = new Promise((r) => (died = r)); page.on('pageerror', (e) => { console.log('page error: ' + e.message); died(true); });
await page.goto(`http://127.0.0.1:${srv.address().port}/renderer/parable.html?export=1&data=${encodeURIComponent(DATA)}`);
if (await Promise.race([dead, page.waitForFunction('window.R && window.R.ready', null, { timeout: 45000 }).then(() => false, () => true)])) { console.log('SET3D FAILED: the scene did not start'); await b.close(); process.exit(1); }
const STEP = process.argv.includes('--step') ? +process.argv[process.argv.indexOf('--step') + 1] : 0.2;      // seconds between two pictures; 0.2 before an export
const { bad, open, seen } = await page.evaluate(async ([scene, dur, step]) => { const m = (await import(`./js/parables/${scene}.js`)).default, { look } = await import('./js/story3d.js'), bad = [], open = {}; let seen = 0;
  for (let t = 0; t < dur; t += step) { look.slits = null; const e = m.empty(t); if (e > 0) bad.push([+t.toFixed(2), +(e * 100).toFixed(2)]); if (!look.slits) continue; seen++;
    if (look.slits.length) { const o = (open[look.at] ??= { from: t, to: t, pictures: 0, most: 0, long: [0, 0, 0, 0, 0], when: t }); o.to = t; o.pictures++; o.most = Math.max(o.most, look.slits.length); for (const s of look.slits) if (Math.max(s[2], s[3]) > Math.max(o.long[2], o.long[3])) { o.long = s; o.when = t; } } }
  return { bad, open, seen }; }, [d.scene, d.duration, STEP]);
await b.close(); srv.close();
for (const [at, o] of Object.entries(open)) console.log(`OPENING ${at}: ${o.pictures} pictures between ${o.from.toFixed(1)} and ${o.to.toFixed(1)} s, at most ${o.most} at once; the longest ${o.long[2]} x ${o.long[3]} px at x ${o.long[0]}, y ${o.long[1]}, t ${o.when.toFixed(1)}`);
if (!seen) console.log('OPENINGS NOT CHECKED: this scene does not use story3d.js');
const n = Object.keys(open).length;
console.log([bad.length ? 'EMPTY CORNERS (t, % of the lower frame): ' + JSON.stringify(bad) : '', n ? `OPENINGS in ${n} plate(s), see above` : ''].filter(Boolean).join(' | ') || `SET3D OK: the camera never sees past a plate${seen ? `, no opening in ${seen} pictures` : ''}`); process.exit(bad.length || n ? 1 : 0);
