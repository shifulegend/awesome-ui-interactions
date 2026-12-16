UI.push({
  id: 'confirm-match',
  title: 'Confirm password match',
  desc: 'While you retype the password, a row of segments shows character by character whether it still matches.',
  html: `<div class="confirm-match"><label>Password<input class="a" type="password" value="sunrise42" autocomplete="new-password"></label><label>Confirm password<input class="b" type="password" autocomplete="new-password"><div class="dots" aria-hidden="true"></div></label><small aria-live="polite"></small></div>`,
  init(r) {
    const w = q(r, '.confirm-match'),
      a = q(w, '.a'),
      b = q(w, '.b'),
      d = q(w, '.dots'),
      s = q(w, 'small');
    const up = () => {
      const A = a.value,
        B = b.value;
      d.innerHTML = [...A]
        .map((c, k) => `<i class="${k < B.length ? (B[k] == c ? 'y' : 'n') : ''}"></i>`)
        .join('');
      const ok = A && A == B;
      w.classList.toggle('ok', ok);
      s.textContent = !B
        ? ''
        : ok
          ? 'Passwords match'
          : B.length > A.length || [...B].some((c, k) => c != A[k])
            ? 'Doesn’t match yet'
            : 'Keep going';
      b.setAttribute('aria-invalid', !!B && !ok);
    };
    a.oninput = up;
    b.oninput = up;
    up();
  },
});
