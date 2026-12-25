// Fast, resumable renderer for the cinematic engine (renderer/cine.html), portrait and desktop (render_data.format "wide").
//   node renderer/tales_render.mjs help   --data <render_data.json> [--crf 19]      draws pieces of a film that another process is building
//   node renderer/tales_render.mjs video  --data <render_data.json> --out <video.mp4> [--lanes 2] [--crf 18] [--upto-chunk N]
//   node renderer/tales_render.mjs sheet  --data <render_data.json> --t 1,5.5,9 [--cols 4] [--thumb 480] --out <sheet.jpg>
//   node renderer/tales_render.mjs still  --data <render_data.json> --t 1,5.5 --out <prefix>
//   node renderer/tales_render.mjs perf   --data <render_data.json>
// How it differs from render.mjs: frames leave the page as JPEG blobs (no browser screenshot); the film is drawn in chunks
// of 10 s that are kept in <dir of data>/chunks and named after everything their picture depends on, so a run that was cut
// off, or a storyboard changed in one scene, only draws what is missing; the brand end card is the last chunk of the same
// film (one encode, the pieces are joined by copy). Watermark: render_data.brand.mark, drawn by the engine.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2), mode = argv[0], opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const rel = (p) => path.relative(ROOT, path.resolve(ROOT, p));
const DATA = rel(opt('data')), D = JSON.parse(fs.readFileSync(path.join(ROOT, DATA), 'utf8')), DIR = path.dirname(path.join(ROOT, DATA));
const FPS = D.fps, W = D.format === 'wide' ? 1920 : 1080, H = D.format === 'wide' ? 1080 : 1920, CHUNK = 10, CRF = opt('crf', '18'), CARD = D.card ? { data: D.card.data, dur: D.card.duration } : null;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' };

// ---------------------------------------------------------------- a small server: the files of the repository, and a door for finished frames
const inbox = new Map();
function serve() {
  return new Promise((ok) => {
    const srv = http.createServer((q, r) => {
      const u = new URL(q.url, 'http://x');
      if (q.method === 'POST') { const b = []; q.on('data', (d) => b.push(d)); q.on('end', () => { const k = u.pathname.slice(1); inbox.get(k)?.(Buffer.concat(b), Number(u.searchParams.get('f'))); r.writeHead(200); r.end(); }); return; }
      const p = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname)));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] ?? 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
    });
    srv.listen(0, '127.0.0.1', () => ok(srv));
  });
}
async function open(srv, page, data) {
  const browser = await launchBrowser({ args: ['--force-color-profile=srgb', '--hide-scrollbars'] }), pg = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }), errors = [];
  pg.on('pageerror', (e) => errors.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/renderer/${page}?export=1&data=${encodeURIComponent(data)}`);
  try { await pg.waitForFunction('window.R && window.R.ready', null, { timeout: 120000 }); } catch { await browser.close(); throw new Error('renderer failed to start: ' + errors.join(' | ')); }
  const fonts = await pg.evaluate(() => window.R.fontsOk), bad = Object.entries(fonts).filter(([, k]) => !k), warn = await pg.evaluate(() => window.R.warnings || []);
  if (bad.length || warn.length || errors.length) { await browser.close(); throw new Error(['fonts: ' + bad.map(([f]) => f).join(','), ...warn, ...errors].join(' | ')); }
  return { browser, pg, errors };
}
// draw the frames `times` in the page and hand each one, in order, to sink(buffer)
async function draw(o, times, sink, q = 0.95) {
  const key = crypto.randomUUID(); let next = 0, chain = Promise.resolve(); const wait = new Map();
  inbox.set(key, (buf, f) => { wait.set(f, buf); while (wait.has(next)) { const b = wait.get(next); wait.delete(next++); chain = chain.then(() => sink(b)); } });
  await o.pg.evaluate(async ({ times, key, q }) => {
    const c = document.getElementById('c'); let last = Promise.resolve();
    for (let i = 0; i < times.length; i++) { window.R.renderAt(times[i]); const b = await new Promise((r) => c.toBlob(r, 'image/jpeg', q)); await last; last = fetch(`/${key}?f=${i}`, { method: 'POST', body: b }); }
    await last;
  }, { times, key, q });
  await chain; inbox.delete(key); if (next !== times.length) throw new Error(`only ${next} of ${times.length} frames arrived`); if (o.errors.length) throw new Error('page errors: ' + o.errors.join(' | '));
}
function encoder(out, fps) {
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(fps), '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p', '-r', String(FPS),
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(CRF), '-g', String(FPS * 5), '-threads', '2', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-video_track_timescale', '12288', '-an', out], { stdio: ['pipe', 'ignore', 'pipe'] });
  let err = ''; ff.stderr.on('data', (d) => { err += d; }); const end = new Promise((ok, no) => ff.on('close', (c) => (c ? no(new Error('ffmpeg: ' + err.slice(-600))) : ok())));
  return { put: (b) => new Promise((ok) => { if (ff.stdin.write(b)) ok(); else ff.stdin.once('drain', ok); }), finish: () => { ff.stdin.end(); return end; }, kill: () => ff.kill() };
}

// ---------------------------------------------------------------- chunks: named after all that their picture depends on
const sha = (x) => crypto.createHash('sha1').update(x).digest('hex').slice(0, 20);
function engine() {
  const d = path.join(ROOT, 'renderer/js/cine'), pre = { cinematic_25d: 'style_25d', shadow_play: 'style_shadow', diorama_3d: 'style_3d', cine_debug: 'style_debug' }[D.style];
  const fl = [path.join(ROOT, 'renderer/cine.html'), path.join(d, 'core.js'), ...fs.readdirSync(d).filter((f) => f.startsWith(pre) && f.endsWith('.js')).sort().map((f) => path.join(d, f))];
  return sha(Buffer.concat(fl.map((f) => fs.readFileSync(f))));
}
// out/tales/<film>/ENGINES: engine versions whose pictures of this film are the same as today's (a later change that this film does not use);
// pieces drawn by them are kept. Written by hand, after a check.
function chunks() {
  const same = path.join(DIR, 'ENGINES'), olds = fs.existsSync(same) ? fs.readFileSync(same, 'utf8').split(/\s+/).filter(Boolean) : [];
  const n = Math.round(D.duration * FPS), out = [], eng = engine(), slows = D.scenes.flatMap((s) => (s.beats || []).filter((b) => b.do === 'slow')), map = D.map || [[0, 0, D.duration]];
  for (let f0 = 0, k = 0; f0 < n; f0 += CHUNK * FPS, k++) {
    const f1 = Math.min(n, f0 + CHUNK * FPS), a = f0 / FPS - D.cover, b = f1 / FPS - D.cover, spans = map.filter((m) => m[0] < b + 0.2 && m[0] + m[2] > a - 0.2).map(([o, i, l]) => [i + Math.max(0, a - o) - 0.2, i + Math.min(l, b - o) + 0.6]);
    if (b >= D.duration - D.cover - 0.6 && spans.length) spans[spans.length - 1][1] += 3; if (a < 0.6) spans.push([(D.thumb_at ?? 0) - 0.1, (D.thumb_at ?? 0) + 1.2]);
    const hit = (x0, x1) => spans.some(([p, q]) => x0 < q && x1 > p), sc = D.scenes.filter((s, i) => { const e = D.scenes[i + 1]?.at ?? D.clip_duration + 10; return hit(s.at, e + 1.1); }), first = D.scenes.indexOf(sc[0]), prev = first > 0 ? D.scenes[first - 1] : null;
    const words = D.words.filter((w) => hit(w.s - 3, w.e + 3)), last = Math.max(...spans.map((s) => s[1])), name = (eng) => sha(JSON.stringify([eng, D.format, D.style, D.cast, FPS, CRF, f1 - f0, f0 % 4, map.filter((m) => m[0] < b + 0.2 && m[0] + m[2] > a - 0.2).map((m) => [m[0] - a, m[1], m[2]]), D.map ? 0 : a, slows.filter((s) => s.at < last), prev, sc, D.scenes[first + sc.length]?.at, words, D.emphasis, D.brand, a < 0.6 ? [D.title, D.series, D.credit, D.cover, D.thumb_at] : 0, D.map || b > D.clip_duration ? D.clip_duration : 0]));
    const file = [eng, ...olds].map((e) => path.join(DIR, 'chunks', name(e) + '.mp4')), have = file.find((f) => fs.existsSync(f)); out.push({ k, f0, f1, file: have || file[0] });
  }
  return out;
}
function count() { const all = chunks(), todo = all.filter((c) => !fs.existsSync(c.file)); console.log(`engine ${engine()}: ${all.length} pieces, ${todo.length} to draw: ${todo.map((c) => c.k).join(' ')}`); }
async function video() {
  const out = path.resolve(ROOT, mode === 'help' ? DIR : opt('out')), all = chunks(), lanes = Number(opt('lanes', 1)), t0 = Date.now(), dir = path.join(DIR, 'chunks'); fs.mkdirSync(dir, { recursive: true });
  const card = CARD && path.join(dir, 'card_' + sha(JSON.stringify([fs.readFileSync(path.join(ROOT, CARD.data), 'utf8'), CARD.dur, FPS, CRF, W, fs.readFileSync(path.join(ROOT, 'renderer/brand_card.html'), 'utf8')])) + '.mp4');
  // several processes may draw one film (mode help): a piece belongs to the process whose number stands in its .lock
  const alive = (p) => { try { process.kill(p, 0); return true; } catch { return false; } };
  const take = (c) => {
    if (fs.existsSync(c.file)) return false; const l = c.file + '.lock';
    const mine = () => { try { fs.writeFileSync(l, String(process.pid), { flag: 'wx' }); return true; } catch { return false; } };
    if (!mine()) { let p = 0, age = 0; try { p = Number(fs.readFileSync(l, 'utf8')); age = Date.now() - fs.statSync(l).mtimeMs; } catch { return false; } if (p ? alive(p) : age < 60000) return false; fs.rmSync(l, { force: true }); if (!mine()) return false; }
    if (fs.existsSync(c.file)) { fs.rmSync(l, { force: true }); return false; } return true;
  };
  const todo = all.filter((c) => !fs.existsSync(c.file)), total = todo.reduce((a, c) => a + c.f1 - c.f0, 0); let done = 0; console.log(`${all.length} chunks, ${todo.length} to draw (${total} frames)`);
  const srv = await serve();
  const one = async (o, c) => { const tmp = c.file + `.${process.pid}.tmp.mp4`, enc = encoder(tmp, FPS); try { await draw(o, [...Array(c.f1 - c.f0).keys()].map((i) => (c.f0 + i) / FPS), enc.put); await enc.finish(); } catch (e) { enc.kill(); fs.rmSync(tmp, { force: true }); throw e; } fs.renameSync(tmp, c.file); done += c.f1 - c.f0; const el = (Date.now() - t0) / 1000; console.log('@@ ' + JSON.stringify({ step: 'render', done, total, ms_per_frame: Math.round(el * 1000 / done), eta_s: Math.round(el / done * (total - done)) })); };
  try {
    if (todo.length) await Promise.all([...Array(Math.min(lanes, todo.length)).keys()].map(async () => { let o = null, n = 0; try { for (;;) { const c = todo.find(take); if (!c) { if (mode === 'help' || todo.every((q) => fs.existsSync(q.file))) break; await new Promise((ok) => setTimeout(ok, 3000)); continue; } if (!o || n >= 24) { await o?.browser.close(); o = await open(srv, 'cine.html', DATA); n = 0; } try { await one(o, c); } finally { fs.rmSync(c.file + '.lock', { force: true }); } n++; } } finally { await o?.browser.close(); } }));
    if (mode === 'help') { console.log(`helped: ${done} frames`); return; }
    if (card && !fs.existsSync(card)) { const o = await open(srv, 'brand_card.html', CARD.data), tmp = card + '.tmp.mp4', enc = encoder(tmp, FPS); await draw(o, [...Array(Math.round(CARD.dur * FPS)).keys()].map((i) => i / FPS), enc.put); await enc.finish(); await o.browser.close(); fs.renameSync(tmp, card); }
  } finally { srv.close(); }
  const list = out + '.txt', files = [...all.map((c) => c.file), ...(card ? [card] : [])]; fs.writeFileSync(list, files.map((f) => `file '${f}'`).join('\n') + '\n');
  // the voice, then silence under the end card
  const a = path.join(DIR, D.audio.file), len = Math.round(D.duration * FPS) / FPS + (CARD?.dur || 0), r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-i', a, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', `apad=whole_dur=${len.toFixed(3)}`, '-t', len.toFixed(3), '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], { encoding: 'utf8' });
  fs.rmSync(list); if (r.status) throw new Error(r.stderr); const keep = new Set(files); if (argv.includes('--prune')) for (const f of fs.readdirSync(dir)) if (!keep.has(path.join(dir, f))) fs.rmSync(path.join(dir, f), { force: true });
  console.log(`done: ${rel(out)} (${len.toFixed(1)} s, ${((Date.now() - t0) / 60000).toFixed(1)} min)`);
}
async function pictures() {
  const srv = await serve(), o = await open(srv, 'cine.html', DATA), times = opt('t').split(',').map(Number), out = path.resolve(ROOT, opt('out')), tmp = fs.mkdtempSync(path.join(ROOT, 'out/.tmp_sheet_')); fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    if (mode === 'perf') { const a = Date.now(); await draw(o, times.map((t) => t), async () => {}); console.log(`${rel(DATA)} ${D.style} ${W}x${H}: ${Math.round((Date.now() - a) / times.length)} ms per frame (${times.length} frames)`); return; }
    let i = 0; await draw(o, times, async (b) => { fs.writeFileSync(mode === 'still' ? `${out}_${times[i].toFixed(2)}.jpg` : path.join(tmp, `f_${String(i).padStart(3, '0')}.jpg`), b); i++; }, 0.93);
    if (mode === 'sheet') { const cols = Number(opt('cols', W > H ? 3 : 6)), tw = Number(opt('thumb', W > H ? 640 : 300)), rows = Math.ceil(times.length / cols), r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, 'f_%03d.jpg'), '-vf', `scale=${tw}:-2,pad=iw+4:ih+4:2:2:black,tile=${cols}x${rows}`, '-frames:v', '1', '-q:v', '3', out], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr); console.log(rel(out)); }
  } finally { await o.browser.close(); srv.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
}
if (mode === 'video' || mode === 'help') await video(); else if (mode === 'count') count(); else if (['sheet', 'still', 'perf'].includes(mode)) await pictures(); else { console.error('modes: video, help, count, sheet, still, perf'); process.exit(2); }
process.exit(0);
