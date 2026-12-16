UI.push({
  id: 'no-results',
  title: 'Helpful no-results state',
  desc: 'When nothing matches, it says what was searched, offers a close spelling, and suggests nearby searches instead of a blank list.',
  html: `<div class="no-results"><input aria-label="Search the help centre" placeholder="Search the help centre" value="refnud" autocomplete="off"><div class="o" aria-live="polite"></div></div>`,
  init(r) {
    const A = [
        'refund a payment',
        'refund status',
        'reset password',
        'change billing date',
        'cancel subscription',
        'download invoice',
      ],
      i = q(r, 'input'),
      o = q(r, '.o');
    const lev = (a, b) => {
      const d = [...Array(b.length + 1).keys()];
      for (let x = 1; x <= a.length; x++) {
        let p = d[0];
        d[0] = x;
        for (let y = 1; y <= b.length; y++) {
          const t = d[y];
          d[y] = Math.min(d[y] + 1, d[y - 1] + 1, p + (a[x - 1] == b[y - 1] ? 0 : 1));
          p = t;
        }
      }
      return d[b.length];
    };
    const run = () => {
      const v = i.value.trim().toLowerCase();
      const hit = A.filter((a) => v && a.includes(v));
      if (!v) {
        o.innerHTML = '';
        return;
      }
      if (hit.length) {
        o.innerHTML = `<ul>${hit.map((h) => `<li>${h}</li>`).join('')}</ul>`;
        return;
      }
      const words = [...new Set(A.flatMap((a) => a.split(' ')))];
      const best = words.map((w) => [w, lev(v, w)]).sort((x, y) => x[1] - y[1])[0];
      o.innerHTML = `<div class="e"><i aria-hidden="true">🔍</i><span>No results for <b>“${escH(i.value.trim())}”</b></span>${best && best[1] <= 3 ? `<span>Did you mean <button class="dym">${best[0]}</button>?</span>` : ''}<div class="alt">${['refund status', 'reset password', 'download invoice'].map((x) => `<button>${x}</button>`).join('')}</div></div>`;
      qa(o, 'button').forEach(
        (b) =>
          (b.onclick = () => {
            i.value = b.textContent;
            run();
            i.focus();
          }),
      );
    };
    i.oninput = run;
    run();
  },
});
