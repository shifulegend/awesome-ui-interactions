UI.push({
  id: 'zoom-menu',
  title: 'Zoom control',
  desc: 'Minus and plus step through sensible zoom levels, and clicking the percentage opens presets like Fit and 100%.',
  html: `<div class="zoom-menu" style="margin-bottom:90px"><button class="m" aria-label="Zoom out">${ic('minus', 14, 2.5)}</button><button class="v" aria-haspopup="menu" aria-expanded="false" aria-label="Zoom level">100%</button><button class="p" aria-label="Zoom in">${ic('plus', 14, 2.5)}</button><div role="menu" hidden>${[
    ['Zoom to fit', '⇧1', 'fit'],
    ['50%', '', '0.5'],
    ['100%', '⌘0', '1'],
    ['200%', '', '2'],
  ]
    .map(
      ([n, k, v]) =>
        `<button role="menuitem" tabindex="-1" data-v="${v}">${n}<kbd>${k}</kbd></button>`,
    )
    .join('')}</div><div class="stage" aria-hidden="true"><i></i></div></div>`,
  init(r) {
    const L = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3],
      v = q(r, '.v'),
      m = q(r, '[role=menu]'),
      st = q(r, '.stage i');
    let z = 1;
    const set = (n) => {
      z = clamp(n, 0.25, 3);
      v.textContent = Math.round(z * 100) + '%';
      st.style.setProperty('--z', z);
    };
    q(r, '.m').onclick = () => set([...L].reverse().find((x) => x < z - 0.001) ?? z);
    q(r, '.p').onclick = () => set(L.find((x) => x > z + 0.001) ?? z);
    const open = (x) => {
      m.hidden = !x;
      v.setAttribute('aria-expanded', x);
      if (x) q(m, 'button').focus();
    };
    v.onclick = () => open(m.hidden);
    m.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      set(b.dataset.v == 'fit' ? 1.8 : +b.dataset.v);
      open(false);
      v.focus();
    };
    m.onkeydown = (e) => {
      const B = qa(m, 'button'),
        i = B.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        B[(i + (e.key == 'ArrowDown' ? 1 : -1) + B.length) % B.length].focus();
      } else if (e.key == 'Escape') {
        open(false);
        v.focus();
      }
    };
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
