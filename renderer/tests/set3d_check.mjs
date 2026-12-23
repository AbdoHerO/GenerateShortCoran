// 3D sets: the camera must never see past the edge of a plate (an empty corner). Checks every 0.2 s of the film.
//   node renderer/tests/set3d_check.mjs --data data/story_movie/<id>/render_data.json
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
const bad = await page.evaluate(async ([scene, dur]) => { const m = (await import(`./js/parables/${scene}.js`)).default, out = [];
  for (let t = 0; t < dur; t += 0.2) { const e = m.empty(t); if (e > 0) out.push([+t.toFixed(2), +(e * 100).toFixed(2)]); } return out; }, [d.scene, d.duration]);
await b.close(); srv.close();
console.log(bad.length ? 'EMPTY CORNERS (t, % of the lower frame): ' + JSON.stringify(bad) : 'SET3D OK: the camera never sees past a plate'); process.exit(bad.length ? 1 : 0);
