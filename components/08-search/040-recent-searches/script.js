UI.push({
  id: 'recent-searches',
  title: 'Recent searches',
  desc: 'Focusing the empty box shows your last searches; each can be removed on its own, and new searches go to the top.',
  html: `<div class="recent-searches"><div class="f">${ic('search', 16, 2)}<input aria-label="Search" placeholder="Search" role="combobox" aria-expanded="false" aria-controls="recent-searches-l" autocomplete="off"></div><div class="pop" hidden><header>Recent<button>Clear all</button></header><ul id="recent-searches-l" role="listbox"></ul></div></div>`,
  init(r) {
    let R = ['standing desk', 'usb-c hub', 'noise cancelling headphones', 'desk lamp'];
    const i = q(r, 'input'),
      pop = q(r, '.pop'),
      ul = q(r, 'ul');
    let a = -1;
    const draw = () => {
      ul.innerHTML = R.length
        ? R.map(
            (s, k) =>
              `<li role="option" id="recent-searches-${k}" class="${k == a ? 'a' : ''}"><span data-k="${k}">${ic('refresh', 12, 2)} ${escH(s)}</span><button aria-label="Remove ${escH(s)}" data-x="${k}" tabindex="-1">${ic('x', 12, 2.5)}</button></li>`,
          ).join('')
        : '<p>No recent searches</p>';
      if (a >= 0) i.setAttribute('aria-activedescendant', 'recent-searches-' + a);
      else i.removeAttribute('aria-activedescendant');
    };
    const show = () => {
      const o = !i.value;
      pop.hidden = !o;
      i.setAttribute('aria-expanded', o);
      if (o) {
        a = -1;
        draw();
      }
    };
    const run = (s) => {
      s = s.trim();
      if (!s) return;
      R = [s, ...R.filter((x) => x != s)].slice(0, 6);
      i.value = s;
      pop.hidden = true;
      i.setAttribute('aria-expanded', 'false');
    };
    i.onfocus = show;
    i.oninput = show;
    i.onkeydown = (e) => {
      if (!pop.hidden && (e.key == 'ArrowDown' || e.key == 'ArrowUp') && R.length) {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, R.length - 1);
        draw();
      } else if (e.key == 'Enter') {
        e.preventDefault();
        run(a >= 0 && !pop.hidden ? R[a] : i.value);
      } else if (e.key == 'Escape') {
        pop.hidden = true;
      } else if (e.key == 'Delete' && a >= 0 && !pop.hidden) {
        R.splice(a, 1);
        a = Math.min(a, R.length - 1);
        draw();
      }
    };
    ul.onmousedown = (e) => e.preventDefault();
    ul.onclick = (e) => {
      const x = e.target.closest('[data-x]');
      if (x) {
        const li = x.closest('li');
        li.classList.add('out');
        later(RM ? 0 : 200, () => {
          R.splice(+x.dataset.x, 1);
          draw();
        });
        return;
      }
      const s = e.target.closest('[data-k]');
      if (s) run(R[+s.dataset.k]);
    };
    q(r, 'header button').onmousedown = (e) => e.preventDefault();
    q(r, 'header button').onclick = () => {
      R = [];
      draw();
    };
    outside(r, () => {
      pop.hidden = true;
      i.setAttribute('aria-expanded', 'false');
    });
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
