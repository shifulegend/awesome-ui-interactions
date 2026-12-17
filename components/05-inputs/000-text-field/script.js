UI.push({
  id: 'text-field',
  title: 'Text field',
  desc: 'One text field through its whole life: hover, focus, typing, checking, valid, error, disabled, enter and leave. Pick a state above it, then try each look.',
  states: ['hover', 'focus', 'filled', 'loading', 'success', 'error', 'disabled', 'enter', 'leave'],
  looks: {
    hover: ['border', 'tint', 'lift', 'glow'],
    focus: ['float', 'notch', 'underline', 'ring', 'glow', 'gradient', 'spotlight', 'halo'],
    filled: ['clear', 'ring', 'count', 'meter'],
    loading: ['spinner', 'dots', 'bar', 'pulse'],
    success: ['tick', 'glow', 'badge', 'line'],
    error: ['shake', 'helper', 'flash', 'icon', 'line'],
  },
  html: `<div class="text-field"><div class="f"><fieldset class="nt" aria-hidden="true"><legend><span>Email</span></legend></fieldset><label class="lb" for="text-field-in">Email</label><span class="li">${ic('mail', 18)}</span><input class="in" id="text-field-in" type="email" placeholder=" " autocomplete="off" spellcheck="false" maxlength="40" /><button class="cl" type="button" aria-label="Clear">${ic('x', 14, 2.25)}</button><span class="sx" aria-hidden="true"><span class="sp"></span><span class="dt"><i></i><i></i><i></i></span><svg class="ok" viewBox="0 0 24 24" fill="none"><path d="M6 12.5l4 4 8-8.5" pathLength="1"/></svg><span class="wa">${ic('alert', 18, 2)}</span><svg class="rn" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><circle class="rf" cx="10" cy="10" r="8" pathLength="100"/></svg><b class="bd">Looks good</b></span><i class="ul" aria-hidden="true"></i><i class="ld" aria-hidden="true"></i></div><div class="hp" aria-live="polite"><span class="ht">We send the receipt here</span><span class="er">Enter an email like name@example.com</span><span class="cn">0/40</span></div><div class="mt" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>`,
  init(r) {
    const f = q(r, '.f'),
      i = q(r, '.in'),
      cn = q(r, '.cn');
    lookDefaults(f, this.looks);
    qa(f, '.ok path').forEach((p) => p.setAttribute('pathLength', 1));
    const sync = () => {
      const n = i.value.length;
      f.style.setProperty('--p', Math.round((n / 40) * 100));
      f.style.setProperty('--s', Math.min(4, Math.ceil(n / 4)));
      f.classList.toggle('near', n > 30);
      cn.textContent = `${n}/40`;
    };
    let t;
    const L = life(f, {
      onState: (s) => {
        // Give the forced states something to show
        if (['filled', 'loading', 'success'].includes(s) && !i.value) i.value = 'sam@example.com';
        if (s == 'error') i.value = 'sam@example';
        if (s == 'disabled') i.disabled = true;
        else i.disabled = false;
        sync();
      },
    });
    i.addEventListener('input', () => {
      sync();
      L.set(null);
      clearTimeout(t);
      if (!i.value) return;
      // Check the address a moment after typing stops
      t = later(700, () => {
        L.set('loading');
        later(RM ? 150 : 900, () =>
          L.set(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(i.value) ? 'success' : 'error'),
        );
      });
    });
    q(r, '.cl').addEventListener('click', () => {
      i.value = '';
      sync();
      L.set(null);
      i.focus();
    });
    sync();
  },
});
