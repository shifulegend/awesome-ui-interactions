UI.push({
  id: 'month-picker',
  title: 'Month and year picker',
  desc: 'For things like card expiry: a grid of months with the year above, where past months are greyed out.',
  html: `<div class="month-picker"><header><button class="pv" aria-label="Previous year">${ic('chR', 16, 2.5).replace('<svg', '<svg style="rotate:180deg"')}</button><span aria-live="polite"></span><button class="nx" aria-label="Next year">${ic('chR', 16, 2.5)}</button></header><div class="g" role="group" aria-label="Month"></div></div>`,
  init(r) {
    const T = new Date(),
      Y0 = T.getFullYear(),
      M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      g = q(r, '.g'),
      h = q(r, 'header');
    let y = Y0,
      sel = null;
    const draw = (d) => {
      h.querySelector('span').outerHTML =
        `<span aria-live="polite" style="--a:${d > 0 ? 'month-picker-u' : d < 0 ? 'month-picker-d' : 'none'}">${sel && sel[0] == y ? M[sel[1]] + ' ' : ''}${y}</span>`;
      g.innerHTML = M.map(
        (m, k) =>
          `<button data-k="${k}" class="${y == Y0 && k == T.getMonth() ? 'now' : ''}" aria-pressed="${!!sel && sel[0] == y && sel[1] == k}" ${y == Y0 && k < T.getMonth() ? 'disabled' : ''}>${m}</button>`,
      ).join('');
      q(r, '.pv').disabled = y <= Y0;
    };
    q(r, '.pv').onclick = () => {
      y--;
      draw(-1);
    };
    q(r, '.nx').onclick = () => {
      y++;
      draw(1);
    };
    g.onclick = (e) => {
      const b = e.target.closest('button');
      if (b && !b.disabled) {
        sel = [y, +b.dataset.k];
        draw(0);
      }
    };
    draw(0);
  },
});
