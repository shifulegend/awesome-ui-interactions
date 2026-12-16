UI.push({
  id: 'move-to-menu',
  title: 'Move to folder',
  desc: 'Browse into folders inside the menu, sliding in each level, and move the file to whichever folder you end up in.',
  html: `<div class="move-to-menu"><header><button class="bk" aria-label="Back" disabled>${ic('chR', 16, 2.5).replace('<svg', '<svg style="rotate:180deg"')}</button><span aria-live="polite">My files</span></header><ul></ul><footer><small aria-live="polite"></small><button class="mv">Move here</button></footer></div>`,
  init(r) {
    const T = {
        'My files': ['Clients', 'Personal', 'Archive'],
        Clients: ['Acme', 'Northwind'],
        Personal: ['Taxes', 'Trips'],
        Archive: [],
        Acme: [],
        Northwind: [],
        Taxes: [],
        Trips: [],
      },
      ul = q(r, 'ul'),
      h = q(r, 'header span'),
      bk = q(r, '.bk'),
      f = q(r, 'footer small');
    let path = ['My files'];
    const draw = (dir) => {
      const cur = path[path.length - 1];
      h.textContent = path.join(' / ');
      bk.disabled = path.length < 2;
      const L = T[cur];
      ul.innerHTML = L.length
        ? L.map(
            (n) =>
              `<li><button data-n="${n}">${ic('folder', 15, 2)}${n}${T[n].length ? ic('chR', 12, 2.5) : ''}</button></li>`,
          ).join('')
        : '<li style="padding:10px;color:var(--mute)">No folders inside</li>';
      ul.classList.remove('fw', 'bk');
      if (dir) {
        void ul.offsetWidth;
        ul.classList.add(dir);
      }
    };
    ul.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      path.push(b.dataset.n);
      draw('fw');
      q(ul, 'button')?.focus();
    };
    bk.onclick = () => {
      path.pop();
      draw('bk');
    };
    q(r, '.mv').onclick = () => {
      f.textContent = 'Moved to ' + path[path.length - 1];
    };
    draw();
  },
});
