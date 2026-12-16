UI.push({
  id: 'kebab-menu',
  title: 'More actions menu',
  desc: 'The three-dot menu: arrow keys move through items, and Delete asks “Click again to delete” before it acts.',
  html: `<div class="kebab-menu"><span class="t">Q3 report.pdf<small>Edited 2 hours ago</small></span><button aria-haspopup="menu" aria-expanded="false" aria-label="More actions"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button><div role="menu" hidden><button role="menuitem" tabindex="-1">${ic('edit', 14, 2)} Rename</button><button role="menuitem" tabindex="-1">${ic('copy', 14, 2)} Duplicate</button><button role="menuitem" tabindex="-1">${ic('send', 14, 2)} Share</button><hr><button role="menuitem" tabindex="-1" class="d">${ic('bin', 14, 2)} <span>Delete</span></button></div></div>`,
  init(r) {
    const b = q(r, '.kebab-menu>button'),
      m = q(r, '[role=menu]'),
      I = qa(m, '[role=menuitem]'),
      t = q(r, '.t');
    const open = (o) => {
      m.hidden = !o;
      b.setAttribute('aria-expanded', o);
      const d = I[3];
      d.classList.remove('sure');
      q(d, 'span').textContent = 'Delete';
      if (o) I[0].focus();
    };
    b.onclick = () => open(m.hidden);
    m.onkeydown = (e) => {
      const i = I.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        I[(i + (e.key == 'ArrowDown' ? 1 : -1) + I.length) % I.length].focus();
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      } else if (e.key == 'Home') {
        e.preventDefault();
        I[0].focus();
      } else if (e.key == 'End') {
        e.preventDefault();
        I[I.length - 1].focus();
      }
    };
    I.forEach(
      (x, k) =>
        (x.onclick = () => {
          if (k == 3) {
            if (!x.classList.contains('sure')) {
              x.classList.add('sure');
              q(x, 'span').textContent = 'Click again to delete';
              return;
            }
            t.innerHTML = 'Deleted<small>Q3 report.pdf moved to Bin</small>';
          } else
            t.lastChild.textContent = ['Rename started', 'Duplicated', 'Share sheet opened'][k];
          open(false);
          b.focus();
        }),
    );
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
