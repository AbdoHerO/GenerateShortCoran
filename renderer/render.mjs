// Headless driver: frames are rendered by the same page used for preview, captured, and piped to ffmpeg.
// node renderer/render.mjs serve
// node renderer/render.mjs perf
// node renderer/render.mjs stills --t 3,10.5 --out out/wip/s
// node renderer/render.mjs sheet --from 0 --to 20 --n 12 --cols 4 --out out/wip/sheet.png
// node renderer/render.mjs video --from 0 --to 200.6 --out out/pilot.mp4
// --page <file> picks the page under renderer/ (default index.html; reminder.html for « بدون رياء » reels)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const mode = argv[0];
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const DATA = opt('data', 'data/15_57-77/render_data.json');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, DATA), 'utf8'));
const FPS = Number(opt('fps', data.fps));
const PAGE = opt('page', 'index.html');
if (!/^[\w.-]+\.html$/.test(PAGE) || !fs.existsSync(path.join(ROOT, 'renderer', PAGE))) { console.error(`ERROR: --page: no renderer/${PAGE}`); process.exit(1); }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.wav': 'audio/wav', '.png': 'image/png', '.mp3': 'audio/mpeg' };
function serve(port = 0) {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
      if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { rsp.writeHead(404); return rsp.end(); }
      const stat = fs.statSync(p), type = TYPES[path.extname(p)] ?? 'application/octet-stream';
      const range = req.headers.range;
      if (range) {
        const [a, b] = range.replace('bytes=', '').split('-'); const s = Number(a), e = b ? Number(b) : stat.size - 1;
        rsp.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${s}-${e}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': e - s + 1 });
        return fs.createReadStream(p, { start: s, end: e }).pipe(rsp);
      }
      rsp.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
      fs.createReadStream(p).pipe(rsp);
    });
    srv.listen(port, '127.0.0.1', () => res(srv));
  });
}

async function openPage(srv) {
  const browser = await launchBrowser({ args: ['--force-color-profile=srgb', '--hide-scrollbars'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`http://127.0.0.1:${srv.address().port}/renderer/${PAGE}?export=1&data=${encodeURIComponent(DATA)}`);
  try { await page.waitForFunction('window.R && window.R.ready', null, { timeout: 60000 }); }
  catch (e) { throw new Error('renderer failed to init: ' + errors.join(' | ')); }
  const fonts = await page.evaluate(() => window.R.fontsOk);
  const bad = Object.entries(fonts).filter(([, ok]) => !ok);
  if (bad.length) throw new Error('fonts not loaded (refusing to render with fallback fonts): ' + bad.map(([f]) => f).join(', '));
  // pages that check their own layout (reminder.html) list problems here; index.html has none
  const warn = await page.evaluate(() => window.R.warnings || []);
  if (warn.length) throw new Error('layout problems (refusing to render): ' + warn.join(' | '));
  if (errors.length) throw new Error('page errors: ' + errors.join(' | '));
  return { browser, page, errors };
}

async function frame(page, t, type = 'png') {
  await page.evaluate((t) => window.R.renderAt(t), t);
  return page.screenshot({ type, quality: type === 'jpeg' ? 95 : undefined, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
}

// Video in several browsers at once (--workers N): one browser keeps only about one processor core busy. The film is cut into small
// pieces (exact ranges of frames, the same times as a single run) and every browser takes the next one, so that a heavy scene in one
// half does not leave the other browsers idle. --extra G: one more browser whenever G gigabytes are free. The pieces are joined
// without encoding them again.
async function videoParallel(n) {
  const from = Number(opt('from', 0)), to = Number(opt('to', data.duration)), out = path.resolve(ROOT, opt('out', 'out/pilot.mp4'));
  ensureDir(path.dirname(path.relative(ROOT, out)));
  const total = Math.round((to - from) * FPS), t0 = Date.now(), silent = out.replace(/\.mp4$/, '.silent.tmp.mp4'), kids = new Set();
  const P = Number(opt('pieces', Math.max(n, Math.min(n * 5, Math.floor(total / 120))))), all = [...Array(P).keys()], done = Array(P).fill(0), own = ['--workers', '--extra', '--pieces'];
  const cut = [...Array(P + 1).keys()].map((k) => Math.round((total * k) / P)), seg = (k) => out.replace(/\.mp4$/, `.seg${k}.tmp.mp4`);
  const todo = [...all], again = Array(P).fill(0); let shown = 0, failed = false, most = n;
  const one = (k) => new Promise((ok, bad) => {
    const c = spawn(process.execPath, [fileURLToPath(import.meta.url), ...process.argv.slice(2).filter((x, i, a) => !own.includes(x) && !own.includes(a[i - 1])), '--frame0', String(cut[k]), '--frame1', String(cut[k + 1]), '--segment', seg(k)], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
    kids.add(c); let err = '';
    c.stderr.on('data', (x) => { err += x; });
    c.stdout.on('data', (x) => { for (const m of String(x).matchAll(/"done":(\d+)/g)) done[k] = Number(m[1]);
      const d = done.reduce((a, b) => a + b, 0); if (d - shown >= 90) { shown = d; const el = (Date.now() - t0) / 1000; console.log('@@ ' + JSON.stringify({ step: 'render', done: d, total, eta_s: Math.round((el / d) * (total - d)) })); } });
    c.on('close', (code, signal) => { kids.delete(c); if (code === 0) { done[k] = cut[k + 1] - cut[k]; ok(); } else bad(Object.assign(new Error(`piece ${k}: ${err.trim().slice(-600) || 'stopped with ' + (signal || 'code ' + code)}`), { signal })); });
  });
  const free = () => Number(spawnSync('python3', ['pipeline/plates3d/freemem.py'], { cwd: ROOT, encoding: 'utf8' }).stdout) || 0, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const run = async (need) => {
    while (todo.length && !failed) {
      if (need && free() < need) { await wait(20000); continue; }
      const k = todo.shift(); if (need) most = n + 1;
      try { await one(k); } catch (e) { if (e.signal && !again[k]++ && !failed) { done[k] = 0; todo.push(k); await wait(20000); } else { failed = true; throw e; } }      // stopped from outside (no memory): drawn again once
    }
  };
  const list = out.replace(/\.mp4$/, '.segs.tmp.txt'), extra = Number(opt('extra', 0));
  try {
    await Promise.all([...Array(n)].map(() => run(0)).concat(extra ? [wait(45000).then(() => run(extra))] : []));
    fs.writeFileSync(list, all.map((k) => `file '${seg(k)}'`).join('\n') + '\n');
    const j = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', silent], { encoding: 'utf8' }); if (j.status) throw new Error(j.stderr);
    const got = Number(spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', silent], { encoding: 'utf8' }).stdout);
    if (got !== total) throw new Error(`the joined film has ${got} frames, not ${total}`);
    addAudio(silent, out, from, to);
    console.log(`done: ${out}  (${total} frames in ${((Date.now() - t0) / 60000).toFixed(1)} min, ${P} pieces, up to ${most} workers)`);
  } catch (e) { failed = true; for (const c of kids) c.kill(); throw e; } finally { for (const f of [list, ...all.map(seg)]) fs.rmSync(f, { force: true }); }
}
function addAudio(silent, out, from, to) {
  const audio = path.join(ROOT, path.dirname(DATA), data.audio.file);
  const m = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', silent, '-ss', String(from), '-t', String(to - from), '-i', audio,
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], { encoding: 'utf8' });
  if (m.status) throw new Error(m.stderr);
  fs.unlinkSync(silent);
}

function ensureDir(d) { const p = path.resolve(ROOT, d); if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); return p; }

async function main() {
  if (mode === 'video' && Number(opt('workers', 1)) > 1 && !opt('segment')) return videoParallel(Number(opt('workers')));
  const srv = await serve(mode === 'serve' ? Number(opt('port', 5173)) : 0);
  if (mode === 'serve') {
    console.log(`preview: http://127.0.0.1:${srv.address().port}/renderer/${PAGE}?data=${DATA}`);
    return;
  }
  if (mode === 'review') {
    const out = path.resolve(ROOT, opt('out', path.join(path.dirname(DATA), 'review_sheet.pdf')));
    const browser = await launchBrowser();
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${srv.address().port}/renderer/review.html?data=${encodeURIComponent(DATA)}`);
    await page.waitForFunction('window.done', null, { timeout: 60000 });
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await page.setViewportSize({ width: 820, height: 1200 });
    await page.screenshot({ path: out.replace(/\.pdf$/, '_preview.png'), clip: { x: 0, y: 0, width: 820, height: 1500 } });
    await browser.close(); srv.close();
    console.log(out);
    return;
  }
  const { browser, page, errors } = await openPage(srv);
  try {
    if (mode === 'perf') {
      for (const type of ['png', 'jpeg']) {
        const t0 = Date.now();
        for (let i = 0; i < 20; i++) await frame(page, 30 + i / FPS, type);
        console.log(`${type}: ${((Date.now() - t0) / 20).toFixed(0)} ms/frame`);
      }
    } else if (mode === 'stills') {
      const out = opt('out', 'out/wip/still');
      ensureDir(path.dirname(out));
      for (const t of opt('t', '1').split(',').map(Number)) {
        const f = path.resolve(ROOT, `${out}_${t.toFixed(2)}.png`);
        fs.writeFileSync(f, await frame(page, t));
        console.log(f);
      }
    } else if (mode === 'sheet') {
      const from = Number(opt('from', 0)), to = Number(opt('to', data.duration)), n = Number(opt('n', 12)), cols = Number(opt('cols', 4));
      const out = path.resolve(ROOT, opt('out', 'out/wip/sheet.png'));
      // one temp folder per run: sheets rendered in parallel must never share frames
      const tmp = ensureDir(`out/.tmp_sheet_${process.pid}`);
      for (const f of fs.readdirSync(tmp)) fs.unlinkSync(path.join(tmp, f));
      const times = opt('t') ? opt('t').split(',').map(Number) : [...Array(n).keys()].map((i) => from + ((to - from) * i) / Math.max(1, n - 1));
      for (let i = 0; i < times.length; i++) fs.writeFileSync(path.join(tmp, `f_${String(i).padStart(3, '0')}.png`), await frame(page, times[i]));
      const rows = Math.ceil(times.length / cols);
      const label = `drawtext=fontfile=renderer/fonts/Montserrat-SemiBold.ttf:text='%{eif\\:n\\:d}':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6`;
      const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, 'f_%03d.png'), '-vf', `scale=360:640,${label},tile=${cols}x${rows}`, '-frames:v', '1', out], { cwd: ROOT, encoding: 'utf8' });
      if (r.status) throw new Error(r.stderr);
      fs.rmSync(tmp, { recursive: true, force: true });
      console.log(out, '\n' + times.map((t, i) => `${i}: ${t.toFixed(2)}s`).join('  '));
    } else if (mode === 'video') {
      const from = Number(opt('from', 0)), to = Number(opt('to', data.duration));
      const out = path.resolve(ROOT, opt('out', 'out/pilot.mp4'));
      ensureDir(path.dirname(path.relative(ROOT, out)));
      const silent = opt('segment') || out.replace(/\.mp4$/, '.silent.tmp.mp4');
      const f0 = Number(opt('frame0', 0)), nFrames = Number(opt('frame1', Math.round((to - from) * FPS))) - f0;
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
        '-c:v', 'libx264', '-preset', opt('preset', 'medium'), '-crf', opt('crf', '16'), '-pix_fmt', 'yuv420p',
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
        silent], { stdio: ['pipe', 'inherit', 'inherit'] });
      const t0 = Date.now();
      for (let i = 0; i < nFrames; i++) {
        const buf = await frame(page, from + (f0 + i) / FPS, 'jpeg');
        if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
        if (i % 15 === 0 && i > 0) {
          const el = (Date.now() - t0) / 1000;
          console.log('@@ ' + JSON.stringify({ step: 'render', done: i, total: nFrames, eta_s: Math.round((el / i) * (nFrames - i)) }));
        }
        if (i % 150 === 0) {
          const el = (Date.now() - t0) / 1000, eta = (el / (i + 1)) * (nFrames - i - 1);
          console.log(`frame ${i}/${nFrames}  t=${(from + i / FPS).toFixed(1)}s  ${(el / (i + 1) * 1000).toFixed(0)} ms/f  eta ${(eta / 60).toFixed(1)} min`);
        }
        if (errors.length) throw new Error('page errors during render: ' + errors.join(' | '));
      }
      ff.stdin.end();
      await new Promise((r) => ff.on('close', r));
      if (!opt('segment')) addAudio(silent, out, from, to);
      console.log(`done: ${out}  (${nFrames} frames in ${((Date.now() - t0) / 60000).toFixed(1)} min)`);
    }
  } finally {
    await browser.close();
    srv.close();
  }
}
main().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });
