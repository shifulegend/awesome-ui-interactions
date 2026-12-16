UI.push({
  id: 'swatch-picker',
  title: 'Swatch picker',
  desc: 'A ring springs around the colour you choose and the preview follows.',
  html: `<div class="swatch-picker"><div class="pv">Accent</div><div class="sw" role="radiogroup" aria-label="Accent colour">${[
    ['#0a5cff', 'Blue'],
    ['#e6261f', 'Red'],
    ['#00a05a', 'Green'],
    ['#c2410c', 'Rust'],
    ['#7c3aed', 'Violet'],
    ['#1e1c21', 'Ink'],
  ]
    .map(
      ([c, n], i) =>
        `<button role="radio" aria-checked="${i == 0}" aria-label="${n}" style="background:${c}" data-c="${c}" tabindex="${i ? -1 : 0}"></button>`,
    )
    .join('')}</div></div>`,
  init(r) {
    const pv = q(r, '.pv'),
      bs = qa(r, '.sw button');
    let c = 0;
    const set = (i, f) => {
      c = i;
      bs.forEach((b, k) => {
        b.setAttribute('aria-checked', k == i);
        b.tabIndex = k == i ? 0 : -1;
      });
      pv.style.background = bs[i].dataset.c;
      pv.textContent = bs[i].getAttribute('aria-label');
      f && bs[i].focus();
    };
    bs.forEach((b, i) => (b.onclick = () => set(i)));
    q(r, '.sw').addEventListener('keydown', (e) => {
      const d = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
      if (d) {
        e.preventDefault();
        set((c + d + 6) % 6, 1);
      }
    });
    set(0);
  },
});
