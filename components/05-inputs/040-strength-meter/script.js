UI.push({
  id: 'strength-meter',
  title: 'Strength meter',
  desc: 'Four bars fill and change colour as the password gets stronger.',
  html: `<div class="fld strength-meter"><input id="strength-meter-i" type="password" placeholder="Try a new passphrase" aria-label="New passphrase demo" aria-describedby="strength-meter-p"><div class="m">${'<i></i>'.repeat(4)}</div><p id="strength-meter-p" aria-live="polite">Use 12 or more characters</p></div>`,
  init(r) {
    const i = q(r, 'input'),
      bs = qa(r, '.m i'),
      p = q(r, 'p'),
      C = ['#e6261f', '#ff8a00', '#ffb400', '#00a05a'],
      T = ['Too weak', 'Getting there', 'Good', 'Strong'];
    i.addEventListener('input', () => {
      const v = i.value;
      let s = 0;
      if (v.length >= 6) s++;
      if (v.length >= 12) s++;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
      if (/\d/.test(v) && /[^\w]/.test(v)) s++;
      if (v && !s) s = 1;
      s = Math.min(s, 4);
      bs.forEach((b, k) => {
        b.classList.toggle('on', k < s);
        b.style.setProperty('--c', C[s - 1] || 'transparent');
        b.style.transitionDelay = '';
      });
      p.textContent = v ? T[s - 1] : 'Use 12 or more characters';
      p.style.color = v ? C[s - 1] : '';
    });
  },
});
