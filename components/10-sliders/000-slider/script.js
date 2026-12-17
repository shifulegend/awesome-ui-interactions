UI.push({
  id: 'slider',
  title: 'Slider',
  desc: 'One slider through its whole life: hover, focus, grabbing the knob, dragging, letting go onto a step and the value changing from the keyboard. Pick a state above it, then try each look.',
  states: ['hover', 'focus', 'press', 'drag', 'release', 'value', 'disabled'],
  looks: {
    hover: ['grow', 'halo', 'track'],
    focus: ['ring', 'halo'],
    press: ['grow', 'shrink', 'glow'],
    drag: ['bubble', 'fill', 'stretch', 'ticks', 'number'],
    release: ['settle', 'tick', 'pulse'],
    value: ['roll', 'pop', 'fade'],
  },
  html: `<div class="slider"><div class="k"><div class="hd"><span class="lb" id="slider-lb">Volume</span><span class="vl"><b class="n">60</b>%</span></div><div class="w"><div class="tk"><div class="fi"></div></div><div class="tc" aria-hidden="true">${'<i></i>'.repeat(11)}</div><div class="kn" role="slider" tabindex="0" aria-labelledby="slider-lb" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" aria-valuetext="60%"><span class="bb" aria-hidden="true">60</span><i class="rp"></i></div></div></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      w = q(r, '.w'),
      kn = q(r, '.kn'),
      n = q(r, '.n'),
      vl = q(r, '.vl'),
      bb = q(r, '.bb'),
      T = qa(r, '.tc i');
    lookDefaults(k, this.looks);
    let real = 0;
    const S = slider(w, {
      val: 60,
      step: 10,
      kn,
      on: (v, ch, src) => {
        k.style.setProperty('--p', v + '%');
        k.style.setProperty('--pn', v / 100);
        n.textContent = bb.textContent = v;
        kn.setAttribute('aria-valuenow', v);
        kn.setAttribute('aria-valuetext', v + '%');
        T.forEach((t, i) => t.classList.toggle('on', i * 10 == v));
        if (ch) replay(vl, 'go');
        if (ch && src == 'k') L.set('value');
      },
    });
    const L0 = life(k, {
      settle: { release: 480, value: 420 },
      onState: (s) => {
        kn.toggleAttribute('aria-disabled', s == 'disabled');
        kn.tabIndex = s == 'disabled' ? -1 : 0;
        if (real) return;
        // Move the knob only when a state is picked above the demo, not while in use
        if (s == 'drag') S.set(80, 'f');
        if (s == 'release') (S.set(S.v == 40 ? 60 : 40, 'f'), replay(k, 'snap'));
        if (s == 'value') S.set(S.v >= 100 ? 50 : S.v + 10, 'f');
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    w.addEventListener(
      'pointermove',
      () => w.classList.contains('dr') && k.dataset.state != 'drag' && L.set('drag'),
    );
    const up = () => k.dataset.state == 'drag' && (L.set('release'), replay(k, 'snap'));
    w.addEventListener('pointerup', up);
    w.addEventListener('pointercancel', up);
    w.addEventListener(
      'pointerdown',
      (e) => k.dataset.state == 'disabled' && (e.stopImmediatePropagation(), e.preventDefault()),
      true,
    );
  },
});
