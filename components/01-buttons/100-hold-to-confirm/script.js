UI.push({
  id: 'hold-to-confirm',
  title: 'Hold to confirm',
  desc: 'Press and hold to fill the button; let go early and it drains back.',
  html: `<button class="hold-to-confirm" aria-describedby="hold-to-confirm-h"><span class="f"></span><span class="l">${ic('bin', 20)}<b>Hold to delete</b></span></button><p class="hint" id="hold-to-confirm-h">Hold the mouse, a finger, Space or Enter</p>`,
  init(r) {
    const b = q(r, '.hold-to-confirm'),
      f = q(r, '.f'),
      lb = q(r, 'b'),
      T = 1300;
    let t0 = 0,
      raf = 0,
      on = false,
      lock = false;
    const frame = (t) => {
      if (!on) return;
      const p = clamp((t - t0) / T, 0, 1);
      f.style.transform = `scaleX(${p})`;
      if (p >= 1) return fin();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (on || lock) return;
      on = true;
      f.classList.remove('drain');
      b.classList.add('hold');
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (!on) return;
      on = false;
      cancelAnimationFrame(raf);
      b.classList.remove('hold');
      f.classList.add('drain');
      f.style.transform = 'scaleX(0)';
    };
    const fin = () => {
      on = false;
      lock = true;
      b.classList.remove('hold');
      b.classList.add('done');
      lb.textContent = 'Deleted';
      later(1700, () => {
        b.classList.remove('done');
        f.classList.remove('drain');
        f.style.transform = 'scaleX(0)';
        lb.textContent = 'Hold to delete';
        lock = false;
      });
    };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      start();
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((k) => b.addEventListener(k, stop));
    b.addEventListener('keydown', (e) => {
      if (e.key == ' ' || e.key == 'Enter') {
        e.preventDefault();
        if (!e.repeat) start();
      }
    });
    b.addEventListener('keyup', (e) => {
      if (e.key == ' ' || e.key == 'Enter') stop();
    });
    b.addEventListener('blur', stop);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  },
});
