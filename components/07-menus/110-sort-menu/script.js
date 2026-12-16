UI.push({
  id: 'sort-menu',
  title: 'Sort menu',
  desc: 'Picking the current sort again flips its direction; the arrow on the button turns to match and the list reorders.',
  html: `<div class="sort-menu"><button aria-haspopup="menu" aria-expanded="false"><span>Name</span>${ic('arU', 14, 2.5).replace('<svg', '<svg class="ar"')}</button><div role="menu" hidden></div><ul aria-live="polite"></ul></div>`,
  init(r) {
    const w = q(r, '.sort-menu'),
      b = q(w, '.sort-menu>button'),
      m = q(w, '[role=menu]'),
      ul = q(w, 'ul'),
      D = [
        ['Budget.xlsx', 42, 3],
        ['Agenda.docx', 8, 1],
        ['Photos.zip', 920, 9],
        ['Contract.pdf', 120, 5],
      ],
      K = [
        ['Name', 'A to Z', 'Z to A'],
        ['Size', 'Smallest', 'Largest'],
        ['Modified', 'Oldest', 'Newest'],
      ];
    let key = 0,
      desc = false;
    const list = () => {
      const L = [...D].sort((a, b2) => {
        const x = key == 0 ? a[0].localeCompare(b2[0]) : key == 1 ? a[1] - b2[1] : a[2] - b2[2];
        return desc ? -x : x;
      });
      ul.innerHTML = L.map((f) => `<li>${f[0]}<small>${f[1]} KB</small></li>`).join('');
      q(b, 'span').textContent = K[key][0];
      w.classList.toggle('desc', desc);
      m.innerHTML = K.map(
        (k, j) =>
          `<button role="menuitemradio" aria-checked="${j == key}" tabindex="-1">${k[0]}<span>${j == key ? (desc ? k[2] : k[1]) : ''}</span></button>`,
      ).join('');
    };
    const open = (x) => {
      m.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) q(m, '[aria-checked="true"]').focus();
    };
    b.onclick = () => open(m.hidden);
    m.onclick = (e) => {
      const i = qa(m, 'button').indexOf(e.target.closest('button'));
      if (i < 0) return;
      if (i == key) desc = !desc;
      else {
        key = i;
        desc = false;
      }
      list();
      open(false);
      b.focus();
    };
    m.onkeydown = (e) => {
      const L = qa(m, 'button'),
        i = L.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        L[(i + (e.key == 'ArrowDown' ? 1 : -1) + 3) % 3].focus();
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    outside(r, () => {
      if (!m.hidden) open(false);
    });
    list();
  },
});
