UI.push({
  id: 'rocket-boost',
  title: 'Rocket boost',
  desc: 'Boosting a post shakes the rocket on the launch pad, then fires it off the top of the screen.',
  html: `<div class="rocket-boost-box"><div class="rocket-boost"><button><span aria-hidden="true">🚀</span><b>Boost post</b></button><small aria-live="polite">Reaches about 2× more people</small></div></div>`,
  init(r) {
    const b = q(r, 'button'),
      t = q(b, 'b'),
      s = q(r, 'small');
    b.onclick = () => {
      if (b.classList.contains('done')) {
        b.classList.remove('done', 'go');
        t.textContent = 'Boost post';
        s.textContent = 'Reaches about 2× more people';
        return;
      }
      b.classList.add('go');
      later(RM ? 0 : 900, () => {
        b.classList.add('done');
        t.textContent = 'Boosted';
        s.textContent = 'Boost runs for 24 hours';
      });
    };
  },
});
