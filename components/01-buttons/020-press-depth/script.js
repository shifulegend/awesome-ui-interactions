UI.push({
  id: 'press-depth',
  title: 'Press depth',
  desc: 'A chunky button that sinks into its base while you press it.',
  html: `<button class="press-depth"><span>Press me</span></button>`,
  init(r) {
    const b = q(r, '.press-depth');
    b.addEventListener('keydown', (e) => {
      if (e.key == ' ' || e.key == 'Enter') b.classList.add('pr');
    });
    b.addEventListener('keyup', () => b.classList.remove('pr'));
    b.addEventListener('blur', () => b.classList.remove('pr'));
  },
});
