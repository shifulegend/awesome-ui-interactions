UI.push({
  id: 'liquid-heart',
  title: 'Liquid heart',
  desc: 'Red liquid rises with a wavy surface, then the heart pops and turns glossy.',
  html: `<button class="liquid-heart" aria-pressed="false" aria-label="Like"><svg viewBox="0 0 24 24"><defs><clipPath id="liquid-heart-c"><path d="M12 20.6s-7.6-4.6-9.4-9.3C1.2 7.7 3.3 4.2 6.8 4.2c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.2 7.1-1.8 4.7-9.4 9.3-9.4 9.3z"/></clipPath><linearGradient id="liquid-heart-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5961"/><stop offset=".6" stop-color="#f1484b"/></linearGradient></defs>
<g clip-path="url(#liquid-heart-c)"><g class="lq"><path class="wv" fill="url(#liquid-heart-g)" d="M0 2.4q1.5-1.2 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0V30H0z"/></g><ellipse class="gl" cx="7.3" cy="8.4" rx="1.9" ry="1.1" transform="rotate(-35 7.3 8.4)" fill="#fff"/></g>
<path class="ol" d="M12 20.6s-7.6-4.6-9.4-9.3C1.2 7.7 3.3 4.2 6.8 4.2c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.2 7.1-1.8 4.7-9.4 9.3-9.4 9.3z"/></svg></button>`,
  init(r) {
    const b = q(r, '.liquid-heart');
    let tm;
    b.onclick = () => {
      clearTimeout(tm);
      const on = !b.classList.contains('on');
      b.setAttribute('aria-pressed', on);
      b.classList.remove('full', 'pop');
      b.classList.toggle('on', on);
      if (on)
        tm = later(RM ? 0 : 720, () => {
          b.classList.add('full');
          replay(b, 'pop');
        });
    };
  },
});
