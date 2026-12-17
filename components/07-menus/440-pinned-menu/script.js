UI.push({
  id: 'pinned-menu',
  frame: 'tall',
  title: 'Pin items to the top',
  desc: 'Hover an item to reveal its pin; pinned items jump up into their own section at the top of the list.',
  html: `<div class="pinned-menu"><small>Pinned</small><ul class="p"></ul><small>All pages</small><ul class="o"></ul></div>`,
  init(r) {
    const N = ['Roadmap', 'Meeting notes', 'Hiring plan', 'Brand guide', 'Q4 budget'],
      pinned = new Set(['Roadmap']),
      P = q(r, '.p'),
      O = q(r, '.o');
    const row = (n) =>
      `<li><span>${n}</span><button aria-pressed="${pinned.has(n)}" aria-label="${pinned.has(n) ? 'Unpin' : 'Pin'} ${n}" data-n="${n}">${ic('pin', 14, 2)}</button></li>`;
    const draw = (f) => {
      P.innerHTML =
        N.filter((n) => pinned.has(n))
          .map(row)
          .join('') || '<li class="empty">Nothing pinned</li>';
      O.innerHTML = N.filter((n) => !pinned.has(n))
        .map(row)
        .join('');
      if (f) q(r, `[data-n="${f}"]`)?.focus();
    };
    r.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-n]');
      if (!b) return;
      const n = b.dataset.n;
      pinned.has(n) ? pinned.delete(n) : pinned.add(n);
      draw(n);
    });
    draw();
  },
});
