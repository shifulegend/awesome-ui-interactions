UI.push({
  id: 'auto-grow-composer',
  title: 'Auto-grow composer',
  desc: 'The message box grows with each line, and Send wakes up once there is text.',
  html: `<div class="auto-grow-composer"><textarea rows="1" placeholder="Write a message" aria-label="Message"></textarea><button disabled aria-label="Send">${ic('arU', 18, 2.6)}</button></div><p class="hint">Shift and Enter for a new line</p>`,
  init(r) {
    const t = q(r, 'textarea'),
      b = q(r, 'button');
    const fit = () => {
      t.style.height = '38px';
      t.style.height = Math.min(t.scrollHeight, 120) + 'px';
      b.disabled = !t.value.trim();
    };
    t.addEventListener('input', fit);
    const send = () => {
      if (!t.value.trim()) return;
      t.value = '';
      fit();
      q(r, '.hint').textContent = 'Sent';
    };
    b.onclick = send;
    t.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send();
      }
    });
  },
});
