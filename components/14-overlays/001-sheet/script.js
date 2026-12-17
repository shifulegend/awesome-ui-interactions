UI.push({
  id: 'sheet',
  frame: 'tall',
  title: 'Bottom sheet',
  desc: 'A bottom sheet through its whole life: opening, resting over the page, being dragged, snapping back, expanding to full height, flicked away, and closing. Drag it by its top, tap the handle, tap outside or press Escape; then pick a state above to try each look.',
  states: ['open', 'rest', 'drag', 'snap', 'expand', 'flick', 'close'],
  looks: {
    open: ['slide', 'spring', 'fade', 'rise'],
    rest: ['dim', 'blur', 'tint'],
    drag: ['follow', 'resist', 'lift'],
    snap: ['spring', 'ease', 'bounce'],
    expand: ['grow', 'slide', 'round'],
    flick: ['fly', 'fade', 'shrink'],
    close: ['slide', 'fade', 'sink'],
  },
  html: `<div class="sheet"><div class="k" data-at="closed"><div class="pg"><b>Weekend in Lisbon</b><p>3 days, 6 places, 2 people</p><button class="op" type="button" aria-haspopup="dialog" aria-expanded="false">${ic('share', 16)}Share trip</button></div><div class="sc" aria-hidden="true"></div><div class="sh" role="dialog" aria-modal="true" aria-label="Share trip"><div class="gr"><button class="hd" type="button" aria-label="Expand"><i></i></button><b>Share trip</b><button class="x" type="button" aria-label="Close">${ic('x', 18)}</button></div><ul>${[
    ['link', 'Copy link', 'Anyone with it can view'],
    ['chat', 'Send in a message', 'To Maya or Sam'],
    ['mail', 'Email the plan', 'With the full itinerary'],
    ['download', 'Save as PDF', 'For offline use'],
    ['calendar', 'Add to calendar', 'Friday to Sunday'],
  ]
    .map(
      ([i, t, s]) =>
        `<li><button type="button">${ic(i, 18)}<span><b>${t}</b><small>${s}</small></span></button></li>`,
    )
    .join('')}</ul></div></div><span class="sr" role="status"></span></div>`,
  init(r) {
    const k = q(r, '.k'),
      sh = q(r, '.sh'),
      op = q(r, '.op'),
      hd = q(r, '.hd'),
      sr = q(r, '.sr'),
      // Where the sheet rests, as a share of its own height pushed down
      AT = { full: 0, mid: 0.22, half: 0.42, closed: 1.06 },
      MOVE = 420,
      OUT = 340,
      FLICK = 0.9,
      CLOSE_PAST = 0.72,
      RESIST = 0.3;
    lookDefaults(k, this.looks);
    let real = 0,
      at = 'closed',
      tm;
    const say = (t) => (sr.textContent = t);
    const y = (v) => k.style.setProperty('--y', v * 100 + '%');
    // The half position shows the header and a whole number of rows, never a row cut through
    const fit = () => {
      const rows = qa(sh, 'li');
      if (!sh.offsetHeight || rows.length < 4) return;
      const showing = (n) => {
        const last = rows[n - 1];
        return Math.min(
          0.6,
          Math.max(0.05, 1 - (last.offsetTop + last.offsetHeight - 1) / sh.offsetHeight),
        );
      };
      AT.half = showing(3);
      AT.mid = showing(4); // a pose partway up, still on a row edge
    };
    const place = (a) => {
      if (a == 'half') fit();
      at = a;
      k.dataset.at = a;
      y(AT[a]);
      op.setAttribute('aria-expanded', a != 'closed');
      hd.setAttribute('aria-label', a == 'full' ? 'Collapse' : 'Expand');
      k.inert = false;
      sh.inert = a == 'closed';
    };
    // Move from a to b with the transition the current state asks for
    const glide = (a, b) => {
      k.classList.add('nt');
      y(a);
      requestAnimationFrame(() => requestAnimationFrame(() => (k.classList.remove('nt'), y(b))));
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        if (!k.__life.forced) return place(at);
        // A forced state plays its move on a sheet that is open
        k.dataset.at = s == 'expand' ? 'full' : s == 'flick' || s == 'close' ? 'closed' : 'half';
        sh.inert = false;
        if (s == 'open') glide(AT.closed, AT.half);
        else if (s == 'snap') glide(AT.mid, AT.half);
        else if (s == 'expand') glide(AT.half, AT.full);
        else if (s == 'flick' || s == 'close') glide(AT.half, AT.closed);
        else y(s == 'drag' ? AT.mid : AT.half);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const moment = (s, ms, then) => {
      clearTimeout(tm);
      L.set(s);
      tm = later(RM ? 0 : ms, then);
    };
    const rest = () => L.set('rest');
    const open = () => {
      place('half');
      moment('open', MOVE, rest);
      q(sh, 'li button').focus({ preventScroll: true });
      say('Share trip, open');
    };
    const close = (how = 'close') => {
      place('closed');
      moment(how, OUT, () => (L.set(null), op.focus({ preventScroll: true })));
      say('Closed');
    };
    const go = (a) => {
      const was = at;
      place(a);
      moment(a == 'full' && was != 'full' ? 'expand' : 'snap', MOVE, rest);
    };
    op.addEventListener('click', open);
    q(r, '.x').addEventListener('click', () => close());
    q(r, '.sc').addEventListener('click', () => close());
    // A pointer tap on the handle is read by the drag below (it holds the pointer, so no click
    // reaches the handle); the keyboard's click (detail 0) comes here.
    hd.addEventListener('click', (e) => e.detail || go(at == 'full' ? 'half' : 'full'));
    k.addEventListener('keydown', (e) => e.key == 'Escape' && at != 'closed' && close());
    qa(sh, 'li button').forEach((b) =>
      b.addEventListener('click', () => (say(q(b, 'b').textContent + ': done'), close())),
    );
    // Dragging by the top of the sheet
    let y0, t0, base, h, last, lt, onHd;
    drag(q(r, '.gr'), {
      down: (e) => {
        if (at == 'closed' || e.target.closest('.x')) return false;
        onHd = !!e.target.closest('.hd');
        y0 = last = e.clientY;
        t0 = lt = performance.now();
        base = AT[at];
        h = sh.offsetHeight || 1;
        clearTimeout(tm);
        L.set('drag');
      },
      move: (e) => {
        let v = base + (e.clientY - y0) / h;
        // Above full height it pulls back, more so with the resist look
        if (v < 0) v *= k.dataset.drag == 'resist' ? RESIST : 0.6;
        y(v);
        k.dataset.v = v;
        if (performance.now() - lt > 50) ((last = e.clientY), (lt = performance.now()));
      },
      up: (e) => {
        const v = parseFloat(k.dataset.v ?? base),
          speed = (e.clientY - last) / Math.max(1, performance.now() - lt);
        delete k.dataset.v;
        if (speed > FLICK && e.clientY - y0 > 10) return close('flick');
        if (v > CLOSE_PAST) return close();
        if (Math.abs(e.clientY - y0) < 4 && performance.now() - t0 < 300)
          return onHd ? go(base ? 'full' : 'half') : rest();
        go(v < AT.half / 2 ? 'full' : 'half');
      },
    });
    fit();
    place('closed');
  },
});
