UI.push({
  id: 'rubber-band',
  title: 'Rubber band',
  desc: 'Pull the button and it stretches after your pointer, then snaps back with a wobble.',
  html: `<button class="rubber-band">Pull me</button><p class="hint">Drag in any direction</p>`,
  init(r) {
    const b = q(r, '.rubber-band');
    let x0,
      y0,
      dx = 0,
      dy = 0,
      raf;
    const put = (x, y) => {
      const d = Math.hypot(x, y),
        k = d ? Math.min(d, 140) / d : 0,
        s = 1 + Math.min(d, 140) / 500,
        a = Math.atan2(y, x);
      b.style.transform = `translate(${x * k * 0.6}px,${y * k * 0.6}px) rotate(${a}rad) scaleX(${s}) scaleY(${1 / s}) rotate(${-a}rad)`;
    };
    drag(b, {
      down: (e) => {
        cancelAnimationFrame(raf);
        x0 = e.clientX;
        y0 = e.clientY;
        b.classList.add('dr');
      },
      move: (e) => {
        dx = e.clientX - x0;
        dy = e.clientY - y0;
        put(dx, dy);
      },
      up: () => {
        b.classList.remove('dr');
        if (RM) {
          b.style.transform = '';
          return;
        }
        let vx = 0,
          vy = 0;
        const step = () => {
          vx = (vx - dx * 0.18) * 0.78;
          vy = (vy - dy * 0.18) * 0.78;
          dx += vx;
          dy += vy;
          put(dx, dy);
          if (Math.hypot(dx, dy, vx, vy) > 0.3) raf = requestAnimationFrame(step);
          else b.style.transform = '';
        };
        step();
      },
    });
  },
});
