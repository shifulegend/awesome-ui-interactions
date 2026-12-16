UI.push({
  id: 'fan-spin',
  title: 'Fan speed',
  desc: 'Pick a speed and the blades spin up or slow down to match.',
  html: `<div class="fan-spin"><svg viewBox="0 0 80 80" width="96" height="96" aria-hidden="true"><g class="bl" fill="currentColor">${[0, 120, 240].map((a) => `<path transform="rotate(${a} 40 40)" d="M40 40C36 26 38 12 46 10c6-1 7 8 3 16-2 5-6 10-9 14z"/>`).join('')}</g><circle cx="40" cy="40" r="6" fill="var(--bg)" stroke="currentColor" stroke-width="3"/></svg><div class="row" role="group" aria-label="Fan speed">${['Off', '1', '2', '3'].map((t, i) => `<button aria-pressed="${i == 0}" data-s="${i}">${t}</button>`).join('')}</div></div>`,
  init(r) {
    const w = q(r, '.fan-spin'),
      bs = qa(w, '.row button');
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          bs.forEach((x) => x.setAttribute('aria-pressed', x == b));
          w.className = 'fan-spin' + (b.dataset.s > 0 ? ' s' + b.dataset.s : '');
        }),
    );
  },
});
