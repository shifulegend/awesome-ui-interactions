UI.push({
  id: 'scoped-search',
  title: 'Search inside a scope',
  desc: 'Pick where to search and the scope sits as a chip inside the box; Backspace on an empty box removes it.',
  html: `<div class="scoped-search"><div class="f">${ic('search', 16, 2)}<input aria-label="Search" placeholder="Search everything" autocomplete="off"></div><div class="sc" role="group" aria-label="Search in">${['Docs', 'People', 'Messages', 'Files'].map((x) => `<button>${x}</button>`).join('')}</div><p aria-live="polite"></p></div>`,
  init(r) {
    const f = q(r, '.f'),
      i = q(r, 'input'),
      p = q(r, 'p');
    let sc = null;
    const set = (s) => {
      q(f, '.chip')?.remove();
      sc = s;
      if (s) {
        i.insertAdjacentHTML(
          'beforebegin',
          `<span class="chip">in: ${s}<button aria-label="Remove ${s} scope">${ic('x', 10, 3)}</button></span>`,
        );
        q(f, '.chip button').onclick = () => {
          set(null);
          i.focus();
        };
      }
      i.placeholder = s ? `Search ${s.toLowerCase()}` : 'Search everything';
      up();
    };
    const up = () => {
      p.textContent = i.value
        ? `Searching ${sc ? sc.toLowerCase() : 'everywhere'} for “${i.value}”`
        : '';
    };
    qa(r, '.sc button').forEach(
      (b) =>
        (b.onclick = () => {
          set(b.textContent);
          i.focus();
        }),
    );
    i.oninput = up;
    i.onkeydown = (e) => {
      if (e.key == 'Backspace' && !i.value && sc) set(null);
    };
  },
});
