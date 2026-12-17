UI.push({
  id: 'rating',
  title: 'Star rating',
  desc: 'A five star rating through its whole life: hover preview, focus, press, first rating, changing it, clearing it and sending it. Use the pointer or the arrow keys; then pick a state above to try each look.',
  states: ['hover', 'focus', 'press', 'rated', 'change', 'clear', 'sent'],
  looks: {
    hover: ['fill', 'grow', 'glow', 'label'],
    focus: ['ring', 'glow', 'dot'],
    press: ['squish', 'sink', 'spin'],
    rated: ['pop', 'burst', 'wave'],
    change: ['slide', 'fade', 'blink'],
    clear: ['drain', 'fade', 'shrink'],
    sent: ['thanks', 'tick', 'fold'],
  },
  html: `<div class="rating"><div class="k"><p class="q">How was your stay in Lisbon?</p><div class="ss" role="radiogroup" aria-label="Rating">${[
    1, 2, 3, 4, 5,
  ]
    .map(
      (n) =>
        `<button class="s" type="button" role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? 's' : ''}" tabindex="${n == 1 ? 0 : -1}" style="--i:${n - 1}">${ic('star', 30)}<i class="bu" aria-hidden="true"></i></button>`,
    )
    .join(
      '',
    )}</div><p class="lb" aria-hidden="true"><span class="lt">Tap a star</span></p><div class="br"><button class="cl" type="button">Clear</button><button class="sd" type="button">Send</button></div><p class="ty" aria-hidden="true">${ic('check', 18)}Thanks, that helps other travellers.</p></div><span class="sr" role="status"></span></div>`,
  init(r) {
    const k = q(r, '.k'),
      S = qa(r, '.s'),
      lt = q(r, '.lt'),
      sr = q(r, '.sr'),
      WORDS = ['Tap a star', 'Poor', 'Fair', 'Good', 'Great', 'Loved it'],
      MOMENT = 900,
      SENT = 2600,
      DEMO = { hover: 4, rated: 4, change: 3, press: 2, focus: 3 };
    lookDefaults(k, this.looks);
    let real = 0,
      val = 0,
      tm;
    const say = (t) => (sr.textContent = t);
    // Light the first n stars; data-n lets the label and looks know the count
    const paint = (n) => {
      S.forEach((s, i) => s.classList.toggle('on', i < n));
      k.dataset.n = n;
      lt.textContent = WORDS[n];
    };
    const check = () =>
      S.forEach((s, i) => {
        s.setAttribute('aria-checked', i + 1 == val);
        s.tabIndex = i + 1 == (val || 1) ? 0 : -1;
      });
    const L0 = life(k, {
      settle: { rated: MOMENT, change: MOMENT, clear: MOMENT, sent: SENT },
      onState: (s, from) => {
        if (from == 'sent') k.removeAttribute('data-done');
        if (real) return;
        // Back to live, or a passing state such as hover: show the real value
        if (!k.__life.forced) return paint(val);
        // A forced state paints the stars it would show
        if (s == 'sent') k.dataset.done = '';
        if (s == 'clear') (paint(DEMO.rated), requestAnimationFrame(() => paint(0)));
        else paint(DEMO[s] ?? val);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const pick = (n) => {
      const was = val;
      val = n;
      check();
      paint(n);
      L.set(was ? 'change' : 'rated');
      say(`${n} of 5, ${WORDS[n]}`);
    };
    S.forEach((s, i) => {
      s.addEventListener('pointerenter', (e) => e.pointerType == 'mouse' && paint(i + 1));
      s.addEventListener('pointerdown', () => replay(s, 'pr'));
      s.addEventListener('click', () => pick(i + 1));
      s.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const n = Math.max(1, Math.min(5, (val || (d > 0 ? 0 : 2)) + d));
        S[n - 1].focus();
        pick(n);
      });
    });
    q(r, '.ss').addEventListener('pointerleave', () => paint(val));
    q(r, '.cl').addEventListener('click', () => {
      if (!val) return say('Nothing to clear');
      val = 0;
      check();
      L.set('clear');
      paint(0);
      say('Rating cleared');
    });
    q(r, '.sd').addEventListener('click', () => {
      if (!val) return (say('Pick a star first'), S[0].focus());
      k.dataset.done = '';
      L.set('sent');
      say('Rating sent. Thanks.');
      clearTimeout(tm);
      tm = later(SENT, () => k.removeAttribute('data-done'));
    });
    paint(0);
  },
});
