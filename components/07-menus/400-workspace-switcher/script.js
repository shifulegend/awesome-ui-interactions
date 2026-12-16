UI.push({
  id: 'workspace-switcher',
  title: 'Workspace switcher',
  desc: 'Switch between teams from the sidebar header; each has a number shortcut, and the logo flips in when it changes.',
  html: `<div class="workspace-switcher"><button aria-haspopup="menu" aria-expanded="false"></button><div role="menu" hidden></div></div>`,
  init(r) {
    const W = [
        ['Acme Studio', 'A', '#0a5cff', '12 members'],
        ['Side project', 'S', '#20b486', 'Just you'],
        ['Northwind', 'N', '#e6436d', '48 members'],
      ],
      b = q(r, '.workspace-switcher>button'),
      m = q(r, '[role=menu]');
    let cur = 0;
    const head = (sw) => {
      const [n, l, c, s] = W[cur];
      b.innerHTML = `<i class="lg" style="--c:${c}" aria-hidden="true">${l}</i><span>${n}<small>${s}</small></span>${ic('chD', 12, 2.5)}`;
      b.classList.toggle('sw', !!sw);
    };
    const draw = () => {
      m.innerHTML = W.map(
        ([n, l, c], k) =>
          `<button role="menuitemradio" aria-checked="${k == cur}" tabindex="-1" data-k="${k}"><i class="lg" style="--c:${c}" aria-hidden="true">${l}</i><span>${n}</span><kbd>⌘${k + 1}</kbd></button>`,
      ).join('');
    };
    const open = (x) => {
      m.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        draw();
        q(m, '[aria-checked="true"]').focus();
      }
    };
    const pick = (k) => {
      if (k != cur) {
        cur = k;
        head(1);
      }
      open(false);
      b.focus();
    };
    b.onclick = () => open(m.hidden);
    m.onclick = (e) => {
      const x = e.target.closest('[role=menuitemradio]');
      if (x) pick(+x.dataset.k);
    };
    m.onkeydown = (e) => {
      const B = qa(m, 'button'),
        i = B.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        B[(i + (e.key == 'ArrowDown' ? 1 : -1) + B.length) % B.length].focus();
      } else if (/^[1-3]$/.test(e.key)) pick(+e.key - 1);
      else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    outside(r, () => {
      if (!m.hidden) open(false);
    });
    head();
  },
});
