UI.push({
  id: 'billing-period',
  title: 'Billing period',
  desc: 'Switch between monthly and yearly pricing and a savings badge pops in while the price counts down.',
  html: `<div class="billing-period"><div class="sw" role="radiogroup" aria-label="Billing period"><button role="radio" aria-checked="true">Monthly</button><button role="radio" aria-checked="false">Yearly<em>−20%</em></button></div><div class="p" aria-live="polite">$<span>15</span><small> /month</small></div></div>`,
  init(r) {
    const w = q(r, '.billing-period'),
      [m, y] = qa(w, '.sw button'),
      n = q(w, '.p span');
    let cur = 15,
      raf;
    const go = (to) => {
      cancelAnimationFrame(raf);
      const from = cur,
        t0 = performance.now();
      const f = (t) => {
        const k = RM ? 1 : Math.min(1, (t - t0) / 400);
        cur = Math.round(from + (to - from) * k);
        n.textContent = cur;
        if (k < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    };
    const set = (yr) => {
      w.classList.toggle('y', yr);
      m.setAttribute('aria-checked', !yr);
      y.setAttribute('aria-checked', yr);
      go(yr ? 12 : 15);
    };
    m.onclick = () => set(false);
    y.onclick = () => set(true);
  },
});
