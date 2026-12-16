UI.push({
  id: 'currency-format',
  title: 'Amount formatting',
  desc: 'Commas appear as you type an amount, the caret stays where it was, and the amount is spelled out underneath.',
  html: `<div class="currency-format"><label for="currency-format-i">Amount</label><div class="f"><b aria-hidden="true">₹</b><input id="currency-format-i" inputmode="decimal" autocomplete="off" placeholder="0"></div><small aria-live="polite"></small></div>`,
  init(r) {
    const i = q(r, 'input'),
      s = q(r, 'small');
    const words = (n) =>
      n >= 1e7
        ? (n / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' crore'
        : n >= 1e5
          ? (n / 1e5).toFixed(2).replace(/\.?0+$/, '') + ' lakh'
          : n >= 1e3
            ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + ' thousand'
            : '';
    i.oninput = () => {
      const pos = i.selectionStart ?? i.value.length,
        digitsBefore = i.value.slice(0, pos).replace(/[^\d.]/g, '').length;
      let [a, b] = i.value.replace(/[^\d.]/g, '').split('.');
      a = (a || '').replace(/^0+(?=\d)/, '');
      const n = +a || 0;
      const fmt = a ? n.toLocaleString('en-IN') : '';
      i.value = fmt + (b !== undefined ? '.' + b.slice(0, 2) : '');
      let k = 0,
        p = 0;
      while (p < i.value.length && k < digitsBefore) {
        if (/[\d.]/.test(i.value[p])) k++;
        p++;
      }
      try {
        i.setSelectionRange(p, p);
      } catch {}
      s.textContent = words(n) ? '₹ ' + words(n) : '';
    };
  },
});
