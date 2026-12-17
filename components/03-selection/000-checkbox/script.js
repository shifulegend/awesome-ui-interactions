UI.push({
  id: 'checkbox',
  title: 'Checkbox',
  desc: 'One checkbox through its whole life, including the half-ticked mixed state. Pick a state above it, then try each look for how it ticks.',
  states: ['hover', 'focus', 'press', 'on', 'mixed', 'error', 'disabled', 'enter', 'leave'],
  looks: {
    hover: ['tint', 'lift', 'ring', 'preview'],
    focus: ['ring', 'halo'],
    press: ['squash', 'sink'],
    on: [
      'draw',
      'bounce',
      'burst',
      'strike',
      'circle',
      'morph',
      'flood',
      'emoji',
      'flip',
      'stamp',
      'sweep',
      'glow',
      'jelly',
      'pop',
    ],
    mixed: ['dash', 'half'],
    error: ['shake', 'flash'],
  },
  html: `<div class="checkbox"><button class="c" type="button" role="checkbox" aria-checked="false"><span class="fl" aria-hidden="true"></span><span class="bx" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle class="rg" cx="12" cy="12" r="10.5" pathLength="1"/><path class="tk" d="M6.5 12.5l3.75 3.75L17.5 8.5" pathLength="1"/></svg><i class="ds"></i><b class="em">🌱</b><span class="bs">${'<i></i>'.repeat(8)}</span></span><span class="tx">Water the plants</span></button><p class="note" aria-live="polite">Tick it, then tick it again</p></div>`,
  init(r) {
    const c = q(r, '.c'),
      note = q(r, '.note');
    lookDefaults(c, this.looks);
    qa(c, '.bs i').forEach((i, k) => i.style.setProperty('--a', k * 45 + 'deg'));
    const set = (v) => c.setAttribute('aria-checked', v);
    life(c, {
      onState: (s, from, demo) => {
        // Play the tick from empty each time a look is shown from a state chip
        if (demo && (s == 'on' || s == 'mixed')) {
          set('false');
          requestAnimationFrame(() =>
            requestAnimationFrame(() => set(s == 'on' ? 'true' : 'mixed')),
          );
        }
        note.textContent =
          { mixed: 'Some of the steps below are done', error: 'Tick this to carry on' }[s] ||
          'Tick it, then tick it again';
      },
    });
    c.addEventListener('pointerdown', (e) => {
      const o = c.getBoundingClientRect();
      c.style.setProperty('--x', e.clientX - o.left + 'px');
      c.style.setProperty('--y', e.clientY - o.top + 'px');
    });
    c.addEventListener('click', () => {
      if (c.dataset.state == 'disabled') return;
      set(c.getAttribute('aria-checked') == 'true' ? 'false' : 'true');
    });
  },
});
