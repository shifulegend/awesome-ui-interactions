UI.push({
  id: 'time-wheel',
  title: 'Time wheel',
  desc: 'Scroll each column like the wheels on a phone alarm; the middle row is the chosen value and snaps into place.',
  html: `<div class="time-wheel" role="group" aria-label="Alarm time"><ul tabindex="0" aria-label="Hour" role="listbox">${[...Array(12)].map((_, k) => `<li role="option">${k + 1}</li>`).join('')}</ul><b aria-hidden="true">:</b><ul tabindex="0" aria-label="Minute" role="listbox">${[...Array(12)].map((_, k) => `<li role="option">${String(k * 5).padStart(2, '0')}</li>`).join('')}</ul><ul tabindex="0" aria-label="AM or PM" role="listbox"><li role="option">AM</li><li role="option">PM</li></ul></div>`,
  init(r) {
    qa(r, 'ul').forEach((u, k) => {
      const L = qa(u, 'li');
      const cur = () => clamp(Math.round(u.scrollTop / 38), 0, L.length - 1);
      const mark = () => {
        const c = cur();
        L.forEach((l, j) => {
          l.classList.toggle('on', j == c);
          l.setAttribute('aria-selected', j == c);
        });
      };
      const go = (i) => {
        u.scrollTo({ top: i * 38, behavior: RM ? 'auto' : 'smooth' });
        later(RM ? 0 : 250, mark);
      };
      u.addEventListener('scroll', mark, { passive: true });
      L.forEach((l, j) => (l.onclick = () => go(j)));
      u.onkeydown = (e) => {
        if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
          e.preventDefault();
          go(clamp(cur() + (e.key == 'ArrowDown' ? 1 : -1), 0, L.length - 1));
        }
      };
      const start = [6, 6, 0][k];
      u.scrollTop = start * 38;
      L[start].classList.add('on');
      L[start].setAttribute('aria-selected', 'true');
    });
  },
});
