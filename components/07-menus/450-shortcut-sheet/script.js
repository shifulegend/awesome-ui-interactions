UI.push({
  id: 'shortcut-sheet',
  frame: 'tall',
  title: 'Keyboard shortcut list',
  desc: 'Press ? (or the button) for a searchable list of shortcuts grouped by area, with keys drawn as keycaps.',
  html: `<div class="shortcut-sheet"><button aria-expanded="false" aria-controls="shortcut-sheet-p">Shortcuts <kbd>?</kbd></button><div class="p" id="shortcut-sheet-p" hidden role="region" aria-label="Keyboard shortcuts"><input aria-label="Filter shortcuts" placeholder="Filter shortcuts"><div class="l"></div></div></div>`,
  init(r) {
    const S = [
        [
          'General',
          [
            ['Search', '⌘ K'],
            ['New note', 'N'],
            ['Show shortcuts', '?'],
          ],
        ],
        [
          'Editing',
          [
            ['Bold', '⌘ B'],
            ['Undo', '⌘ Z'],
            ['Duplicate line', '⇧ ⌥ ↓'],
          ],
        ],
        [
          'Navigation',
          [
            ['Next item', 'J'],
            ['Previous item', 'K'],
            ['Go home', 'G H'],
          ],
        ],
      ],
      b = q(r, '.shortcut-sheet>button'),
      p = q(r, '.p'),
      i = q(p, 'input'),
      l = q(p, '.l');
    const draw = () => {
      const v = i.value.toLowerCase();
      const h = S.map(([g, L]) => {
        const M = L.filter(([n]) => n.toLowerCase().includes(v));
        return M.length
          ? `<h4>${g}</h4><dl>${M.map(
              ([n, k]) =>
                `<div><dt>${n}</dt><dd style="margin:0">${k
                  .split(' ')
                  .map((x) => `<kbd>${x}</kbd>`)
                  .join('')}</dd></div>`,
            ).join('')}</dl>`
          : '';
      }).join('');
      l.innerHTML = h || '<div class="none">No shortcut matches</div>';
    };
    const open = (x) => {
      p.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        i.value = '';
        draw();
        i.focus();
      }
    };
    b.onclick = () => open(p.hidden);
    i.oninput = draw;
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && !p.hidden) {
        open(false);
        b.focus();
      } else if (e.key == '?' && e.target != i) {
        e.preventDefault();
        open(true);
      }
    });
  },
});
