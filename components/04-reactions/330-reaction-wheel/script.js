UI.push({
  id: 'reaction-wheel',
  title: 'Reaction wheel',
  desc: 'Press and hold to fan reactions out in a circle, slide onto one and let go to pick it.',
  html: `<div class="reaction-wheel"><button aria-expanded="false" aria-label="React">👍</button><ul>${['😂', '😮', '😢', '😡', '❤️', '👍'].map((e, i) => `<li><button style="--a:${i * 60 - 150}deg" aria-label="${e}" tabindex="-1">${e}</button></li>`).join('')}</ul><p aria-live="polite">Hold to react</p></div>`,
  init(r) {
    const w = q(r, '.reaction-wheel'),
      t = q(w, '.reaction-wheel>button'),
      os = qa(w, 'li button'),
      p = q(w, 'p');
    let hot = null;
    const open = (o) => {
      w.classList.toggle('open', o);
      t.setAttribute('aria-expanded', o);
      os.forEach((b) => (b.tabIndex = o ? 0 : -1));
    };
    const pick = (b) => {
      t.textContent = b.textContent;
      p.textContent = 'You reacted ' + b.textContent;
      open(false);
      t.focus();
    };
    t.addEventListener('pointerdown', (e) => {
      open(true);
      t.setPointerCapture?.(e.pointerId);
    });
    t.addEventListener('pointermove', (e) => {
      if (!w.classList.contains('open')) return;
      hot = null;
      os.forEach((b) => {
        const R = b.getBoundingClientRect(),
          h =
            R.width &&
            e.clientX >= R.left &&
            e.clientX <= R.right &&
            e.clientY >= R.top &&
            e.clientY <= R.bottom;
        b.classList.toggle('hot', h);
        if (h) hot = b;
      });
    });
    t.addEventListener('pointerup', () => {
      if (hot) pick(hot);
      else if (w.classList.contains('open')) later(10, () => os[0].focus());
      hot = null;
      os.forEach((b) => b.classList.remove('hot'));
    });
    t.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' || e.key == ' ') {
        e.preventDefault();
        open(true);
        os[0].focus();
      }
    });
    os.forEach((b) => {
      b.onclick = () => pick(b);
      b.onkeydown = (e) => {
        if (e.key == 'Escape') {
          open(false);
          t.focus();
        }
      };
    });
    outside(w, () => open(false));
  },
});
