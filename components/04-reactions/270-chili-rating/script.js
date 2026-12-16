UI.push({
  id: 'chili-rating',
  title: 'Spice level',
  desc: 'Pick how hot you want it; the chillies light up and the label goes from mild to fiery.',
  html: `<div class="chili-rating"><div role="radiogroup" aria-label="Spice level">${['Mild', 'Medium', 'Hot', 'Very hot', 'Fiery'].map((t) => `<button role="radio" aria-checked="false" aria-label="${t}">🌶️</button>`).join('')}</div><b aria-live="polite">Pick a spice level</b></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      b = q(r, 'b');
    bs.forEach(
      (x, k) =>
        (x.onclick = () => {
          bs.forEach((y, j) => {
            y.classList.toggle('on', j <= k);
            y.setAttribute('aria-checked', j == k);
          });
          b.textContent = x.getAttribute('aria-label');
        }),
    );
  },
});
