UI.push({
  id: 'rotary-knob',
  title: 'Rotary knob',
  desc: 'Drag around the dial, or use arrow keys, and the arc follows.',
  html: `<div class="rotary-knob" role="slider" tabindex="0" aria-label="Creativity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"><span class="rotary-knob-m"></span><span class="kb"></span><span class="vl">40</span></div><p class="hint">Creativity</p>`,
  init(r) {
    const k = q(r, '.rotary-knob'),
      kb = q(r, '.kb'),
      m = q(r, '.rotary-knob-m'),
      vl = q(r, '.vl');
    let v = 40;
    const draw = () => {
      const a = (v / 100) * 270;
      kb.style.rotate = a - 135 + 'deg';
      m.style.setProperty('--a', a + 'deg');
      vl.textContent = Math.round(v);
      k.setAttribute('aria-valuenow', Math.round(v));
    };
    const at = (e) => {
      const o = k.getBoundingClientRect();
      let d =
        (Math.atan2(e.clientX - (o.left + o.width / 2), -(e.clientY - (o.top + o.height / 2))) *
          180) /
        Math.PI;
      d = (d + 360 + 135) % 360;
      if (d > 270) d = d > 315 ? 0 : 270;
      v = (d / 270) * 100;
      draw();
    };
    drag(k, { down: at, move: at });
    k.addEventListener(
      'wheel',
      (e) => {
        if (document.activeElement != k) return;
        e.preventDefault();
        v = clamp(v - Math.sign(e.deltaY) * 2, 0, 100);
        draw();
      },
      { passive: false },
    );
    k.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) {
        e.preventDefault();
        v = clamp(v + d * 5, 0, 100);
        draw();
      }
    });
    draw();
  },
});
