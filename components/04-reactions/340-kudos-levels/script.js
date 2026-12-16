UI.push({
  id: 'kudos-levels',
  title: 'Kudos levels',
  desc: 'Every few kudos the badge levels up from bronze to silver to gold, with a bar showing the way to the next.',
  html: `<div class="kudos-levels"><button aria-label="Give kudos"><span aria-hidden="true">🙌</span></button><div class="bar"><i></i></div><span aria-live="polite">0 kudos</span></div>`,
  init(r) {
    const b = q(r, 'button'),
      bar = q(r, '.bar i'),
      s = q(r, 'span[aria-live]'),
      L = [
        ['Bronze', '#cd7f32'],
        ['Silver', '#a8a9ad'],
        ['Gold', '#e6b800'],
      ];
    let n = 0;
    b.onclick = () => {
      n = (n + 1) % 16;
      const lv = Math.min(3, Math.floor(n / 5));
      const was = b.dataset.l;
      b.dataset.l = lv;
      const c = lv ? L[lv - 1][1] : '';
      b.style.setProperty('--c', c);
      q(r, '.kudos-levels').style.setProperty('--c', c);
      bar.style.width = (lv == 3 ? 100 : ((n % 5) / 5) * 100) + '%';
      s.textContent = `${n} kudos` + (lv ? ` · ${L[lv - 1][0]}` : '');
      if (was != lv && lv) {
        b.classList.remove('up');
        void b.offsetWidth;
        b.classList.add('up');
      }
    };
  },
});
