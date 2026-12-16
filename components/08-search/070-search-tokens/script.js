UI.push({
  id: 'search-tokens',
  title: 'Filters typed as tokens',
  desc: 'Type a filter like from:asha or is:unread and, after a space, it turns into a two-part token you can remove.',
  html: `<div class="search-tokens"><div class="f"><input aria-label="Search mail" placeholder="Search mail" autocomplete="off" spellcheck="false"></div><p>Try <code>from:asha</code> <code>is:unread</code> <code>has:attachment</code> then a space</p></div>`,
  init(r) {
    const f = q(r, '.f'),
      i = q(r, 'input'),
      K = ['from', 'to', 'is', 'has', 'in'];
    const tok = (k, v) => {
      const t = document.createElement('span');
      t.className = 't';
      t.innerHTML = `<b>${k}</b><span>${escH(v)}</span><button aria-label="Remove ${k} ${escH(v)} filter">${ic('x', 10, 3)}</button>`;
      q(t, 'button').onclick = () => {
        t.remove();
        i.focus();
      };
      f.insertBefore(t, i);
    };
    i.oninput = () => {
      const m = i.value.match(/^(\w+):(\S+)\s$/);
      if (m && K.includes(m[1].toLowerCase())) {
        tok(m[1].toLowerCase(), m[2]);
        i.value = '';
      }
    };
    i.onkeydown = (e) => {
      if (e.key == 'Backspace' && !i.value) {
        const t = i.previousElementSibling;
        if (t) {
          e.preventDefault();
          i.value = q(t, 'b').textContent + ':' + q(t, 'span').textContent;
          t.remove();
        }
      } else if (e.key == 'Enter') {
        const m = i.value.match(/^(\w+):(\S+)$/);
        if (m && K.includes(m[1].toLowerCase())) {
          e.preventDefault();
          tok(m[1].toLowerCase(), m[2]);
          i.value = '';
        }
      }
    };
  },
});
