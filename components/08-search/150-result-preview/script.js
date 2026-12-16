UI.push({
  id: 'result-preview',
  title: 'Results with a preview pane',
  desc: 'Moving through results with the arrow keys or the pointer shows a preview on the right, so you can check before opening.',
  html: `<div class="result-preview"><ul role="listbox" tabindex="0" aria-label="Results"></ul><div class="pv" aria-live="polite"></div></div>`,
  init(r) {
    const R = [
        [
          'Q3 planning',
          'Doc · edited today',
          'Goals for the quarter, owners and the three bets we agreed on in the offsite.',
          'linear-gradient(90deg,#0a5cff33,#8a5cf633)',
        ],
        [
          'Launch checklist',
          'Doc · 2 days ago',
          'Everything that has to be true before we flip the switch, with sign-offs.',
          'linear-gradient(90deg,#20b48633,#ffb40033)',
        ],
        [
          'Brand colours',
          'Board · last week',
          'The primary blue, two accents and the rules for using them on dark.',
          'linear-gradient(90deg,#0a5cff,#e6436d)',
        ],
        [
          'Hiring tracker',
          'Sheet · yesterday',
          'Open roles, stages and who is interviewing whom this week.',
          'linear-gradient(90deg,#ff7a5933,#e6261f33)',
        ],
      ],
      ul = q(r, 'ul'),
      pv = q(r, '.pv');
    let a = 0;
    const draw = () => {
      ul.innerHTML = R.map(
        ([n], k) =>
          `<li role="option" id="result-preview-${k}" aria-selected="${k == a}" class="${k == a ? 'a' : ''}" data-k="${k}">${n}</li>`,
      ).join('');
      ul.setAttribute('aria-activedescendant', 'result-preview-' + a);
      const [n, m, d, g] = R[a];
      pv.innerHTML = `<div><b>${n}</b><small>${m}</small><p>${d}</p><i style="--g:${g}"></i></div>`;
    };
    ul.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, R.length - 1);
        draw();
      }
    };
    ul.onpointerover = (e) => {
      const li = e.target.closest('li');
      if (li && +li.dataset.k != a) {
        a = +li.dataset.k;
        draw();
      }
    };
    ul.onclick = (e) => {
      const li = e.target.closest('li');
      if (li) {
        a = +li.dataset.k;
        draw();
      }
    };
    draw();
  },
});
