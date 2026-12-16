UI.push({
  id: 'gooey-radio',
  title: 'Gooey radio',
  desc: 'The selection blob stretches like liquid from one option to the next.',
  html: `<div class="gooey-radio" role="radiogroup" aria-label="Guests"><div class="bl"><i></i><i></i></div>${[1, 2, 3, 4].map((n, i) => `<button role="radio" aria-checked="${i == 0}">${n}</button>`).join('')}<svg aria-hidden="true"><filter id="gooey-radio-f"><feGaussianBlur in="SourceGraphic" stdDeviation="6"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></svg></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      is = qa(r, '.bl i');
    const go = (b) => {
      bs.forEach((x) => {
        x.setAttribute('aria-checked', x == b);
        x.tabIndex = x == b ? 0 : -1;
      });
      is.forEach((i) => (i.style.left = b.offsetLeft + 'px'));
    };
    bs.forEach((b, k) => {
      b.onclick = () => go(b);
      b.onkeydown = (e) => {
        const d = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
        if (d) {
          e.preventDefault();
          const n = bs[(k + d + 4) % 4];
          go(n);
          n.focus();
        }
      };
    });
    later(30, () => go(bs[0]));
  },
});
