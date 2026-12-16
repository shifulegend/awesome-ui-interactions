UI.push({
  id: 'padlock-toggle',
  title: 'Padlock toggle',
  desc: 'The shackle springs up and swings open when you unlock, and clicks shut again.',
  html: `<div class="padlock-toggle"><button aria-pressed="true" aria-label="Locked"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path class="sh" d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></button><span aria-live="polite">Editing locked</span></div>`,
  init(r) {
    const b = q(r, 'button'),
      s = q(r, 'span');
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') != 'true';
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', on ? 'Locked' : 'Unlocked');
      s.textContent = on ? 'Editing locked' : 'Anyone can edit';
    };
  },
});
