UI.push({
  id: 'ranked-choice',
  title: 'Ranked choice',
  desc: 'Tap options in order of preference to number them; tap a numbered one to remove it and renumber the rest.',
  html: `<div class="ranked-choice">${['Goa', 'Ladakh', 'Kerala', 'Sikkim'].map((t) => `<button class="o"><i aria-hidden="true"></i>${t}</button>`).join('')}<small><span aria-live="polite">Tap in order of preference</span><button class="x">Reset</button></small></div>`,
  init(r) {
    const os = qa(r, '.o'),
      s = q(r, 'small span');
    let ord = [];
    const up = () => {
      os.forEach((o) => {
        const k = ord.indexOf(o);
        if (k < 0) {
          delete o.dataset.r;
          q(o, 'i').textContent = '';
          o.removeAttribute('aria-label');
        } else {
          o.dataset.r = k + 1;
          q(o, 'i').textContent = k + 1;
          o.setAttribute('aria-label', `${o.textContent.replace(/^\d/, '')}, choice ${k + 1}`);
        }
      });
      s.textContent = ord.length
        ? 'Your order: ' + ord.map((o) => o.lastChild.textContent).join(' › ')
        : 'Tap in order of preference';
    };
    os.forEach(
      (o) =>
        (o.onclick = () => {
          ord = ord.includes(o) ? ord.filter((x) => x != o) : [...ord, o];
          up();
        }),
    );
    q(r, '.x').onclick = () => {
      ord = [];
      up();
    };
  },
});
