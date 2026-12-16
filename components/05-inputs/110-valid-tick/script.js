UI.push({
  id: 'valid-tick',
  title: 'Valid tick',
  desc: 'As soon as the email looks right, the border turns green and a tick draws itself inside the field.',
  html: `<div class="valid-tick"><label for="valid-tick-i">Email</label><div class="f"><input id="valid-tick-i" type="email" placeholder="you@example.com" autocomplete="off"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></div></div>`,
  init(r) {
    const i = q(r, 'input'),
      f = q(r, '.f');
    i.oninput = () => {
      const ok = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(i.value);
      f.classList.toggle('ok', ok);
      i.setAttribute('aria-invalid', i.value && !ok ? 'true' : 'false');
    };
  },
});
