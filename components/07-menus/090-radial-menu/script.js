UI.push({
  id: 'radial-menu',
  title: 'Radial menu',
  desc: 'Press and hold the button, slide toward an option and let go to choose it; a simple click opens it for normal tapping.',
  html: `<div class="radial-menu"><button class="hub" aria-haspopup="menu" aria-expanded="false" aria-label="Quick add">${ic('plus', 22, 2.5)}</button>${[
    ['img', 'Photo'],
    ['mic', 'Voice note'],
    ['file', 'File'],
    ['pin', 'Location'],
    ['edit', 'Note'],
  ]
    .map(
      ([i, n], k) =>
        `<button class="it" role="menuitem" style="--k:${k};--x:${Math.round(Math.sin((k * 72 * Math.PI) / 180) * 72)}px;--y:${Math.round(-Math.cos((k * 72 * Math.PI) / 180) * 72)}px" aria-label="${n}" tabindex="-1">${ic(i, 18, 2)}</button>`,
    )
    .join('')}<output aria-live="polite">Hold, slide, release</output></div>`,
  init(r) {
    const w = q(r, '.radial-menu'),
      hub = q(r, '.hub'),
      I = qa(r, '.it'),
      o = q(r, 'output');
    let hold = false,
      moved = false,
      hot = null,
      c = { x: 0, y: 0 };
    const open = (x) => {
      w.classList.toggle('open', x);
      hub.setAttribute('aria-expanded', x);
      I.forEach((i) => (i.tabIndex = x ? 0 : -1));
    };
    const pick = (i) => {
      o.textContent = 'Added: ' + i.getAttribute('aria-label');
      open(false);
      hub.focus();
    };
    hub.addEventListener('pointerdown', (e) => {
      const R = hub.getBoundingClientRect();
      c = { x: R.left + R.width / 2, y: R.top + R.height / 2 };
      hold = true;
      moved = false;
      open(true);
      hub.setPointerCapture?.(e.pointerId);
    });
    hub.addEventListener('pointermove', (e) => {
      if (!hold) return;
      const dx = e.clientX - c.x,
        dy = e.clientY - c.y,
        d = Math.hypot(dx, dy);
      if (d < 24) {
        hot = null;
      } else {
        moved = true;
        const a = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
        hot = I[Math.round(a / 72) % 5];
      }
      I.forEach((i) => i.classList.toggle('hot', i == hot));
    });
    hub.addEventListener('pointerup', () => {
      if (!hold) return;
      hold = false;
      I.forEach((i) => i.classList.remove('hot'));
      if (hot) {
        pick(hot);
        hot = null;
      } else if (moved) open(false);
    });
    hub.onclick = (e) => {
      if (e.detail === 0) open(!w.classList.contains('open'));
    };
    I.forEach((i) => (i.onclick = () => pick(i)));
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        open(false);
        hub.focus();
      }
    });
    outside(r, () => open(false));
  },
});
