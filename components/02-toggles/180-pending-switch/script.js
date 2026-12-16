UI.push({
  id: 'pending-switch',
  title: 'Pending switch',
  desc: 'The knob waits halfway with a spinner until the change is saved, then finishes the slide.',
  html: `<div class="pending-switch"><span>Public profile</span><button role="switch" aria-checked="false" aria-label="Public profile"><span class="k"><i></i></span></button><small aria-live="polite"></small></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, 'small');
    b.onclick = () => {
      if (b.getAttribute('aria-busy') == 'true') return;
      const to = b.getAttribute('aria-checked') != 'true';
      b.setAttribute('aria-busy', 'true');
      s.textContent = 'Saving…';
      later(1100, () => {
        b.removeAttribute('aria-busy');
        b.setAttribute('aria-checked', to);
        s.textContent = to ? 'Visible to all' : 'Only you';
      });
    };
  },
});
