// Real-browser layout audit of the built site (needs Playwright and Chromium).
//   node scripts/browser-audit.mjs
// For every page at every width it:
//   - fails if the page is ever wider than the screen
//   - fails if any design's root box is wider than its stage (it would be cut off)
//   - drives each design (hover, press, focus, type, every declared lifecycle state) and
//     fails if the root box moves or changes width, which is what makes a demo jump
//   - records layout shifts that happen outside a stage
//   - saves a screenshot of the top of the page and of the whole page
// Settings come from the environment, with the defaults below.
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const env = (k, d) => process.env[k] ?? d;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, env('AUDIT_OUT', 'audit-out'));
const WIDTHS = env('AUDIT_WIDTHS', '1280x900,390x844')
  .split(',')
  .map((s) => s.split('x').map(Number));
const TOL = Number(env('AUDIT_TOLERANCE_PX', '1'));
const SETTLE = Number(env('AUDIT_SETTLE_MS', '450'));
const STRICT = env('AUDIT_STRICT', '0') === '1';
const ONLY = env('AUDIT_PAGES', ''); // comma list of page paths, empty means all
const SHOTS = env('AUDIT_SCREENSHOTS', '1') === '1';
const JOBS = Number(env('AUDIT_JOBS', '4'));

const { chromium } = await import(env('PLAYWRIGHT_MODULE', 'playwright'));

// A tiny static server so pages load over http, as on GitHub Pages.
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
};
const server = createServer((req, res) => {
  let p = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  let f = join(root, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(root) || !existsSync(f)) return res.writeHead(404).end();
  res
    .writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' })
    .end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

let pages = [
  'index.html',
  ...readdirSync(join(root, 'categories'))
    .filter((f) => f.endsWith('.html'))
    .sort()
    .map((f) => 'categories/' + f),
];
if (existsSync(join(root, 'app.html'))) pages.push('app.html');
if (ONLY) pages = ONLY.split(',');

mkdirSync(join(OUT, 'shots'), { recursive: true });
const browser = await chromium.launch();
const report = { base, widths: WIDTHS, pages: [], problems: [] };
// Each problem also goes to the log, so a CI run shows what failed without the artifact
const problem = (o) => (report.problems.push(o), console.log('PROBLEM ' + JSON.stringify(o)));

const auditPage = async ([w, h], path) => {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => {
    window.__shifts = [];
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        if (e.hadRecentInput) continue;
        const outside = (e.sources || []).filter(
          (s) => s.node && s.node.nodeType === 1 && !s.node.closest('.stage'),
        );
        if (outside.length)
          window.__shifts.push({
            value: e.value,
            nodes: outside.map((s) => s.node.className || s.node.tagName),
          });
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(base + path, { waitUntil: 'load' });
  // Walk down the page so every card starts, then come back up.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += h * 0.8)
    (await page.evaluate((y) => scrollTo(0, y), y), await page.waitForTimeout(60));
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(SETTLE);
  const tag = `${w}-${path.replace(/[/.]/g, '_')}`;
  if (SHOTS) {
    await page.screenshot({ path: join(OUT, 'shots', `${tag}-top.png`) });
    await page.screenshot({
      path: join(OUT, 'shots', `${tag}-full.jpg`),
      fullPage: true,
      type: 'jpeg',
      quality: 60,
    });
  }
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflow > TOL)
    problem({ width: w, page: path, kind: 'page-wider-than-screen', by: overflow });

  const cards = await page.$$('.card');
  const pageInfo = { width: w, page: path, cards: cards.length, shifted: 0, clipped: 0 };
  for (const card of cards) {
    const id = await card.getAttribute('id');
    const measure = () =>
      card.evaluate((c) => {
        const st = c.querySelector('.stage'),
          el = [...st.children].find((e) => !e.matches('.hint, .states, script, style'));
        if (!el) return null;
        const s = st.getBoundingClientRect(),
          r = el.getBoundingClientRect(),
          cs = getComputedStyle(st),
          pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
        // Popovers and calendars are positioned out of the design's own box, so they count
        // too: every visible absolutely placed part that no part of the design clips.
        const clipped = (n) => {
          for (let p = n.parentElement; p; p = p.parentElement) {
            if (getComputedStyle(p).overflow != 'visible') return true;
            if (p == el) return false;
          }
          return false;
        };
        let top = r.top,
          bottom = r.bottom;
        for (const n of el.querySelectorAll('*')) {
          const ns = getComputedStyle(n);
          if (ns.position != 'absolute' && ns.position != 'fixed') continue;
          const nr = n.getBoundingClientRect();
          if (!nr.width || !nr.height) continue;
          if (!n.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
          if (clipped(n)) continue;
          top = Math.min(top, nr.top);
          bottom = Math.max(bottom, nr.bottom);
        }
        return {
          pt: top - s.top,
          pbm: bottom - s.top,
          x: r.left - s.left,
          y: r.top - s.top,
          w: r.width,
          h: r.height,
          room: s.width - pad,
          sh: s.height,
          pb: parseFloat(cs.paddingBottom),
          abs: getComputedStyle(el).position == 'absolute',
          sx: st.scrollLeft,
          sy: st.scrollTop,
        };
      });
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(80);
    const a = await measure();
    if (!a) continue;
    if (a.w > a.room + TOL) {
      pageInfo.clipped++;
      problem({
        width: w,
        page: path,
        card: id,
        kind: 'wider-than-stage',
        w: Math.round(a.w),
        room: Math.round(a.room),
      });
    }
    // The frame clips anything outside it, so a design that grows past its padding in any state
    // is cut off. A design that fills the frame (position: absolute) may use the padding too.
    // A design that needs more room declares frame: 'tall'.
    let top = a.pt,
      bottom = a.pbm,
      upDown = 0;
    const url = page.url();
    const steps = [];
    const box = await card.$('.stage').then((s) => s.boundingBox());
    const target = await card.evaluate((c) => {
      const st = c.querySelector('.stage');
      const t =
        st.querySelector(
          'button, [role=button], [role=switch], input, textarea, [tabindex="0"], [role=option], a',
        ) || st.firstElementChild;
      if (!t) return null;
      const r = t.getBoundingClientRect();
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        input: /INPUT|TEXTAREA/.test(t.tagName) && !/checkbox|radio|range|color|file/.test(t.type),
      };
    });
    if (target && box) {
      steps.push(['hover', () => page.mouse.move(target.x, target.y)]);
      steps.push([
        'press',
        async () => (
          await page.mouse.down(),
          await page.waitForTimeout(120),
          await page.mouse.up()
        ),
      ]);
      if (target.input) steps.push(['type', () => page.keyboard.type('ab12')]);
      steps.push(['tab', () => page.keyboard.press('Tab')]);
      steps.push(['leave', () => page.mouse.move(2, 2)]);
    }
    // Designs on the new model list their states; the card's state chips force each one.
    const states = await card
      .$$eval('.states [data-force]', (b) => b.map((x) => x.dataset.force))
      .catch(() => []);
    for (const s of states)
      steps.push(['state:' + s, () => card.$eval(`.states [data-force="${s}"]`, (b) => b.click())]);
    for (const [name, act] of steps) {
      await act().catch(() => {});
      await page.waitForTimeout(SETTLE);
      if (page.url() !== url) {
        problem({ width: w, page: path, card: id, kind: 'navigated', step: name });
        await page.goto(url);
        break;
      }
      const b = await measure().catch(() => null);
      if (!b) break;
      top = Math.min(top, b.pt);
      bottom = Math.max(bottom, b.pbm);
      const dx = Math.abs(b.x - a.x),
        dw = Math.abs(b.w - a.w);
      // A design that grows downwards, like a menu opening, is centred in its frame, so its
      // top edge rises and the button you just used moves away from the pointer.
      const dy = Math.abs(b.y - a.y);
      if (dy > TOL && !upDown) {
        upDown = 1;
        problem({
          width: w,
          page: path,
          card: id,
          kind: 'design-moved-up',
          step: name,
          dy: Math.round(dy),
        });
      }
      if (dx > TOL || dw > TOL || b.sx || b.sy) {
        pageInfo.shifted++;
        problem({
          width: w,
          page: path,
          card: id,
          kind: 'design-moved',
          step: name,
          dx: Math.round(dx),
          dw: Math.round(dw),
          scrolled: !!(b.sx || b.sy),
        });
        if (SHOTS && pageInfo.shifted <= 6)
          await card
            .screenshot({ path: join(OUT, 'shots', `${tag}-${id}-${name.replace(/\W/g, '')}.png`) })
            .catch(() => {});
        break;
      }
    }
    const edge = a.abs ? 0 : a.pb;
    if (top < edge - TOL || bottom > a.sh - edge + TOL)
      problem({
        width: w,
        page: path,
        card: id,
        kind: 'outside-stage',
        top: Math.round(top),
        bottom: Math.round(bottom),
        stage: Math.round(a.sh),
        pad: Math.round(edge),
      });
    await page.keyboard.press('Escape').catch(() => {});
  }
  const shifts = await page.evaluate(() => window.__shifts);
  const cls = shifts.reduce((t, s) => t + s.value, 0);
  if (cls > 0.01)
    problem({
      width: w,
      page: path,
      kind: 'layout-shift-outside-stage',
      cls: +cls.toFixed(3),
      nodes: [...new Set(shifts.flatMap((s) => s.nodes))].slice(0, 8),
    });
  if (errors.length)
    problem({ width: w, page: path, kind: 'script-errors', errors: errors.slice(0, 5) });
  pageInfo.cls = +cls.toFixed(3);
  report.pages.push(pageInfo);
  console.log(
    `${w}px ${path}: ${pageInfo.cards} cards, ${pageInfo.shifted} moved, ${pageInfo.clipped} too wide, outside shift ${pageInfo.cls}`,
  );
  await ctx.close();
};
const queue = WIDTHS.flatMap((wh) => pages.map((p) => [wh, p]));
await Promise.all(
  Array.from({ length: JOBS }, async () => {
    while (queue.length) await auditPage(...queue.shift());
  }),
);
await browser.close();
server.close();

const byKind = report.problems.reduce((m, p) => ((m[p.kind] = (m[p.kind] || 0) + 1), m), {});
report.summary = byKind;
writeFileSync(join(OUT, 'report.json'), JSON.stringify(report, null, 1));
console.log('Problems by kind:', byKind);
if (STRICT && report.problems.length) process.exit(1);
