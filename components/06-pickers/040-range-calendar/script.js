UI.push({
  id: 'range-calendar',
  title: 'Date range picker',
  desc: 'Pick a start and an end; while choosing the end, the range previews under your pointer and the night count updates.',
  html: `<div class="range-calendar"><p><span></span><small aria-live="polite">Pick check-in</small></p><div class="g"></div></div>`,
  init(r) {
    const g = q(r, '.g'),
      h = q(r, 'p span'),
      st = q(r, 'small'),
      T = new Date();
    T.setHours(0, 0, 0, 0);
    const v = new Date(T.getFullYear(), T.getMonth(), 1);
    h.textContent = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(v);
    let a = null,
      b = null,
      hov = null;
    const n = new Date(v.getFullYear(), v.getMonth() + 1, 0).getDate(),
      off = (v.getDay() + 6) % 7;
    const draw = () => {
      const lo = a,
        hi = b ?? (a && hov && hov > a ? hov : null);
      let x =
        'MTWTFSS'
          .split('')
          .map((d) => `<b>${d}</b>`)
          .join('') + '<span></span>'.repeat(off);
      for (let d = 1; d <= n; d++) {
        const c = [];
        if (d == a) c.push('s');
        if (d == b) c.push('e');
        if (lo && hi && d > lo && d < hi) c.push(b ? 'in' : 'pv');
        if (lo && hi && hi != lo) c.push('r');
        x += `<button data-d="${d}" class="${c.join(' ')}" aria-pressed="${d == a || d == b}" aria-label="Day ${d}">${d}</button>`;
      }
      g.innerHTML = x;
      st.textContent = !a
        ? 'Pick check-in'
        : !b
          ? 'Pick check-out'
          : `${b - a} night${b - a > 1 ? 's' : ''}`;
    };
    g.onclick = (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      const d = +t.dataset.d;
      if (!a || b || d <= a) {
        a = d;
        b = null;
      } else b = d;
      draw();
    };
    g.onpointerover = (e) => {
      const t = e.target.closest('button');
      const d = t ? +t.dataset.d : null;
      if (a && !b && d != hov) {
        hov = d;
        draw();
      }
    };
    draw();
  },
});
