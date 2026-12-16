UI.push({
  id: 'pull-cord-lamp',
  title: 'Pull-cord lamp',
  desc: 'Tug the cord down and let go to switch the lamp on or off.',
  html: `<div class="pull-cord-lamp"><div class="glow"></div><div class="shade"></div><div class="cord"><button role="switch" aria-checked="false" aria-label="Lamp"></button></div></div>`,
  init(r) {
    const w = q(r, '.pull-cord-lamp'),
      c = q(w, '.cord'),
      b = q(c, 'button');
    let y0,
      dy = 0;
    const flip = () => {
      const on = !w.classList.contains('on');
      w.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
    };
    drag(b, {
      down: (e) => {
        y0 = e.clientY;
        dy = 0;
      },
      move: (e) => {
        dy = clamp(e.clientY - y0, 0, 50);
        c.style.height = 70 + dy + 'px';
      },
      up: () => {
        if (dy > 25 || dy == 0) flip();
        c.style.transition = 'height .4s var(--spring)';
        c.style.height = '70px';
        later(400, () => (c.style.transition = ''));
      },
    });
    b.addEventListener('keydown', (e) => {
      if (e.key == ' ' || e.key == 'Enter') {
        e.preventDefault();
        flip();
      }
    });
  },
});
