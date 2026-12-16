UI.push({
  id: 'half-star-rating',
  title: 'Half-star rating',
  desc: 'Hover over the left or right half of a star to rate in half steps; arrow keys move by a half too.',
  html: `<div class="half-star-rating"><div class="s" role="slider" tabindex="0" aria-label="Rating" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3.5" aria-valuetext="3.5 stars">${Array.from({ length: 5 }, (_, k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="hsr${k}"><rect class="cl" width="0" height="24"/></clipPath></defs><path class="bg" d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/><path class="fg" clip-path="url(#hsr${k})" d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>`).join('')}</div><b aria-hidden="true">3.5</b></div>`,
  init(r) {
    const s = q(r, '.s'),
      cl = qa(s, '.cl'),
      b = q(r, 'b');
    let val = 3.5;
    const paint = (v) => {
      cl.forEach((c, k) => c.setAttribute('width', 24 * clamp(v - k, 0, 1)));
      b.textContent = v.toFixed(1);
    };
    const at = (e) => {
      const R = s.getBoundingClientRect();
      return clamp(Math.ceil(((e.clientX - R.left) / R.width) * 10) / 2, 0.5, 5);
    };
    const set = (v) => {
      val = v;
      s.setAttribute('aria-valuenow', v);
      s.setAttribute('aria-valuetext', v + ' stars');
      paint(v);
    };
    s.addEventListener('pointermove', (e) => paint(at(e)));
    s.addEventListener('pointerleave', () => paint(val));
    s.addEventListener('click', (e) => set(at(e)));
    s.addEventListener('keydown', (e) => {
      const d =
        e.key == 'ArrowRight' || e.key == 'ArrowUp'
          ? 0.5
          : e.key == 'ArrowLeft' || e.key == 'ArrowDown'
            ? -0.5
            : 0;
      if (d) {
        e.preventDefault();
        set(clamp(val + d, 0, 5));
      }
    });
    paint(val);
  },
});
