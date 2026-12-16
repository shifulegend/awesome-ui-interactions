UI.push({
  id: 'jump-to-latest',
  title: 'Jump to latest',
  desc: 'Scroll up and a pill appears; new messages count on it, and a tap takes you down.',
  html: `<div class="jump-to-latest"><div class="sc" tabindex="0" aria-label="Messages" aria-live="polite"></div><button class="jp" aria-label="Jump to latest">${ic('arD', 16, 2.6)}Latest<b>0</b></button></div><p class="hint">Scroll up inside the box</p>`,
  init(r) {
    const sc = q(r, '.sc'),
      jp = q(r, '.jp'),
      bd = q(jp, 'b'),
      h = q(r, '.hint');
    let unread = 0,
      n = 0;
    const add = () => {
      n++;
      const d = document.createElement('div');
      d.className = 'bu ' + (n % 3 ? 'ai' : 'me');
      d.textContent =
        n % 3
          ? `Note ${n}: the build passed and tests are green.`
          : `Thanks, next one please (${n})`;
      sc.append(d);
    };
    for (let i = 0; i < 14; i++) add();
    const atEnd = () => sc.scrollHeight - sc.scrollTop - sc.clientHeight < 24;
    const sync = () => {
      const e = atEnd();
      jp.classList.toggle('op', !e);
      if (e) {
        unread = 0;
        bd.classList.remove('on');
      }
    };
    sc.addEventListener('scroll', sync, { passive: true });
    jp.onclick = () => {
      sc.scrollTop = sc.scrollHeight;
      unread = 0;
      bd.classList.remove('on');
    };
    r.addEventListener('seen', () => {
      sc.style.scrollBehavior = 'auto';
      sc.scrollTop = sc.scrollHeight;
      sc.style.scrollBehavior = '';
      setInterval(() => {
        {
          const cd = r.closest('.card');
          if (cd && !cd.classList.contains('on')) return;
        }
        const e = atEnd();
        add();
        if (sc.children.length > 40) sc.firstElementChild.remove();
        if (e) sc.scrollTop = sc.scrollHeight;
        else {
          unread++;
          bd.textContent = unread;
          bd.classList.add('on');
        }
      }, 2500);
    });
  },
});
