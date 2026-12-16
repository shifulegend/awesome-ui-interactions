UI.push({
  id: 'compare-wipe',
  title: 'Compare wipe',
  desc: 'Drag the handle to wipe between two versions of the same picture.',
  html: `<div class="compare-wipe" role="slider" tabindex="0" aria-label="Before and after" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><div class="a">Day</div><div class="b">Night</div><div class="h"></div></div>`,
  init(r) {
    const w = q(r, '.compare-wipe'),
      b = q(r, '.b'),
      h = q(r, '.h');
    let v = 50;
    const set = (n) => {
      v = clamp(n, 0, 100);
      b.style.clipPath = `inset(0 0 0 ${v}%)`;
      h.style.left = v + '%';
      w.setAttribute('aria-valuenow', Math.round(v));
    };
    const at = (e) => {
      const o = w.getBoundingClientRect();
      set(((e.clientX - o.left) / o.width) * 100);
    };
    drag(w, { down: at, move: at });
    w.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) {
        e.preventDefault();
        set(v + d * 5);
      }
    });
    set(50);
  },
});
