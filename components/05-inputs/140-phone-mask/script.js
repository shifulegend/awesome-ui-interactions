UI.push({
  id: 'phone-mask',
  title: 'Phone mask',
  desc: 'Type only digits; spaces slot in for you, and the rest of the pattern waits faintly ahead of the caret.',
  html: `<div class="phone-mask"><label for="phone-mask-i">Mobile number</label><div class="f"><div class="gh" aria-hidden="true"><span></span>+91 00000 00000</div><input id="phone-mask-i" inputmode="tel" autocomplete="off"></div></div>`,
  init(r) {
    const i = q(r, 'input'),
      g = q(r, '.gh'),
      M = '+91 00000 00000';
    i.oninput = () => {
      const d = i.value
        .replace(/^\+?91/, '')
        .replace(/\D/g, '')
        .slice(0, 10);
      let o = '';
      if (d.length) {
        o = '+91 ' + d.slice(0, 5) + (d.length > 5 ? ' ' + d.slice(5) : '');
      }
      i.value = o;
      g.innerHTML = `<span>${o}</span>${M.slice(o.length)}`;
    };
  },
});
