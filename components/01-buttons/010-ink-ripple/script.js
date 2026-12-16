UI.push({
  id: 'ink-ripple',
  title: 'Ink ripple',
  desc: 'A circle of light spreads from exactly where you click.',
  html: `<button class="ink-ripple">Click anywhere on me</button>`,
  init(r) {
    const b = q(r, '.ink-ripple');
    b.addEventListener('pointerdown', (e) => {
      const o = b.getBoundingClientRect(),
        i = document.createElement('i');
      i.style.left = e.clientX - o.left + 'px';
      i.style.top = e.clientY - o.top + 'px';
      b.append(i);
      i.addEventListener('animationend', () => i.remove());
      later(800, () => i.remove());
    });
  },
});
