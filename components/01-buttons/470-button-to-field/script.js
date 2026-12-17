UI.push({
  id: 'button-to-field',
  title: 'Button to field',
  desc: 'A Subscribe button widens into an email box with its own send button.',
  html: `<div class="button-to-field-box"><div class="button-to-field"><button class="go">Subscribe</button><form><input type="email" placeholder="you@example.com" aria-label="Email address" required><button aria-label="Send">${ic('arR', 18, 2.4)}</button></form></div></div>`,
  init(r) {
    const w = q(r, '.button-to-field'),
      g = q(w, '.go'),
      f = q(w, 'form'),
      i = q(w, 'input');
    g.onclick = () => {
      w.classList.add('op');
      later(RM ? 0 : 250, () => i.focus());
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      if (!/.+@.+\..+/.test(i.value)) {
        i.focus();
        return;
      }
      w.classList.remove('op');
      w.classList.add('ok');
      g.textContent = 'Subscribed';
      i.value = '';
      later(2200, () => {
        w.classList.remove('ok');
        g.textContent = 'Subscribe';
      });
    };
    i.addEventListener('keydown', (e) => {
      if (e.key == 'Escape') {
        w.classList.remove('op');
        g.focus();
      }
    });
  },
});
