UI.push({
  id: 'tooltip',
  title: 'Tooltip',
  desc: 'One tooltip shared by a row of icon buttons, through its whole life: the short wait before it shows, opening, moving to a neighbour without waiting again, showing at once for the keyboard, confirming a press, and closing. Point along the row, or tab to it.',
  states: ['wait', 'open', 'switch', 'focus', 'done', 'close'],
  looks: {
    wait: ['none', 'tint', 'bar'],
    open: ['fade', 'scale', 'rise', 'blur'],
    switch: ['glide', 'instant', 'fade'],
    focus: ['ring', 'fill', 'under'],
    done: ['swap', 'tick', 'accent'],
    close: ['fade', 'shrink', 'sink'],
  },
  html: `<div class="tooltip"><div class="k" role="toolbar" aria-label="Reply actions">${[
    ['copy', 'Copy reply', 'Copied'],
    ['refresh', 'Try again', 'Asked again'],
    ['thumb', 'Good answer', 'Thanks for the note'],
    ['edit', 'Edit prompt', 'Editing'],
  ]
    .map(
      ([i, t, d]) =>
        `<button class="b" type="button" aria-label="${t}" data-t="${t}" data-d="${d}">${ic(i, 20)}</button>`,
    )
    .join(
      '',
    )}<span class="tp" aria-hidden="true"><span class="tb">${ic('check', 14)}<span class="tx"></span></span></span><span class="sr" role="status"></span></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      B = qa(r, '.b'),
      tp = q(r, '.tp'),
      tb = q(r, '.tb'),
      tx = q(r, '.tx'),
      sr = q(r, '.sr');
    lookDefaults(k, this.looks);
    // How long a pointer rests before the first tip shows, and how long the row stays warm
    // after the pointer leaves, so a quick return opens the next tip at once
    const WAIT = 500,
      WARM = 300,
      SHUT = 160,
      SHOWN = ['open', 'switch', 'focus', 'done'];
    let real = 0,
      cur = null,
      warm = false,
      tm,
      cool;
    const at = (t, f) => later(RM ? Math.min(t, 120) : t, f);
    const mark = (b) => B.forEach((x) => x.classList.toggle('on', x == b));
    const place = (b, done) => {
      tp.style.setProperty('--x', b.offsetLeft + b.offsetWidth / 2 + 'px');
      tx.textContent = done ? b.dataset.d : b.dataset.t;
    };
    const L0 = life(k, {
      onState: (s) => {
        if (s == 'switch' || (s == 'done' && k.dataset.done == 'swap')) replay(tb, 'nw');
        if (real) return;
        // A state chip was pressed: show it on an example button
        const b = B[s == 'switch' ? 2 : 1];
        mark(s == 'idle' || s == 'close' ? null : b);
        if (s == 'switch') {
          tp.classList.add('still');
          place(B[1]);
          requestAnimationFrame(() => (tp.classList.remove('still'), place(b)));
        } else if (s != 'idle') place(b, s == 'done');
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const shown = () => SHOWN.includes(k.dataset.state);
    // The tip opens in place: its first position is set without the glide
    const jump = (b, done) => {
      tp.classList.add('still');
      place(b, done);
      tp.offsetWidth;
      tp.classList.remove('still');
    };
    const over = (b) => {
      clearTimeout(cool);
      clearTimeout(tm);
      cur = b;
      mark(b);
      if (warm && shown()) {
        place(b);
        L.set('switch');
      } else if (warm) {
        jump(b);
        L.set('open');
      } else {
        L.set('wait');
        tm = at(WAIT, () => {
          if (cur != b) return;
          warm = true;
          jump(b);
          L.set('open');
        });
      }
    };
    const out = () => {
      clearTimeout(tm);
      cur = null;
      if (shown()) {
        L.set('close');
        at(SHUT, () => !cur && k.dataset.state == 'close' && (L.set(null), mark(null)));
      } else (L.set(null), mark(null));
      cool = at(WARM, () => !cur && (warm = false));
    };
    B.forEach((b) => {
      b.addEventListener('pointerenter', (e) => e.pointerType == 'mouse' && over(b));
      // On touch there is no hover: a press shows the tip, which closes by itself
      b.addEventListener('pointerdown', (e) => {
        if (e.pointerType == 'mouse') return;
        jump(b);
        mark(b);
        L.set('open');
        at(1500, out);
      });
      b.addEventListener('click', () => {
        clearTimeout(tm);
        jump(b, true);
        mark(b);
        sr.textContent = b.dataset.d;
        L.set('done');
        at(1200, () => {
          if (k.dataset.state != 'done') return;
          place(b);
          if (cur == b) L.set('open');
          else if (b.matches(':focus-visible')) L.set(null);
          else out();
        });
      });
      // The keyboard gets the tip at once, with no wait
      b.addEventListener('focusin', () => {
        if (!b.matches(':focus-visible')) return;
        jump(b);
        mark(b);
        L.set(null);
      });
    });
    k.addEventListener('pointerleave', (e) => e.pointerType == 'mouse' && out());
    k.addEventListener('focusout', (e) => !k.contains(e.relatedTarget) && !cur && mark(null));
    // Escape hides the tip without moving focus, as tooltips should
    k.addEventListener('keydown', (e) => {
      if (e.key != 'Escape' || !(shown() || k.dataset.state == 'focus')) return;
      L.set('close');
      at(SHUT, () => k.dataset.state == 'close' && L.set('gone'));
    });
    k.addEventListener('focusin', () => k.dataset.state == 'gone' && L.set(null));
  },
});
