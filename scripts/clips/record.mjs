// Records short looping clips of the app for the feature pages.
//
//   node scripts/clips/record.mjs <name> [<name> ...]     names from scenarios.mjs
//   node scripts/clips/record.mjs --list
//
// Each clip goes to public/clips/<name>.mp4 with a poster public/clips/<name>.jpg.
// The browser is the system Chrome (playwright-core, channel "chrome"); the
// frames come from the DevTools screencast and ffmpeg (on PATH) makes the MP4.
// A scenario with `signIn: true` needs scripts/clips/.auth.json: the storage
// state of a signed-in stage session (see docs/content.md). It is git-ignored.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP, scenarios } from './scenarios.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const OUT = path.join(ROOT, 'public', 'clips');
const AUTH = path.join(HERE, '.auth.json');

// A visible pointer: headless Chrome draws none, and a clip needs to show
// where the click goes.
const pointer = () => {
  const add = () => {
    if (document.getElementById('__pointer')) return;
    const p = document.createElement('div');
    p.id = '__pointer';
    p.style.cssText =
      'position:fixed;left:-50px;top:-50px;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;' +
      'background:rgba(201,107,26,.35);border:2px solid #C96B1A;z-index:2147483647;pointer-events:none;' +
      'transition:transform .15s ease, background .15s ease';
    document.documentElement.append(p);
    addEventListener('mousemove', (e) => { p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px'; }, true);
    addEventListener('mousedown', () => { p.style.transform = 'scale(.7)'; p.style.background = 'rgba(201,107,26,.7)'; }, true);
    addEventListener('mouseup', () => { p.style.transform = ''; p.style.background = 'rgba(201,107,26,.35)'; }, true);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', add); else add();
};

async function record(name) {
  const sc = scenarios[name];
  if (!sc) throw new Error(`No scenario "${name}". Use --list.`);
  if (sc.signIn && !fs.existsSync(AUTH)) throw new Error(`"${name}" needs ${AUTH}`);
  const { width, height } = sc.viewport ?? { width: 1200, height: 750 };
  // --lang: the date and time inputs of Chrome follow the browser language.
  // --force-device-scale-factor: without it the screencast frames are 1×.
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--lang=cs-CZ', '--force-device-scale-factor=2'] });
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    locale: 'cs-CZ',
    timezoneId: 'Europe/Prague',
    storageState: sc.signIn ? AUTH : undefined,
  });
  await ctx.addInitScript(() => { try { localStorage.setItem('i18nextLng', 'cs'); } catch (e) {} });
  if (sc.signIn) {
    // The sign-in tokens live in sessionStorage (sign-in.mjs saved them).
    const session = JSON.parse(fs.readFileSync(AUTH, 'utf8')).sessionStorage ?? {};
    await ctx.addInitScript(([origin, items]) => {
      if (location.origin !== origin) return;
      for (const [k, v] of Object.entries(items)) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, v);
    }, [new URL(APP).origin, session]);
    // The e-mail of the test account is not for the website.
    await ctx.addInitScript(() => {
      const strip = () => {
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          if (/\S+@\S+\.\w+/.test(n.nodeValue)) n.nodeValue = '';
        }
      };
      addEventListener('DOMContentLoaded', () => {
        strip();
        new MutationObserver(strip).observe(document.body, { childList: true, subtree: true, characterData: true });
      });
    });
  }
  await ctx.addInitScript(pointer);
  const page = await ctx.newPage();
  if (sc.setup) await sc.setup(page);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `clip-${name}-`));
  const frames = [];
  const cdp = await ctx.newCDPSession(page);
  cdp.on('Page.screencastFrame', async (f) => {
    const file = path.join(dir, `${String(frames.length).padStart(5, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp });
    await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: width * 2, maxHeight: height * 2 });
  const started = Date.now() / 1000;
  // The camera of an edited clip (edit.py): where to zoom, when to go wide,
  // where to fast forward. Times use the screencast clock (seconds).
  const events = [];
  const now = () => Date.now() / 1000;
  const cam = {
    async focus(target, { zoom, pad = 24 } = {}) {
      const b = Array.isArray(target) ? { x: target[0], y: target[1], width: target[2], height: target[3] } : await target.boundingBox();
      if (b) events.push({ t: now(), type: 'focus', zoom, box: [b.x - pad, b.y - pad, b.width + 2 * pad, b.height + 2 * pad] });
    },
    wide() { events.push({ t: now(), type: 'wide' }); },
    speed(factor) { events.push({ t: now(), type: 'speed', factor }); },
    poster() { events.push({ t: now(), type: 'poster' }); },
  };
  await sc.run(page, cam);
  const ended = Date.now() / 1000;
  await cdp.send('Page.stopScreencast');
  // Undo what the clip changed in the test account (not recorded).
  if (sc.cleanup) await sc.cleanup(page).catch((e) => console.warn(`${name}: cleanup failed: ${e.message}`));
  await browser.close();
  if (frames.length < 2) throw new Error(`"${name}": no frames`);

  if (sc.camera) {
    fs.mkdirSync(OUT, { recursive: true });
    const frameW = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width', '-of', 'csv=p=0', frames[0].file]).toString().trim());
    fs.writeFileSync(path.join(dir, 'edit.json'), JSON.stringify({
      viewport: [width, height], scale: frameW / width, poster: sc.poster ?? 0.6,
      frames: frames.map((f) => [path.basename(f.file), f.t]), end: Math.max(ended, frames.at(-1).t + 0.5), events,
    }));
    execFileSync('python', [path.join(HERE, 'edit.py'), dir, path.join(OUT, `${name}.mp4`), path.join(OUT, `${name}.jpg`)], { stdio: 'inherit' });
    fs.rmSync(dir, { recursive: true, force: true });
    return;
  }

  // ffmpeg concat list: every frame lasts until the next one.
  const end = Math.max(ended, frames.at(-1).t + 0.5);
  const list = frames
    .map((f, i) => `file '${f.file.replaceAll('\\', '/')}'\nduration ${((frames[i + 1]?.t ?? end) - f.t).toFixed(3)}`)
    .join('\n');
  fs.writeFileSync(path.join(dir, 'list.txt'), `${list}\nfile '${frames.at(-1).file.replaceAll('\\', '/')}'\n`);
  fs.mkdirSync(OUT, { recursive: true });
  // crop: { x, y, w, h } in CSS pixels — only the part where the action is,
  // so the clip is readable at the size a page shows it (about 700 px wide).
  // The screencast frames are not always 2×: measure them.
  const frameW = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width', '-of', 'csv=p=0', frames[0].file]).toString().trim());
  const k = frameW / width;
  const c = sc.crop ?? { x: 0, y: 0, w: width, h: height };
  const even = (v) => 2 * Math.round((v * k) / 2);
  const crop = `crop=${even(c.w)}:${even(c.h)}:${even(c.x)}:${even(c.y)}`;
  const outW = sc.outWidth ?? Math.min(1600, even(c.w));
  const speed = sc.speed ?? 1;
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'),
    // The frames are full-range JPEG; a clip is BT.709, limited range, and
    // says so, or browsers show it washed out.
    '-vf', `${crop},setpts=PTS/${speed},fps=30,scale=${outW}:-2:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(sc.crf ?? 21), '-movflags', '+faststart', '-an',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    path.join(OUT, `${name}.mp4`),
  ]);
  const posterFrame = frames[Math.min(frames.length - 1, Math.round((frames.length - 1) * (sc.poster ?? 1)))].file;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', posterFrame, '-vf', `${crop},scale=${outW}:-2`, '-q:v', '4', path.join(OUT, `${name}.jpg`)]);
  fs.rmSync(dir, { recursive: true, force: true });
  const kb = Math.round(fs.statSync(path.join(OUT, `${name}.mp4`)).size / 1024);
  console.log(`${name}: ${frames.length} frames, ${(end - started).toFixed(1)} s, ${kb} kB`);
}

const args = process.argv.slice(2);
if (args[0] === '--list' || !args.length) {
  for (const [n, s] of Object.entries(scenarios)) console.log(`${n}${s.signIn ? '  (sign-in)' : ''}  ${s.about ?? ''}`);
} else {
  for (const n of args) await record(n);
}
