UI.push({
  id: 'drag-to-check',
  title: 'Drag to tick',
  desc: 'Press on one box and drag down the list to tick or untick every box you pass.',
  html: `<div class="drag-to-check"><ul role="group" aria-label="Days">${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((t) => `<li role="checkbox" aria-checked="false" tabindex="0"><span aria-hidden="true">${ic('check', 12, 3)}</span>${t}</li>`).join('')}</ul><p>Drag across the boxes</p></div>`,
  init(r) {
    const ls = qa(r, 'li'),
      ul = q(r, 'ul');
    let to = null;
    const set = (l) => l.setAttribute('aria-checked', to);
    const at = (e) => {
      const el = document.elementFromPoint?.(e.clientX, e.clientY);
      return el && el.closest('li');
    };
    ls.forEach((l) => {
      l.addEventListener('pointerdown', (e) => {
        to = l.getAttribute('aria-checked') != 'true';
        set(l);
        ul.setPointerCapture?.(e.pointerId);
      });
      l.addEventListener('keydown', (e) => {
        if (e.key == ' ') {
          e.preventDefault();
          l.setAttribute('aria-checked', l.getAttribute('aria-checked') != 'true');
        }
      });
    });
    ul.addEventListener('pointermove', (e) => {
      if (to == null) return;
      const l = at(e);
      if (l && ul.contains(l)) set(l);
    });
    ul.addEventListener('pointerup', () => (to = null));
    ul.addEventListener('pointercancel', () => (to = null));
  },
});
