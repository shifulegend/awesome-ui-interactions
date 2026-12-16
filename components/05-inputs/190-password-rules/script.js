UI.push({
  id: 'password-rules',
  title: 'Password rules',
  desc: 'Each rule under the field ticks itself off, in green, the moment your password meets it.',
  html: `<div class="password-rules"><input type="password" aria-label="New password" aria-describedby="password-rules-l" autocomplete="new-password"><ul id="password-rules-l">${[
    ['len', 'At least 10 characters'],
    ['up', 'An upper-case letter'],
    ['num', 'A number'],
    ['sym', 'A symbol'],
  ]
    .map(
      ([k, t]) =>
        `<li data-k="${k}"><i aria-hidden="true">${ic('check', 10, 3.5)}</i><span>${t}</span></li>`,
    )
    .join('')}</ul></div>`,
  init(r) {
    const i = q(r, 'input'),
      T = {
        len: (v) => v.length >= 10,
        up: (v) => /[A-Z]/.test(v),
        num: (v) => /\d/.test(v),
        sym: (v) => /[^\w\s]/.test(v),
      };
    i.oninput = () =>
      qa(r, 'li').forEach((l) => {
        const ok = T[l.dataset.k](i.value);
        l.classList.toggle('ok', ok);
        q(l, 'span').setAttribute(
          'aria-label',
          (ok ? 'Met: ' : 'Not met: ') + q(l, 'span').textContent,
        );
      });
  },
});
