UI.push({
  id: 'hsv-picker',
  title: 'Colour picker',
  desc: 'Drag in the square for shade and along the bar for hue, or use the arrow keys on either handle.',
  html: `<div class="hsv-picker"><div class="sv"><span class="k" tabindex="0" role="slider" aria-label="Saturation and brightness"></span></div><div class="hu"><span class="k" tabindex="0" role="slider" aria-label="Hue" aria-valuemin="0" aria-valuemax="360"></span></div><footer><i></i><span aria-live="polite"></span></footer></div>`,
  init(r) {
    const w = q(r, '.hsv-picker'),
      sv = q(r, '.sv'),
      hu = q(r, '.hu'),
      [k1, k2] = qa(r, '.k'),
      out = q(r, 'footer span');
    let h = 215,
      s = 0.9,
      v = 0.95;
    const hex = () => {
      const f = (n) => {
        const k = (n + h / 60) % 6;
        return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
      };
      return (
        '#' +
        [f(5), f(3), f(1)]
          .map((x) =>
            Math.round(x * 255)
              .toString(16)
              .padStart(2, '0'),
          )
          .join('')
      );
    };
    const draw = () => {
      const c = hex();
      w.style.setProperty('--h', h);
      w.style.setProperty('--c', c);
      k1.style.left = s * 100 + '%';
      k1.style.top = (1 - v) * 100 + '%';
      k2.style.left = h / 3.6 + '%';
      k2.setAttribute('aria-valuenow', Math.round(h));
      k1.setAttribute(
        'aria-valuetext',
        `saturation ${Math.round(s * 100)}%, brightness ${Math.round(v * 100)}%`,
      );
      out.textContent = c.toUpperCase();
    };
    const P = (el, e) => {
      const R = el.getBoundingClientRect();
      return [
        clamp((e.clientX - R.left) / (R.width || 1), 0, 1),
        clamp((e.clientY - R.top) / (R.height || 1), 0, 1),
      ];
    };
    drag(sv, {
      down: (e) => {
        [s, v] = P(sv, e);
        v = 1 - v;
        draw();
      },
      move: (e) => {
        [s, v] = P(sv, e);
        v = 1 - v;
        draw();
      },
    });
    drag(hu, {
      down: (e) => {
        h = P(hu, e)[0] * 360;
        draw();
      },
      move: (e) => {
        h = P(hu, e)[0] * 360;
        draw();
      },
    });
    k1.onkeydown = (e) => {
      const d = {
        ArrowLeft: [-0.05, 0],
        ArrowRight: [0.05, 0],
        ArrowUp: [0, 0.05],
        ArrowDown: [0, -0.05],
      }[e.key];
      if (d) {
        e.preventDefault();
        s = clamp(s + d[0], 0, 1);
        v = clamp(v + d[1], 0, 1);
        draw();
      }
    };
    k2.onkeydown = (e) => {
      const d = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5 }[e.key];
      if (d) {
        e.preventDefault();
        h = clamp(h + d, 0, 360);
        draw();
      }
    };
    draw();
  },
});
