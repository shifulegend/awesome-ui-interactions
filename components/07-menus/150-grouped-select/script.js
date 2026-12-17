UI.push({
  id: 'grouped-select',
  frame: 'tall',
  title: 'Select with groups',
  desc: 'A dropdown whose options are grouped under headings and carry a short description; arrow keys skip the headings.',
  html: `<div class="grouped-select"><span id="grouped-select-l">Model</span><button aria-haspopup="listbox" aria-expanded="false" aria-labelledby="grouped-select-l grouped-select-v"><span id="grouped-select-v">Balanced</span>${ic('chD', 14, 2.5)}</button><div role="listbox" tabindex="-1" hidden aria-labelledby="grouped-select-l"></div></div>`,
  init(r) {
    const G = [
        [
          'Fast',
          [
            ['Lite', 'Quick drafts and summaries'],
            ['Balanced', 'Good for most tasks'],
          ],
        ],
        [
          'Careful',
          [
            ['Deep', 'Long documents and analysis'],
            ['Expert', 'Hard maths and code'],
          ],
        ],
      ],
      b = q(r, '.grouped-select>button'),
      lb = q(r, '[role=listbox]'),
      v = q(r, '#grouped-select-v');
    let sel = 'Balanced',
      a = 0;
    lb.innerHTML = G.map(
      ([g, L], gi) =>
        `<div role="group" aria-labelledby="grouped-select-g${gi}"><span id="grouped-select-g${gi}">${g}</span>${L.map(([n, d]) => `<div role="option" id="grouped-select-${n}" aria-selected="${n == sel}">${n}<small>${d}</small></div>`).join('')}</div>`,
    ).join('');
    const O = qa(lb, '[role=option]');
    const act = (i) => {
      a = clamp(i, 0, O.length - 1);
      O.forEach((o, k) => o.classList.toggle('a', k == a));
      lb.setAttribute('aria-activedescendant', O[a].id);
      O[a].scrollIntoView?.({ block: 'nearest' });
    };
    const open = (x) => {
      lb.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        act(O.findIndex((o) => o.getAttribute('aria-selected') == 'true'));
        lb.focus();
      }
    };
    const pick = (i) => {
      sel = O[i].firstChild.textContent;
      O.forEach((o, k) => o.setAttribute('aria-selected', k == i));
      v.textContent = sel;
      open(false);
      b.focus();
    };
    b.onclick = () => open(lb.hidden);
    b.onkeydown = (e) => {
      if (e.key == 'ArrowDown') {
        e.preventDefault();
        open(true);
      }
    };
    lb.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        act(a + (e.key == 'ArrowDown' ? 1 : -1));
      } else if (e.key == 'Enter' || e.key == ' ') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    O.forEach((o, k) => {
      o.onclick = () => pick(k);
      o.onpointerenter = () => act(k);
    });
    outside(r, () => {
      if (!lb.hidden) open(false);
    });
  },
});
