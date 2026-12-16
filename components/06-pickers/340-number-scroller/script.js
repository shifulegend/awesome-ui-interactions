UI.push({
  id: 'number-scroller',
  title: 'Ruler scroller',
  desc: 'Drag the ruler sideways under a fixed needle to pick a value, the way weight and height pickers work on phones.',
  html: `<div class="number-scroller"><output aria-live="polite">68 kg</output><div class="ru" tabindex="0" role="slider" aria-label="Weight in kilograms" aria-valuemin="30" aria-valuemax="150"><div class="tk"></div></div><span>Drag or use arrow keys</span></div>`,
  init(r) {
    const ru = q(r, '.ru'),
      tk = q(r, '.tk'),
      o = q(r, 'output'),
      MIN = 30,
      MAX = 150;
    tk.innerHTML = [...Array(MAX - MIN + 1)]
      .map((_, k) => `<i class="${(k + MIN) % 5 == 0 ? 'm' : ''}"></i>`)
      .join('');
    let v = 68,
      sx = 0,
      sv = 0;
    const set = (n) => {
      v = clamp(Math.round(n), MIN, MAX);
      tk.style.setProperty('--x', v - MIN);
      o.textContent = v + ' kg';
      ru.setAttribute('aria-valuenow', v);
    };
    drag(ru, {
      down: (e) => {
        sx = e.clientX;
        sv = v;
      },
      move: (e) => set(sv - (e.clientX - sx) / 12),
    });
    ru.onkeydown = (e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) {
        e.preventDefault();
        set(v + d);
      }
    };
    set(68);
  },
});
