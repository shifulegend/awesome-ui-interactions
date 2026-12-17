UI.push({
  id: 'accordion',
  frame: 'tall',
  title: 'Accordion',
  desc: 'An accordion through its whole life: hover, focus, press, an answer that loads the first time, opening, closing and a section that is not open yet. One section opens at a time; the rows below slide down rather than the page reflowing. Then pick a state above to try each look.',
  states: ['hover', 'focus', 'press', 'loading', 'open', 'close', 'disabled'],
  looks: {
    hover: ['tint', 'nudge', 'line'],
    focus: ['ring', 'bar', 'tint'],
    press: ['sink', 'dim', 'squish'],
    loading: ['dots', 'shimmer', 'spin'],
    open: ['slide', 'reveal', 'fade', 'cascade'],
    close: ['fold', 'fade', 'quick'],
    disabled: ['dim', 'lock', 'note'],
  },
  html: `<div class="accordion"><div class="k"></div><span class="sr" role="status"></span></div>`,
  init(r) {
    const k = q(r, '.k'),
      sr = q(r, '.sr'),
      looks = this.looks,
      ITEMS = [
        [
          'What does the plan include?',
          [
            'Trains both ways and two hotel nights.',
            "A day pass for Lisbon's trams and buses.",
            'Breakfast on both mornings.',
          ],
        ],
        [
          'Can I change the dates?',
          [
            'Yes, free up to 48 hours before you leave.',
            'After that it costs 20 euros a person.',
            'Changes keep your seats together.',
          ],
          'load',
        ],
        ['Refund policy', ['Shown once you have booked.'], 'off'],
      ],
      LOAD = 800,
      OPEN = 420,
      CLOSE = 300;
    const say = (t) => (sr.textContent = t);
    const all = [];
    ITEMS.forEach(([title, lines, kind], j) => {
      const it = document.createElement('div');
      it.className = 'it';
      it.style.setProperty('--j', j);
      it.innerHTML = `<h4><button class="hd" type="button" aria-expanded="false"><span class="tt"></span>${ic(kind == 'off' ? 'lock' : 'chD', 18)}</button></h4><div class="pn" role="region"><i class="ld" aria-hidden="true"><b></b><b></b><b></b></i><ul></ul><small class="nt">Book first to see this</small></div>`;
      q(it, '.tt').textContent = title;
      q(it, '.pn').setAttribute('aria-label', title);
      lines.forEach((t, n) => {
        const li = document.createElement('li');
        li.textContent = t;
        li.style.setProperty('--n', n);
        q(it, 'ul').append(li);
      });
      Object.entries(looks).forEach(([s, L]) => it.setAttribute('data-' + s, L[0]));
      k.append(it);
      let real = 0,
        loaded = kind != 'load',
        tm;
      const hd = q(it, '.hd');
      const L0 = life(it, {
        settle: { open: OPEN, close: CLOSE },
        onState: (s) => {
          if (real) return;
          // Back to live: the section shows as it really is
          if (!it.__life.forced)
            return it.toggleAttribute('data-shown', hd.getAttribute('aria-expanded') == 'true');
          // A forced state opens the first section only, so the rows never overlap
          const show = j == 0 && (s == 'open' || s == 'loading' || s == 'close');
          it.toggleAttribute('data-shown', show);
          if (show && s == 'close') requestAnimationFrame(() => it.removeAttribute('data-shown'));
        },
      });
      const set = (x) => ((real = 1), L0.set(x), (real = 0));
      const close = () => {
        if (!it.hasAttribute('data-shown')) return;
        clearTimeout(tm);
        it.removeAttribute('data-shown');
        hd.setAttribute('aria-expanded', 'false');
        set(kind == 'off' ? 'disabled' : 'close');
      };
      const open = () => {
        all.forEach((o) => o != it && o.__close());
        it.dataset.shown = '';
        hd.setAttribute('aria-expanded', 'true');
        if (loaded) return (set('open'), say(title + ', open'));
        set('loading');
        say('Loading');
        tm = later(RM ? 0 : LOAD, () => {
          loaded = true;
          set('open');
          say(title + ', open');
        });
      };
      it.__close = close;
      hd.addEventListener('click', () => {
        if (kind == 'off') return say(title + ' is shown once you have booked');
        it.hasAttribute('data-shown') ? close() : open();
      });
      hd.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        q(all[(j + d + all.length) % all.length], '.hd').focus();
      });
      if (kind == 'off') (hd.setAttribute('aria-disabled', 'true'), set('disabled'));
      all.push(it);
    });
  },
});
