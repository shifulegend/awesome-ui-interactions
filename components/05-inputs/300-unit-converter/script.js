UI.push({
  id: 'unit-converter',
  title: 'Linked fields',
  desc: 'Two fields that convert each other: edit either one and the other updates with a quick flash.',
  html: `<div class="unit-converter"><label>Celsius<input class="c" inputmode="decimal" value="21"></label><span aria-hidden="true">⇄</span><label>Fahrenheit<input class="f" inputmode="decimal" value="69.8"></label></div>`,
  init(r) {
    const c = q(r, '.c'),
      f = q(r, '.f');
    const put = (el, v) => {
      el.value = isFinite(v) ? String(Math.round(v * 10) / 10) : '';
      el.classList.add('flash');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('flash')));
    };
    c.oninput = () => put(f, c.value === '' ? NaN : (c.value * 9) / 5 + 32);
    f.oninput = () => put(c, f.value === '' ? NaN : ((f.value - 32) * 5) / 9);
  },
});
