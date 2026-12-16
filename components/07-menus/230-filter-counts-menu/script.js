UI.push({
  id: 'filter-counts-menu',
  title: 'Filter with counts',
  desc: 'A filter chip that opens checkboxes showing how many results each choice has; the chip then names what’s on.',
  html: `<div class="filter-counts-menu"><div class="bar"><button aria-expanded="false">${ic('plus', 12, 2.5)} <span>Status</span></button></div><div class="pop" hidden role="group" aria-label="Status filter">${[
    ['Open', 24],
    ['Waiting', 7],
    ['Closed', 112],
    ['Spam', 3],
  ]
    .map(
      ([n, c]) =>
        `<label><input type="checkbox" value="${n}" data-c="${c}">${n}<small>${c}</small></label>`,
    )
    .join(
      '',
    )}<button class="clr">Clear filter</button></div><p aria-live="polite">146 results</p></div>`,
  init(r) {
    const b = q(r, '.bar>button'),
      pop = q(r, '.pop'),
      p = q(r, 'p'),
      I = qa(pop, 'input');
    const up = () => {
      const on = I.filter((i) => i.checked);
      b.classList.toggle('on', on.length > 0);
      q(b, 'span').textContent = !on.length
        ? 'Status'
        : on.length < 3
          ? 'Status: ' + on.map((i) => i.value).join(', ')
          : `Status: ${on.length} selected`;
      p.textContent = (on.length ? on.reduce((s, i) => s + +i.dataset.c, 0) : 146) + ' results';
    };
    b.onclick = () => {
      pop.hidden = !pop.hidden;
      b.setAttribute('aria-expanded', !pop.hidden);
      if (!pop.hidden) I[0].focus();
    };
    I.forEach((i) => (i.onchange = up));
    q(pop, '.clr').onclick = () => {
      I.forEach((i) => (i.checked = false));
      up();
    };
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && !pop.hidden) {
        pop.hidden = true;
        b.setAttribute('aria-expanded', 'false');
        b.focus();
      }
    });
    outside(r, () => {
      pop.hidden = true;
      b.setAttribute('aria-expanded', 'false');
    });
  },
});
