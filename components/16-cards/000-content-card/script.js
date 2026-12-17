UI.push({
  id: 'content-card',
  title: 'Content card',
  desc: 'A card through its whole life: loading, entering, hover, press, focus, opening its detail, being selected and being dismissed with an undo. Open it, tick it or dismiss it, then pick a state above to try each look.',
  states: ['loading', 'enter', 'hover', 'press', 'focus', 'open', 'selected', 'leave'],
  looks: {
    loading: ['shimmer', 'pulse', 'blocks'],
    enter: ['rise', 'scale', 'fade'],
    hover: ['lift', 'tilt', 'spotlight', 'edge'],
    press: ['sink', 'shrink', 'dim'],
    focus: ['ring', 'glow', 'inset'],
    open: ['grow', 'reveal', 'sheet'],
    selected: ['check', 'tint', 'outline'],
    leave: ['slide', 'shrink', 'fade'],
  },
  html: `<div class="content-card"><article class="k"><div class="im">${ic('plane', 30)}</div><div class="bd"><small class="tg">Trip plan</small><h3><button class="op" type="button" aria-expanded="false">Weekend in Lisbon</button></h3><p class="mt">6 places, 3 days</p></div><div class="dt" aria-hidden="true"><b>3 days, 6 places</b><p>Day 1: Alfama and the castle. Day 2: Belém by tram. Day 3: Sintra by train.</p><small>Press again to close</small></div><button class="sl" type="button" aria-pressed="false" aria-label="Select Weekend in Lisbon">${ic('check', 16)}</button><button class="dm" type="button" aria-label="Dismiss Weekend in Lisbon">${ic('x', 16)}</button><span class="sk" aria-hidden="true"><i></i><i></i><i></i><i></i></span></article><p class="ud"><span>Card dismissed</span><button class="un" type="button">Undo</button></p><span class="sr" role="status"></span></div>`,
  init(r) {
    const w = q(r, '.content-card'),
      k = q(r, '.k'),
      op = q(r, '.op'),
      sl = q(r, '.sl'),
      dm = q(r, '.dm'),
      un = q(r, '.un'),
      dt = q(r, '.dt'),
      sr = q(r, '.sr');
    lookDefaults(k, this.looks);
    const LOAD = 900,
      ENTER = 420,
      LEAVE = 320,
      GONE = 4000,
      TILT = 8;
    let real = 0,
      tm;
    const say = (t) => (sr.textContent = t);
    const L0 = life(k, {
      settle: { enter: ENTER },
      onState: (s) => {
        const o = s == 'open';
        op.setAttribute('aria-expanded', o);
        dt.setAttribute('aria-hidden', !o);
        if (s != 'hover') (k.style.removeProperty('--rx'), k.style.removeProperty('--ry'));
        if (real) return;
        // A forced state shows the card as it would be; the undo row only follows a real dismiss
        w.removeAttribute('data-gone');
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const arrive = () => {
      L.set('loading');
      clearTimeout(tm);
      tm = later(RM ? 0 : LOAD, () => L.set('enter'));
    };
    op.addEventListener('click', () => {
      const o = k.dataset.state != 'open';
      L.set(o ? 'open' : null);
      say(o ? 'Details shown' : 'Details hidden');
    });
    sl.addEventListener('click', () => {
      const on = sl.getAttribute('aria-pressed') != 'true';
      sl.setAttribute('aria-pressed', on);
      k.toggleAttribute('data-on', on);
      say(on ? 'Selected' : 'Not selected');
    });
    dm.addEventListener('click', () => {
      L.set('leave');
      say('Card dismissed');
      clearTimeout(tm);
      tm = later(RM ? 0 : LEAVE, () => {
        w.dataset.gone = '';
        un.focus({ preventScroll: true });
        tm = later(GONE, back);
      });
    });
    const back = () => {
      w.removeAttribute('data-gone');
      say('Card restored');
      arrive();
      op.focus({ preventScroll: true });
    };
    un.addEventListener('click', () => (clearTimeout(tm), back()));
    // The small buttons are their own targets, so pressing them doesn't press the card
    [sl, dm].forEach((b) => b.addEventListener('pointerdown', (e) => e.stopPropagation()));
    k.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && k.dataset.state == 'open')
        (L.set(null), say('Details hidden'), op.focus({ preventScroll: true }));
    });
    k.addEventListener('pointermove', (e) => {
      if (e.pointerType != 'mouse') return;
      const o = k.getBoundingClientRect(),
        x = (e.clientX - o.left) / o.width,
        y = (e.clientY - o.top) / o.height;
      k.style.setProperty('--mx', x * 100 + '%');
      k.style.setProperty('--my', y * 100 + '%');
      if (RM || k.dataset.hover != 'tilt' || k.dataset.state != 'hover') return;
      k.style.setProperty('--ry', (x - 0.5) * TILT + 'deg');
      k.style.setProperty('--rx', -(y - 0.5) * TILT + 'deg');
    });
    arrive();
  },
});
