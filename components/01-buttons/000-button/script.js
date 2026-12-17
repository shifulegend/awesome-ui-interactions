UI.push({
  id: 'button',
  title: 'Button',
  desc: 'One button through its whole life: hover, focus, press, loading, success, error, disabled, enter and leave. Pick a state above it, then try each of its looks.',
  states: ['hover', 'focus', 'press', 'loading', 'success', 'error', 'disabled', 'enter', 'leave'],
  looks: {
    hover: [
      'lift',
      'shine',
      'border',
      'wipe',
      'direction',
      'outline',
      'gradient',
      'underline',
      'brackets',
      'circle',
      'wave',
      'magnetic',
      'echo',
      'glow',
      'icon',
      'roll',
      'letters',
      'split',
    ],
    press: ['squash', 'ripple', 'depth', 'jelly', 'hard', 'keycap', 'rubber', 'tilt'],
    focus: ['ring', 'halo'],
    loading: ['dots', 'spinner', 'bar', 'stripes', 'ring'],
    success: ['tick', 'confetti'],
    error: ['shake', 'wiggle'],
  },
  html: (() => {
    const t = 'Save changes';
    return `<div class="button"><button class="b" type="button"><span class="fx"></span><span class="ly lb"><span class="tx">${t}</span><span class="rl">${t}</span><span class="lt" aria-hidden="true">${[...t].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('')}</span>${ic('arR', 18, 2)}</span><span class="ly ld" aria-hidden="true"><span class="dt"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></span><span class="sp"></span></span><span class="ly ok" aria-hidden="true">${ic('check', 20, 2.25)} Saved</span><span class="ly er" aria-hidden="true">${ic('refresh', 18, 2)} Try again</span></button><span class="cf" aria-hidden="true"></span><p class="note" aria-live="polite">Every third save fails, to show the error</p></div>`;
  })(),
  // opts (a page re-wording the piece): text is the button's words, doneText follows the tick
  init(r, opts = {}) {
    const b = q(r, '.b'),
      cf = q(r, '.cf'),
      note = q(r, '.note');
    if (opts.text) {
      q(r, '.tx').textContent = q(r, '.rl').textContent = opts.text;
      q(r, '.lt').innerHTML = [...opts.text].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('');
    }
    if (opts.doneText) q(r, '.ok').lastChild.textContent = ' ' + opts.doneText;
    qa(b, '.ok path').forEach((p) => p.setAttribute('pathLength', 1));
    lookDefaults(b, this.looks);
    let n = 0;
    const burst = () => {
      if (RM) return;
      const K = ['var(--c-accent)', 'var(--c-warning)', 'var(--c-danger)', 'var(--c-positive)'];
      cf.innerHTML = Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * 6.283 + Math.random() * 0.3,
          d = 50 + Math.random() * 50;
        return `<i style="--k:${K[i % 4]};--tx:${Math.cos(a) * d * 1.6}px;--ty:${Math.sin(a) * d}px;--r:${Math.random() * 540}deg"></i>`;
      }).join('');
      later(900, () => (cf.innerHTML = ''));
    };
    const L = life(b, {
      onState: (s) => {
        if (s == 'success' && b.dataset.success == 'confetti') burst();
        note.textContent =
          { loading: 'Saving…', success: 'Saved just now', error: 'Could not save. Try again' }[
            s
          ] || 'Every third save fails, to show the error';
      },
    });
    b.addEventListener('pointermove', (e) => {
      const o = b.getBoundingClientRect(),
        px = (e.clientX - o.left) / o.width,
        py = (e.clientY - o.top) / o.height;
      b.style.setProperty('--x', px * 100 + '%');
      b.style.setProperty('--y', py * 100 + '%');
      b.style.setProperty('--px', px);
      b.style.setProperty('--py', py);
      if (b.dataset.hover == 'magnetic') {
        b.style.setProperty('--mx', (px - 0.5) * 12 + 'px');
        b.style.setProperty('--my', (py - 0.5) * 8 + 'px');
      }
    });
    b.addEventListener('pointerenter', (e) => {
      const o = b.getBoundingClientRect();
      b.style.setProperty('--from', e.clientX - o.left < o.width / 2 ? 'left' : 'right');
    });
    b.addEventListener('pointerleave', () => {
      b.style.setProperty('--mx', '0px');
      b.style.setProperty('--my', '0px');
    });
    b.addEventListener('pointerdown', (e) => {
      if (b.dataset.press != 'ripple') return;
      const o = b.getBoundingClientRect(),
        s = document.createElement('span');
      s.className = 'rp';
      s.style.left = e.clientX - o.left + 'px';
      s.style.top = e.clientY - o.top + 'px';
      b.append(s);
      later(700, () => s.remove());
    });
    b.addEventListener('pointerup', () => b.dataset.press == 'rubber' && replay(b, 'rb'));
    b.addEventListener('click', () => {
      if (['loading', 'success', 'error'].includes(L.state) && L.state != 'error') return;
      L.set('loading');
      later(RM ? 300 : 1300, () => L.set(++n % 3 ? 'success' : 'error'));
    });
  },
});
