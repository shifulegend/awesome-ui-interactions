UI.push({
  id: 'light-bulb',
  title: 'Light bulb',
  desc: 'Click the bulb and it fills with warm light and sends out a few rays.',
  html: `<button class="light-bulb" aria-pressed="false" aria-label="Light"><svg viewBox="0 0 48 48" width="96" height="96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path class="gl" d="M24 8a11 11 0 0 0-6 20.2c1.2.9 2 2.2 2 3.8v1h8v-1c0-1.6.8-2.9 2-3.8A11 11 0 0 0 24 8z"/><path d="M20 37h8M21 41h6"/><path class="r" d="M24 2v2M9 9l1.5 1.5M39 9l-1.5 1.5M4 22h2M42 22h2"/></svg></button>`,
  init(r) {
    const b = q(r, 'button');
    b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true');
  },
});
