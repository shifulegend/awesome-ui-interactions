UI.push({
  id: 'tabs',
  title: 'Tabs',
  desc: 'One set of tabs through its whole life: hovering a tab, focus, pressing, the marker moving to the new tab and the panel changing. Pick a state above it, then try each look.',
  states: ['hover', 'focus', 'press', 'switch', 'panel', 'disabled'],
  looks: {
    hover: ['tint', 'ink', 'hint'],
    focus: ['ring', 'halo'],
    press: ['sink', 'dim'],
    switch: ['glide', 'stretch', 'underline', 'dot', 'invert', 'outline', 'segment', 'fade'],
    panel: ['fade', 'slide', 'rise', 'blur', 'scale'],
  },
  html: (() => {
    const T = ['Overview', 'Specs', 'Reviews', 'Shipping'];
    return `<div class="tabs"><div class="k"><div class="tl" role="tablist" aria-label="Product details"><span class="ind" aria-hidden="true"></span>${T.map(
      (t, i) =>
        `<button class="tb" type="button" role="tab" id="tabs-t${i}" aria-controls="tabs-p" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t}</button>`,
    ).join(
      '',
    )}</div><div class="pn" id="tabs-p" role="tabpanel" aria-labelledby="tabs-t0" tabindex="0"><p class="pc"></p></div></div></div>`;
  })(),
  init(r) {
    const k = q(r, '.k'),
      tl = q(r, '.tl'),
      B = qa(r, '.tb'),
      pn = q(r, '.pn'),
      pc = q(r, '.pc');
    const TXT = [
      'Soft washed linen in a relaxed fit, made to be worn open over a tee.',
      '100% linen, 180 gsm. Two chest pockets. Machine wash cold.',
      '4.7 out of 5 from 212 people. Most say it runs a little large.',
      'Free over $40. Arrives in 2 to 4 days, with free returns for 30 days.',
    ];
    lookDefaults(k, this.looks);
    let cur = 0,
      real = 0;
    // The marker sits under the chosen tab; --l and --r are its edges inside the list.
    const place = () => {
      const b = B[cur];
      k.style.setProperty('--l', b.offsetLeft + 'px');
      k.style.setProperty('--r', tl.clientWidth - b.offsetLeft - b.offsetWidth + 'px');
    };
    const choose = (i) => {
      if (i == cur) return;
      k.classList.toggle('fw', i > cur);
      k.classList.toggle('bw', i < cur);
      cur = i;
      B.forEach((b, n) => {
        b.setAttribute('aria-selected', n == i);
        b.tabIndex = n == i ? 0 : -1;
      });
      pn.setAttribute('aria-labelledby', B[i].id);
      pc.textContent = TXT[i];
      place();
      replay(k, 'go');
    };
    const hv = (i) => B.forEach((b, n) => b.classList.toggle('hv', n == i));
    pc.textContent = TXT[0];
    const L0 = life(k, {
      settle: { switch: 520, panel: 520 },
      onState: (s) => {
        if ((s == 'hover' || s == 'press') && !B.some((b) => b.classList.contains('hv')))
          hv((cur + 1) % 4);
        if (s == 'idle') hv(-1);
        // Move to the next tab only when a state is picked above the demo, not while in use
        if (!real && (s == 'switch' || s == 'panel')) choose((cur + 1) % 4);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    B.forEach((b, i) => {
      b.addEventListener('pointerenter', () => hv(i));
      b.addEventListener('pointerleave', () => hv(-1));
      b.addEventListener('click', () => {
        if (k.dataset.state == 'disabled' || i == cur) return;
        choose(i);
        L.set('switch');
      });
    });
    tl.addEventListener('keydown', (e) => {
      const n = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: 3 }[e.key];
      if (n == null) return;
      e.preventDefault();
      choose((n + 4) % 4);
      B[cur].focus();
    });
    new ResizeObserver(place).observe(tl);
    place();
  },
});
