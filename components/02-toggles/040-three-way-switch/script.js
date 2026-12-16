UI.push({
  id: 'three-way-switch',
  title: 'Three-way switch',
  desc: 'Off, Auto and On on one track; the knob springs to each stop.',
  html: `<div class="three-way-switch"><div class="tr" role="radiogroup" aria-label="Sync" data-v="1"><span class="kn"></span>${['Off', 'Auto', 'On'].map((t, i) => `<button role="radio" aria-checked="${i == 1}" tabindex="${i == 1 ? 0 : -1}">${t}</button>`).join('')}</div><p>Sync: Auto</p></div>`,
  init(r) {
    const tr = q(r, '.tr'),
      kn = q(r, '.kn'),
      bs = qa(r, 'button'),
      p = q(r, 'p');
    let v = 1;
    const set = (n, f) => {
      v = n;
      tr.dataset.v = n;
      kn.style.translate = `${n * 58}px 0`;
      bs.forEach((b, i) => {
        b.setAttribute('aria-checked', i == n);
        b.tabIndex = i == n ? 0 : -1;
      });
      p.textContent = 'Sync: ' + bs[n].textContent;
      f && bs[n].focus();
    };
    bs.forEach((b, i) => (b.onclick = () => set(i)));
    tr.addEventListener('keydown', (e) => {
      const d = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
      if (d) {
        e.preventDefault();
        set(clamp(v + d, 0, 2), 1);
      }
    });
    set(1);
  },
});
