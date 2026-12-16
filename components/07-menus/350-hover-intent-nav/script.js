UI.push({
  id: 'hover-intent-nav',
  title: 'Hover menu that waits',
  desc: 'Menus open only when the pointer settles for a moment and close only after it’s been gone a moment, so sweeping across the bar doesn’t flash them.',
  html: `<div class="hover-intent-nav"><nav aria-label="Main">${[
    ['Product', ['Overview', 'Pricing', 'Changelog']],
    ['Solutions', ['Startups', 'Agencies', 'Schools']],
    ['Help', ['Docs', 'Community', 'Contact']],
  ]
    .map(
      ([n, L]) =>
        `<div><button aria-expanded="false">${n}${ic('chD', 12, 2.5)}</button><div class="dd" hidden>${L.map((x) => `<a href="#">${x}</a>`).join('')}</div></div>`,
    )
    .join(
      '',
    )}</nav><small>Opens after 150 ms of hovering, closes 300 ms after leaving</small></div>`,
  init(r) {
    const G = qa(r, 'nav>div');
    let openT,
      closeT,
      cur = null;
    const show = (g) => {
      G.forEach((x) => {
        const o = x == g;
        q(x, 'button').setAttribute('aria-expanded', o);
        q(x, '.dd').hidden = !o;
      });
      cur = g;
    };
    G.forEach((g) => {
      const b = q(g, 'button');
      g.onpointerenter = () => {
        clearTimeout(closeT);
        clearTimeout(openT);
        openT = setTimeout(() => show(g), cur ? 0 : 150);
      };
      g.onpointerleave = () => {
        clearTimeout(openT);
        closeT = setTimeout(() => show(null), 300);
      };
      b.onclick = () => {
        show(cur == g ? null : g);
        if (cur) q(g, 'a').focus();
      };
      qa(g, 'a').forEach(
        (a) =>
          (a.onclick = (e) => {
            e.preventDefault();
            show(null);
            b.focus();
          }),
      );
      g.addEventListener('keydown', (e) => {
        if (e.key == 'Escape') {
          show(null);
          b.focus();
        }
      });
    });
    outside(r, () => show(null));
  },
});
