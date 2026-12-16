UI.push({
  id: 'checklist-progress',
  title: 'Checklist progress',
  desc: 'A bar above the list fills as items are ticked and turns green when all are done.',
  html: `<div class="checklist-progress"><header><b>Launch checklist</b><span aria-live="polite">0/4</span></header><div class="bar"><i></i></div>${['Write changelog', 'Tag release', 'Update docs', 'Post announcement'].map((t) => `<label><input type="checkbox">${t}</label>`).join('')}</div>`,
  init(r) {
    const w = q(r, '.checklist-progress'),
      cs = qa(w, 'input'),
      b = q(w, '.bar i'),
      s = q(w, 'header span');
    cs.forEach(
      (c) =>
        (c.onchange = () => {
          const n = cs.filter((x) => x.checked).length;
          b.style.width = (n / cs.length) * 100 + '%';
          s.textContent = n == cs.length ? 'All done' : `${n}/${cs.length}`;
          w.classList.toggle('all', n == cs.length);
        }),
    );
  },
});
