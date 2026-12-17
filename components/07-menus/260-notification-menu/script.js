UI.push({
  id: 'notification-menu',
  frame: 'tall',
  title: 'Notifications dropdown',
  desc: 'Unread items carry a dot and a tint; reading one clears its dot, and “Mark all read” empties the badge in one go.',
  html: `<div class="notification-menu"><button aria-haspopup="true" aria-expanded="false" aria-label="Notifications, 3 unread">${ic('bell', 18, 2)}<b aria-hidden="true">3</b></button><div class="pop" hidden><header>Notifications<button>Mark all read</button></header><ul>${[
    ['💬', 'Lina replied to your comment', '2 min ago'],
    ['✅', 'Dev approved “Pricing page”', '1 h ago'],
    ['📅', 'Design review moved to 4 pm', '3 h ago'],
    ['🎉', 'You hit 1,000 downloads', 'Yesterday'],
  ]
    .map(
      ([i, t, s], k) =>
        `<li tabindex="0" class="${k < 3 ? 'u' : ''}"><i aria-hidden="true">${i}</i><span>${t}<small>${s}</small></span></li>`,
    )
    .join('')}</ul></div></div>`,
  init(r) {
    const b = q(r, '.notification-menu>button'),
      bd = q(b, 'b'),
      pop = q(r, '.pop');
    const up = () => {
      const n = qa(r, 'li.u').length;
      bd.textContent = n;
      bd.classList.toggle('z', !n);
      b.setAttribute('aria-label', `Notifications, ${n} unread`);
    };
    const open = (x) => {
      pop.hidden = !x;
      b.setAttribute('aria-expanded', x);
    };
    b.onclick = () => open(pop.hidden);
    qa(r, 'li').forEach((li) => {
      li.onclick = () => {
        li.classList.remove('u');
        up();
      };
      li.onkeydown = (e) => {
        if (e.key == 'Enter') li.click();
      };
    });
    q(r, 'header button').onclick = () => {
      qa(r, 'li.u').forEach((l) => l.classList.remove('u'));
      up();
    };
    r.addEventListener('keydown', (e) => {
      if (e.key == 'Escape' && !pop.hidden) {
        open(false);
        b.focus();
      }
    });
    outside(r, () => {
      if (!pop.hidden) open(false);
    });
  },
});
