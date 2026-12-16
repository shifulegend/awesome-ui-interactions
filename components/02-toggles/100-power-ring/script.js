UI.push({
  id: 'power-ring',
  title: 'Power ring',
  desc: 'A round power button that lights up green with a halo when it is on.',
  html: `<button class="power-ring" aria-pressed="false" aria-label="Power"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 3v9M6.3 6.8a8 8 0 1 0 11.4 0"/></svg></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
