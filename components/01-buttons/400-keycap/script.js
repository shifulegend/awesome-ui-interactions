UI.push({
  id: 'keycap',
  title: 'Keycap',
  desc: 'A button that looks like a keyboard key and presses down when you hit K or click it.',
  html: `<div class="keycap"><button aria-keyshortcuts="k">K</button><span>Press <kbd>K</kbd> or click. Count: <b aria-live="polite">0</b></span></div>`,
  init(r) {
    const b = q(r, 'button'),
      c = q(r, 'b');
    let n = 0;
    const dn = () => b.classList.add('dn'),
      up = () => {
        if (!b.classList.contains('dn')) return;
        b.classList.remove('dn');
        c.textContent = ++n;
      };
    b.addEventListener('pointerdown', dn);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointerleave', () => b.classList.remove('dn'));
    const card = r.closest('.card') || document.body;
    document.addEventListener('keydown', (e) => {
      if (
        e.key.toLowerCase() == 'k' &&
        !e.repeat &&
        !/INPUT|TEXTAREA/.test(document.activeElement.tagName) &&
        (card.classList.contains('on') || !r.closest('.card'))
      )
        dn();
    });
    document.addEventListener('keyup', (e) => {
      if (e.key.toLowerCase() == 'k') up();
    });
    b.addEventListener('click', (e) => {
      if (e.detail === 0) {
        n++;
        c.textContent = n;
      }
    });
  },
});
