UI.push({
  id: 'recent-first-select',
  title: 'Recently used first',
  desc: 'The dropdown remembers your last picks and lists them at the top, above the full list.',
  html: `<div class="recent-first-select"><button aria-haspopup="listbox" aria-expanded="false"><span>Choose a project</span>${ic('chD', 12, 2.5)}</button><div role="listbox" tabindex="-1" hidden aria-label="Projects"></div></div>`,
  init(r) {
    const P = ['Apollo', 'Atlas', 'Beacon', 'Comet', 'Delta', 'Echo', 'Falcon', 'Harbor'],
      b = q(r, '.recent-first-select>button'),
      lb = q(r, '[role=listbox]');
    let R = ['Falcon', 'Atlas'],
      flat = [],
      a = 0;
    const draw = () => {
      flat = [...R, ...P];
      let k = 0;
      const opt = (n, rec) =>
        `<div role="option" id="recent-first-select-${k}" data-k="${k++}" class="">${rec ? ic('refresh', 12, 2) : ic('folder', 12, 2)}${n}</div>`;
      lb.innerHTML =
        (R.length
          ? `<div role="group" aria-label="Recent"><span>Recent</span>${R.map((n) => opt(n, 1)).join('')}</div>`
          : '') +
        `<div role="group" aria-label="All projects"><span>All projects</span>${P.map((n) => opt(n, 0)).join('')}</div>`;
      act(a);
    };
    const act = (i) => {
      const O = qa(lb, '[role=option]');
      a = clamp(i, 0, O.length - 1);
      O.forEach((o, k) => o.classList.toggle('a', k == a));
      lb.setAttribute('aria-activedescendant', 'recent-first-select-' + a);
    };
    const open = (x) => {
      lb.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        a = 0;
        draw();
        lb.focus();
      }
    };
    const pick = (k) => {
      const n = flat[k];
      if (!n) return;
      R = [n, ...R.filter((x) => x != n)].slice(0, 3);
      q(b, 'span').textContent = n;
      open(false);
      b.focus();
    };
    b.onclick = () => open(lb.hidden);
    lb.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        act(a + (e.key == 'ArrowDown' ? 1 : -1));
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    lb.onclick = (e) => {
      const o = e.target.closest('[role=option]');
      if (o) pick(+o.dataset.k);
    };
    outside(r, () => {
      if (!lb.hidden) open(false);
    });
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
