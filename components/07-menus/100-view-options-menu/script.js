UI.push({
  id: 'view-options-menu',
  title: 'Menu with checkboxes',
  desc: 'Choosing a column keeps the menu open so you can tick several; the button shows how many are on.',
  html: `<div class="view-options-menu"><button aria-haspopup="menu" aria-expanded="false">Columns <b>3</b>${ic('chD', 12, 2.5)}</button><div role="menu" hidden><small>Show columns</small>${['Owner', 'Status', 'Due date', 'Priority', 'Tags'].map((n, k) => `<button role="menuitemcheckbox" aria-checked="${k < 3}" tabindex="-1"><span class="ck">${ic('check', 11, 3.5)}</span>${n}</button>`).join('')}</div></div>`,
  init(r) {
    const b = q(r, '.view-options-menu>button'),
      m = q(r, '[role=menu]'),
      I = qa(m, '[role=menuitemcheckbox]'),
      n = q(b, 'b');
    const open = (x) => {
      m.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) I[0].focus();
    };
    b.onclick = () => open(m.hidden);
    I.forEach((x, k) => {
      x.onclick = () => {
        x.setAttribute('aria-checked', x.getAttribute('aria-checked') != 'true');
        n.textContent = qa(m, '[aria-checked="true"]').length;
      };
      x.onkeydown = (e) => {
        if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
          e.preventDefault();
          I[(k + (e.key == 'ArrowDown' ? 1 : -1) + I.length) % I.length].focus();
        } else if (e.key == 'Escape') {
          open(false);
          b.focus();
        }
      };
    });
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
