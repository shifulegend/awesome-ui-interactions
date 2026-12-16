UI.push({
  id: 'face-rating',
  title: 'Face rating',
  desc: 'Five grey faces; the one you pick comes to life in colour and grows.',
  html: `<div class="face-rating"><div role="radiogroup" aria-label="Rate your stay">${[
    ['😠', 'Terrible'],
    ['🙁', 'Poor'],
    ['😐', 'Okay'],
    ['🙂', 'Good'],
    ['😍', 'Loved it'],
  ]
    .map(([e, t]) => `<button role="radio" aria-checked="false" aria-label="${t}">${e}</button>`)
    .join('')}</div><b aria-live="polite"></b></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      b = q(r, 'b');
    bs.forEach(
      (x) =>
        (x.onclick = () => {
          bs.forEach((y) => y.setAttribute('aria-checked', y == x));
          b.textContent = x.getAttribute('aria-label');
        }),
    );
  },
});
