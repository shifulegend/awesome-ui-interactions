UI.push({
  id: 'magnetic-button',
  title: 'Magnetic button',
  desc: 'Bring the cursor close and the button leans towards it, label first.',
  html: `<button class="magnetic-button"><span>Get started →</span></button>`,
  init(r) {
    const b = q(r, '.magnetic-button'),
      s = q(r, 'span'),
      R = 110;
    r.addEventListener('pointermove', (e) => {
      const o = b.getBoundingClientRect(),
        dx = e.clientX - (o.left + o.width / 2),
        dy = e.clientY - (o.top + o.height / 2),
        d = Math.hypot(dx, dy);
      if (d > R + o.width / 2) {
        reset();
        return;
      }
      b.classList.add('mv');
      b.style.transform = `translate(${dx * 0.14}px,${dy * 0.18}px)`;
      s.style.transform = `translate(${dx * 0.1}px,${dy * 0.12}px)`;
    });
    const reset = () => {
      b.classList.remove('mv');
      b.style.transform = '';
      s.style.transform = '';
    };
    r.addEventListener('pointerleave', reset);
  },
});
