UI.push({
  id: 'expand-card',
  title: 'Expand card',
  desc: 'A small card grows to fill its space with more detail, then shrinks back.',
  html: `<div class="expand-card"><button class="cd" aria-expanded="false"><span class="im"></span><b>Weekly digest</b><span class="ds">12 chats, 3 compactions and 41 files indexed this week. Your busiest day was Tuesday.</span></button><button class="cl" aria-label="Close">${ic('x', 18, 2.6)}</button></div>`,
  init(r) {
    const w = q(r, '.expand-card'),
      c = q(r, '.cd'),
      x = q(r, '.cl');
    const op = (v) => {
      w.classList.toggle('op', v);
      c.setAttribute('aria-expanded', v);
      (v ? x : c).focus({ preventScroll: true });
    };
    c.onclick = () => !w.classList.contains('op') && op(true);
    x.onclick = () => op(false);
    w.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') op(false);
    });
  },
});
