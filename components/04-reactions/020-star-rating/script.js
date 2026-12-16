UI.push({
  id: 'star-rating',
  title: 'Star rating',
  desc: 'Hover previews the score; a click pops each star in turn.',
  html: `<div class="star-rating"><div class="st" role="radiogroup" aria-label="Rating">${[1, 2, 3, 4, 5].map((i) => `<button role="radio" aria-checked="false" aria-label="${i} star${i > 1 ? 's' : ''}" tabindex="${i == 1 ? 0 : -1}">${ic('star', 28, 1.6)}</button>`).join('')}</div><p>Rate this answer</p></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      p = q(r, 'p'),
      g = q(r, '.st');
    let v = 0;
    const paint = (n, c) =>
      bs.forEach((b, i) => {
        b.classList.toggle(c, i < n);
      });
    bs.forEach((b, i) => {
      b.onpointerenter = () => paint(i + 1, 'pv');
      b.onclick = () => {
        v = i + 1;
        bs.forEach((x, k) => {
          x.classList.remove('pop', 'pv');
          x.setAttribute('aria-checked', k == i);
          x.tabIndex = k == i ? 0 : -1;
          if (k <= i) {
            x.style.animationDelay = '';
            q(x, 'svg').style.animationDelay = k * 50 + 'ms';
            void x.offsetWidth;
            x.classList.add('pop');
          }
        });
        paint(v, 'h');
        p.textContent = `${v} of 5, thanks`;
      };
    });
    g.addEventListener('pointerleave', () => paint(0, 'pv'));
    g.addEventListener('keydown', (e) => {
      const d = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
      if (d) {
        e.preventDefault();
        const n = clamp((v || 1) + d, 1, 5);
        bs[n - 1].click();
        bs[n - 1].focus();
      }
    });
  },
});
