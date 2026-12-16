UI.push({
  id: 'velocity-tilt',
  title: 'Velocity tilt',
  desc: 'Drag fast and the value bubble swings the other way, then settles upright.',
  html: `<div class="velocity-tilt" role="slider" tabindex="0" aria-label="Amount" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"><div class="vb"><b>40</b></div><div class="tk"><div class="fi"></div></div><div class="kn"></div></div><p class="hint">Drag the knob quickly, or use the arrow keys</p>`,
  init(r) {
    const w = q(r, '.velocity-tilt'),
      bu = q(r, '.vb'),
      bv = q(r, 'b'),
      fi = q(r, '.fi'),
      kn = q(r, '.kn');
    let v = 40,
      a = 0,
      av = 0,
      tgt = 0,
      vel = 0,
      lx = 0,
      lt = 0,
      drag_ = false,
      raf = 0;
    const show = () => {
      const p = v + '%';
      kn.style.left = p;
      bu.style.left = p;
      fi.style.width = p;
      bv.textContent = Math.round(v);
      w.setAttribute('aria-valuenow', Math.round(v));
    };
    const tick = () => {
      vel *= drag_ ? 0.86 : 0.7;
      tgt = clamp(-vel * 26, -38, 38);
      av += (tgt - a) * 0.22;
      av *= 0.72;
      a += av;
      bu.style.transform = `rotate(${a.toFixed(2)}deg)`;
      if (!drag_ && Math.abs(a) < 0.05 && Math.abs(av) < 0.05 && Math.abs(vel) < 0.01) {
        a = 0;
        bu.style.transform = '';
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const go = () => {
      if (!raf && !RM) raf = requestAnimationFrame(tick);
    };
    const setX = (x) => {
      const o = w.getBoundingClientRect();
      v = clamp(((x - o.left) / o.width) * 100, 0, 100);
      show();
    };
    drag(w, {
      down: (e) => {
        drag_ = true;
        lx = e.clientX;
        lt = performance.now();
        setX(e.clientX);
        go();
      },
      move: (e) => {
        const t = performance.now(),
          dt = Math.max(t - lt, 8);
        vel = vel * 0.5 + ((e.clientX - lx) / dt) * 0.5;
        lx = e.clientX;
        lt = t;
        setX(e.clientX);
        go();
      },
      up: () => {
        drag_ = false;
      },
    });
    w.addEventListener('keydown', (e) => {
      const d =
        e.key == 'ArrowRight' || e.key == 'ArrowUp'
          ? 1
          : e.key == 'ArrowLeft' || e.key == 'ArrowDown'
            ? -1
            : 0;
      if (!d) return;
      e.preventDefault();
      v = clamp(v + d * 5, 0, 100);
      vel = d * 0.9;
      show();
      go();
    });
    show();
  },
});
