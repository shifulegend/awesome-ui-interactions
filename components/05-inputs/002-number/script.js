UI.push({
  id: 'number',
  title: 'Number stepper',
  desc: 'A number field through its whole life: hover, focus, stepping, holding a button to run, hitting its limits, a typed value it can’t take, and saving a typed value. Use the buttons, hold one down, type and press Enter, or use the arrow keys; then pick a state above to try each look.',
  states: ['hover', 'focus', 'step', 'hold', 'limit', 'invalid', 'commit'],
  looks: {
    hover: ['tint', 'buttons', 'lift'],
    focus: ['ring', 'glow', 'line'],
    step: ['roll', 'bump', 'slide', 'flash'],
    hold: ['bar', 'pulse', 'glow'],
    limit: ['bounce', 'shake', 'dim'],
    invalid: ['red', 'note', 'shake'],
    commit: ['tick', 'flash', 'settle'],
  },
  html: `<div class="number"><span class="lb" aria-hidden="true">Guests</span><div class="k"><button class="dn" type="button" aria-label="One fewer guest" tabindex="-1">${ic('minus', 18, 2.2)}</button><span class="vw"><input class="in" type="text" inputmode="numeric" role="spinbutton" aria-label="Guests" autocomplete="off" value="2"><span class="gh" aria-hidden="true"></span><span class="ok" aria-hidden="true">${ic('check', 14, 2.6)}</span></span><button class="up" type="button" aria-label="One more guest" tabindex="-1">${ic('plus', 18, 2.2)}</button><i class="hb" aria-hidden="true"></i></div><p class="nt"><span class="hn">1 to 8 guests, 2 to a room</span><span class="er">Enter a whole number from 1 to 8</span></p><p class="sm" aria-live="polite"></p></div>`,
  init(r) {
    const k = q(r, '.k'),
      inp = q(r, '.in'),
      gh = q(r, '.gh'),
      sm = q(r, '.sm'),
      er = q(r, '.er'),
      MIN = 1,
      MAX = 8,
      PER_ROOM = 2,
      DELAY = 420,
      FIRST = 170,
      FAST = 60,
      SPEEDUP = 0.82,
      MOMENT = 520,
      LIMIT = 620,
      COMMIT = 900,
      DEMO = { step: 3, hold: 6, limit: MAX, commit: 4 };
    lookDefaults(k, this.looks);
    // The error line describes the field while it shows
    er.id = 'number-er-' + Math.random().toString(36).slice(2, 8);
    let real = 0,
      demo = 0,
      v = 2,
      tm,
      rep;
    const plural = (n, w) => `${n} ${w}${n == 1 ? '' : 's'}`;
    const sum = (n) => plural(n, 'guest') + ', ' + plural(Math.ceil(n / PER_ROOM), 'room');
    const bounds = (n) => {
      k.toggleAttribute('data-top', n >= MAX);
      k.toggleAttribute('data-bottom', n <= MIN);
    };
    // Show n, rolling the old number out in the direction of travel
    const show = (n, dir = 1) => {
      gh.textContent = inp.value;
      inp.value = n;
      inp.setAttribute('aria-valuenow', n);
      k.style.setProperty('--dir', dir < 0 ? -1 : 1);
      k.dataset.way = dir < 0 ? 'down' : 'up';
      sm.textContent = sum(n);
      bounds(n);
      replay(k, 'go');
    };
    const valid = (b) => {
      if (b) (inp.removeAttribute('aria-invalid'), inp.removeAttribute('aria-describedby'));
      else (inp.setAttribute('aria-invalid', 'true'), inp.setAttribute('aria-describedby', er.id));
    };
    const L0 = life(k, {
      settle: {},
      onState: (s) => {
        if (real) return;
        // Back to live: the field shows the real value again
        if (!k.__life.forced) {
          if (demo) ((demo = 0), valid(true), show(v));
          return;
        }
        demo = 1;
        valid(s != 'invalid');
        if (s == 'invalid') inp.value = '12';
        else if (DEMO[s]) show(DEMO[s]);
        else inp.value = v;
        if (s == 'limit') sm.textContent = plural(MAX, 'guest') + ' is the most';
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const moment = (s, ms) => {
      clearTimeout(tm);
      L.set(s);
      tm = later(ms, () => {
        if (k.dataset.state == s) L.set(null);
        // The limit note gives way to the summary again
        if (s == 'limit') sm.textContent = sum(v);
      });
    };
    // One step of d; false when it runs into a limit
    const step = (d, held) => {
      const n = v + d;
      if (n < MIN || n > MAX) {
        k.style.setProperty('--dir', d < 0 ? -1 : 1);
        k.dataset.way = d < 0 ? 'down' : 'up';
        moment('limit', LIMIT);
        sm.textContent =
          d > 0 ? plural(MAX, 'guest') + ' is the most' : `At least ${plural(MIN, 'guest')}`;
        return false;
      }
      v = n;
      show(v, d);
      if (!held) moment('step', MOMENT);
      return true;
    };
    // A half-typed value gives way to the button or key
    const drop = () => {
      if (inp.value != String(v)) ((inp.value = v), valid(true));
      if (k.dataset.state == 'invalid') L.set(null);
    };
    const stop = () => {
      clearTimeout(rep);
      if (k.dataset.state == 'hold') L.set(null);
    };
    [
      [q(r, '.up'), 1],
      [q(r, '.dn'), -1],
    ].forEach(([b, d]) => {
      b.addEventListener('pointerdown', (e) => {
        if (e.button > 0) return;
        e.preventDefault();
        drop();
        if (!step(d)) return;
        // Held down, it starts to run after a pause, then speeds up
        let gap = FIRST;
        const run = () => {
          L.set('hold');
          if (!step(d, true)) return stop();
          gap = Math.max(FAST, gap * SPEEDUP);
          rep = later(gap, run);
        };
        rep = later(DELAY, run);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => b.addEventListener(t, stop));
      // Assistive tech can still press the buttons
      b.addEventListener('click', (e) => e.detail == 0 && (drop(), step(d)));
    });
    const commit = () => {
      const t = inp.value.trim();
      if (!/^\d+$/.test(t) || +t < MIN || +t > MAX) {
        valid(false);
        L.set('invalid');
        return false;
      }
      valid(true);
      if (+t == v) {
        inp.value = v;
        if (k.dataset.state == 'invalid') L.set(null);
        return true;
      }
      const d = +t - v;
      v = +t;
      show(v, d);
      moment('commit', COMMIT);
      return true;
    };
    const KEYS = { ArrowUp: 1, ArrowDown: -1, PageUp: 3, PageDown: -3 };
    inp.addEventListener('keydown', (e) => {
      if (e.key == 'Enter') return (e.preventDefault(), commit());
      let n;
      if (KEYS[e.key]) n = v + KEYS[e.key];
      else if (e.key == 'Home') n = MIN;
      else if (e.key == 'End') n = MAX;
      else return;
      e.preventDefault();
      drop();
      // Past an end, the field bumps against it
      if (n == v || n < MIN || n > MAX) {
        const c = clamp(n, MIN, MAX);
        if (c == v) return step(n > v ? 1 : -1);
        n = c;
      }
      step(n - v);
    });
    inp.addEventListener('input', () => {
      if (k.dataset.state == 'invalid') (valid(true), L.set(null));
    });
    // Leaving a value it can’t take puts the last good one back
    inp.addEventListener('blur', () => {
      if (commit()) return;
      later(COMMIT, () => {
        if (k.dataset.state != 'invalid' || document.activeElement == inp) return;
        inp.value = v;
        valid(true);
        L.set(null);
      });
    });
    inp.setAttribute('aria-valuemin', MIN);
    inp.setAttribute('aria-valuemax', MAX);
    inp.setAttribute('aria-valuenow', v);
    sm.textContent = sum(v);
    bounds(v);
  },
});
