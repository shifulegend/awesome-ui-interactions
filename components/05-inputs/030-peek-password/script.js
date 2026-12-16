UI.push({
  id: 'peek-password',
  title: 'Peek password',
  desc: 'The eye blinks and its slash wipes away as the password shows.',
  html: `<div class="fld peek-password"><input id="peek-password-i" type="password" value="sample-pass-42" aria-label="Demo password field"><button aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="lid">${P.eye}</g><path class="sl" d="M3 3l18 18"/></svg></button></div>`,
  init(r) {
    const w = q(r, '.peek-password'),
      i = q(r, 'input'),
      b = q(r, 'button');
    b.onclick = () => {
      const s = i.type == 'password';
      w.classList.add('bl');
      later(RM ? 0 : 150, () => {
        w.classList.remove('bl');
        i.type = s ? 'text' : 'password';
        w.classList.toggle('sh', s);
        b.setAttribute('aria-pressed', s);
        b.setAttribute('aria-label', s ? 'Hide password' : 'Show password');
      });
    };
  },
});
