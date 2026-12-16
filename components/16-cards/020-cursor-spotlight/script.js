UI.push({
  id: 'cursor-spotlight',
  title: 'Cursor spotlight',
  desc: 'A soft light and a glowing edge follow the pointer across the card.',
  html: `<div class="cursor-spotlight"><b>Local first</b><p>Your chats and their vector index live in one SQLite file on your own disk.</p></div>`,
  init(r) {
    const c = q(r, '.cursor-spotlight');
    c.addEventListener('pointermove', (e) => {
      const o = c.getBoundingClientRect();
      c.style.setProperty('--x', e.clientX - o.left + 'px');
      c.style.setProperty('--y', e.clientY - o.top + 'px');
    });
  },
});
