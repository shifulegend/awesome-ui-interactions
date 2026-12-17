UI.push({
  id: 'date-presets-menu',
  frame: 'tall',
  title: 'Date range presets',
  desc: 'Common ranges with their real dates beside each, plus a custom range at the bottom that only opens when you need it.',
  html: `<div class="date-presets-menu"><button aria-haspopup="menu" aria-expanded="false">${ic('book', 14, 2)}<span>Last 7 days</span><small></small>${ic('chD', 12, 2.5)}</button><div class="pop" role="menu" hidden></div></div>`,
  init(r) {
    const b = q(r, '.date-presets-menu>button'),
      pop = q(r, '.pop'),
      T = new Date(),
      f = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' });
    const ago = (n) => {
      const d = new Date(T);
      d.setDate(d.getDate() - n);
      return d;
    };
    const P = [
      ['Today', 0],
      ['Last 7 days', 6],
      ['Last 30 days', 29],
      ['Last 90 days', 89],
      ['This year', Math.floor((T - new Date(T.getFullYear(), 0, 1)) / 864e5)],
    ];
    let sel = 1;
    const rng = (n) => (n ? `${f.format(ago(n))} – ${f.format(T)}` : f.format(T));
    const draw = () => {
      pop.innerHTML =
        P.map(
          ([n, d], k) =>
            `<button role="menuitemradio" aria-checked="${k == sel}" data-k="${k}" tabindex="-1">${n}<small>${rng(d)}</small></button>`,
        ).join('') +
        `<div class="cus"><input type="date" aria-label="From"><input type="date" aria-label="To"><button>Apply custom range</button></div>`;
      const [fr, to] = qa(pop, 'input');
      q(pop, '.cus button').onclick = () => {
        if (!fr.value || !to.value) return (fr.value ? to : fr).focus();
        sel = -1;
        q(b, 'span').textContent = 'Custom';
        q(b, 'small').textContent =
          `${f.format(new Date(fr.value))} – ${f.format(new Date(to.value))}`;
        open(false);
      };
    };
    const set = () => {
      if (sel >= 0) {
        q(b, 'span').textContent = P[sel][0];
        q(b, 'small').textContent = rng(P[sel][1]);
      }
    };
    const open = (x) => {
      pop.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        draw();
        q(pop, '[role=menuitemradio]').focus();
      }
    };
    b.onclick = () => open(pop.hidden);
    pop.onclick = (e) => {
      const m = e.target.closest('[role=menuitemradio]');
      if (m) {
        sel = +m.dataset.k;
        set();
        open(false);
        b.focus();
      }
    };
    pop.onkeydown = (e) => {
      const L = qa(pop, '[role=menuitemradio]'),
        i = L.indexOf(document.activeElement);
      if (i >= 0 && (e.key == 'ArrowDown' || e.key == 'ArrowUp')) {
        e.preventDefault();
        L[(i + (e.key == 'ArrowDown' ? 1 : -1) + L.length) % L.length].focus();
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    outside(r, () => {
      if (!pop.hidden) open(false);
    });
    set();
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
