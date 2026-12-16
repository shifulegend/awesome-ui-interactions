UI.push({
  id: 'smart-tooltip',
  title: 'Smart tooltip',
  desc: 'Tips wait a beat before showing, then switch instantly between neighbours.',
  html: `<div class="smart-tooltip-w">${[
    ['copy', 'Copy reply'],
    ['refresh', 'Regenerate'],
    ['thumb', 'Good answer'],
    ['edit', 'Edit prompt'],
  ]
    .map(
      ([k, t]) =>
        `<span class="smart-tooltip"><button class="ib" aria-label="${t}">${ic(k, 20)}</button><span class="tp" role="tooltip">${t}</span></span>`,
    )
    .join('')}</div><p>Hover one, then slide along the row</p>`,
  init(r) {
    const T = qa(r, '.smart-tooltip');
    let warm = false,
      tm,
      cool;
    const show = (t) => {
      clearTimeout(tm);
      clearTimeout(cool);
      const go = () => {
        T.forEach((x) => x.classList.toggle('op', x == t));
        warm = true;
      };
      if (warm) go();
      else tm = later(450, go);
    };
    const hide = () => {
      clearTimeout(tm);
      T.forEach((x) => x.classList.remove('op'));
      cool = later(300, () => (warm = false));
    };
    T.forEach((t) => {
      const b = q(t, 'button');
      b.addEventListener('pointerenter', () => show(t));
      b.addEventListener('focus', () => show(t));
      b.addEventListener('pointerleave', hide);
      b.addEventListener('blur', hide);
      b.addEventListener('keydown', (e) => {
        if (e.key == 'Escape') hide();
      });
    });
  },
});
