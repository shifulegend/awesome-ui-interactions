UI.push({
  id: 'grouped-results',
  title: 'Grouped search results',
  desc: 'Results come back sorted into People, Pages and Files with a count for each; arrow keys run straight through all groups.',
  html: `<div class="grouped-results"><div class="f">${ic('search', 16, 2)}<input aria-label="Search" value="an" role="combobox" aria-expanded="true" aria-controls="grouped-results-l" autocomplete="off"></div><div class="l" id="grouped-results-l" role="listbox"></div></div>`,
  init(r) {
    const D = [
        [
          'People',
          [
            ['Anand Iyer', 'AI'],
            ['Hannah Lee', 'HL'],
            ['Daniel Ortiz', 'DO'],
          ],
        ],
        [
          'Pages',
          [
            ['Annual plan', '📄'],
            ['Brand guide', '📄'],
            ['Onboarding', '📄'],
          ],
        ],
        [
          'Files',
          [
            ['banner.png', '🖼'],
            ['plan.xlsx', '📊'],
            ['contract.pdf', '📕'],
          ],
        ],
      ],
      i = q(r, 'input'),
      l = q(r, '.l');
    let flat = [],
      a = 0;
    const draw = () => {
      const v = i.value.trim().toLowerCase();
      flat = [];
      let h = '';
      D.forEach(([g, L]) => {
        const M = L.filter(([n]) => n.toLowerCase().includes(v));
        if (!M.length) return;
        h += `<h4>${g}<span>${M.length}</span></h4>`;
        M.forEach(([n, ic2]) => {
          const k = flat.length;
          flat.push(n);
          h += `<div role="option" id="grouped-results-${k}" data-k="${k}" class="${k == a ? 'a' : ''}"><i aria-hidden="true">${ic2}</i>${v ? escH(n).replace(new RegExp('(' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'), '<mark>$1</mark>') : escH(n)}</div>`;
        });
      });
      l.innerHTML = h || '<div class="none">No results</div>';
      if (flat.length) i.setAttribute('aria-activedescendant', 'grouped-results-' + a);
    };
    i.oninput = () => {
      a = 0;
      draw();
    };
    i.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, flat.length - 1);
        draw();
        q(l, '.a')?.scrollIntoView?.({ block: 'nearest' });
      } else if (e.key == 'Enter' && flat[a]) {
        i.value = flat[a];
        a = 0;
        draw();
      }
    };
    l.onclick = (e) => {
      const o = e.target.closest('[role=option]');
      if (o) {
        a = +o.dataset.k;
        draw();
      }
    };
    draw();
  },
});
