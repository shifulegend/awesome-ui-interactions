UI.push({
  id: 'click-again-to-confirm',
  title: 'Click again to confirm',
  desc: 'The first click turns the button red and asks again; it calms down if you wait.',
  html: `<button class="click-again-to-confirm" aria-live="polite"><span>${ic('bin', 18)}<b>Remove</b></span><i></i></button>`,
  init(r) {
    const b = q(r, 'button'),
      t = q(b, 'b');
    let tm;
    const reset = () => {
      b.classList.remove('arm');
      t.textContent = 'Remove';
    };
    b.onclick = () => {
      clearTimeout(tm);
      if (b.classList.contains('arm')) {
        b.classList.remove('arm');
        t.textContent = 'Removed';
        tm = later(1500, reset);
        return;
      }
      b.classList.add('arm');
      t.textContent = 'Sure?';
      tm = later(3000, reset);
    };
    b.addEventListener('blur', () => {
      if (b.classList.contains('arm')) {
        clearTimeout(tm);
        reset();
      }
    });
  },
});
