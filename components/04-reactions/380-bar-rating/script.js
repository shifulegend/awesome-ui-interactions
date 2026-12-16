UI.push({
  id: 'bar-rating',
  title: 'Bar rating',
  desc: 'Ten rising bars like a signal meter; drag or use the arrow keys to set a score from 1 to 10.',
  html: `<div class="bar-rating"><div class="s" role="slider" tabindex="0" aria-label="Score" aria-valuemin="1" aria-valuemax="10" aria-valuenow="6">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i + 1}"></i>`).join('')}</div><b aria-hidden="true">6 / 10</b></div>`,
  init(r) {
    const s = q(r, '.s'),
      is = qa(s, 'i'),
      b = q(r, 'b');
    let v = 6;
    const set = (n) => {
      v = clamp(n, 1, 10);
      is.forEach((x, k) => {
        x.classList.toggle('on', k < v);
        x.classList.toggle('top', k == v - 1);
      });
      s.setAttribute('aria-valuenow', v);
      b.textContent = v + ' / 10';
    };
    const at = (e) => {
      const R = s.getBoundingClientRect();
      return R.width ? Math.ceil(((e.clientX - R.left) / R.width) * 10) : v;
    };
    drag(s, { down: (e) => set(at(e)), move: (e) => set(at(e)) });
    s.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) {
        e.preventDefault();
        set(v + d);
      }
    });
    set(v);
  },
});
