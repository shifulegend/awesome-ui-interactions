UI.push({
  id: 'clock-dial',
  title: 'Clock dial',
  desc: 'Drag the hand round the clock face, or click a number, to choose the hour; arrow keys work too.',
  html: `<div class="clock-dial"><output aria-live="polite">3:00</output><div class="face" tabindex="0" role="slider" aria-label="Hour" aria-valuemin="1" aria-valuemax="12"><i class="hand"></i></div><span>Pick an hour</span></div>`,
  init(r) {
    const w = q(r, '.clock-dial'),
      f = q(r, '.face'),
      o = q(r, 'output');
    let h = 3;
    for (let k = 1; k <= 12; k++) {
      const a = (k * 30 * Math.PI) / 180;
      f.insertAdjacentHTML(
        'beforeend',
        `<span style="left:${50 + 38 * Math.sin(a)}%;top:${50 - 38 * Math.cos(a)}%" data-h="${k}">${k}</span>`,
      );
    }
    const set = (n) => {
      h = ((n - 1 + 12) % 12) + 1;
      f.style.setProperty('--a', h * 30);
      o.textContent = h + ':00';
      f.setAttribute('aria-valuenow', h);
      qa(f, 'span').forEach((s) => s.classList.toggle('on', +s.dataset.h == h));
    };
    const at = (e) => {
      const R = f.getBoundingClientRect();
      const a = Math.atan2(e.clientX - R.left - R.width / 2, -(e.clientY - R.top - R.height / 2));
      return Math.round((((a * 180) / Math.PI + 360) % 360) / 30) || 12;
    };
    drag(f, {
      down: (e) => {
        w.classList.add('drag');
        set(at(e));
      },
      move: (e) => set(at(e)),
      up: () => w.classList.remove('drag'),
    });
    f.onkeydown = (e) => {
      const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
      if (d) {
        e.preventDefault();
        set(h + d);
      }
    };
    set(3);
  },
});
