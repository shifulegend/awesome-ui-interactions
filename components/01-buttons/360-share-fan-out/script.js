UI.push({
  id: 'share-fan-out',
  title: 'Share fan-out',
  desc: 'The share button opens into a row of places to send to, each popping in just after the last.',
  html: `<div class="share-fan-out"><button class="ib tg" aria-expanded="false" aria-label="Share">${ic('plus', 22, 2.4)}</button><div class="o">${[
    ['M', '#e6261f'],
    ['X', '#111'],
    ['in', '#0a66c2'],
    ['@', '#00a05a'],
  ]
    .map(
      ([t, c], i) =>
        `<button style="background:${c};--i:${i}" tabindex="-1" aria-label="Share to ${t}">${t}</button>`,
    )
    .join('')}</div><p aria-live="polite"></p></div>`,
  init(r) {
    const w = q(r, '.share-fan-out'),
      t = q(w, '.tg'),
      os = qa(w, '.o button'),
      p = q(w, 'p');
    const set = (v) => {
      w.toggleAttribute('data-open', v);
      t.setAttribute('aria-expanded', v);
      os.forEach((o) => (o.tabIndex = v ? 0 : -1));
    };
    t.onclick = () => set(!w.hasAttribute('data-open'));
    os.forEach(
      (o) =>
        (o.onclick = () => {
          p.textContent = o.getAttribute('aria-label').replace('Share to ', 'Shared to ');
          set(false);
          t.focus();
        }),
    );
  },
});
