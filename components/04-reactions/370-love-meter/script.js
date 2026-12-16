UI.push({
  id: 'love-meter',
  title: 'Love meter',
  desc: 'Each tap pours more red into the heart outline until it is full, then it empties and starts again.',
  html: `<div class="love-meter"><button aria-label="Add love"><svg viewBox="0 0 24 24" width="96" height="96" aria-hidden="true"><defs><clipPath id="love-meter-c"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21z"/></clipPath></defs><rect class="lvl" x="0" y="21" width="24" height="0" fill="#e0245e" clip-path="url(#love-meter-c)"/><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.4C19.5 16.4 12 21 12 21z" fill="none" stroke="#e0245e" stroke-width="1.4"/></svg></button><span aria-live="polite">0% full</span></div>`,
  init(r) {
    const l = q(r, '.lvl'),
      s = q(r, 'span');
    let n = 0;
    q(r, 'button').onclick = () => {
      n = (n + 1) % 6;
      const h = (n / 5) * 17;
      l.setAttribute('y', 21 - h);
      l.setAttribute('height', h);
      s.textContent = n == 5 ? 'Full of love' : n * 20 + '% full';
    };
  },
});
