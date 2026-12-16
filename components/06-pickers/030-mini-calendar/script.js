UI.push({
  id: 'mini-calendar',
  title: 'Month calendar',
  desc: 'A compact month grid: arrows slide between months, and the arrow keys move the selected day like a real date picker.',
  html: `<div class="mini-calendar"><header><button class="pv" aria-label="Previous month">${ic('chR', 16, 2.5).replace('<svg', '<svg style="rotate:180deg"')}</button><span aria-live="polite"></span><button class="nx" aria-label="Next month">${ic('chR', 16, 2.5)}</button></header><div class="g" role="grid"></div></div>`,
  init(r) {
    const g = q(r, '.g'),
      lab = q(r, 'header span'),
      T = new Date();
    T.setHours(0, 0, 0, 0);
    let sel = new Date(T),
      view = new Date(T.getFullYear(), T.getMonth(), 1);
    const fm = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }),
      fd = new Intl.DateTimeFormat('en', { dateStyle: 'full' });
    const draw = (dir, focus) => {
      lab.textContent = fm.format(view);
      const s = new Date(view);
      s.setDate(1 - ((view.getDay() + 6) % 7));
      let h = 'MTWTFSS'
        .split('')
        .map((d) => `<b>${d}</b>`)
        .join('');
      for (let k = 0; k < 42; k++) {
        const d = new Date(s);
        d.setDate(s.getDate() + k);
        const on = +d == +sel;
        h += `<button data-t="${+d}" class="${d.getMonth() != view.getMonth() ? 'o' : ''} ${+d == +T ? 't' : ''}" aria-selected="${on}" tabindex="${on ? 0 : -1}" aria-label="${fd.format(d)}">${d.getDate()}</button>`;
      }
      g.innerHTML = h;
      g.classList.remove('slideL', 'slideR');
      if (dir) {
        void g.offsetWidth;
        g.classList.add(dir);
      }
      if (focus) q(g, '[aria-selected="true"]')?.focus();
    };
    const pick = (d, f) => {
      const dir =
        d.getMonth() != view.getMonth() || d.getFullYear() != view.getFullYear()
          ? d > view
            ? 'slideL'
            : 'slideR'
          : '';
      sel = d;
      view = new Date(d.getFullYear(), d.getMonth(), 1);
      draw(dir, f);
    };
    g.onclick = (e) => {
      const b = e.target.closest('button');
      if (b) pick(new Date(+b.dataset.t), true);
    };
    g.onkeydown = (e) => {
      const m = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (m) {
        e.preventDefault();
        const d = new Date(sel);
        d.setDate(d.getDate() + m);
        pick(d, true);
      }
    };
    q(r, '.pv').onclick = () => {
      view.setMonth(view.getMonth() - 1);
      draw('slideR');
    };
    q(r, '.nx').onclick = () => {
      view.setMonth(view.getMonth() + 1);
      draw('slideL');
    };
    draw();
  },
});
