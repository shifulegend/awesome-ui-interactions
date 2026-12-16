UI.push({
  id: 'number-stepper',
  title: 'Number stepper',
  desc: 'Plus and minus roll the number up or down, and stop at the limits.',
  html: `<div class="col"><div class="number-stepper" role="group" aria-label="Replies to compare"><button class="m" aria-label="Fewer">${ic('minus', 18, 2.6)}</button><div class="v" aria-live="polite"><span>3</span></div><button class="p" aria-label="More">${ic('plus', 18, 2.6)}</button></div><span class="hint" style="position:static">Replies to compare, 1 to 8</span></div>`,
  init(r) {
    const w = q(r, '.number-stepper'),
      v = q(r, '.v'),
      m = q(r, '.m'),
      p = q(r, '.p');
    let n = 3;
    const set = (d) => {
      const nn = clamp(n + d, 1, 8);
      if (nn == n) return;
      n = nn;
      w.dataset.d = d;
      const o = v.lastElementChild;
      o.className = 'ou';
      later(260, () => o.remove());
      const s = document.createElement('span');
      s.className = 'in';
      s.textContent = n;
      v.append(s);
      m.disabled = n == 1;
      p.disabled = n == 8;
    };
    m.onclick = () => set(-1);
    p.onclick = () => set(1);
  },
});
