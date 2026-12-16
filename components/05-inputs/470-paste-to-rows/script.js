UI.push({
  id: 'paste-to-rows',
  title: 'Paste a list',
  desc: 'Paste a list of emails separated by commas, spaces or new lines and each becomes its own chip, with bad ones flagged.',
  html: `<div class="paste-to-rows"><label for="paste-to-rows-i">Invite by email</label><div class="box"><input id="paste-to-rows-i" placeholder="Paste or type emails" autocomplete="off"></div><button class="ex">Paste an example list</button></div>`,
  init(r) {
    const box = q(r, '.box'),
      i = q(r, 'input');
    const add = (txt) => {
      txt
        .split(/[\s,;]+/)
        .filter(Boolean)
        .forEach((e, k) => {
          const ok = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e);
          const s = document.createElement('span');
          s.style.setProperty('--k', k);
          if (!ok) s.className = 'bad';
          s.innerHTML = `${escH(e)}<button aria-label="Remove ${escH(e)}">${ic('x', 10, 3)}</button>`;
          q(s, 'button').onclick = () => {
            s.remove();
            i.focus();
          };
          box.insertBefore(s, i);
        });
    };
    i.addEventListener('paste', (e) => {
      const t = e.clipboardData?.getData('text');
      if (t) {
        e.preventDefault();
        add(t);
      }
    });
    i.onkeydown = (e) => {
      if ((e.key == 'Enter' || e.key == ',') && i.value.trim()) {
        e.preventDefault();
        add(i.value);
        i.value = '';
      } else if (e.key == 'Backspace' && !i.value) {
        const l = i.previousElementSibling;
        if (l) l.remove();
      }
    };
    q(r, '.ex').onclick = () =>
      add('asha@example.com, dev@example.com\nlina@example\nsam@example.com');
  },
});
