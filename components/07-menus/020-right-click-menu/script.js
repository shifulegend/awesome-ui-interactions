UI.push({
  id: 'right-click-menu',
  title: 'Right-click menu',
  desc: 'Right-click or long-press the area and a menu opens at the pointer.',
  html: `<div class="right-click-menu" tabindex="0" aria-label="Context menu area. Press Shift F10 for the menu.">Right-click, or press and hold, anywhere in this box<div class="cm" role="menu">${[['Reply', 'R'], ['Copy text', 'C'], ['Quote', 'Q'], ['---'], ['Delete', '⌫']].map(([t, k]) => (t == '---' ? '<hr>' : `<button role="menuitem">${t}<kbd>${k}</kbd></button>`)).join('')}</div></div><p class="hint" aria-live="polite"></p>`,
  init(r) {
    const a = q(r, '.right-click-menu'),
      m = q(r, '.cm'),
      h = q(r, '.hint');
    let lp;
    const open = (x, y) => {
      const o = a.getBoundingClientRect();
      const L = clamp(x - o.left, 4, o.width - 172),
        T = clamp(y - o.top, 4, o.height - m.offsetHeight - 4);
      m.style.left = L + 'px';
      m.style.top = T + 'px';
      m.style.transformOrigin = `${x - o.left - L}px ${y - o.top - T}px`;
      m.classList.add('op');
      q(m, 'button').focus({ preventScroll: true });
    };
    const close = () => m.classList.remove('op');
    a.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      open(e.clientX, e.clientY);
    });
    a.addEventListener('pointerdown', (e) => {
      if (e.pointerType == 'touch') {
        lp = later(500, () => open(e.clientX, e.clientY));
      }
      if (!m.contains(e.target)) close();
    });
    ['pointerup', 'pointercancel', 'pointermove'].forEach((k) =>
      a.addEventListener(k, (e) => {
        if (k != 'pointermove' || Math.abs(e.movementX) + Math.abs(e.movementY) > 4)
          clearTimeout(lp);
      }),
    );
    a.addEventListener('keydown', (e) => {
      if ((e.shiftKey && e.key == 'F10') || e.key == 'ContextMenu') {
        e.preventDefault();
        const o = a.getBoundingClientRect();
        open(o.left + o.width / 2 - 80, o.top + 30);
      }
      if (e.key == 'Escape') {
        close();
        a.focus();
      }
      if (m.classList.contains('op') && /Arrow(Up|Down)/.test(e.key)) {
        e.preventDefault();
        const bs = qa(m, 'button'),
          i = bs.indexOf(document.activeElement);
        bs[(i + (e.key == 'ArrowDown' ? 1 : -1) + bs.length) % bs.length].focus();
      }
    });
    qa(m, 'button').forEach(
      (b) =>
        (b.onclick = (e) => {
          e.stopPropagation();
          h.textContent = b.firstChild.textContent + ' chosen';
          close();
        }),
    );
    document.addEventListener('pointerdown', (e) => {
      if (!a.contains(e.target)) close();
    });
  },
});
