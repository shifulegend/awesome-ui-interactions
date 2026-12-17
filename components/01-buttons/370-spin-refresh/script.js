UI.push({
  id: 'spin-refresh',
  title: 'Spin to refresh',
  desc: 'The refresh icon makes one full turn, then the timestamp under it updates.',
  html: `<div class="spin-refresh-box"><div class="spin-refresh"><button class="ib" aria-label="Refresh">${ic('refresh', 22)}</button><span aria-live="polite">Updated 5 minutes ago</span></div></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, 'span');
    b.onclick = () => {
      if (b.classList.contains('go')) return;
      b.classList.add('go');
      s.textContent = 'Checking…';
      later(700, () => {
        b.style.transition = 'none';
        b.classList.remove('go');
        s.textContent = 'Updated just now';
        requestAnimationFrame(() => (b.style.transition = ''));
      });
    };
  },
});
