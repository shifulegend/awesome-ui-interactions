UI.push({
  id: 'account-menu',
  title: 'Account menu',
  desc: 'The avatar opens a menu with who you’re signed in as at the top and sign-out kept apart at the bottom.',
  html: `<div class="account-menu"><button aria-haspopup="menu" aria-expanded="false" aria-label="Account: Asha Rao">AR</button><div role="menu" hidden><header><i aria-hidden="true">AR</i><span>Asha Rao<small>asha@example.com</small></span></header><div class="l"><button role="menuitem" tabindex="-1">${ic('user', 14, 2)} Profile</button><button role="menuitem" tabindex="-1">${ic('gear', 14, 2)} Settings</button><button role="menuitem" tabindex="-1">${ic('sparkle', 14, 2)} Plan <em>Trial: 3 days</em></button><hr><button role="menuitem" tabindex="-1">${ic('arR', 14, 2)} Sign out</button></div></div></div>`,
  init(r) {
    const b = q(r, '.account-menu>button'),
      m = q(r, '[role=menu]'),
      I = qa(m, '[role=menuitem]');
    const open = (x) => {
      m.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) I[0].focus();
    };
    b.onclick = () => open(m.hidden);
    I.forEach((x, k) => {
      x.onclick = () => {
        open(false);
        b.focus();
      };
      x.onkeydown = (e) => {
        if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
          e.preventDefault();
          I[(k + (e.key == 'ArrowDown' ? 1 : -1) + I.length) % I.length].focus();
        } else if (e.key == 'Escape' || e.key == 'Tab') {
          open(false);
          if (e.key == 'Escape') b.focus();
        }
      };
    });
    outside(r, () => {
      if (!m.hidden) open(false);
    });
  },
});
