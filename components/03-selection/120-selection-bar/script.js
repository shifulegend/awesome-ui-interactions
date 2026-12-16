UI.push({
  id: 'selection-bar',
  title: 'Selection bar',
  desc: 'As soon as one tile is picked, an action bar slides up with a live count and a clear button.',
  html: `<div class="selection-bar"><div class="g">${Array.from({ length: 6 }, (_, i) => `<button aria-pressed="false" aria-label="Photo ${i + 1}" style="background:hsl(${i * 50} 60% 75%)"></button>`).join('')}</div><div class="bar"><span aria-live="polite">0 selected</span><button class="x">Clear</button></div></div>`,
  init(r) {
    const w = q(r, '.selection-bar'),
      ts = qa(w, '.g button'),
      s = q(w, '.bar span');
    const up = () => {
      const n = ts.filter((t) => t.getAttribute('aria-pressed') == 'true').length;
      s.textContent = n + ' selected';
      w.classList.toggle('has', n > 0);
    };
    ts.forEach(
      (t) =>
        (t.onclick = () => {
          t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') != 'true');
          up();
        }),
    );
    q(w, '.x').onclick = () => {
      ts.forEach((t) => t.setAttribute('aria-pressed', 'false'));
      up();
    };
  },
});
