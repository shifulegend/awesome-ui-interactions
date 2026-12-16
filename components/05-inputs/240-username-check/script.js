UI.push({
  id: 'username-check',
  title: 'Username check',
  desc: 'Pauses in typing trigger a check; taken names turn red and offer free alternatives you can tap.',
  html: `<div class="username-check"><label for="username-check-i">Username</label><div class="f"><input id="username-check-i" autocomplete="off" spellcheck="false"><span class="ic" aria-hidden="true"></span></div><small aria-live="polite">Try “maya” to see a taken name</small></div>`,
  init(r) {
    const w = q(r, '.username-check'),
      i = q(w, 'input'),
      mark = q(w, '.ic'),
      s = q(w, 'small'),
      TAKEN = ['maya', 'admin', 'alex', 'sam'],
      ic_x = ic('x', 16, 3),
      ic_ok = ic('check', 16, 3);
    let t;
    i.oninput = () => {
      i.value = i.value.toLowerCase().replace(/[^a-z0-9_.]/g, '');
      clearTimeout(t);
      if (!i.value) {
        w.dataset.s = '';
        mark.innerHTML = '';
        s.textContent = '';
        return;
      }
      w.dataset.s = 'busy';
      mark.innerHTML = '';
      s.textContent = 'Checking…';
      t = later(600, () => {
        const v = i.value;
        if (TAKEN.includes(v)) {
          w.dataset.s = 'taken';
          mark.innerHTML = ic_x;
          s.innerHTML = `@${v} is taken. Try <button class="sg">${v}.design</button><button class="sg">${v}${new Date().getFullYear() % 100}</button>`;
          qa(s, '.sg').forEach(
            (b) =>
              (b.onclick = () => {
                i.value = b.textContent;
                i.dispatchEvent(new Event('input'));
                i.focus();
              }),
          );
        } else {
          w.dataset.s = 'ok';
          mark.innerHTML = ic_ok;
          s.textContent = `@${v} is free`;
        }
      });
    };
  },
});
