UI.push({
  id: 'sticker-slap',
  title: 'Sticker slap',
  desc: 'Pick a sticker and tap anywhere on the board to slap it down at a random tilt.',
  html: `<div class="sticker-slap"><p>Tap the board to add a sticker</p><div class="row" role="radiogroup" aria-label="Sticker">${['🔥', '💯', '✨', '👏'].map((e, i) => `<button role="radio" aria-pressed="${i == 0}" aria-checked="${i == 0}" aria-label="${e}">${e}</button>`).join('')}</div></div>`,
  init(r) {
    const w = q(r, '.sticker-slap'),
      bs = qa(w, '.row button'),
      p = q(w, 'p');
    let cur = '🔥';
    bs.forEach(
      (b) =>
        (b.onclick = (e) => {
          e.stopPropagation();
          cur = b.textContent;
          bs.forEach((x) => {
            x.setAttribute('aria-pressed', x == b);
            x.setAttribute('aria-checked', x == b);
          });
        }),
    );
    w.addEventListener('click', (e) => {
      if (e.target.closest('.row')) return;
      const R = w.getBoundingClientRect();
      const i = document.createElement('i');
      i.textContent = cur;
      i.style.left = (e.clientX ? e.clientX - R.left : 120) - 22 + 'px';
      i.style.top = (e.clientY ? e.clientY - R.top : 90) - 26 + 'px';
      i.style.rotate = Math.random() * 40 - 20 + 'deg';
      w.insertBefore(i, q(w, '.row'));
      p.hidden = true;
      const all = qa(w, 'i');
      if (all.length > 12) all[0].remove();
    });
  },
});
