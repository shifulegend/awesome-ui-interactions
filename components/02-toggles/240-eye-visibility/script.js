UI.push({
  id: 'eye-visibility',
  title: 'Blinking eye',
  desc: 'The eye closes its lid as it hides a secret, and opens again to show it.',
  html: `<div class="eye-visibility hid"><code>sk_live_4f9a2c</code><button aria-pressed="false" aria-label="Show key"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="lid" d="M2 12c3-4.5 6.5-6.5 10-6.5s7 2 10 6.5"/><path d="M2 12c3 3 6.5 4.5 10 4.5s7-1.5 10-4.5"/><circle class="pu" cx="12" cy="11.5" r="3"/></svg></button></div>`,
  init(r) {
    const w = q(r, '.eye-visibility'),
      b = q(w, 'button');
    b.onclick = () => {
      const show = w.classList.contains('hid');
      w.classList.toggle('hid', !show);
      b.setAttribute('aria-pressed', show);
      b.setAttribute('aria-label', show ? 'Hide key' : 'Show key');
    };
  },
});
