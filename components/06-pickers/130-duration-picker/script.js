UI.push({
  id: 'duration-picker',
  title: 'Duration picker',
  desc: 'Hours and minutes step up and down with a rolling digit, and minutes carry over into hours past 55.',
  html: `<div class="duration-picker"><span>Timer length</span><div class="row2"><div class="u" data-u="h"><button aria-label="More hours">${ic('chD', 14, 2.5).replace('<svg', '<svg style="rotate:180deg"')}</button><output aria-live="polite" aria-label="Hours"><span>0</span></output><button aria-label="Fewer hours">${ic('chD', 14, 2.5)}</button><small>hours</small></div><div class="u" data-u="m"><button aria-label="More minutes">${ic('chD', 14, 2.5).replace('<svg', '<svg style="rotate:180deg"')}</button><output aria-live="polite" aria-label="Minutes"><span>25</span></output><button aria-label="Fewer minutes">${ic('chD', 14, 2.5)}</button><small>minutes</small></div></div><div class="pre"><button data-m="5">5 min</button><button data-m="25">25 min</button><button data-m="90">1 h 30</button></div></div>`,
  init(r) {
    let t = 25;
    const [oh, om] = qa(r, 'output');
    const put = (o, v, dir) => {
      if (o.textContent == String(v)) return;
      o.innerHTML = `<span style="--a:${dir > 0 ? 'duration-picker-up' : 'duration-picker-dn'}">${v}</span>`;
    };
    const set = (n, dir) => {
      t = clamp(n, 0, 23 * 60 + 55);
      put(oh, Math.floor(t / 60), dir);
      put(om, String(t % 60).padStart(2, '0'), dir);
    };
    qa(r, '.u').forEach((u) => {
      const st = u.dataset.u == 'h' ? 60 : 5,
        [up, dn] = qa(u, 'button');
      up.onclick = () => set(t + st, 1);
      dn.onclick = () => set(t - st, -1);
    });
    qa(r, '.pre button').forEach(
      (b) => (b.onclick = () => set(+b.dataset.m, +b.dataset.m > t ? 1 : -1)),
    );
    set(25, 1);
  },
});
