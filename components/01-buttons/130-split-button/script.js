UI.push({
  id: 'split-button',
  title: 'Split button',
  desc: 'A main action plus a caret that opens a menu to change it.',
  html: `<div class="split-button"><button class="m">Export as PDF</button><button class="c" aria-label="Choose format" aria-haspopup="menu" aria-expanded="false">${ic('chD', 18, 2.4)}</button><ul role="menu">${['PDF', 'Markdown', 'CSV'].map((f, i) => `<li><button role="menuitemradio" aria-checked="${i == 0}">${f}${ic('check', 16, 2.6)}</button></li>`).join('')}</ul></div><p class="hint" aria-live="polite"></p>`,
  init(r) {
    const w = q(r, '.split-button'),
      m = q(r, '.m'),
      c = q(r, '.c'),
      its = qa(r, 'li button'),
      h = q(r, '.hint');
    const op = (v) => {
      w.classList.toggle('op', v);
      c.setAttribute('aria-expanded', v);
      if (v) its.find((x) => x.getAttribute('aria-checked') == 'true').focus();
    };
    c.onclick = () => op(!w.classList.contains('op'));
    its.forEach(
      (b) =>
        (b.onclick = () => {
          its.forEach((x) => x.setAttribute('aria-checked', x == b));
          m.textContent = 'Export as ' + b.textContent;
          op(false);
          c.focus();
        }),
    );
    m.onclick = () => {
      h.textContent = m.textContent.replace('Export as ', '') + ' export started';
    };
    w.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        op(false);
        c.focus();
      }
      if (w.classList.contains('op') && /Arrow(Up|Down)/.test(e.key)) {
        e.preventDefault();
        const i = its.indexOf(document.activeElement),
          n = (i + (e.key == 'ArrowDown' ? 1 : -1) + 3) % 3;
        its[n].focus();
      }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!w.contains(e.target)) op(false);
    });
  },
});
