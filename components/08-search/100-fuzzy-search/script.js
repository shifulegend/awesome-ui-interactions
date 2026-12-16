UI.push({
  id: 'fuzzy-search',
  title: 'Fuzzy file search',
  desc: 'Letters can be scattered, like “usrctl” for user_controller; matched letters are bolded and tighter matches rank higher.',
  html: `<div class="fuzzy-search"><input aria-label="Go to file" placeholder="Go to file, e.g. usrctl" value="cmpbtn" autocomplete="off" spellcheck="false"><ul aria-live="polite"></ul></div>`,
  init(r) {
    const F = [
        'src/components/Button.tsx',
        'src/components/CompactButton.tsx',
        'src/controllers/user_controller.rb',
        'src/models/user.rb',
        'test/button.test.ts',
        'src/utils/compare_buttons.js',
        'docs/component-library.md',
        'src/pages/checkout.tsx',
      ],
      i = q(r, 'input'),
      ul = q(r, 'ul');
    const score = (s, p) => {
      let j = 0,
        sc = 0,
        run = 0,
        pos = [];
      const lo = s.toLowerCase();
      for (let k = 0; k < lo.length && j < p.length; k++) {
        if (lo[k] == p[j]) {
          pos.push(k);
          run++;
          sc += run * 2 + (k == 0 || '/_-.'.includes(s[k - 1]) || s[k] != lo[k] ? 3 : 0);
          j++;
        } else run = 0;
      }
      return j == p.length ? [sc - s.length * 0.05, pos] : null;
    };
    const draw = () => {
      const p = i.value.toLowerCase().replace(/\s/g, '');
      if (!p) {
        ul.innerHTML = '';
        return;
      }
      const R = F.map((f) => [f, score(f, p)])
        .filter((x) => x[1])
        .sort((a, b) => b[1][0] - a[1][0])
        .slice(0, 6);
      ul.innerHTML =
        R.map(
          ([f, [s, pos]]) =>
            `<li><span>${[...f].map((c, k) => (pos.includes(k) ? `<b>${escH(c)}</b>` : escH(c))).join('')}</span><small>${s.toFixed(0)}</small></li>`,
        ).join('') || '<li>No file matches</li>';
    };
    i.oninput = draw;
    draw();
  },
});
