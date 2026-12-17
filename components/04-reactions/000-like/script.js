UI.push({
  id: 'like',
  title: 'Like button',
  desc: 'One like button and its count through their whole life. Pick a state above it, then try each look for liking, unliking and the number changing.',
  states: [
    'hover',
    'focus',
    'press',
    'on',
    'off',
    'count',
    'loading',
    'error',
    'disabled',
    'enter',
    'leave',
  ],
  looks: {
    hover: ['tint', 'grow', 'wiggle', 'glow', 'preview'],
    focus: ['ring', 'halo'],
    press: ['squash', 'sink', 'charge'],
    on: [
      'burst',
      'liquid',
      'pop',
      'spin',
      'fold',
      'nod',
      'float',
      'clap',
      'confetti',
      'sparkle',
      'ring',
      'beat',
      'jelly',
      'draw',
      'fill',
    ],
    off: ['fade', 'break', 'shrink', 'deflate'],
    count: ['roll', 'flip', 'slide', 'bump'],
    loading: ['pulse', 'spinner'],
    error: ['shake', 'revert'],
  },
  html: `<div class="like"><button class="l" type="button" aria-pressed="false"><span class="ik"><span class="lq" aria-hidden="true">${ic('heart', 24, 1.75)}</span>${ic('heart', 24, 1.75)}<span class="hb" aria-hidden="true"><i></i><i></i></span><span class="rg" aria-hidden="true"></span><span class="pt" aria-hidden="true">${'<i></i>'.repeat(8)}</span><span class="fh" aria-hidden="true"><i></i><i></i><i></i></span><b class="cb" aria-hidden="true">+1</b><span class="sp" aria-hidden="true"></span></span><span class="wd">Like</span><span class="ct" aria-live="polite"><i class="a">128</i><i class="b">128</i></span></button></div>`,
  init(r) {
    const l = q(r, '.l'),
      main = q(r, '.ik > svg'),
      fill = q(r, '.lq svg'),
      wd = q(r, '.wd'),
      a = q(r, '.ct .a'),
      b = q(r, '.ct .b');
    lookDefaults(l, this.looks);
    qa(l, '.pt i').forEach((i, k) => i.style.setProperty('--a', k * 45 + 'deg'));
    qa(main, 'path').forEach((p) => p.setAttribute('pathLength', 1));
    // Icon and word for each on look
    const K = {
      spin: ['star', 'Favourite'],
      fold: ['bookmark', 'Save'],
      nod: ['thumb', 'Helpful'],
    };
    const sync = () => {
      const [k, w] = K[l.dataset.on] || ['heart', 'Like'];
      if (main.dataset.ic != k) {
        main.dataset.ic = fill.dataset.ic = k;
        main.innerHTML = fill.innerHTML = P[k];
        qa(main, 'path').forEach((p) => p.setAttribute('pathLength', 1));
      }
      wd.textContent = w;
    };
    new MutationObserver(sync).observe(l, { attributeFilter: ['data-on'] });
    sync();
    let n = 128;
    const count = (d) => {
      a.textContent = n;
      n += d;
      b.textContent = n;
      replay(q(l, '.ct'), 'go');
    };
    const liked = () => l.getAttribute('aria-pressed') == 'true';
    const set = (v) => {
      if (v == liked()) return;
      l.setAttribute('aria-pressed', v);
      l.classList.toggle('unliked', !v);
      count(v ? 1 : -1);
    };
    let tries = 0;
    const L = life(l, {
      settle: { error: 900 },
      onState: (s, from, demo) => {
        // The tour's moves; a real click never reaches these states
        if (!demo) return;
        if (s == 'on') {
          set(false);
          l.classList.remove('unliked');
          requestAnimationFrame(() => requestAnimationFrame(() => set(true)));
        }
        if (s == 'off') {
          set(true);
          requestAnimationFrame(() => requestAnimationFrame(() => set(false)));
        }
        if (s == 'count') count(1);
      },
    });
    l.addEventListener('click', () => {
      if (['loading', 'disabled'].includes(L.state)) return;
      // Every sixth like fails to send, to show the error
      if (++tries % 6) return set(!liked());
      L.set('loading');
      later(RM ? 200 : 800, () => L.set('error'));
    });
  },
});
