UI.push({
  id: 'assignee-select',
  title: 'Assign to someone',
  desc: 'A people dropdown with avatars that puts you first as “Me” and shows how many open tasks each person already has.',
  html: `<div class="assignee-select"><button aria-haspopup="listbox" aria-expanded="false"><span class="av none">?</span><span>Unassigned</span></button><div class="pop" hidden><input aria-label="Search people" placeholder="Assign to…" role="combobox" aria-expanded="true" aria-controls="assignee-select-l" autocomplete="off"><ul role="listbox" id="assignee-select-l"></ul></div></div>`,
  init(r) {
    const P = [
        ['Me (Asha)', 'AR', 20, 3],
        ['Unassigned', '?', 0, 0],
        ['Dev Mehta', 'DM', 200, 7],
        ['Lina Park', 'LP', 320, 1],
        ['Omar Haddad', 'OH', 140, 4],
        ['Priya Nair', 'PN', 260, 2],
      ],
      b = q(r, '.assignee-select>button'),
      pop = q(r, '.pop'),
      i = q(pop, 'input'),
      ul = q(r, 'ul');
    let L = P,
      a = 0,
      sel = 'Unassigned';
    const av = (p) =>
      p[1] == '?'
        ? '<span class="av none">?</span>'
        : `<span class="av" style="--h:${p[2]}">${p[1]}</span>`;
    const draw = () => {
      const v = i.value.toLowerCase();
      L = P.filter((p) => p[0].toLowerCase().includes(v));
      a = clamp(a, 0, Math.max(0, L.length - 1));
      ul.innerHTML = L.map(
        (p, k) =>
          `<li role="option" id="assignee-select-o${k}" data-k="${k}" class="${k == a ? 'a' : ''}" aria-selected="${p[0] == sel}">${av(p)}${p[0]}${p[3] ? `<small>${p[3]} open</small>` : ''}</li>`,
      ).join('');
      i.setAttribute('aria-activedescendant', 'assignee-select-o' + a);
    };
    const open = (x) => {
      pop.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        i.value = '';
        a = 0;
        draw();
        i.focus();
      }
    };
    const pick = (k) => {
      const p = L[k];
      if (!p) return;
      sel = p[0];
      b.innerHTML = av(p) + `<span>${p[0]}</span>`;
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
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    ul.onclick = (e) => {
      const li = e.target.closest('li');
      if (li) pick(+li.dataset.k);
    };
    outside(r, () => {
      if (!pop.hidden) open(false);
    });
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
