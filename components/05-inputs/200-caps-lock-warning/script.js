UI.push({
  id: 'caps-lock-warning',
  title: 'Caps Lock warning',
  desc: 'While you type a password with Caps Lock on, a small warning slides out under the field.',
  html: `<div class="caps-lock-warning"><label for="caps-lock-warning-i">Password</label><input id="caps-lock-warning-i" type="password" autocomplete="current-password"><p role="status">${ic('arU', 14, 2.5)} Caps Lock is on</p></div>`,
  init(r) {
    const w = q(r, '.caps-lock-warning'),
      i = q(w, 'input');
    const chk = (e) => {
      if (e.getModifierState) w.classList.toggle('on', e.getModifierState('CapsLock'));
    };
    i.addEventListener('keydown', chk);
    i.addEventListener('keyup', chk);
    i.addEventListener('blur', () => w.classList.remove('on'));
  },
});
