UI.push({
  id: 'jelly-press',
  title: 'Jelly press',
  desc: 'The button squashes and wobbles like jelly when clicked.',
  html: `<button class="jelly-press">Boing</button>`,
  init(r) {
    const b = q(r, '.jelly-press');
    b.onclick = () => replay(b, 'go');
  },
});
