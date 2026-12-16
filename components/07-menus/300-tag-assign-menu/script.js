UI.push({
  id: 'tag-assign-menu',
  title: 'Tag menu with create',
  desc: 'Tick existing tags or type a new name: when nothing matches, the last row offers to create it with a fresh colour.',
  html: `<div class="tag-assign-menu"><input class="s" aria-label="Find or create a tag" placeholder="Find or create a tag" autocomplete="off"><ul role="group" aria-label="Tags"></ul><footer aria-live="polite"></footer></div>`,
  init(r) {
    const T = [
        ['Design', '#8a5cf6', 1],
        ['Bug', '#e6261f', 0],
        ['Urgent', '#ff7a59', 0],
        ['Backend', '#0a5cff', 1],
      ],
      ul = q(r, 'ul'),
      s = q(r, 'input.s'),
      f = q(r, 'footer'),
      P = ['#20b486', '#ffb400', '#e6436d', '#00a3bf'];
    let fresh = '';
    const foot = () => {
      const on = T.filter((t) => t[2]).map((t) => t[0]);
      f.textContent = on.length ? 'Tagged: ' + on.join(', ') : 'No tags';
    };
    const draw = () => {
      const v = s.value.trim();
      const L = T.filter((t) => t[0].toLowerCase().includes(v.toLowerCase()));
      ul.innerHTML =
        L.map(
          (t) =>
            `<li class="${t[0] == fresh ? 'new' : ''}"><label><input type="checkbox" ${t[2] ? 'checked' : ''} data-n="${escH(t[0])}"><i style="--c:${t[1]}"></i>${escH(t[0])}</label></li>`,
        ).join('') +
        (v && !T.some((t) => t[0].toLowerCase() == v.toLowerCase())
          ? `<li><button class="cr">${ic('plus', 12, 2.5)} Create “${escH(v)}”</button></li>`
          : '');
      foot();
    };
    s.oninput = draw;
    s.onkeydown = (e) => {
      if (e.key == 'Enter') {
        e.preventDefault();
        q(ul, '.cr')?.click();
      }
    };
    ul.onchange = (e) => {
      const t = T.find((t) => t[0] == e.target.dataset.n);
      if (t) {
        t[2] = e.target.checked ? 1 : 0;
        foot();
      }
    };
    ul.onclick = (e) => {
      if (e.target.closest('.cr')) {
        const v = s.value.trim();
        T.push([v, P[T.length % P.length], 1]);
        fresh = v;
        s.value = '';
        draw();
        s.focus();
      }
    };
    draw();
  },
});
