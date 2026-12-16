UI.push({
  id: 'availability-grid',
  title: 'Paint your availability',
  desc: 'Press and drag across the week grid to paint free hours; starting on a free cell clears instead.',
  html: `<div class="availability-grid"><span>When are you free?</span><div class="g" role="group" aria-label="Availability"></div><p aria-live="polite">0 hours free</p></div>`,
  init(r) {
    const g = q(r, '.g'),
      p = q(r, 'p'),
      D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      H = [9, 10, 11, 12, 13, 14, 15, 16];
    let h = '<i></i>' + D.map((d) => `<b>${d[0]}</b>`).join('');
    H.forEach((x) => {
      h +=
        `<span>${x > 12 ? x - 12 : x}${x >= 12 ? 'p' : 'a'}</span>` +
        D.map(
          (d) =>
            `<button aria-pressed="false" aria-label="${d} ${x > 12 ? x - 12 : x}${x >= 12 ? 'pm' : 'am'}"></button>`,
        ).join('');
    });
    g.innerHTML = h;
    let mode = null;
    const count = () => {
      const n = qa(g, '[aria-pressed="true"]').length;
      p.textContent = `${n} hour${n == 1 ? '' : 's'} free`;
    };
    const paint = (b) => {
      if (b && mode != null) b.setAttribute('aria-pressed', mode);
    };
    g.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      e.preventDefault();
      mode = b.getAttribute('aria-pressed') != 'true';
      paint(b);
      count();
      g.setPointerCapture?.(e.pointerId);
    });
    g.addEventListener('pointermove', (e) => {
      if (mode == null) return;
      const el = document.elementFromPoint?.(e.clientX, e.clientY);
      paint(el && g.contains(el) ? el.closest('button') : null);
      count();
    });
    const end = () => {
      mode = null;
    };
    g.addEventListener('pointerup', end);
    g.addEventListener('pointercancel', end);
    g.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b && e.detail === 0) {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
        count();
      }
    });
  },
});
