UI.push({
  id: 'input-history',
  title: 'Arrow-up history',
  desc: 'Like a terminal: press up and down in the field to step back through what you entered before.',
  html: `<div class="input-history"><div class="log" aria-live="polite"><div>$ git status</div><div>$ npm test</div></div><input aria-label="Command" placeholder="Type a command, or press ↑" spellcheck="false" autocomplete="off"></div>`,
  init(r) {
    const i = q(r, 'input'),
      log = q(r, '.log');
    const H = ['git status', 'npm test'];
    let k = H.length,
      draft = '';
    const show = (v) => {
      i.value = v;
      i.classList.remove('rec');
      void i.offsetWidth;
      i.classList.add('rec');
      later(0, () => i.setSelectionRange?.(v.length, v.length));
    };
    i.onkeydown = (e) => {
      if (e.key == 'ArrowUp' && k > 0) {
        e.preventDefault();
        if (k == H.length) draft = i.value;
        show(H[--k]);
      } else if (e.key == 'ArrowDown' && k < H.length) {
        e.preventDefault();
        k++;
        show(k == H.length ? draft : H[k]);
      } else if (e.key == 'Enter' && i.value.trim()) {
        H.push(i.value.trim());
        log.insertAdjacentHTML('beforeend', `<div>$ ${escH(i.value.trim())}</div>`);
        log.scrollTop = log.scrollHeight;
        i.value = '';
        k = H.length;
        draft = '';
      }
    };
  },
});
