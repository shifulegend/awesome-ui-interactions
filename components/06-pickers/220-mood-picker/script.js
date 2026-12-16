UI.push({
  id: 'mood-picker',
  title: 'Mood check-in',
  desc: 'Five faces start grey; the one you pick fills with colour and grows, and a word names the mood.',
  html: `<div class="mood-picker"><span>How was your day?</span><div class="f" role="radiogroup" aria-label="Mood">${[
    ['😣', 'Rough'],
    ['😕', 'Meh'],
    ['😐', 'Okay'],
    ['🙂', 'Good'],
    ['😄', 'Great'],
  ]
    .map(([e, n]) => `<button role="radio" aria-checked="false" aria-label="${n}">${e}</button>`)
    .join('')}</div><p aria-live="polite"></p></div>`,
  init(r) {
    const bs = qa(r, '.f button'),
      p = q(r, 'p');
    bs.forEach((b, k) => {
      b.onclick = () => {
        bs.forEach((x) => x.setAttribute('aria-checked', x == b));
        p.outerHTML = `<p aria-live="polite" style="--a:mood-picker-in">${b.getAttribute('aria-label')}</p>`;
      };
      b.onkeydown = (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) {
          e.preventDefault();
          const n = bs[clamp(k + d, 0, 4)];
          n.focus();
          n.click();
        }
      };
    });
    Object.defineProperty(r, '_p', { get: () => q(r, 'p') });
  },
});
