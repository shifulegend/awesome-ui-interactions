UI.push({
  id: 'currency-switcher',
  frame: 'tall',
  title: 'Currency switcher',
  desc: 'Switching currency re-prices the plan with a quick slide, using the right symbol and number format for each one.',
  html: `<div class="currency-switcher"><div class="price" aria-live="polite"><span></span> <small>/ month</small></div><button aria-haspopup="listbox" aria-expanded="false" aria-label="Currency"></button><div role="listbox" tabindex="-1" hidden aria-label="Currency"></div><p>Demo rates, not live prices</p></div>`,
  init(r) {
    const C = [
        ['🇮🇳', 'INR', 1, 'en-IN'],
        ['🇺🇸', 'USD', 0.012, 'en-US'],
        ['🇪🇺', 'EUR', 0.011, 'de-DE'],
        ['🇬🇧', 'GBP', 0.0094, 'en-GB'],
        ['🇯🇵', 'JPY', 1.78, 'ja-JP'],
      ],
      base = 999,
      pr = q(r, '.price span'),
      b = q(r, '.currency-switcher>button'),
      lb = q(r, '[role=listbox]');
    let cur = 0,
      a = 0;
    const show = (anim) => {
      const [f, c, x, l] = C[cur];
      const s = q(r, '.price span');
      s.outerHTML = `<span style="--a:${anim ? 'currency-switcher-c' : 'none'}">${new Intl.NumberFormat(l, { style: 'currency', currency: c, maximumFractionDigits: c == 'JPY' ? 0 : 2 }).format(base * x)}</span>`;
      b.innerHTML = `${f} ${c} ${ic('chD', 12, 2.5)}`;
    };
    const draw = () => {
      lb.innerHTML = C.map(
        ([f, c], k) =>
          `<div role="option" id="currency-switcher-${k}" data-k="${k}" aria-selected="${k == cur}" class="${k == a ? 'a' : ''}">${f} ${c}${k == cur ? '<small>current</small>' : ''}</div>`,
      ).join('');
      lb.setAttribute('aria-activedescendant', 'currency-switcher-' + a);
    };
    const open = (x) => {
      lb.hidden = !x;
      b.setAttribute('aria-expanded', x);
      if (x) {
        a = cur;
        draw();
        lb.focus();
      }
    };
    const pick = (k) => {
      const ch = k != cur;
      cur = k;
      show(ch);
      open(false);
      b.focus();
    };
    b.onclick = () => open(lb.hidden);
    lb.onkeydown = (e) => {
      if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
        e.preventDefault();
        a = clamp(a + (e.key == 'ArrowDown' ? 1 : -1), 0, C.length - 1);
        draw();
      } else if (e.key == 'Enter') {
        e.preventDefault();
        pick(a);
      } else if (e.key == 'Escape') {
        open(false);
        b.focus();
      }
    };
    lb.onclick = (e) => {
      const o = e.target.closest('[role=option]');
      if (o) pick(+o.dataset.k);
    };
    outside(r, () => {
      if (!lb.hidden) open(false);
    });
    show(0);
    // Fill the list now, not on first open, so the frame can keep room for it.
    draw();
  },
});
