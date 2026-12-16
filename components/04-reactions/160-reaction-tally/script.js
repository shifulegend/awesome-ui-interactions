UI.push({
  id: 'reaction-tally',
  title: 'Reaction tally',
  desc: 'Tap a reaction to add yours and bump its count; the plus button adds a new reaction to the row.',
  html: `<div class="reaction-tally">${[
    ['👍', 4],
    ['🎉', 2],
    ['👀', 1],
  ]
    .map(
      ([e, n]) =>
        `<button aria-pressed="false" aria-label="${e} ${n}"><span aria-hidden="true">${e}</span><b aria-hidden="true">${n}</b></button>`,
    )
    .join(
      '',
    )}<button class="add" aria-label="Add a reaction">${ic('plus', 14, 2.5)}</button></div>`,
  init(r) {
    const w = q(r, '.reaction-tally'),
      add = q(w, '.add'),
      X = ['🚀', '❤️', '😂', '🙏'];
    let xi = 0;
    const wire = (b) =>
      (b.onclick = () => {
        const on = b.getAttribute('aria-pressed') != 'true',
          n = q(b, 'b');
        const v = +n.textContent + (on ? 1 : -1);
        if (v == 0) {
          b.remove();
          return;
        }
        b.setAttribute('aria-pressed', on);
        n.textContent = v;
        b.setAttribute('aria-label', b.firstChild.textContent + ' ' + v);
        n.classList.remove('bump');
        void n.offsetWidth;
        n.classList.add('bump');
      });
    qa(w, 'button:not(.add)').forEach(wire);
    add.onclick = () => {
      const e = X[xi++ % 4];
      const b = document.createElement('button');
      b.className = 'new';
      b.setAttribute('aria-pressed', 'true');
      b.setAttribute('aria-label', e + ' 1');
      b.innerHTML = `<span aria-hidden="true">${e}</span><b aria-hidden="true">1</b>`;
      w.insertBefore(b, add);
      wire(b);
    };
  },
});
