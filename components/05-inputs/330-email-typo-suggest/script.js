UI.push({
  id: 'email-typo-suggest',
  title: 'Did you mean…',
  desc: 'Catches common email typos like gmial.com and offers the fix as one tap.',
  html: `<div class="email-typo-suggest"><label for="email-typo-suggest-i">Email</label><input id="email-typo-suggest-i" type="email" value="maya@gmial.con" autocomplete="off"><p aria-live="polite"></p></div>`,
  init(r) {
    const i = q(r, 'input'),
      p = q(r, 'p'),
      D = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
    const lev = (a, b) => {
      const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
      for (let j = 1; j <= b.length; j++) d[0][j] = j;
      for (let i = 1; i <= a.length; i++)
        for (let j = 1; j <= b.length; j++)
          d[i][j] = Math.min(
            d[i - 1][j] + 1,
            d[i][j - 1] + 1,
            d[i - 1][j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1),
          );
      return d[a.length][b.length];
    };
    const chk = () => {
      p.innerHTML = '';
      const m = i.value.match(/^([^@\s]+)@([^@\s]+)$/);
      if (!m) return;
      const dom = m[2].toLowerCase();
      if (D.includes(dom)) return;
      const best = D.map((x) => [x, lev(dom, x)]).sort((a, b) => a[1] - b[1])[0];
      if (best[1] <= 2) {
        const fix = m[1] + '@' + best[0];
        p.innerHTML = `Did you mean <button>${escH(fix)}</button>?`;
        q(p, 'button').onclick = () => {
          i.value = fix;
          p.textContent = 'Fixed';
          i.focus();
        };
      }
    };
    i.oninput = chk;
    i.onblur = chk;
    chk();
  },
});
