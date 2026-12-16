UI.push({
  id: 'dip-switches',
  title: 'DIP switches',
  desc: 'A bank of tiny hardware switches that reads out the binary number they set.',
  html: `<div class="dip-switches"><div class="bank" role="group" aria-label="Device address">${[128, 64, 32, 16, 8, 4, 2, 1].map((v) => `<button role="switch" aria-checked="false" aria-label="Bit ${v}" data-v="${v}"></button>`).join('')}</div><div class="n" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<span>${i}</span>`).join('')}</div><output aria-live="polite">00000000 = 0</output></div>`,
  init(r) {
    const o = q(r, 'output'),
      bs = qa(r, 'button');
    const up = () => {
      const n = bs.reduce(
        (a, b) => a + (b.getAttribute('aria-checked') == 'true' ? +b.dataset.v : 0),
        0,
      );
      o.textContent = n.toString(2).padStart(8, '0') + ' = ' + n;
    };
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          b.setAttribute('aria-checked', b.getAttribute('aria-checked') != 'true');
          up();
        }),
    );
  },
});
