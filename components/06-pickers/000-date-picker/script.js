UI.push({
  id: 'date-picker',
  frame: 'tall',
  title: 'Date picker',
  desc: 'A date field and its calendar through their whole life: hover, focus, opening, changing month, picking a day, trying a day that is taken, and closing. Click the field or press Enter or the down arrow on it; in the calendar the arrow keys move by day and week, Page Up and Page Down by month, and Escape closes it. Then pick a state above to try each look.',
  states: ['hover', 'focus', 'open', 'month', 'pick', 'blocked', 'close'],
  looks: {
    hover: ['tint', 'border', 'lift'],
    focus: ['ring', 'glow', 'fill'],
    open: ['drop', 'scale', 'fade', 'unfold'],
    month: ['slide', 'fade', 'rise'],
    pick: ['pop', 'fill', 'ring'],
    blocked: ['shake', 'strike', 'note'],
    close: ['fade', 'sink', 'quick'],
  },
  html: `<div class="date-picker"><span class="lb" aria-hidden="true">Check-in</span><div class="k"><button class="fd" type="button" aria-haspopup="dialog" aria-expanded="false">${ic('calendar', 18)}<span class="tx">Pick a date</span>${ic('chD', 16, 2.2)}</button><div class="pp" role="dialog" aria-label="Choose a check-in date" inert><header><button class="pv" type="button" aria-label="Previous month">${ic('chL', 16, 2.4)}</button><span class="mo" aria-live="polite"></span><button class="nx" type="button" aria-label="Next month">${ic('chR', 16, 2.4)}</button></header><div class="wd" aria-hidden="true"><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b><b>S</b></div><div class="g"></div><p class="nt" aria-live="polite">Days marked with a line are full</p></div></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      fd = q(r, '.fd'),
      tx = q(r, '.tx'),
      pp = q(r, '.pp'),
      g = q(r, '.g'),
      mo = q(r, '.mo'),
      nt = q(r, '.nt'),
      pv = q(r, '.pv'),
      nx = q(r, '.nx'),
      CELLS = 42,
      AHEAD = 12,
      FULL_EVERY = 5,
      FULL_AT = 3,
      PICK = 360,
      CLOSE = 260,
      MONTH = 420,
      BLOCKED = 900,
      HINT = 'Days marked with a line are full',
      LANG = document.documentElement.lang || 'en',
      fm = new Intl.DateTimeFormat(LANG, { month: 'long', year: 'numeric' }),
      fl = new Intl.DateTimeFormat(LANG, { weekday: 'long', day: 'numeric', month: 'long' }),
      fs = new Intl.DateTimeFormat(LANG, { weekday: 'short', day: 'numeric', month: 'short' });
    lookDefaults(k, this.looks);
    const T = new Date();
    T.setHours(0, 0, 0, 0);
    const first = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
    const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const START = first(T),
      END = new Date(T.getFullYear(), T.getMonth() + AHEAD, 1);
    // A day can't be picked once it has passed, or when it is full
    const why = (d) =>
      d < T
        ? 'has passed'
        : d.getDate() % FULL_EVERY == FULL_AT
          ? 'is full'
          : d >= END
            ? 'is too far ahead'
            : '';
    let real = 0,
      demo = 0,
      shown = false,
      view = START,
      sel = null,
      cur = null,
      tm;
    const same = (a, b) => a && b && +a == +b;
    // Draw a month; dir slides it in from that side
    const draw = (v, s, dir) => {
      const lead = (v.getDay() + 6) % 7;
      let h = '';
      for (let i = 0; i < CELLS; i++) {
        const d = new Date(v.getFullYear(), v.getMonth(), 1 - lead + i);
        if (d.getMonth() != v.getMonth()) {
          h += '<span class="c o"></span>';
          continue;
        }
        const no = why(d);
        h += `<button type="button" class="c${same(d, T) ? ' td' : ''}" data-t="${+d}" aria-pressed="${same(d, s)}" tabindex="-1"${no ? ` aria-disabled="true" data-why="${no}"` : ''} aria-label="${fl.format(d)}${no ? ', ' + (no == 'is full' ? 'full' : 'not available') : ''}">${d.getDate()}</button>`;
      }
      g.innerHTML = h;
      mo.textContent = fm.format(v);
      pv.disabled = +v <= +START;
      nx.disabled = +v >= +first(add(END, -1));
      if (dir) (k.style.setProperty('--dir', dir), replay(k, 'go'));
    };
    const cell = (d) => q(g, `[data-t="${+d}"]`);
    // The day to land on: the picked one, or the first open day of the month
    const landing = (v) => {
      if (sel && same(first(sel), v)) return sel;
      for (let d = v; d.getMonth() == v.getMonth(); d = add(d, 1)) if (!why(d)) return d;
      return v;
    };
    const roam = (d) => {
      cur = d;
      qa(g, '.c[tabindex="0"]').forEach((c) => (c.tabIndex = -1));
      const c = cell(d);
      if (c) ((c.tabIndex = 0), c.focus({ preventScroll: true }));
    };
    const setOpen = (b) => {
      shown = b;
      k.toggleAttribute('data-shown', b);
      fd.setAttribute('aria-expanded', b);
      pp.inert = !b;
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        fd.classList.remove('fx-on');
        // Back to live: the real calendar again
        if (!k.__life.forced) {
          if (demo)
            ((demo = 0),
              (nt.textContent = HINT),
              k.toggleAttribute('data-shown', shown),
              draw(view, sel));
          return;
        }
        demo = 1;
        nt.textContent = HINT;
        const open = !['hover', 'focus', 'close'].includes(s);
        k.toggleAttribute('data-shown', open);
        const v = s == 'month' ? first(add(view, 40)) : view;
        const d = landing(v);
        draw(v, s == 'pick' ? d : sel, s == 'month' ? 1 : 0);
        if (s == 'focus') fd.classList.add('fx-on');
        if (s == 'pick') cell(d)?.classList.add('jp');
        if (s == 'blocked') {
          const b = qa(g, '.c[data-why="is full"]')[1] || q(g, '.c[data-why]');
          b?.setAttribute('data-no', '');
          if (b) nt.textContent = `${fs.format(new Date(+b.dataset.t))} ${b.dataset.why}`;
        }
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const moment = (s, ms, then) => {
      clearTimeout(tm);
      L.set(s);
      tm = later(ms, () => {
        if (k.dataset.state == s) L.set(null);
        then && then();
      });
    };
    const open = () => {
      if (shown) return;
      if (sel) view = first(sel);
      draw(view, sel);
      setOpen(true);
      moment('open', MONTH);
      roam(landing(view));
    };
    const close = (back) => {
      if (!shown) return;
      setOpen(false);
      nt.textContent = HINT;
      moment('close', CLOSE);
      if (back) fd.focus();
    };
    const go = (v, dir, land) => {
      if (v < START || v >= END) return false;
      view = v;
      draw(view, sel, dir);
      moment('month', MONTH);
      roam(land || landing(view));
      return true;
    };
    const pick = (c) => {
      const d = new Date(+c.dataset.t);
      if (c.dataset.why) {
        qa(g, '[data-no]').forEach((x) => x.removeAttribute('data-no'));
        c.setAttribute('data-no', '');
        nt.textContent = `${fs.format(d)} ${c.dataset.why}`;
        roam(d);
        moment('blocked', BLOCKED, () => {
          c.removeAttribute('data-no');
          if (shown) nt.textContent = HINT;
        });
        return;
      }
      sel = d;
      qa(g, '.c[aria-pressed="true"]').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      c.setAttribute('aria-pressed', 'true');
      replay(c, 'jp');
      tx.textContent = fs.format(d);
      replay(tx, 'jp');
      k.toggleAttribute('data-has', true);
      moment('pick', PICK, () => close(true));
    };
    fd.addEventListener('click', () => (shown ? close(true) : open()));
    fd.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowDown') (e.preventDefault(), open());
    });
    pv.addEventListener('click', () => go(first(add(view, -1)), -1));
    nx.addEventListener('click', () => go(first(add(view, 40)), 1));
    g.addEventListener('click', (e) => {
      const c = e.target.closest('button.c');
      if (c) pick(c);
    });
    const STEP = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    g.addEventListener('keydown', (e) => {
      if (!cur) return;
      let d;
      if (STEP[e.key]) d = add(cur, STEP[e.key]);
      else if (e.key == 'PageUp' || e.key == 'PageDown') {
        const n = e.key == 'PageUp' ? -1 : 1;
        d = new Date(cur.getFullYear(), cur.getMonth() + n, cur.getDate());
      } else if (e.key == 'Home') d = add(cur, -((cur.getDay() + 6) % 7));
      else if (e.key == 'End') d = add(cur, 6 - ((cur.getDay() + 6) % 7));
      else return;
      e.preventDefault();
      if (d < START || d >= END) return;
      if (same(first(d), view)) return roam(d);
      go(first(d), d > cur ? 1 : -1, d);
    });
    k.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && shown) (e.stopPropagation(), close(true));
    });
    // A press anywhere else puts the calendar away
    document.addEventListener('pointerdown', (e) => {
      if (shown && !k.contains(e.target)) close(false);
    });
    draw(view, sel);
  },
});
