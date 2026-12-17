/* Home page. The build writes in SEARCH ([number, title, description, category index] for every
   component), CATS (category names and file names) and, through UI, the pieces this page shows
   live: the ones the checkout names with data-part and the first of each category for the tiles. */
const qi = document.getElementById('q'),
  res = document.getElementById('results'),
  hits = document.getElementById('hits'),
  cnt = document.getElementById('count'),
  cats = document.getElementById('cats');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const KEYS = SEARCH.map(([n, t, d, c]) => [n, t, d, CATS[c].name].join(' ').toLowerCase());
const MAX = 60;

// ---------- search ----------
const run = () => {
  const ws = qi.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  res.hidden = !ws.length;
  cats.hidden = !!ws.length;
  document.body.classList.toggle('searching', !!ws.length);
  if (!ws.length) return;
  const found = SEARCH.filter((x, i) =>
    ws.every((w) => (/^\d+$/.test(w) ? String(x[0]) == w : KEYS[i].includes(w))),
  );
  cnt.textContent = found.length
    ? `${found.length} match${found.length == 1 ? '' : 'es'}${found.length > MAX ? `, showing the first ${MAX}` : ''}`
    : 'Nothing matches. Try a shorter word, like “menu” or “drag”.';
  hits.innerHTML = found
    .slice(0, MAX)
    .map(([n, t, d, c]) => {
      const k = CATS[c];
      return `<li><a href="categories/${k.key}.html#i${n}"><span class="num">${n}</span><span><b>${esc(t)}</b><small>${esc(k.name)}. ${esc(d)}</small></span></a></li>`;
    })
    .join('');
};
qi.addEventListener('input', run);
run();

// ---------- live pieces ----------
const PART = Object.fromEntries(UI.map((x) => [x.key, x]));
// The checkout reuses pieces under its own words; each change runs before (pre) or after
// (post) the piece starts.
const TWEAK = {
  '01-buttons/000-button': {
    pre(el, t = 'Finish setup') {
      q(el, '.tx').textContent = q(el, '.rl').textContent = t;
      q(el, '.lt').innerHTML = [...t].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('');
      q(el, '.ok').lastChild.textContent = ' All set';
    },
  },
  '02-toggles/000-switch': {
    post(el) {
      q(el, '.lbl').textContent = 'Wake word';
      q(el, '.s').setAttribute('aria-label', 'Wake word');
    },
  },
  '07-menus/000-menu': {
    pre(el) {
      const S = ['Kitchen', 'Living room', 'Bedroom', 'Office'];
      qa(el, '.o span').forEach((s, i) => (s.textContent = S[i]));
      qa(el, '.tl span').forEach((s) => (s.textContent = S[0]));
    },
  },
};
const mount = (x, el, { sfx, tweak } = {}) => {
  el.innerHTML = x.html;
  // A piece shown twice on the page gets its own ids the second time
  if (sfx)
    qa(el, '[id]').forEach((n) => {
      const o = n.id;
      n.id = o + sfx;
      qa(el, `[for="${o}"]`).forEach((l) => (l.htmlFor = n.id));
    });
  const tw = (tweak && TWEAK[x.key]) || {};
  tw.pre && tw.pre(el);
  try {
    x.init && x.init(el);
  } catch (e) {
    console.error(`${x.title} failed to start`, e);
  }
  tw.post && tw.post(el);
};
qa(document, '.app [data-part]').forEach((p) => {
  const x = PART[p.dataset.part];
  if (x) mount(x, q(p, '.slot'), { tweak: true });
});

// Once, after the opening, the code entry types its own code so a visitor sees what the panel
// is for: the digits land, it checks, they fold into a tick, and the field clears for them.
// Any touch, click or key in the panel first stops it for good.
(() => {
  const app = q(document, '.app'),
    inp = app && q(app, '.code .in');
  if (!inp || RM) return;
  let stop = 0;
  const halt = () => {
    if (stop) return;
    stop = 1;
    if (inp.value.length < 6) {
      inp.value = '';
      inp.dispatchEvent(new Event('input'));
    }
  };
  ['pointerdown', 'keydown', 'focusin'].forEach((t) => app.addEventListener(t, halt, true));
  const code = '246810';
  const typeAt = (i) => {
    if (stop || i > code.length) return;
    inp.value = code.slice(0, i);
    inp.dispatchEvent(new Event('input'));
    later(i ? 150 : 0, () => typeAt(i + 1));
  };
  later(1600, () => typeAt(1));
})();

// ---------- tiles: each plays its category's first piece when it scrolls in ----------
// A piece with a lifecycle walks through these of its states; any other gets a tap.
const TOUR = [
  'hover',
  'focus',
  'press',
  'open',
  'item',
  'select',
  'switch',
  'drag',
  'release',
  'on',
  'loading',
  'success',
];
const STEP = 700,
  HOLD = 1200;
const tap = (b) => {
  const P = window.PointerEvent || MouseEvent;
  for (const t of [
    'pointerover',
    'pointerenter',
    'mouseenter',
    'pointerdown',
    'mousedown',
    'pointerup',
    'mouseup',
    'click',
  ])
    b.dispatchEvent(
      new (t.startsWith('pointer') ? P : MouseEvent)(t, {
        bubbles: !t.endsWith('enter'),
        cancelable: true,
        pointerType: 'mouse',
        button: 0,
      }),
    );
};
const play = (tile) => {
  if (RM || tile.playing || !tile.started) return;
  const x = PART[tile.dataset.tile],
    fr = q(tile, '.fr'),
    el = q(fr, '[data-life]');
  tile.playing = 1;
  if (el && x.states) {
    const steps = x.states.filter((s) => TOUR.includes(s));
    let i = 0;
    const next = () => {
      if (i < steps.length) {
        el.__life.force(steps[i++]);
        later(STEP, next);
      } else
        later(HOLD, () => {
          el.__life.force(null);
          tile.playing = 0;
        });
    };
    next();
  } else {
    const b = q(fr, 'button, [role="button"], [role="switch"], [role="checkbox"], [tabindex="0"]');
    if (b) tap(b);
    later(STEP * 4, () => (tile.playing = 0));
  }
};
const tiles = qa(document, '.tile');
// Start a tile's piece a little before it comes into view, and play it once it is half in view
const start = (t) => {
  if (t.started) return;
  t.started = 1;
  mount(PART[t.dataset.tile], q(t, '.fr'), { sfx: '-tile' });
};
const near = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && start(e.target)),
  { rootMargin: '300px' },
);
const seen = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      start(e.target);
      later(250, () => play(e.target));
    }),
  { threshold: 0.5 },
);
tiles.forEach((t) => {
  near.observe(t);
  seen.observe(t);
  t.addEventListener('pointerenter', (e) => e.pointerType == 'mouse' && play(t));
});
