UI.push({
  id: 'export-menu',
  frame: 'tall',
  title: 'Export menu with progress',
  desc: 'Each format says what it’s good for; choosing one keeps the menu open and fills a thin bar under that row until the file is ready.',
  html: `<div class="export-menu"><button aria-haspopup="menu" aria-expanded="false">${ic('arD', 14, 2.5)} Export</button><div role="menu" hidden>${[
    ['PDF', '#e6261f', 'Best for printing'],
    ['CSV', '#20b486', 'Opens in any spreadsheet'],
    ['PNG', '#8a5cf6', 'A picture of the chart'],
    ['JSON', '#111', 'For developers'],
  ]
    .map(
      ([n, c, d]) =>
        `<button role="menuitem" tabindex="-1" style="--c:${c}"><b>${n}</b><span>${n == 'PNG' ? 'Image' : n == 'JSON' ? 'Raw data' : n == 'CSV' ? 'Spreadsheet' : 'Document'}<small>${d}</small></span><i></i></button>`,
    )
    .join('')}</div><output aria-live="polite"></output></div>`,
  init(r) {
    const b = q(r, '.export-menu>button'),
      m = q(r, '[role=menu]'),
      I = qa(m, 'button'),
      o = q(r, 'output');
    const open = (x) => {
      m.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) I[0].focus();
    };
    b.onclick = () => open(m.hidden);
    I.forEach((x, k) => {
      x.onclick = () => {
        if (x.dataset.busy) return;
        x.dataset.busy = 1;
        const n = q(x, 'b').textContent;
        o.textContent = `Preparing ${n}…`;
        let p = 0;
        const t = setInterval(() => {
          p += RM ? 100 : 12;
          x.style.setProperty('--p', Math.min(p, 100) + '%');
          if (p >= 100) {
            clearInterval(t);
            o.textContent = `report.${n.toLowerCase()} is ready`;
            later(600, () => {
              x.style.setProperty('--p', '0%');
              delete x.dataset.busy;
            });
          }
        }, 60);
      };
      x.onkeydown = (e) => {
        if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
          e.preventDefault();
          I[(k + (e.key == 'ArrowDown' ? 1 : -1) + I.length) % I.length].focus();
        } else if (e.key == 'Escape') {
          open(false);
          b.focus();
        }
      };
    });
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
