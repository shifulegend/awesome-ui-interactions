UI.push({
  id: 'status-select',
  title: 'Status dropdown',
  desc: 'A coloured status pill that opens a short list; each status has its own icon and a number key to pick it fast.',
  html: `<div class="status-select"><button aria-haspopup="listbox" aria-expanded="false" aria-label="Status"></button><div role="listbox" tabindex="-1" hidden aria-label="Status"></div></div>`,
  init(r) {
    const S = [
        ['To do', '#8a8f98', 'o'],
        ['In progress', '#ffb400', 'p'],
        ['In review', '#0a5cff', 'p'],
        ['Done', '#20b486', ''],
        ['Blocked', '#e6261f', ''],
      ],
      b = q(r, '.status-select>button'),
      lb = q(r, '[role=listbox]');
    let cur = 1,
      a = 1;
    const pill = () => {
      const [n, c, k] = S[cur];
      b.style.setProperty('--c', c);
      b.innerHTML = `<i class="${k}" style="--c:${c}"></i>${n}`;
      b.classList.remove('bump');
      void b.offsetWidth;
      b.classList.add('bump');
    };
    const draw = () => {
      lb.innerHTML = S.map(
        ([n, c, k], j) =>
          `<div role="option" id="status-select-${j}" aria-selected="${j == cur}" class="${j == a ? 'a' : ''}" data-k="${j}"><i class="${k}" style="--c:${c}"></i>${n}<kbd>${j + 1}</kbd></div>`,
      ).join('');
      lb.setAttribute('aria-activedescendant', 'status-select-' + a);
    };
    const open = (x) => {
      lb.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        a = cur;
        draw();
        lb.focus();
      }
    };
    const pick = (j) => {
      cur = j;
      pill();
      open(false);
      b.focus();
    };
    b.onclick = () => open(lb.hidden);
    lb.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, 4);
        draw();
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (/^[1-5]$/.test(e.key)) pick(+e.key - 1);
      else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    lb.onclick = (e) => {
      const o = e.target.closest('[role=option][data-k]');
      if (o) pick(+o.dataset.k);
    };
    outside(r, () => {
      if (!lb.hidden) open(false);
    });
    pill();
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
