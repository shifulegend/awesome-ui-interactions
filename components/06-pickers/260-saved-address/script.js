UI.push({
  id: 'saved-address',
  frame: 'tall',
  title: 'Saved addresses',
  desc: 'Pick from saved places, or add a new one in place; the new address joins the list already chosen.',
  html: `<div class="saved-address"><div role="radiogroup" aria-label="Deliver to" style="display:contents"></div><button class="add">${ic('plus', 14, 2.5)} Add an address</button></div>`,
  init(r) {
    const g = q(r, '[role=radiogroup]'),
      add = q(r, '.add');
    const A = [
      ['home', 'Home', '12 Lake Road, Pune'],
      ['folder', 'Office', '4th floor, Baner Tech Park'],
    ];
    let sel = 0;
    const draw = () => {
      g.innerHTML = A.map(
        ([i, n, a], k) =>
          `<button class="a" role="radio" aria-checked="${k == sel}" data-k="${k}"><i>${ic(i, 15, 2)}</i><span>${escH(n)}<small>${escH(a)}</small></span><svg class="ck" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></button>`,
      ).join('');
    };
    g.onclick = (e) => {
      const b = e.target.closest('.a');
      if (b) {
        sel = +b.dataset.k;
        draw();
      }
    };
    add.onclick = () => {
      if (q(r, 'form')) return;
      add.insertAdjacentHTML(
        'beforebegin',
        `<form><input aria-label="Name" placeholder="Name, e.g. Parents" required><input aria-label="Address" placeholder="Address" required><button>Save and use</button></form>`,
      );
      const f = q(r, 'form');
      q(f, 'input').focus();
      f.onsubmit = (e) => {
        e.preventDefault();
        const [n, a] = qa(f, 'input').map((i) => i.value.trim());
        if (!n || !a) return;
        A.push(['pin', n, a]);
        sel = A.length - 1;
        f.remove();
        draw();
      };
    };
    draw();
  },
});
