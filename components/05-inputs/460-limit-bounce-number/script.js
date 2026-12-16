UI.push({
  id: 'limit-bounce-number',
  title: 'Bump at the limit',
  desc: 'Pushing past the minimum or maximum nudges the number against the wall and says what the limit is.',
  html: `<div class="limit-bounce-number"><div class="f"><button class="m" aria-label="Fewer tickets">${ic('minus', 16, 2.5)}</button><input aria-label="Tickets" value="2" inputmode="numeric"><button class="p" aria-label="More tickets">${ic('plus', 16, 2.5)}</button></div><small aria-live="polite">1 to 6 tickets per order</small></div>`,
  init(r) {
    const f = q(r, '.f'),
      i = q(r, 'input'),
      s = q(r, 'small');
    const hit = (c) => {
      f.classList.remove('hitL', 'hitR');
      void f.offsetWidth;
      f.classList.add(c);
    };
    const set = (v) => {
      if (v < 1) {
        hit('hitL');
        s.textContent = 'At least 1 ticket';
        v = 1;
      } else if (v > 6) {
        hit('hitR');
        s.textContent = 'Up to 6 tickets per order';
        v = 6;
      } else s.textContent = '1 to 6 tickets per order';
      i.value = v;
    };
    q(r, '.m').onclick = () => set((+i.value || 1) - 1);
    q(r, '.p').onclick = () => set((+i.value || 1) + 1);
    i.onchange = () => set(parseInt(i.value) || 1);
    i.onkeydown = (e) => {
      if (e.key == 'ArrowUp' || e.key == 'ArrowDown') {
        e.preventDefault();
        set((+i.value || 1) + (e.key == 'ArrowUp' ? 1 : -1));
      }
    };
  },
});
