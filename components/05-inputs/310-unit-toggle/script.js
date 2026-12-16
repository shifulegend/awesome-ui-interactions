UI.push({
  id: 'unit-toggle',
  title: 'Unit inside the field',
  desc: 'A tiny kg and lb switch sits inside the field; flipping it converts the number you already typed.',
  html: `<div class="unit-toggle"><label for="unit-toggle-i">Weight</label><div class="f"><input id="unit-toggle-i" inputmode="decimal" value="64"><div class="sw" role="radiogroup" aria-label="Unit"><button role="radio" aria-checked="true" data-u="kg">kg</button><button role="radio" aria-checked="false" data-u="lb">lb</button></div></div></div>`,
  init(r) {
    const i = q(r, 'input'),
      sw = q(r, '.sw'),
      bs = qa(sw, 'button');
    let u = 'kg';
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          if (b.dataset.u == u) return;
          const v = parseFloat(i.value);
          u = b.dataset.u;
          if (isFinite(v))
            i.value = String(Math.round((u == 'lb' ? v * 2.20462 : v / 2.20462) * 10) / 10);
          sw.classList.toggle('lb', u == 'lb');
          bs.forEach((x) => x.setAttribute('aria-checked', x == b));
        }),
    );
  },
});
