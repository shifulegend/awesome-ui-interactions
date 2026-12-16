UI.push({
  id: 'charge-superlike',
  title: 'Charge-up super like',
  desc: 'Press and hold to fill the ring; let go early and it drains, hold to the end and it bursts into a super like.',
  html: `<div class="charge-superlike"><button aria-label="Hold to super like"><svg class="ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38"/></svg>${ic('star', 32, 2.2)}</button><span aria-live="polite">Hold to super like</span></div>`,
  init(r) {
    const b = q(r, 'button'),
      c = q(b, 'circle'),
      s = q(r, 'span');
    let p = 0,
      raf,
      dir = 0,
      last;
    const tick = (t) => {
      const dt = last ? t - last : 16;
      last = t;
      p = clamp(p + (dir * dt) / 900, 0, 1);
      c.style.strokeDashoffset = 239 * (1 - p);
      if (p >= 1) {
        dir = 0;
        b.classList.add('done');
        s.textContent = 'Super liked!';
        return;
      }
      if (p > 0 || dir > 0) raf = requestAnimationFrame(tick);
    };
    const go = (d) => {
      if (b.classList.contains('done')) {
        if (d > 0) {
          b.classList.remove('done');
          p = 0;
          c.style.strokeDashoffset = 239;
          s.textContent = 'Hold to super like';
        }
        return;
      }
      dir = d;
      last = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    b.addEventListener('pointerdown', () => go(1));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((e) =>
      b.addEventListener(e, () => {
        if (dir > 0) go(-2);
      }),
    );
    b.addEventListener('keydown', (e) => {
      if (e.key == ' ' && !e.repeat) {
        e.preventDefault();
        go(1);
      }
    });
    b.addEventListener('keyup', (e) => {
      if (e.key == ' ') go(-2);
    });
  },
});
