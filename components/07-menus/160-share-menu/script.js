UI.push({
  id: 'share-menu',
  title: 'Share menu',
  desc: 'A copy-link row whose button turns green and says Copied, with quick share targets underneath.',
  html: `<div class="share-menu"><button aria-haspopup="menu" aria-expanded="false">${ic('send', 14, 2)} Share</button><div role="menu" hidden><div class="link"><span>example.com/p/sunset-hike</span><button role="menuitem">Copy</button></div><div class="apps"><button role="menuitem"><i style="--c:#25d366">${ic('chat', 18, 2)}</i>Message</button><button role="menuitem"><i style="--c:#0a5cff">${ic('send', 18, 2)}</i>Email</button><button role="menuitem"><i style="--c:#111">${ic('copy', 18, 2)}</i>Embed</button><button role="menuitem"><i style="--c:#8a5cf6">${ic('img', 18, 2)}</i>Story</button></div></div></div>`,
  init(r) {
    const b = q(r, '.share-menu>button'),
      m = q(r, '[role=menu]'),
      cp = q(m, '.link button');
    const open = (x) => {
      m.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) cp.focus();
    };
    b.onclick = () => open(m.hidden);
    cp.onclick = () => {
      navigator.clipboard?.writeText('https://example.com/p/sunset-hike').catch(() => {});
      cp.textContent = 'Copied';
      cp.classList.add('ok');
      later(1500, () => {
        cp.textContent = 'Copy';
        cp.classList.remove('ok');
      });
    };
    qa(m, '.apps button').forEach(
      (x) =>
        (x.onclick = () => {
          open(false);
          b.focus();
        }),
    );
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    });
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
