UI.push({
  id: 'avatar-picker',
  title: 'Avatar picker',
  desc: 'Pick a face and a background colour; the large preview pops each time it changes.',
  html: `<div class="avatar-picker"><div class="big" aria-hidden="true"><span>🦊</span></div><div class="g" role="radiogroup" aria-label="Avatar">${[
    ['🦊', 'Fox'],
    ['🐼', 'Panda'],
    ['🐸', 'Frog'],
    ['🦉', 'Owl'],
    ['🐙', 'Octopus'],
  ]
    .map(([e, n], k) => `<button role="radio" aria-checked="${!k}" aria-label="${n}">${e}</button>`)
    .join('')}</div><div class="cl" role="radiogroup" aria-label="Background">${[
    ['#ffe2cc', 'Peach'],
    ['#d7f0e0', 'Mint'],
    ['#dbe7ff', 'Sky'],
    ['#f2ddff', 'Lilac'],
    ['#fff1b8', 'Butter'],
  ]
    .map(
      ([c, n], k) =>
        `<button role="radio" aria-checked="${!k}" aria-label="${n}" style="--c:${c}" data-c="${c}"></button>`,
    )
    .join('')}</div></div>`,
  init(r) {
    const big = q(r, '.big');
    const pop = (e) => {
      big.innerHTML = `<span style="--a:avatar-picker-pop">${e}</span>`;
    };
    const grp = (sel, fn) => {
      const bs = qa(r, sel + ' button');
      bs.forEach(
        (b) =>
          (b.onclick = () => {
            bs.forEach((x) => x.setAttribute('aria-checked', x == b));
            fn(b);
          }),
      );
    };
    grp('.g', (b) => pop(b.textContent));
    grp('.cl', (b) => {
      big.style.setProperty('--bgc', b.dataset.c);
      pop(q(big, 'span').textContent);
    });
    big.style.setProperty('--bgc', '#ffe2cc');
  },
});
