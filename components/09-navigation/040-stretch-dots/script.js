UI.push({
  id: 'stretch-dots',
  title: 'Stretch dots',
  desc: 'The active page dot stretches into a pill as the slide changes.',
  html: `<div class="stretch-dots"><div class="sl" aria-live="polite">Slide 1</div><div class="ds" role="tablist" aria-label="Slides">${[0, 1, 2, 3, 4].map((i) => `<button role="tab" aria-label="Slide ${i + 1}" aria-current="${i == 0}"><i></i></button>`).join('')}</div></div>`,
  init(r) {
    const s = q(r, '.sl'),
      bs = qa(r, 'button'),
      C = ['#0a5cff', '#e6261f', '#00a05a', '#1e1c21', '#c2410c'];
    let c = 0;
    const set = (i) => {
      c = i;
      bs.forEach((b, k) => b.setAttribute('aria-current', k == i));
      s.textContent = 'Slide ' + (i + 1);
      s.style.background = C[i];
    };
    bs.forEach((b, i) => (b.onclick = () => set(i)));
    s.onclick = () => set((c + 1) % 5);
    set(0);
  },
});
