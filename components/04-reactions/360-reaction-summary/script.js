UI.push({
  id: 'reaction-summary',
  title: 'Reaction summary',
  desc: 'A compact pill shows the top three reactions; open it to see the breakdown as little bars.',
  html: `<div class="reaction-summary"><button aria-expanded="false"><span aria-hidden="true"><i>👍</i><i>❤️</i><i>😂</i></span>58 reactions</button><ul>${[
    ['👍', 31],
    ['❤️', 17],
    ['😂', 7],
    ['😮', 3],
  ]
    .map(
      ([e, n]) =>
        `<li><span aria-hidden="true">${e}</span><b style="--p:${(n / 31) * 100}%" aria-hidden="true"></b><small>${n}</small></li>`,
    )
    .join('')}</ul></div>`,
  init(r) {
    const w = q(r, '.reaction-summary'),
      b = q(w, 'button');
    b.onclick = () => {
      const o = !w.classList.contains('open');
      w.classList.toggle('open', o);
      b.setAttribute('aria-expanded', o);
    };
    outside(w, () => {
      w.classList.remove('open');
      b.setAttribute('aria-expanded', 'false');
    });
  },
});
