UI.push({
  id: 'error-shake',
  title: 'Error shake',
  desc: 'A wrong email makes the field shake and go red; a good one turns green.',
  html: `<form class="error-shake" novalidate><div class="r"><input type="email" placeholder="you@example.com" aria-label="Email" aria-describedby="error-shake-p"><button class="btn">Join</button></div><p id="error-shake-p" aria-live="polite"></p></form>`,
  init(r) {
    const f = q(r, 'form'),
      i = q(r, 'input'),
      p = q(r, 'p');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value);
      f.classList.toggle('er', !ok);
      p.className = ok ? 'g' : '';
      p.textContent = ok ? 'You are on the list' : 'That email looks incomplete';
      i.setAttribute('aria-invalid', !ok);
      if (!ok) {
        replay(f, 'sh');
        i.focus();
      }
    });
    i.addEventListener('input', () => f.classList.remove('er'));
  },
});
