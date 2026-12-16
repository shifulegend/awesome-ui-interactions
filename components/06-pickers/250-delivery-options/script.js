UI.push({
  id: 'delivery-options',
  title: 'Delivery options',
  desc: 'Each option shows the actual arrival date, and the order total rolls to the new amount when you switch.',
  html: `<div class="delivery-options"><div class="wrap" role="radiogroup" aria-label="Delivery"></div><p>Total <output aria-live="polite"></output></p></div>`,
  init(r) {
    const T = new Date(),
      f = new Intl.DateTimeFormat('en', { weekday: 'long', day: 'numeric', month: 'short' }),
      O = [
        ['Standard', 5, 0],
        ['Express', 2, 99],
        ['Next day', 1, 199],
      ],
      w = q(r, '.wrap'),
      o = q(r, 'output'),
      base = 1450;
    const at = (n) => {
      const d = new Date(T);
      d.setDate(d.getDate() + n);
      return f.format(d);
    };
    w.innerHTML = O.map(
      ([n, d, c], k) =>
        `<label><input type="radio" name="delivery-options" value="${k}" ${!k ? 'checked' : ''}><span><b>${n}</b><small>Arrives ${at(d)}</small></span><em>${c ? '₹' + c : 'Free'}</em></label>`,
    ).join('');
    const up = (a) => {
      const c = O[+q(w, 'input:checked').value][2];
      o.outerHTML = `<output aria-live="polite" style="--a:${a ? 'delivery-options-t' : 'none'}">₹${(base + c).toLocaleString('en-IN')}</output>`;
    };
    w.addEventListener('change', () => {
      up(1);
      o.textContent;
    });
    Object.defineProperty(r, 'o', { get: () => q(r, 'output') });
    up(0);
    w.addEventListener('change', () => {});
  },
});
