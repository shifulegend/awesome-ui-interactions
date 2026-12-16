UI.push({
  id: 'speed-dial',
  title: 'Speed dial',
  desc: 'The plus turns into a cross and three actions fan up out of it.',
  html: `<span class="speed-dial-s" aria-live="polite">Tap the blue button</span><div class="speed-dial"><button class="fab" aria-label="New" aria-expanded="false">${ic('plus', 26, 2.4)}</button>${[
    ['chat', 'New chat'],
    ['file', 'Upload file'],
    ['mic', 'Voice note'],
  ]
    .map(
      ([k, t]) =>
        `<div class="it"><span>${t}</span><button aria-label="${t}" tabindex="-1">${ic(k, 20)}</button></div>`,
    )
    .join('')}</div>`,
  init(r) {
    const w = q(r, '.speed-dial'),
      f = q(r, '.fab'),
      its = qa(r, '.it button'),
      s = q(r, '.speed-dial-s');
    const op = (v) => {
      w.classList.toggle('op', v);
      f.setAttribute('aria-expanded', v);
      its.forEach((b) => (b.tabIndex = v ? 0 : -1));
    };
    f.onclick = () => op(!w.classList.contains('op'));
    its.forEach(
      (b) =>
        (b.onclick = () => {
          s.textContent = b.getAttribute('aria-label') + ' chosen';
          op(false);
          f.focus();
        }),
    );
    w.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        op(false);
        f.focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!w.contains(e.target)) op(false);
    });
  },
});
