UI.push({
  id: 'split-action-menu',
  title: 'Split button with options',
  desc: 'The main half does the action; the arrow half picks a different action, which then becomes the main button’s label.',
  html: `<div class="split-action-menu"><button class="main">Merge pull request</button><button class="more" aria-haspopup="menu" aria-expanded="false" aria-label="More merge options">${ic('chD', 14, 2.5)}</button><div role="menu" hidden>${[
    ['Merge pull request', 'Keep every commit'],
    ['Squash and merge', 'Combine into one commit'],
    ['Rebase and merge', 'Replay commits on main'],
  ]
    .map(
      ([a, b], k) =>
        `<button role="menuitemradio" aria-checked="${!k}" tabindex="-1">${a}<small>${b}</small></button>`,
    )
    .join('')}</div><output aria-live="polite"></output></div>`,
  init(r) {
    const main = q(r, '.main'),
      more = q(r, '.more'),
      m = q(r, '[role=menu]'),
      I = qa(m, 'button'),
      o = q(r, 'output');
    const open = (x) => {
      m.hidden = !x;
      more.setAttribute('aria-expanded', x);
      if (x) (q(m, '[aria-checked="true"]') || I[0]).focus();
    };
    more.onclick = () => open(m.hidden);
    I.forEach(
      (b) =>
        (b.onclick = () => {
          I.forEach((x) => x.setAttribute('aria-checked', x == b));
          main.textContent = b.firstChild.textContent;
          open(false);
          main.focus();
        }),
    );
    m.onkeydown = (e) => {
      const i = I.indexOf(document.activeElement);
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        I[(i + (e.key == 'ArrowDown' ? 1 : -1) + 3) % 3].focus();
      } else if (e.key == 'Escape') {
        open(false);
        more.focus();
      }
    };
    main.onclick = () => {
      o.textContent = `Done: ${main.textContent}`;
    };
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
