UI.push({
  id: 'mic-mute',
  title: 'Mic mute',
  desc: 'Muting draws a slash across the microphone and turns the button red.',
  html: `<button class="mic-mute" aria-pressed="false" aria-label="Mute microphone"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/><path class="sl" d="M4 3l17 18"/></svg></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
