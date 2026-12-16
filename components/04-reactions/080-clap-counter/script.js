UI.push({
  id: 'clap-counter',
  title: 'Clap counter',
  desc: 'Tap or hold to clap repeatedly; a bubble floats up with your running total, capped at 50.',
  html: `<div class="clap-counter"><span class="f" aria-hidden="true">+1</span><button aria-label="Clap"><span aria-hidden="true">👏</span></button><span aria-live="polite">128 claps</span></div>`,
  init(r) {
    const b = q(r, 'button'),
      f = q(r, '.f'),
      s = q(r, 'span[aria-live]');
    let mine = 0,
      t;
    const clap = () => {
      if (mine >= 50) return;
      mine++;
      b.classList.add('on');
      f.textContent = '+' + mine;
      f.classList.remove('go');
      void f.offsetWidth;
      f.classList.add('go');
      s.textContent = 128 + mine + ' claps';
    };
    b.addEventListener('pointerdown', () => {
      clap();
      clearInterval(t);
      t = setInterval(clap, 150);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((e) =>
      b.addEventListener(e, () => clearInterval(t)),
    );
    b.addEventListener('keydown', (e) => {
      if (e.key == ' ' || e.key == 'Enter') {
        e.preventDefault();
        clap();
      }
    });
  },
});
