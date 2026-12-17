UI.push({
  id: 'download-drop',
  title: 'Download drop',
  desc: 'The arrow keeps dropping while a bar fills along the bottom, then the button turns green.',
  html: `<div class="download-drop-box"><button class="download-drop"><span class="ic"><span class="ar">${ic('arD', 20, 2.4)}</span></span><span class="t">Download</span><span class="bar"></span></button></div>`,
  init(r) {
    const b = q(r, '.download-drop'),
      t = q(b, '.t'),
      bar = q(b, '.bar'),
      ar = q(b, '.ar');
    let busy = 0;
    b.onclick = () => {
      if (busy) return;
      busy = 1;
      b.classList.add('go');
      t.textContent = '0%';
      let p = 0;
      const step = () => {
        p = Math.min(100, p + Math.random() * 14 + 4);
        bar.style.width = p + '%';
        t.textContent = Math.round(p) + '%';
        if (p < 100) return later(160, step);
        b.classList.remove('go');
        b.classList.add('ok');
        ar.innerHTML = ic('check', 20, 2.6);
        t.textContent = 'Saved';
        bar.style.width = '0';
        later(2000, () => {
          b.classList.remove('ok');
          ar.innerHTML = ic('arD', 20, 2.4);
          t.textContent = 'Download';
          busy = 0;
        });
      };
      step();
    };
  },
});
