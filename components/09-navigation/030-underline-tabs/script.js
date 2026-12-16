UI.push({
  id: 'underline-tabs',
  title: 'Underline tabs',
  desc: 'A single underline slides and resizes to fit the tab you pick.',
  html: `<div><div class="underline-tabs" role="tablist">${['Chat', 'Files', 'Memory', 'Logs'].map((t, i) => `<button role="tab" aria-selected="${i == 0}" tabindex="${i ? -1 : 0}">${t}</button>`).join('')}<span class="u"></span></div><p class="underline-tabs-p">Your recent conversations.</p></div>`,
  init(r) {
    const w = q(r, '.underline-tabs'),
      u = q(r, '.u'),
      bs = qa(r, 'button'),
      p = q(r, '.underline-tabs-p'),
      T = [
        'Your recent conversations.',
        'Files you attached to chats.',
        'Facts the assistant keeps between sessions.',
        'Timestamped request and reply logs.',
      ];
    let c = 0;
    const set = (i) => {
      c = i;
      bs.forEach((b, k) => {
        b.setAttribute('aria-selected', k == i);
        b.tabIndex = k == i ? 0 : -1;
      });
      u.style.left = bs[i].offsetLeft + 'px';
      u.style.width = bs[i].offsetWidth + 'px';
      p.textContent = T[i];
    };
    bs.forEach((b, i) => (b.onclick = () => set(i)));
    w.addEventListener('keydown', (e) => {
      const d = e.key == 'ArrowRight' ? 1 : e.key == 'ArrowLeft' ? -1 : 0;
      if (d) {
        e.preventDefault();
        set((c + d + 4) % 4);
        bs[c].focus();
      }
    });
    const ro37 = new ResizeObserver(() => set(c));
    ro37.observe(w);
    set(c);
  },
});
