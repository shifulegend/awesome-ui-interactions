UI.push({
  id: 'button-to-progress',
  title: 'Button to progress',
  desc: 'The button flattens into a progress track, fills, then becomes the next action.',
  html: `<div class="button-to-progress"><button class="b"><span class="fl"></span><span class="t">Upload ↑</span></button><span class="pc">0%</span></div>`,
  init(r) {
    const w = q(r, '.button-to-progress'),
      b = q(r, '.b'),
      t = q(r, '.t'),
      fl = q(r, '.fl'),
      pc = q(r, '.pc');
    let st = 0;
    b.onclick = () => {
      if (st == 1) return;
      if (st == 2) {
        st = 0;
        w.className = 'button-to-progress';
        t.textContent = 'Upload ↑';
        return;
      }
      st = 1;
      w.classList.add('run');
      b.setAttribute('aria-label', 'Uploading');
      let p = 0;
      fl.style.width = '0';
      pc.textContent = '0%';
      const step = () => {
        p = Math.min(100, p + (Math.random() * 22 + 4));
        fl.style.width = p + '%';
        pc.textContent = Math.round(p) + '%';
        if (p < 100) later(Math.random() * 180 + 80, step);
        else
          later(300, () => {
            st = 2;
            w.classList.remove('run');
            w.classList.add('done');
            fl.style.width = '0';
            t.textContent = 'Open file ↗';
            b.removeAttribute('aria-label');
          });
      };
      later(320, step);
    };
  },
});
