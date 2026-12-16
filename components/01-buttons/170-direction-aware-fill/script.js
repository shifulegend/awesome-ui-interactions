UI.push({
  id: 'direction-aware-fill',
  title: 'Direction-aware fill',
  desc: 'The fill slides in from whichever side your pointer entered, and leaves the same way.',
  html: `<button class="direction-aware-fill"><i></i>Enter from any side</button>`,
  init(r) {
    const b = q(r, '.direction-aware-fill'),
      f = q(b, 'i');
    const side = (e) => {
      const o = b.getBoundingClientRect(),
        x = (e.clientX - o.left) / o.width - 0.5,
        y = (e.clientY - o.top) / o.height - 0.5;
      return Math.abs(x) > Math.abs(y)
        ? [x < 0 ? '-100%' : '100%', '0']
        : ['0', y < 0 ? '-100%' : '100%'];
    };
    const put = ([x, y]) => {
      b.style.setProperty('--fx', x);
      b.style.setProperty('--fy', y);
    };
    b.addEventListener('pointerenter', (e) => {
      f.style.transition = 'none';
      put(side(e));
      void f.offsetWidth;
      f.style.transition = '';
      b.classList.add('in');
    });
    b.addEventListener('pointerleave', (e) => {
      put(side(e));
      b.classList.remove('in');
    });
    b.addEventListener('focus', () => {
      put(['-100%', '0']);
      b.classList.add('in');
    });
    b.addEventListener('blur', () => b.classList.remove('in'));
  },
});
