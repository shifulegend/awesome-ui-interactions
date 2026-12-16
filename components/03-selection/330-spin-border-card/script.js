UI.push({
  id: 'spin-border-card',
  title: 'Spinning border pick',
  desc: 'The chosen card gets a rainbow border that keeps circling around its edge.',
  html: `<div class="spin-border-card" role="radiogroup" aria-label="Theme">${[
    ['☀', 'Light'],
    ['☾', 'Dark'],
  ]
    .map(
      ([g, t], i) =>
        `<button role="radio" aria-checked="${i == 0}"><span><b aria-hidden="true">${g}</b>${t}</span></button>`,
    )
    .join('')}</div>`,
  init(r) {
    const bs = qa(r, 'button');
    bs.forEach(
      (b) => (b.onclick = () => bs.forEach((x) => x.setAttribute('aria-checked', x == b))),
    );
  },
});
