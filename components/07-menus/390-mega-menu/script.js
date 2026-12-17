UI.push({
  id: 'mega-menu',
  frame: 'tall',
  title: 'Wide menu with columns',
  desc: 'A big dropdown laid out in columns with icons and one-line descriptions, plus a highlighted strip at the bottom.',
  html: `<div class="mega-menu"><button aria-expanded="false" aria-controls="mega-menu-p">Products ${ic('chD', 12, 2.5)}</button><div class="p" id="mega-menu-p" hidden><div class="col"><h4>Build</h4>${[
    ['edit', 'Editor', 'Write and design'],
    ['sparkle', 'Assistant', 'Draft with AI'],
    ['folder', 'Assets', 'Files in one place'],
  ]
    .map(
      ([i, n, d], k) =>
        `<a href="#" style="--k:${k}"><i>${ic(i, 14, 2)}</i><span>${n}<small>${d}</small></span></a>`,
    )
    .join('')}</div><div class="col"><h4>Share</h4>${[
    ['send', 'Publish', 'Go live in a click'],
    ['chat', 'Comments', 'Feedback in context'],
    ['eye', 'Analytics', 'See who visited'],
  ]
    .map(
      ([i, n, d], k) =>
        `<a href="#" style="--k:${k + 3}"><i>${ic(i, 14, 2)}</i><span>${n}<small>${d}</small></span></a>`,
    )
    .join(
      '',
    )}</div><div class="ft"><span>New: shared templates</span><a href="#">See what’s new →</a></div></div></div>`,
  init(r) {
    const b = q(r, '.mega-menu>button'),
      p = q(r, '.p');
    const open = (x) => {
      p.hidden = !x;
      b.setAttribute('aria-expanded', x);
    };
    b.onclick = () => {
      open(p.hidden);
      if (!p.hidden) q(p, 'a').focus();
    };
    qa(p, 'a').forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          open(false);
          b.focus();
        }),
    );
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && !p.hidden) {
        open(false);
        b.focus();
      }
    });
    outside(r, () => open(false));
  },
});
