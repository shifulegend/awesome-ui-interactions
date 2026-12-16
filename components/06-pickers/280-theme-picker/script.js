UI.push({
  id: 'theme-picker',
  title: 'Theme preview tiles',
  desc: 'Light, dark and system shown as tiny screens instead of words, with arrow keys moving between them.',
  html: `<div class="theme-picker" role="radiogroup" aria-label="Appearance">${[
    ['l', 'Light'],
    ['d', 'Dark'],
    ['s', 'System'],
  ]
    .map(
      ([c, n], k) =>
        `<button role="radio" aria-checked="${k == 2}" tabindex="${k == 2 ? 0 : -1}"><span class="t ${c}" aria-hidden="true"><i></i><i></i><i></i></span>${n}</button>`,
    )
    .join('')}</div>`,
  init(r) {
    const bs = qa(r, 'button');
    const pick = (b) => {
      bs.forEach((x) => {
        x.setAttribute('aria-checked', x == b);
        x.tabIndex = x == b ? 0 : -1;
      });
    };
    bs.forEach((b, k) => {
      b.onclick = () => pick(b);
      b.onkeydown = (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d) {
          e.preventDefault();
          const n = bs[(k + d + 3) % 3];
          pick(n);
          n.focus();
        }
      };
    });
  },
});
