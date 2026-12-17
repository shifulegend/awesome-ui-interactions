UI.push({
  id: 'toast',
  title: 'Toast',
  desc: 'One toast through its whole life: arriving, counting down, pausing while you point at it, stacking with others, being swiped away, Undo and leaving. Press Archive, or pick a state above it and try each look.',
  states: ['enter', 'timer', 'hover', 'stack', 'swipe', 'action', 'leave'],
  looks: {
    enter: ['rise', 'drop', 'slide', 'scale', 'spring'],
    timer: ['bar', 'ring'],
    hover: ['expand', 'pause', 'lift'],
    stack: ['pile', 'list', 'fade'],
    swipe: ['follow', 'resist'],
    action: ['undo', 'tick', 'flash'],
    leave: ['fade', 'slide', 'drop', 'shrink'],
  },
  html: `<div class="toast"><button class="go" type="button">${ic('folder', 16)}Archive email</button><div class="k" role="region" aria-label="Notifications"><div class="tr" aria-live="polite"></div></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      tr = q(r, '.tr'),
      go = q(r, '.go');
    lookDefaults(k, this.looks);
    const LIFE = RM ? 6000 : 4500,
      WHO = ['Maya Chen', 'Order #2041', 'Weekly digest', 'Sam Ortiz', 'Receipts'];
    let n = 0,
      real = 0,
      paused = false,
      frozen = false;
    const all = () => qa(tr, '.t:not(.out)');
    const order = () =>
      all()
        .reverse()
        .forEach((t, i) => t.style.setProperty('--i', i));
    const make = () => {
      const t = document.createElement('div');
      t.className = 't in';
      t.setAttribute('role', 'status');
      t.left = LIFE;
      t.innerHTML = `<span class="ti">${ic('folder', 18)}</span><span class="tx"><span class="a">Archived “${WHO[n++ % WHO.length]}”</span><span class="b">Moved back to your inbox</span></span><button class="u" type="button">Undo</button><button class="x" type="button" aria-label="Dismiss">${ic('x', 14, 2.25)}<svg class="rn" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" pathLength="100"/></svg></button><i class="bar" aria-hidden="true"></i>`;
      tr.append(t);
      later(RM ? 0 : 320, () => t.classList.remove('in'));
      q(t, '.u').onclick = () => undo(t);
      q(t, '.x').onclick = () => drop(t);
      swipe(t);
      while (all().length > 3) drop(all()[0], 1);
      order();
      return t;
    };
    const drop = (t, quiet) => {
      if (t.classList.contains('out')) return;
      const newest = t == all().at(-1);
      t.classList.add('out');
      order();
      if (newest && !quiet) L.set('leave');
      later(RM ? 0 : 300, () => (t.remove(), order()));
    };
    const undo = (t) => {
      t.classList.add('done');
      replay(q(t, '.tx'), 'go');
      t.left = Math.min(t.left, 1100);
      if (t == all().at(-1)) L.set('action');
    };
    const swipe = (t) => {
      let x0 = 0,
        dx = 0;
      drag(t, {
        down: (e) => {
          if (e.target.closest('button')) return false;
          x0 = e.clientX;
          t.classList.add('dg');
        },
        move: (e) => {
          dx = e.clientX - x0;
          if (Math.abs(dx) < 4) return;
          // Past 40px the toast resists, so it is clear when letting go will dismiss it
          const m =
            k.dataset.swipe == 'resist' && Math.abs(dx) > 40
              ? 40 * Math.sign(dx) + (dx - 40 * Math.sign(dx)) * 0.4
              : dx;
          t.style.setProperty('--dx', m + 'px');
          t.style.setProperty('--o', Math.max(0.3, 1 - Math.abs(m) / 180));
          if (k.dataset.state != 'swipe') L.set('swipe');
        },
        up: () => {
          t.classList.remove('dg');
          if (Math.abs(dx) > 80) (t.style.setProperty('--dx', Math.sign(dx) * 300 + 'px'), drop(t));
          else (t.style.setProperty('--dx', '0px'), t.style.setProperty('--o', 1), L.set(null));
          dx = 0;
        },
      });
    };
    // One clock for every toast. Pointing at the stack pauses it.
    setInterval(() => {
      if (paused || frozen) return;
      all().forEach((t) => {
        t.left -= 100;
        t.style.setProperty('--r', Math.max(0, t.left / LIFE));
        if (t.left <= 0) drop(t);
      });
    }, 100);
    const L0 = life(k, {
      settle: { enter: 320, action: 1100, leave: 320 },
      onState: (s) => {
        paused = s == 'hover' || s == 'swipe';
        if (real) return;
        // Show each state on demand when it is picked above the demo
        frozen = !['idle', 'hover', 'focus', 'press'].includes(s);
        const need = s == 'stack' || s == 'hover' ? 3 : s == 'idle' ? 0 : 1;
        while (all().length < need) make();
        if (s == 'enter') (all().at(-1).remove(), make());
        const t = all().at(-1);
        qa(tr, '.t').forEach((x) => {
          x.classList.remove('done', 'dg');
          x.style.setProperty('--dx', '0px');
          x.style.setProperty('--o', 1);
          if (s != 'leave') x.classList.remove('out');
        });
        order();
        if (!t) return;
        if (s == 'timer') t.style.setProperty('--r', 0.6);
        if (s == 'swipe') (t.style.setProperty('--dx', '64px'), t.style.setProperty('--o', 0.65));
        if (s == 'action') (t.classList.add('done'), replay(q(t, '.tx'), 'go'));
        if (s == 'leave') (t.classList.add('out'), order());
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    go.addEventListener('click', () => (make(), L.set('enter')));
  },
});
