UI.push({
  id: 'tilt-card',
  title: 'Tilt card',
  desc: 'The card leans towards the pointer in 3D and a glare follows it.',
  html: `<div class="tilt-card"><b>Studio Pro</b><small>Member since 2026</small><span class="ch"></span><span class="gl"></span></div>`,
  init(r) {
    const c = q(r, '.tilt-card');
    const mv = (e) => {
      if (RM) return;
      const o = c.getBoundingClientRect(),
        x = (e.clientX - o.left) / o.width,
        y = (e.clientY - o.top) / o.height;
      c.classList.add('mv');
      c.style.setProperty('--ry', (x - 0.5) * 22 + 'deg');
      c.style.setProperty('--rx', -(y - 0.5) * 22 + 'deg');
      c.style.setProperty('--gx', x * 100 + '%');
      c.style.setProperty('--gy', y * 100 + '%');
    };
    c.addEventListener('pointermove', mv);
    c.addEventListener('pointerleave', () => {
      c.classList.remove('mv');
      c.style.setProperty('--rx', '0deg');
      c.style.setProperty('--ry', '0deg');
    });
  },
});
