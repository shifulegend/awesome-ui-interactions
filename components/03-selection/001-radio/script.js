UI.push({
  id: 'radio',
  title: 'Radio group',
  desc: 'One set of radio buttons through its whole life. Pick a state above it, then try each look for how the choice moves.',
  states: ['hover', 'focus', 'press', 'on', 'error', 'disabled', 'enter', 'leave'],
  looks: {
    hover: ['tint', 'ring', 'preview'],
    focus: ['ring', 'halo'],
    press: ['squash', 'sink'],
    on: [
      'pop',
      'ripple',
      'travel',
      'goo',
      'band',
      'card',
      'expand',
      'fill',
      'tick',
      'glow',
      'bounce',
      'draw',
    ],
    error: ['shake', 'flash'],
  },
  html: (() => {
    const O = [
      ['Standard', '3 to 5 days', 'Free'],
      ['Express', 'Tomorrow by 6 PM', '$9'],
      ['Overnight', 'Before 10 AM', '$19'],
    ];
    return `<div class="radio"><div class="g" role="radiogroup" aria-label="Delivery" tabindex="-1"><span class="mv" aria-hidden="true"></span>${O.map(
      ([a, b, c], i) =>
        `<button class="o" type="button" role="radio" aria-checked="${!i}" tabindex="${i ? -1 : 0}" style="--n:${i}"><span class="rd" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle class="dr" cx="12" cy="12" r="10" pathLength="1"/><path class="tk" d="M7 12.5l3.5 3.5L17 9" pathLength="1"/></svg><i></i></span><span class="tx"><b>${a}</b><small>${b}</small></span><span class="pr">${c}</span></button>`,
    ).join('')}</div></div>`;
  })(),
  init(r) {
    const g = q(r, '.g'),
      O = qa(g, '.o');
    lookDefaults(g, this.looks);
    let cur = 0;
    const pick = (i, from = cur) => {
      cur = i;
      g.style.setProperty('--i', i);
      g.style.setProperty('--from', from);
      O.forEach((o, k) => {
        o.setAttribute('aria-checked', k == i);
        o.tabIndex = k == i ? 0 : -1;
      });
      replay(g, 'moved');
    };
    pick(0);
    life(g, {
      onState: (s, from, demo) => {
        // Show the choice moving each time the on look is picked from a state chip
        if (s == 'on' && demo) pick((cur + 1) % 3);
      },
    });
    g.addEventListener('pointerover', (e) => {
      const o = e.target.closest('.o');
      if (o) O.forEach((x) => x.classList.toggle('hv', x == o));
    });
    g.addEventListener('click', (e) => {
      const o = e.target.closest('.o');
      if (o && g.dataset.state != 'disabled') pick(O.indexOf(o));
    });
    g.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      pick((cur + d + 3) % 3);
      O[cur].focus();
    });
    O[1].classList.add('hv');
  },
});
