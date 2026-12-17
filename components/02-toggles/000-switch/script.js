UI.push({
  id: 'switch',
  title: 'Switch',
  desc: 'One on and off switch through its whole life. Pick a state above it, then try each look; the on looks restyle the whole switch.',
  states: ['hover', 'focus', 'press', 'on', 'loading', 'error', 'disabled', 'enter', 'leave'],
  looks: {
    hover: ['glow', 'grow', 'tint', 'peek', 'ring'],
    focus: ['ring', 'halo'],
    press: ['squash', 'sink', 'stretch'],
    on: [
      'slide',
      'squash',
      'icon',
      'day',
      'words',
      'goo',
      'soft',
      'mood',
      'coin',
      'liquid',
      'plane',
      'lock',
      'bell',
      'wifi',
      'eye',
      'mic',
      'camera',
      'power',
      'neon',
      'stripes',
    ],
    loading: ['spinner', 'pulse', 'half'],
    error: ['shake', 'snap'],
  },
  html: `<div class="switch"><div class="row"><span class="lbl">Wi-Fi</span><button class="s" type="button" role="switch" aria-checked="false" aria-label="Wi-Fi"><span class="tr"><span class="fill"></span><span class="st" aria-hidden="true"><i></i><i></i><i></i></span><b class="w1" aria-hidden="true">ON</b><b class="w0" aria-hidden="true">OFF</b></span><span class="kn"><span class="ki">${ic('x', 16, 2.25)}</span><span class="fc" aria-hidden="true"><i></i><i></i><u></u></span><span class="sp"></span></span></button></div><p class="note" aria-live="polite">Every fifth change fails to save</p></div>`,
  // opts.label: the words beside the switch (a page re-wording the piece)
  init(r, opts = {}) {
    const s = q(r, '.s'),
      svg = q(r, '.ki svg'),
      lbl = q(r, '.lbl'),
      note = q(r, '.note'),
      // The label as written in the markup (or re-worded by the page before this starts); a look
      // that has its own label overrides it, any other look puts it back
      own = opts.label || lbl.textContent;
    lookDefaults(s, this.looks);
    // Icon and label for each on look: [off icon, on icon, label]; a null label keeps the own one
    const K = {
      icon: ['x', 'check', null],
      day: ['sun', 'moon', 'Dark mode'],
      plane: ['plane', 'plane', 'Flight mode'],
      lock: ['unlock', 'lock', 'Lock'],
      bell: ['bellOff', 'bell', 'Alerts'],
      wifi: ['wifi', 'wifi', null],
      eye: ['eyeOff', 'eye', 'Show balance'],
      mic: ['micOff', 'mic', 'Microphone'],
      camera: ['cameraOff', 'camera', 'Camera'],
      power: ['power', 'power', 'Power'],
      mood: ['x', 'x', 'Mood'],
    };
    const on = () => s.getAttribute('aria-checked') == 'true';
    const sync = () => {
      const k = K[s.dataset.on] || ['x', 'check', null];
      icSwap(svg, k[+on()]);
      lbl.textContent = k[2] || own;
      s.setAttribute('aria-label', k[2] || own);
    };
    new MutationObserver(sync).observe(s, { attributeFilter: ['aria-checked', 'data-on'] });
    sync();
    const flip = (v = !on()) => s.setAttribute('aria-checked', v);
    let n = 0;
    const L = life(s, {
      settle: { error: 900 },
      onState: (st, from, demo) => {
        // Play the on look from the off side each time a state chip shows it
        if (demo && st == 'on') {
          flip(false);
          requestAnimationFrame(() => requestAnimationFrame(() => flip(true)));
        }
        note.textContent =
          { loading: 'Saving…', error: 'Could not save, so it switched back' }[st] ||
          'Every fifth change fails to save';
      },
    });
    s.addEventListener('click', () => {
      if (L.state == 'loading' || L.state == 'disabled') return;
      if (++n % 5) return flip();
      L.set('loading');
      later(RM ? 200 : 900, () => L.set('error'));
    });
  },
});
