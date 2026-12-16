UI.push({
  id: 'read-ticks',
  title: 'Read ticks',
  desc: 'A message shows a clock, then one tick, two ticks, and finally turns blue when read.',
  html: `<div class="read-ticks" data-s="0"><div class="bu me"><span>On my way, ten minutes</span><span class="tk"><span class="ck"></span>${ic('check', 14, 2.6).replace('<svg', '<svg class="t1"')}${ic('check', 14, 2.6).replace('<svg', '<svg class="t2"')}</span></div><span class="lbl" aria-live="polite">Sending</span><button class="btn g">Send again</button></div>`,
  init(r) {
    const w = q(r, '.read-ticks'),
      l = q(r, '.lbl'),
      L = ['Sending', 'Sent', 'Delivered', 'Read'];
    let tm = [];
    const run = () => {
      tm.forEach(clearTimeout);
      const set = (s) => {
        w.dataset.s = s;
        l.textContent = L[s];
      };
      set(0);
      tm = [later(700, () => set(1)), later(1500, () => set(2)), later(2600, () => set(3))];
    };
    q(r, '.btn').onclick = run;
    r.addEventListener('seen', run);
  },
});
