UI.push({
  id: 'timed-banner',
  title: 'Timed banner',
  desc: 'A banner drops in, a line shows its time running out, and hover pauses it.',
  html: `<div class="timed-banner" role="status">${ic('info', 20)}<span>Version 2.4 is ready. Restart to update.</span><button class="cl" aria-label="Dismiss">${ic('x', 16)}</button><i></i></div><button class="btn g timed-banner-b">Show banner</button>`,
  init(r) {
    const b = q(r, '.timed-banner'),
      i = q(b, 'i');
    const hide = () => b.classList.remove('op');
    i.addEventListener('animationend', hide);
    q(r, '.cl').onclick = hide;
    q(r, '.timed-banner-b').onclick = () => {
      b.classList.remove('op');
      void b.offsetWidth;
      b.classList.add('op');
    };
  },
});
