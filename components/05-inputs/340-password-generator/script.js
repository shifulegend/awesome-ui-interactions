UI.push({
  id: 'password-generator',
  title: 'Password generator',
  desc: 'The dice button types a strong random password into the field, scrambling through characters first.',
  html: `<div class="password-generator"><label for="password-generator-i">New password</label><div class="f"><input id="password-generator-i" autocomplete="new-password" spellcheck="false"><button aria-label="Suggest a strong password">${ic('refresh', 18, 2.2)}</button></div><small aria-live="polite">Tap the button for a strong one</small></div>`,
  init(r) {
    const i = q(r, 'input'),
      b = q(r, 'button'),
      s = q(r, 'small'),
      C = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*?';
    const rnd = (n) => {
      const a = new Uint32Array(n);
      crypto.getRandomValues(a);
      return [...a].map((x) => C[x % C.length]).join('');
    };
    b.onclick = () => {
      b.classList.toggle('go');
      const pw = rnd(16);
      if (RM) {
        i.value = pw;
        s.textContent = 'Strong password filled in';
        return;
      }
      let k = 0;
      const t = setInterval(() => {
        k++;
        i.value = pw.slice(0, k) + rnd(Math.max(0, 16 - k)).slice(0, 16 - k);
        if (k >= 16) {
          clearInterval(t);
          s.textContent = 'Strong password filled in';
        }
      }, 35);
    };
  },
});
