UI.push({
  id: 'collapsing-rail',
  title: 'Collapsing rail',
  desc: 'The sidebar folds into an icon rail and the labels fade out.',
  html: `<div class="collapsing-rail"><nav aria-label="Demo sidebar"><button class="tg" aria-expanded="true" aria-label="Collapse sidebar">${ic('chD', 20).replace('<svg', '<svg style="transform:rotate(90deg)"')}<span>Collapse</span></button>${[
    ['chat', 'Chats', 1],
    ['folder', 'Projects'],
    ['gear', 'Settings'],
  ]
    .map(
      ([k, t, o]) =>
        `<a href="#i36" class="${o ? 'on' : ''}" title="${t}">${ic(k, 20)}<span>${t}</span></a>`,
    )
    .join(
      '',
    )}</nav><div class="ma"><b>Chats</b>Click Collapse to fold the rail. Tabbing still reaches every item.</div></div>`,
  init(r) {
    const w = q(r, '.collapsing-rail'),
      b = q(r, '.tg');
    b.onclick = () => {
      const c = w.classList.toggle('c');
      b.setAttribute('aria-expanded', !c);
      b.setAttribute('aria-label', c ? 'Expand sidebar' : 'Collapse sidebar');
    };
    qa(r, 'nav a').forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          qa(r, 'nav a').forEach((x) => x.classList.toggle('on', x == a));
          q(r, '.ma b').textContent = a.textContent;
        }),
    );
  },
});
