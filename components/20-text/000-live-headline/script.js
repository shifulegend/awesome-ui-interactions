UI.push({
  id: 'live-headline',
  title: 'Live headline',
  desc: 'A status line through its whole life: loading, arriving, updating with new news, hover, copy and expanding its detail. Press Next update to change it, Copy to copy it and More to expand it; then pick a state above to try each look.',
  states: ['loading', 'enter', 'update', 'hover', 'copy', 'expand'],
  looks: {
    loading: ['shimmer', 'pulse', 'dots'],
    enter: ['scramble', 'type', 'rise', 'blur', 'wipe'],
    update: ['roll', 'fade', 'scramble', 'blur'],
    hover: ['underline', 'marker', 'glow'],
    copy: ['tick', 'flash', 'label'],
    expand: ['reveal', 'fade', 'slide'],
  },
  html: `<div class="live-headline"><div class="k"><small class="ey">${ic('plane', 14)}Flight TP 1361, Lisbon</small><h3 class="hw"><span class="old" aria-hidden="true"></span><span class="hl" aria-hidden="true"></span><span class="sr tt"></span><span class="sk" aria-hidden="true"></span></h3><div class="dw"><p class="dt"></p></div><div class="br"><button class="nx" type="button">${ic('refresh', 16)}Next update</button><button class="mo" type="button" aria-expanded="false">More</button><button class="cp" type="button" aria-label="Copy the status">${ic('copy', 16)}${ic('check', 16)}<span>Copied</span></button></div></div><span class="sr" role="status"></span></div>`,
  init(r) {
    const k = q(r, '.k'),
      hl = q(r, '.hl'),
      old = q(r, '.old'),
      dt = q(r, '.dt'),
      mo = q(r, '.mo'),
      NEWS = [
        [
          'On time, boarding at 9:10',
          'Gate 12 opens at 8:50. Bags drop closes 40 minutes before take-off, so aim to be through security by 8:30.',
        ],
        [
          'Delayed 20 minutes, now 9:30',
          'The incoming plane left Porto late. The airline says the new time holds and your connection in Lisbon is still safe.',
        ],
        [
          'Gate changed to 14',
          'Gate 14 is a five minute walk from 12, past the café. Boarding still starts at 9:30.',
        ],
        [
          'Boarding now at gate 14',
          'Rows 20 to 32 board first. Have your passport and the boarding pass in the app ready.',
        ],
      ],
      GLYPHS = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789',
      LOAD = 650,
      SCRAMBLE = 520,
      TYPE = 28,
      UPDATE = 700,
      COPY = 1300,
      EXPAND = 800;
    lookDefaults(k, this.looks);
    let real = 0,
      i = 0,
      run = 0,
      tm;
    // Words as spans, so looks can stagger them with --i
    const words = (t) => {
      hl.textContent = '';
      t.split(' ').forEach((w, n) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.style.setProperty('--i', n);
        s.textContent = (n ? ' ' : '') + w;
        hl.append(s);
      });
    };
    const scramble = (t, id) => {
      const n = t.length,
        t0 = performance.now();
      const f = () => {
        if (id != run) return;
        const p = Math.min(1, (performance.now() - t0) / SCRAMBLE),
          shown = Math.floor(p * n);
        hl.textContent =
          t.slice(0, shown) +
          [...t.slice(shown)]
            .map((c) => (c == ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join('');
        if (p < 1) requestAnimationFrame(f);
        else words(t);
      };
      f();
    };
    const type = (t, id) => {
      let n = 0;
      const f = () => {
        if (id != run) return;
        hl.textContent = t.slice(0, ++n);
        if (n < t.length) later(TYPE, f);
        else words(t);
      };
      f();
    };
    // Show a headline the way the current look for state s asks
    const show = (s) => {
      const [t, d] = NEWS[i % NEWS.length],
        id = ++run,
        look = k.getAttribute('data-' + s);
      old.textContent = hl.textContent;
      // The first sentence shows; the rest waits for More
      const cut = d.indexOf('. ') + 1;
      dt.innerHTML = '<span class="s1"></span><span class="s2"></span>';
      q(dt, '.s1').textContent = d.slice(0, cut);
      q(dt, '.s2').textContent = d.slice(cut + 1);
      q(r, '.tt').textContent = t;
      if (s == 'update') q(r, '[role=status]').textContent = 'Update: ' + t;
      if (RM) return words(t);
      if (look == 'scramble') scramble(t, id);
      else if (look == 'type') type(t, id);
      else words(t);
      replay(k, 'go');
    };
    const L0 = life(k, {
      settle: { update: UPDATE, copy: COPY, expand: EXPAND },
      onState: (s) => {
        if (real) return;
        // A forced state plays its look on the current or the next headline
        if (s == 'enter') show('enter');
        if (s == 'update') (i++, show('update'));
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const arrive = (s) => {
      clearTimeout(tm);
      L.set('loading');
      tm = later(RM ? 0 : LOAD, () => {
        L.set(s);
        show(s);
        if (s == 'enter') tm = later(UPDATE, () => k.dataset.state == 'enter' && L.set(null));
      });
    };
    q(r, '.nx').addEventListener('click', () => (i++, arrive('update')));
    mo.addEventListener('click', () => {
      const o = !k.hasAttribute('data-open');
      k.toggleAttribute('data-open', o);
      mo.setAttribute('aria-expanded', o);
      mo.textContent = o ? 'Less' : 'More';
      if (o) L.set('expand');
      else if (k.dataset.state == 'expand') L.set(null);
    });
    q(r, '.cp').addEventListener('click', () => {
      const t = NEWS[i % NEWS.length][0];
      navigator.clipboard?.writeText(t).catch(() => {});
      L.set('copy');
      q(r, '[role=status]').textContent = 'Copied';
    });
    arrive('enter');
  },
});
