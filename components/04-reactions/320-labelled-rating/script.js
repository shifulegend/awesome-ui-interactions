UI.push({
  id: 'labelled-rating',
  title: 'Rating with words',
  desc: 'As you hover the stars, a word slides in under them saying what that number means.',
  html: `<div class="labelled-rating"><div role="radiogroup" aria-label="Rate the recipe">${['Poor', 'Fair', 'Good', 'Very good', 'Excellent'].map((t) => `<button role="radio" aria-checked="false" aria-label="${t}">${ic('star', 28, 2)}</button>`).join('')}</div><b aria-live="polite"><span>Hover to rate</span></b></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      b = q(r, 'b');
    let set = -1;
    const show = (k) => {
      bs.forEach((x, j) => x.classList.toggle('hot', j <= k));
      const t = k < 0 ? 'Hover to rate' : bs[k].getAttribute('aria-label');
      if (b.textContent != t) b.innerHTML = `<span>${t}</span>`;
    };
    bs.forEach((x, k) => {
      x.addEventListener('pointerenter', () => show(k));
      x.addEventListener('focus', () => show(k));
      x.onclick = () => {
        set = k;
        bs.forEach((y, j) => y.setAttribute('aria-checked', j == k));
        show(k);
      };
    });
    q(r, 'div').addEventListener('pointerleave', () => show(set));
  },
});
