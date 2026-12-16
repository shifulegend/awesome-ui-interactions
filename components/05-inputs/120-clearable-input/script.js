UI.push({
  id: 'clearable-input',
  title: 'Clear button',
  desc: 'A clear button spins in once there is text, and clearing makes the text spread and vanish.',
  html: `<div class="clearable-input"><input aria-label="Note title" value="Groceries for Sunday"><button aria-label="Clear">${ic('x', 12, 3)}</button></div>`,
  init(r) {
    const w = q(r, '.clearable-input'),
      i = q(w, 'input'),
      b = q(w, 'button');
    const up = () => w.classList.toggle('has', !!i.value);
    i.oninput = up;
    up();
    b.onclick = () => {
      i.classList.add('out');
      later(RM ? 0 : 200, () => {
        i.value = '';
        i.classList.remove('out');
        up();
        i.focus();
      });
    };
  },
});
