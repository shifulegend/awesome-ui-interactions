UI.push({
  id: 'slash-command',
  title: 'Slash command menu',
  desc: 'Typing / in the editor opens a list of blocks to insert; keep typing to filter it and press Enter to add one.',
  html: `<div class="slash-command"><div class="ed" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Note" data-ph="Type / for blocks"></div><div role="listbox" hidden aria-label="Insert block"></div></div>`,
  init(r) {
    const B = [
        ['H', 'Heading', 'Big section title', '<h3>Heading</h3>'],
        ['•', 'List', 'Bulleted list', '<ul><li>Item</li></ul>'],
        ['—', 'Divider', 'A line across', '<hr>'],
        ['☐', 'To-do', 'A checkbox item', '☐ Task'],
        ['❝', 'Quote', 'Pull out a line', '❝ Quote'],
      ],
      ed = q(r, '.ed'),
      lb = q(r, '[role=listbox]');
    let L = B,
      a = 0,
      q0 = '';
    const draw = () => {
      L = B.filter((b) => b[1].toLowerCase().startsWith(q0));
      a = clamp(a, 0, Math.max(0, L.length - 1));
      lb.innerHTML =
        L.map(
          (b, k) =>
            `<div role="option" class="${k == a ? 'a' : ''}" data-k="${k}"><i>${b[0]}</i><span>${b[1]}<small>${b[2]}</small></span></div>`,
        ).join('') || '<div style="padding:8px;color:var(--mute)">No blocks</div>';
    };
    const close = () => {
      lb.hidden = true;
      q0 = '';
    };
    const ins = (k) => {
      const b = L[k];
      if (!b) return;
      ed.innerHTML = ed.innerHTML.replace(/\/[a-z-]*$/i, '') + b[3] + '<br>';
      close();
      ed.focus();
      const s = getSelection?.();
      if (s && document.createRange) {
        const R = document.createRange();
        R.selectNodeContents(ed);
        R.collapse(false);
        s.removeAllRanges();
        s.addRange(R);
      }
    };
    ed.oninput = () => {
      const t = ed.textContent,
        m = t.match(/(?:^|\s)\/([a-z-]*)$/i);
      if (m) {
        q0 = m[1].toLowerCase();
        lb.hidden = false;
        draw();
      } else close();
    };
    ed.onkeydown = (e) => {
      if (lb.hidden) return;
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, L.length - 1);
        draw();
      } else if (e.key == 'Enter') {
        e.preventDefault();
        ins(a);
      } else if (e.key == 'Escape') close();
    };
    lb.onmousedown = (e) => e.preventDefault();
    lb.onclick = (e) => {
      const o = e.target.closest('[role=option][data-k]');
      if (o) ins(+o.dataset.k);
    };
    outside(r, close);
  },
});
