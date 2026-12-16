UI.push({
  id: 'command-palette',
  title: 'Command palette',
  desc: 'Type to filter commands, move with arrows, run with Enter.',
  html: `<div class="command-palette"><button class="btn g op1">${ic('search', 18)}Open commands</button><div class="pl" role="dialog" aria-label="Commands"><label>${ic('search', 18)}<input type="text" placeholder="Type a command" aria-label="Command" role="combobox" aria-expanded="true" aria-controls="command-palette-l"></label><ul id="command-palette-l" role="listbox"></ul></div></div><p class="hint" aria-live="polite"></p>`,
  init(r) {
    const w = q(r, '.command-palette'),
      i = q(r, 'input'),
      ul = q(r, 'ul'),
      h = q(r, '.hint'),
      C = [
        ['New chat', 'N'],
        ['Switch model', 'M'],
        ['Compact this chat', 'K'],
        ['Export as Markdown', 'E'],
        ['Open settings', ','],
        ['Toggle dark mode', 'D'],
        ['Search messages', 'F'],
      ];
    let a = 0,
      L = [];
    const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    const draw = () => {
      const v = i.value.trim().toLowerCase();
      L = C.filter((c) => c[0].toLowerCase().includes(v));
      a = Math.min(a, Math.max(L.length - 1, 0));
      ul.innerHTML = L.length
        ? L.map((c, k) => {
            let t = esc(c[0]);
            if (v) {
              const p = c[0].toLowerCase().indexOf(v);
              t =
                esc(c[0].slice(0, p)) +
                '<mark>' +
                esc(c[0].slice(p, p + v.length)) +
                '</mark>' +
                esc(c[0].slice(p + v.length));
            }
            return `<li role="option" id="command-palette-${k}" class="${k == a ? 'ac' : ''}" aria-selected="${k == a}">${t}<kbd>⌘${c[1]}</kbd></li>`;
          }).join('')
        : '<p class="no">No command matches</p>';
      i.setAttribute('aria-activedescendant', L.length ? 'command-palette-' + a : '');
      qa(ul, 'li').forEach((li, k) => {
        li.onpointerenter = () => {
          a = k;
          mark();
        };
        li.onclick = () => run();
      });
    };
    const mark = () =>
      qa(ul, 'li').forEach((li, k) => {
        li.classList.toggle('ac', k == a);
        li.setAttribute('aria-selected', k == a);
      });
    const run = () => {
      if (!L[a]) return;
      h.textContent = 'Ran: ' + L[a][0];
      open(false);
    };
    const open = (v) => {
      w.classList.toggle('op', v);
      if (v) {
        i.value = '';
        a = 0;
        draw();
        later(30, () => i.focus({ preventScroll: true }));
      } else q(r, '.op1').focus({ preventScroll: true });
    };
    q(r, '.op1').onclick = () => open(true);
    i.addEventListener('input', () => {
      a = 0;
      draw();
    });
    i.addEventListener('keydown', (e) => {
      if (e.key == 'ArrowDown') {
        e.preventDefault();
        a = Math.min(a + 1, L.length - 1);
        mark();
      } else if (e.key == 'ArrowUp') {
        e.preventDefault();
        a = Math.max(a - 1, 0);
        mark();
      } else if (e.key == 'Enter') {
        e.preventDefault();
        run();
      } else if (e.key == 'Escape') open(false);
    });
    document.addEventListener('pointerdown', (e) => {
      if (w.classList.contains('op') && !q(r, '.pl').contains(e.target)) open(false);
    });
  },
});
