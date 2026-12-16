UI.push({
  id: 'thumb-scale',
  title: 'Thumb scale',
  desc: 'Five thumbs that rotate from straight down to straight up, so the angle itself shows the answer.',
  html: `<div class="thumb-scale"><div role="radiogroup" aria-label="How useful was the session?">${[
    ['Not useful', 180, '#e6261f'],
    ['Slightly', 135, '#ff7a00'],
    ['Somewhat', 90, '#ffb400'],
    ['Useful', 45, '#7cb342'],
    ['Very useful', 0, '#00a05a'],
  ]
    .map(
      ([t, a, c]) =>
        `<button role="radio" aria-checked="false" aria-label="${t}" style="--r:${a}deg;--c:${c}">${ic('thumb', 18, 2)}</button>`,
    )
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
