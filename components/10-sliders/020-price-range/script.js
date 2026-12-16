UI.push({
  id: 'price-range',
  title: 'Price range',
  desc: 'Two knobs set a minimum and maximum and can never cross.',
  html: `<div><div class="rgv"><span>$20 to $80</span></div><div class="rng price-range"><div class="tk"><div class="fi"></div></div><div class="kn a" role="slider" tabindex="0" aria-label="Minimum price"></div><div class="kn b" role="slider" tabindex="0" aria-label="Maximum price"></div></div></div>`,
  init(r) {
    const w = q(r, '.price-range'),
      a = q(r, '.a'),
      b = q(r, '.b'),
      fi = q(r, '.fi'),
      t = q(r, '.rgv span');
    let lo = 20,
      hi = 80;
    const draw = () => {
      a.style.left = lo + '%';
      b.style.left = hi + '%';
      fi.style.left = lo + '%';
      fi.style.width = hi - lo + '%';
      t.textContent = `$${lo} to $${hi}`;
      a.setAttribute('aria-valuenow', lo);
      b.setAttribute('aria-valuenow', hi);
    };
    let act = null;
    const pos = (e) => {
      const o = w.getBoundingClientRect();
      return clamp(Math.round(((e.clientX - o.left) / o.width) * 100), 0, 100);
    };
    drag(w, {
      down: (e) => {
        const p = pos(e);
        act = Math.abs(p - lo) <= Math.abs(p - hi) && !(p > hi) ? 'a' : 'b';
        (act == 'a' ? a : b).classList.add('ac');
        mv(p);
      },
      move: (e) => mv(pos(e)),
      up: () => {
        a.classList.remove('ac');
        b.classList.remove('ac');
      },
    });
    const mv = (p) => {
      if (act == 'a') lo = Math.min(p, hi - 5);
      else hi = Math.max(p, lo + 5);
      draw();
    };
    [a, b].forEach((k) =>
      k.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        if (k == a) lo = clamp(lo + d, 0, hi - 5);
        else hi = clamp(hi + d, lo + 5, 100);
        draw();
      }),
    );
    draw();
  },
});
