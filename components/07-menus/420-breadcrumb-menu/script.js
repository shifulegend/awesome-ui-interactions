UI.push({
  id: 'breadcrumb-menu',
  title: 'Breadcrumbs with sibling menus',
  desc: 'Each part of the path opens a menu of its neighbours, so you can jump sideways to another folder without going back up.',
  html: `<nav class="breadcrumb-menu" aria-label="Breadcrumb"><ol></ol></nav>`,
  init(r) {
    const T = {
      Drive: ['Work', 'Personal', 'Shared'],
      Work: ['Clients', 'Reports', 'Templates'],
      Personal: ['Photos', 'Taxes'],
      Shared: ['Team wiki'],
      Clients: ['Acme', 'Northwind'],
      Reports: ['2025', '2026'],
      Templates: ['Decks'],
      Photos: ['Trips'],
      Taxes: ['2026'],
      'Team wiki': ['Onboarding'],
    };
    let path = ['Drive', 'Work', 'Reports'];
    const ol = q(r, 'ol');
    const parent = (n) => Object.keys(T).find((k) => T[k].includes(n));
    const draw = () => {
      ol.innerHTML = path
        .map(
          (n, k) =>
            `<li><button aria-haspopup="true" aria-expanded="false" data-k="${k}">${n}${k ? ic('chD', 10, 2.5) : ''}</button></li>`,
        )
        .join('');
    };
    const close = () => {
      qa(ol, '.dd').forEach((d) => d.remove());
      qa(ol, 'li>button').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    };
    ol.onclick = (e) => {
      const pick = e.target.closest('.dd button');
      if (pick) {
        const k = +pick.dataset.k;
        path = path.slice(0, k).concat(pick.textContent);
        let n = pick.textContent;
        while (T[n] && k >= 0 && false);
        draw();
        q(ol, 'li:last-child>button').focus();
        return;
      }
      const b = e.target.closest('li>button');
      if (!b) return;
      const k = +b.dataset.k,
        was = b.getAttribute('aria-expanded') == 'true';
      close();
      if (was || k == 0) return;
      const sib = T[parent(path[k])] || [];
      b.setAttribute('aria-expanded', 'true');
      b.insertAdjacentHTML(
        'afterend',
        `<div class="dd">${sib.map((s) => `<button data-k="${k}" aria-current="${s == path[k]}">${s}</button>`).join('')}</div>`,
      );
      q(b.nextElementSibling, 'button').focus();
    };
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') close();
    });
    outside(r, close);
    draw();
  },
});
