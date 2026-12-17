UI.push({
  id: 'code',
  title: 'Code entry',
  desc: 'A six digit sign-in code through its whole life: typing, pasting or autofill, checking, a wrong code and the digits turning into a tick. Type 2 4 6 8 1 0, or pick a state above it.',
  states: ['focus', 'type', 'fill', 'checking', 'wrong', 'success'],
  looks: {
    focus: ['caret', 'ring', 'lift'],
    type: ['pop', 'rise', 'flip', 'blur'],
    fill: ['cascade', 'wave', 'snap'],
    checking: ['shimmer', 'pulse', 'bar'],
    wrong: ['shake', 'tint', 'drop'],
    success: ['tick', 'merge', 'green'],
  },
  html: `<div class="code"><div class="k"><p class="cl">Enter the code we texted you</p><div class="bx"><input class="in" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" spellcheck="false" aria-label="Six digit code"><div class="cs" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((i) => `<span class="c" style="--i:${i}"><b></b></span>`).join('')}</div><i class="pb" aria-hidden="true"></i><svg class="ok" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M12.5 20.5l5 5 10-10.5" pathLength="1"/></svg></div><p class="ms" role="status">Type or paste 2 4 6 8 1 0</p></div></div>`,
  init(r) {
    const k = q(r, '.k'),
      inp = q(r, '.in'),
      cs = qa(r, '.c'),
      ms = q(r, '.ms');
    lookDefaults(k, this.looks);
    const GOOD = '246810',
      TXT = {
        checking: 'Checking the code…',
        wrong: 'That code didn’t work. Try 2 4 6 8 1 0.',
        success: 'You’re signed in',
      },
      // What each forced state shows, so its look has digits to act on
      DEMO = { type: '24', fill: GOOD, checking: GOOD, wrong: '135790', success: GOOD };
    let real = 0,
      shown = '',
      T = [];
    const at = (t, f) => T.push(later(RM ? Math.min(t, 200) : t, f));
    // Paint the cells from a value. New digits replay their entrance; the cell after the last
    // digit is the active one while the field has focus.
    const paint = (v, from = shown) => {
      cs.forEach((c, i) => {
        q(c, 'b').textContent = v[i] || '';
        c.classList.toggle('f', i < v.length);
        c.classList.toggle('a', i == Math.min(v.length, 5));
        if (i >= from.length && i < v.length) replay(c, 'nw');
      });
      shown = v;
    };
    const say = (s) => {
      const t = TXT[s] || 'Type or paste 2 4 6 8 1 0';
      if (ms.textContent != t) ms.textContent = t;
    };
    const L0 = life(k, {
      settle: { type: 260, fill: 520 },
      onState: (s) => {
        say(s);
        // A wrong code stays on show, but can be typed over
        inp.readOnly = ['checking', 'success'].includes(s);
        if (real) return;
        // A state chip was pressed: show it with example digits, or the real value again
        if (s in DEMO) {
          paint('', '');
          requestAnimationFrame(() => paint(DEMO[s], s == 'type' ? '2' : ''));
        } else paint(inp.value, inp.value);
      },
    });
    const L = { set: (x) => ((real = 1), L0.set(x), (real = 0)) };
    const reset = () => {
      inp.value = '';
      paint('');
      L.set(null);
    };
    const check = () => {
      L.set('checking');
      at(900, () => {
        if (inp.value == GOOD) {
          L.set('success');
          at(2600, reset);
        } else {
          // The wrong code, its digits and the message stay until the next key
          L.set('wrong');
          inp.focus();
        }
      });
    };
    // The next key after a wrong code starts a new one: clear the old digits first
    inp.addEventListener('beforeinput', () => {
      if (k.dataset.state != 'wrong' || L0.forced) return;
      inp.value = '';
      paint('');
      L.set(null);
    });
    inp.addEventListener('input', () => {
      if (inp.readOnly) return;
      const v = inp.value.replace(/\D/g, '').slice(0, 6),
        before = shown;
      inp.value = v;
      paint(v);
      // Two or more digits at once is a paste or an autofill
      if (v.length > before.length) L.set(v.length - before.length > 1 ? 'fill' : 'type');
      if (v.length == 6) at(v.length - before.length > 1 ? 520 : 200, check);
    });
    // The caret always sits after the last digit, as in the cells
    const end = () => inp.setSelectionRange(inp.value.length, inp.value.length);
    inp.addEventListener('focus', () => (end(), paint(inp.value)));
    inp.addEventListener('pointerup', end);
    inp.addEventListener('keydown', (e) => e.key.startsWith('Arrow') && e.preventDefault());
    paint('');
  },
});
