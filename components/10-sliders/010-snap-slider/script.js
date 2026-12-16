UI.push({
  id: 'snap-slider',
  title: 'Snap slider',
  desc: 'The knob snaps to each step and gives a small bump as it lands.',
  html: `<div><div class="rgv"><span>3</span><small>answers per page</small></div><div class="rng snap-slider"><div class="tk"><div class="fi"></div></div><div class="tc">${'<i></i>'.repeat(6)}</div><div class="kn" role="slider" tabindex="0" aria-label="Answers per page" aria-valuemin="0" aria-valuemax="5"></div></div></div>`,
  init(r) {
    const w = q(r, '.snap-slider'),
      k = q(r, '.kn'),
      fi = q(r, '.fi'),
      v = q(r, '.rgv span'),
      ts = qa(r, '.tc i');
    slider(w, {
      min: 0,
      max: 5,
      val: 3,
      on: (n, ch) => {
        const p = (n / 5) * 100 + '%';
        k.style.left = p;
        fi.style.width = p;
        v.textContent = n;
        k.setAttribute('aria-valuenow', n);
        ts.forEach((t, i) => t.classList.toggle('on', i <= n));
        if (ch) replay(k, 'bump');
      },
    });
  },
});
