UI.push({
  id: 'searchable-dropdown',
  title: 'Dropdown with a filter',
  desc: 'A long dropdown that opens with its own filter box focused; typing narrows the list and Enter picks the highlighted item.',
  html: `<div class="searchable-dropdown"><button aria-haspopup="listbox" aria-expanded="false"><span>Choose a city</span>${ic('chD', 14, 2.5)}</button><div class="pop" hidden><input aria-label="Filter cities" placeholder="Type to filter" role="combobox" aria-expanded="true" aria-controls="searchable-dropdown-l" autocomplete="off"><ul role="listbox" id="searchable-dropdown-l"></ul></div></div>`,
  init(r) {
    const C = [
        'Ahmedabad',
        'Bengaluru',
        'Bhopal',
        'Chennai',
        'Delhi',
        'Goa',
        'Hyderabad',
        'Jaipur',
        'Kochi',
        'Kolkata',
        'Lucknow',
        'Mumbai',
        'Mysuru',
        'Pune',
        'Shimla',
        'Udaipur',
      ],
      b = q(r, '.searchable-dropdown>button'),
      pop = q(r, '.pop'),
      i = q(pop, 'input'),
      ul = q(r, 'ul');
    let L = C,
      a = 0,
      sel = '';
    const draw = () => {
      const v = i.value.trim();
      L = C.filter((c) => c.toLowerCase().includes(v.toLowerCase()));
      a = clamp(a, 0, Math.max(0, L.length - 1));
      ul.innerHTML =
        L.map(
          (c, k) =>
            `<li role="option" id="searchable-dropdown-o${k}" class="${k == a ? 'a' : ''}" aria-selected="${c == sel}" data-k="${k}">${v ? c.replace(new RegExp('(' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'), '<b>$1</b>') : c}</li>`,
        ).join('') || '<li class="none">No city matches</li>';
      if (L.length) i.setAttribute('aria-activedescendant', 'searchable-dropdown-o' + a);
    };
    const open = (x) => {
      pop.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        i.value = '';
        a = Math.max(0, C.indexOf(sel));
        draw();
        i.focus();
      }
    };
    const pick = (k) => {
      if (!L[k]) return;
      sel = L[k];
      q(b, 'span').textContent = sel;
      open(false);
      b.focus();
    };
    b.onclick = () => open(pop.hidden);
    i.oninput = () => {
      a = 0;
      draw();
    };
    i.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, L.length - 1);
        draw();
        q(ul, 'li.a')?.scrollIntoView?.({ block: 'nearest' });
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    ul.onclick = (e) => {
      const li = e.target.closest('li[data-k]');
      if (li) pick(+li.dataset.k);
    };
    outside(r, () => {
      if (!pop.hidden) open(false);
    });
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
