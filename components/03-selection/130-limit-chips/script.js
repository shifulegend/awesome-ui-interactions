UI.push({
  id: 'limit-chips',
  title: 'Pick up to three',
  desc: 'Once three are chosen, trying a fourth shakes the chip and flashes the limit.',
  html: `<div class="limit-chips"><div role="group" aria-label="Topics">${['Design', 'Music', 'Travel', 'Food', 'Code', 'Film', 'Books'].map((t) => `<button aria-pressed="false">${t}</button>`).join('')}</div><small aria-live="polite">0 of 3 chosen</small></div>`,
  init(r) {
    const bs = qa(r, 'button'),
      s = q(r, 'small');
    bs.forEach(
      (b) =>
        (b.onclick = () => {
          const on = b.getAttribute('aria-pressed') == 'true',
            n = bs.filter((x) => x.getAttribute('aria-pressed') == 'true').length;
          if (!on && n >= 3) {
            b.classList.remove('no');
            void b.offsetWidth;
            b.classList.add('no');
            s.textContent = 'You can pick up to 3';
            s.classList.add('warn');
            return;
          }
          b.setAttribute('aria-pressed', !on);
          s.classList.remove('warn');
          s.textContent = (on ? n - 1 : n + 1) + ' of 3 chosen';
        }),
    );
  },
});
