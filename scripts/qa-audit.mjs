// UI motion and layout QA gate (needs Playwright + Chromium).  npm run qa
// For all pages (home, app, every category) at desktop and mobile widths it fails on:
//   - any JS or network error over http, and over file:// (the offline promise in the README)
//   - horizontal page overflow
//   - a card or pane that changes height, or a trigger/design that moves, when clicked
//   - visible text or a control that is cut off part-way by its frame or a clipping parent
//   - an open popover that covers a sibling step on the home page and app
// Intentional motion (reordering, expanding) is listed in scripts/qa-allowlist.json.
// Env: QA_PAGES (comma list), QA_WIDTHS (1440x900,390x844), QA_JOBS (4), QA_STRICT (1), QA_OUT.
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const env = (k, d) => process.env[k] ?? d;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, env('QA_OUT', 'qa-failures'));
const WIDTHS = env('QA_WIDTHS', '1440x900,390x844')
  .split(',')
  .map((s) => s.split('x').map(Number));
const JOBS = Number(env('QA_JOBS', '4'));
const STRICT = env('QA_STRICT', '1') === '1';
const SETTLE = Number(env('QA_SETTLE_MS', '550'));
const allow = existsSync(join(root, 'scripts/qa-allowlist.json'))
  ? JSON.parse(readFileSync(join(root, 'scripts/qa-allowlist.json'), 'utf8'))
  : {};
const allowed = (kind, folder) => (allow[kind] || {})[folder];

const pw = await import(env('PLAYWRIGHT_MODULE', 'playwright'));
const chromium = pw.chromium || pw.default.chromium;
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};
const server = createServer((req, res) => {
  const p = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  let f = join(root, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(root) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

let pages = [
  'index.html',
  'app.html',
  ...readdirSync(join(root, 'categories'))
    .filter((f) => f.endsWith('.html'))
    .sort()
    .map((f) => 'categories/' + f),
];
if (env('QA_PAGES', '')) pages = env('QA_PAGES', '').split(',');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const problems = [];
const problem = (o) => (problems.push(o), console.log('PROBLEM ' + JSON.stringify(o)));
const shot = async (el, name) =>
  el.screenshot({ path: join(OUT, name.replace(/[^\w.-]+/g, '_') + '.png') }).catch(() => {});

// ---- in-page helpers, injected once per page
const helpers = () => {
  const rect = (e) => {
    const r = e.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, r: r.right, b: r.bottom };
  };
  const visible = (e) =>
    e.checkVisibility({
      opacityProperty: true,
      visibilityProperty: true,
      contentVisibilityAuto: true,
    });
  // Leaf text or control that a clipping ancestor cuts through (not wholly hidden, not scrollable)
  const cutOff = (frame) => {
    const out = [];
    const fr = frame.getBoundingClientRect();
    const own = (e) =>
      e.matches('button, a, input, textarea, [role=button], [role=switch]') ||
      [...e.childNodes].some((n) => n.nodeType == 3 && n.textContent.trim());
    for (const e of frame.querySelectorAll('*')) {
      if (!own(e) || !visible(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      // the visible window = frame intersected with every clipping ancestor
      let L = fr.left,
        T = fr.top,
        R = fr.right,
        B = fr.bottom,
        scroll = false;
      for (let p = e.parentElement; p && p !== frame; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (
          cs.overflowX == 'auto' ||
          cs.overflowX == 'scroll' ||
          cs.overflowY == 'auto' ||
          cs.overflowY == 'scroll'
        ) {
          scroll = true;
          break;
        }
        if (
          cs.overflowX != 'visible' ||
          cs.overflowY != 'visible' ||
          cs.contain.includes('paint')
        ) {
          const pr = p.getBoundingClientRect();
          L = Math.max(L, pr.left);
          T = Math.max(T, pr.top);
          R = Math.min(R, pr.right);
          B = Math.min(B, pr.bottom);
        }
      }
      if (scroll) continue;
      const iw = Math.max(0, Math.min(r.right, R) - Math.max(r.left, L));
      const ih = Math.max(0, Math.min(r.bottom, B) - Math.max(r.top, T));
      const seen = iw * ih,
        full = r.width * r.height;
      if (seen <= 0) continue; // wholly outside: parked, not cut
      const hidden = Math.max(r.width - iw, r.height - ih);
      if (seen < full - 1 && hidden > 6)
        out.push({
          el: (e.className && String(e.className).split(' ')[0]) || e.tagName,
          text: (e.textContent || '').trim().slice(0, 24),
          hidden: Math.round(hidden),
        });
    }
    return out;
  };
  window.__qa = { rect, visible, cutOff };
};

// Wait out every finite animation and transition, so a state is measured at rest, not mid-move
const settle = async (page) => {
  await page.waitForTimeout(SETTLE);
  // Quiet means no finite animation or transition running for two checks in a row (a design may
  // start its closing move a moment after a click), with a ceiling so a stuck one can't hang us.
  const busy = () =>
    page
      .evaluate(
        () =>
          document
            .getAnimations()
            .filter(
              (a) =>
                a.playState == 'running' && a.effect?.getComputedTiming().iterations !== Infinity,
            ).length,
      )
      .catch(() => 0);
  let quiet = 0;
  for (let i = 0; i < 20 && quiet < 2; i++) {
    quiet = (await busy()) ? 0 : quiet + 1;
    await page.waitForTimeout(120);
  }
};

const frames = (page) => page.$$('.card, .pane[data-part], .app .part[data-part]');

const auditPage = async ([w, h], path, useFile) => {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('js: ' + String(e).slice(0, 160)));
  page.on('console', (m) => m.type() == 'error' && errs.push('console: ' + m.text().slice(0, 160)));
  page.on('requestfailed', (r) =>
    errs.push('request: ' + r.url().split('/').slice(-2).join('/') + ' ' + r.failure()?.errorText),
  );
  const url = useFile ? pathToFileURL(join(root, path)).href : base + path;
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  if (errs.length)
    problem({
      w,
      page: path,
      mode: useFile ? 'file' : 'http',
      kind: 'load-errors',
      errs: [...new Set(errs)].slice(0, 4),
    });
  if (useFile) return ctx.close();
  const over = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (over > 1) problem({ w, page: path, kind: 'page-overflow', by: over });
  await page.evaluate(helpers);

  const list = await frames(page);
  for (const fr of list) {
    const id = await fr.evaluate((c) => c.id || c.dataset.part);
    const folder = await fr.evaluate((c) => {
      const a = c.querySelector('a[href*="components/"]');
      if (a) return a.getAttribute('href').match(/components\/([^/]+\/[^/]+)/)?.[1];
      return c.dataset.part;
    });
    const tag = `${w}-${path}-${id}`;
    await fr.evaluate((c) => c.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(120);
    // stage = card stage, or the pane's slot
    const sel = await fr.evaluate((c) => (c.querySelector('.stage') ? '.stage' : '.slot'));
    const measure = (trigSel) =>
      fr.evaluate(
        (c, [sel, trigSel]) => {
          const { rect } = window.__qa;
          const st = c.querySelector(sel),
            s = rect(st);
          const t = trigSel ? c.querySelector(trigSel) : null;
          const rel = (e) => {
            const r = rect(e);
            return { x: r.x - s.x, y: r.y - s.y, w: r.w, h: r.h };
          };
          // A trigger that only grows (a press, a pop) keeps its centre; one that moves does not
          const mid = (e) => {
            const r = rect(e);
            return { x: r.x + r.w / 2 - s.x, y: r.y + r.h / 2 - s.y };
          };
          const root = [...st.children].find((e) => !e.matches('.hint, .states, script, style'));
          return {
            card: rect(c).h,
            stage: s.h,
            root: root ? rel(root) : null,
            t: t && window.__qa.visible(t) ? mid(t) : null,
          };
        },
        [sel, trigSel],
      );
    // clickable things: controls inside the stage, and the state chips
    const targets = await fr.evaluate((c, sel) => {
      const st = c.querySelector(sel);
      const out = [];
      const mark = (e, kind) => {
        e.setAttribute('data-qa', out.length);
        out.push([out.length, kind]);
      };
      [...st.querySelectorAll('button, [role=button], [role=switch], [role=tab], summary, a[href]')]
        .filter((e) => {
          if (!window.__qa.visible(e) || e.closest('[inert]')) return false;
          const r = e.getBoundingClientRect();
          if (r.width <= 4) return false;
          // only things a person could actually press: the point under the centre is this control
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return !!hit && (e === hit || e.contains(hit));
        })
        .slice(0, 4)
        .forEach((e) => mark(e, 'control'));
      [...c.querySelectorAll('.states [data-force]')].slice(0, 12).forEach((e) => mark(e, 'chip'));
      return out;
    }, sel);
    let cardBad = 0,
      moveBad = 0;
    for (const [n, kind] of targets) {
      const ts = `[data-qa="${n}"]`;
      const a = await measure(kind == 'control' ? ts : null);
      const before = page.url();
      await fr
        .$(ts)
        .then((e) => e?.click({ timeout: 1500, trial: false, force: false }).catch(() => {}));
      await settle(page);
      if (page.url() !== before) {
        await page.goto(url);
        await page.evaluate(helpers);
        break;
      }
      const b = await measure(kind == 'control' ? ts : null);
      const dCard = b.card - a.card,
        dStage = b.stage - a.stage;
      if ((Math.abs(dCard) > 2 || Math.abs(dStage) > 2) && !cardBad && !allowed('height', folder)) {
        cardBad = 1;
        problem({
          w,
          page: path,
          card: id,
          folder,
          kind: 'outer-height-shift',
          trigger: kind,
          dCard: Math.round(dCard),
          dStage: Math.round(dStage),
        });
        await shot(fr, `${tag}-height`);
      }
      const dx = a.t && b.t ? b.t.x - a.t.x : 0,
        dy = a.t && b.t ? b.t.y - a.t.y : 0;
      const rx = a.root && b.root ? b.root.x - a.root.x : 0,
        ry = a.root && b.root ? b.root.y - a.root.y : 0;
      const worst = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(rx), Math.abs(ry));
      if (worst > 3 && !moveBad && !allowed('jump', folder)) {
        moveBad = 1;
        problem({
          w,
          page: path,
          card: id,
          folder,
          kind: 'inner-jump',
          trigger: kind,
          dx: Math.round(dx),
          dy: Math.round(dy),
          rootDx: Math.round(rx),
          rootDy: Math.round(ry),
        });
        await shot(fr, `${tag}-jump`);
      }
      // clipping check on this state
      if (!allowed('clip', folder)) {
        const cut = await fr.evaluate((c, sel) => window.__qa.cutOff(c.querySelector(sel)), sel);
        if (cut.length) {
          problem({
            w,
            page: path,
            card: id,
            folder,
            kind: 'cut-off',
            after: await fr
              .$eval(ts, (e) =>
                (e.textContent || e.getAttribute('aria-label') || e.className).trim().slice(0, 24),
              )
              .catch(() => '?'),
            cut: cut.slice(0, 3),
          });
          await shot(fr, `${tag}-cut`);
          break;
        }
      }
    }
    await page.keyboard.press('Escape').catch(() => {});
  }
  // an open popover must not cover a sibling step (home hero and app)
  if (path == 'index.html' || path == 'app.html') {
    const trig = path == 'index.html' ? '.app .menu .t' : null;
    if (trig) {
      await page.click(trig).catch(() => {});
      await page.waitForTimeout(500);
      const hit = await page.evaluate(() => {
        const ls = document.querySelector('.app .menu .ls');
        if (!ls) return null;
        const r = ls.getBoundingClientRect(),
          mine = ls.closest('.part');
        return [...document.querySelectorAll('.app .part')]
          .filter((p) => p !== mine)
          .map((p) => {
            const q = p.getBoundingClientRect();
            const ow = Math.min(r.right, q.right) - Math.max(r.left, q.left),
              oh = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
            return ow > 4 && oh > 4
              ? { part: p.dataset.part || p.className, w: Math.round(ow), h: Math.round(oh) }
              : null;
          })
          .filter(Boolean);
      });
      if (hit?.length && w > 760) problem({ w, page: path, kind: 'popover-overlap', hit });
    }
  }
  await ctx.close();
};

// The home page's Kitchen speaker, driven the way a person does: each step must leave the card
// saying what they did. (A wrong code stays on show; the switch keeps its words; the room shown
// is the room ticked is the room clicked; dragging the volume selects no text.)
const heroReplay = async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const fail = (what, got) => problem({ page: 'index.html', kind: 'hero-replay', what, got });
  await page.goto(base + 'index.html', { waitUntil: 'load' });
  await page.waitForTimeout(800);
  await page.$eval('.app', (e) => e.scrollIntoView({ block: 'center' }));
  await page.click('.app .code .in').catch(() => {});
  await page.waitForTimeout(300);
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
  await page.keyboard.type('242421', { delay: 60 });
  await page.waitForTimeout(3500);
  const ms = (await page.textContent('.app .code .ms')).trim();
  if (!/didn.t work/.test(ms)) fail('wrong-code message still visible after 3 s', ms);
  const sw = '.app .switch .s';
  for (let i = 0; i < 2; i++) {
    await page.click(sw);
    await page.waitForTimeout(1300);
    const lbl = (await page.textContent('.app .switch .lbl')).trim();
    if (lbl != 'Wake word') fail(`switch label after toggle ${i + 1}`, lbl);
  }
  for (const room of ['Office', 'Living room']) {
    await page.click('.app .menu .t');
    await page.waitForTimeout(400);
    await page.click(`.app .menu .o:has-text("${room}")`);
    await page.waitForTimeout(900);
    const got = await page.evaluate(() => ({
      shown: document.querySelector('.app .menu .v1')?.textContent.trim(),
      ticked: [...document.querySelectorAll('.app .menu .o')]
        .filter((o) => o.getAttribute('aria-checked') == 'true')
        .map((o) => o.textContent.trim()),
    }));
    if (got.shown != room || got.ticked.join() != room) fail(`room after clicking ${room}`, got);
  }
  const w = await (await page.$('.app .slider')).boundingBox();
  await page.mouse.move(w.x + w.width * 0.6, w.y + w.height / 2);
  await page.mouse.down();
  const sel = [];
  for (let i = 0; i <= 12; i++) {
    await page.mouse.move(w.x + w.width * (0.6 + i * 0.05), w.y + w.height / 2 + i * 8);
    sel.push(await page.evaluate(() => getSelection().toString()));
  }
  await page.mouse.up();
  if (sel.some(Boolean)) fail('text selected while dragging the volume', [...new Set(sel)]);
  await ctx.close();
};
await heroReplay();

const queue = [
  ...WIDTHS.flatMap((wh) => pages.map((p) => [wh, p, false])),
  ...pages
    .filter((p) => p == 'index.html' || p == 'app.html' || p.includes('inputs'))
    .map((p) => [WIDTHS[0], p, true]),
];
await Promise.all(
  Array.from({ length: JOBS }, async () => {
    while (queue.length) {
      const [wh, p, f] = queue.shift();
      try {
        await auditPage(wh, p, f);
      } catch (e) {
        problem({ page: p, kind: 'audit-crashed', msg: String(e).slice(0, 200) });
      }
      console.log(`done ${wh[0]} ${p}${f ? ' (file)' : ''}`);
    }
  }),
);
await browser.close();
server.close();
const byKind = problems.reduce((m, p) => ((m[p.kind] = (m[p.kind] || 0) + 1), m), {});
writeFileSync(join(OUT, 'report.json'), JSON.stringify({ byKind, problems }, null, 1));
console.log('Problems by kind:', byKind);
if (STRICT && problems.length) process.exit(1);
