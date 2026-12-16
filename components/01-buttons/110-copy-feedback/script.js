UI.push({
  id: 'copy-feedback',
  title: 'Copy feedback',
  desc: 'The copy icon flips to a tick and a Copied tag pops above it.',
  html: `<div class="copy-feedback"><div class="cb"><code>example.com/i/7GQ2</code><button aria-label="Copy link">${ic('copy', 18).replace('<svg', '<svg class="c"')}${ic('check', 18, 3).replace('<svg', '<svg class="k"')}</button></div><span class="tp" role="status">Copied</span></div>`,
  init(r) {
    const w = q(r, '.copy-feedback'),
      b = q(r, 'button');
    let t;
    b.onclick = () => {
      try {
        navigator.clipboard &&
          navigator.clipboard.writeText(q(r, 'code').textContent).catch(() => {});
      } catch (_) {}
      w.classList.add('ok');
      clearTimeout(t);
      t = later(1600, () => w.classList.remove('ok'));
    };
  },
});
