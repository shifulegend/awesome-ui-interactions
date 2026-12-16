UI.push({
  id: 'dock-magnify',
  title: 'Magnifying dock',
  desc: 'Icons grow as the pointer passes over them, with neighbours swelling a little; clicking one makes it bounce like it’s opening.',
  html: `<div class="dock-magnify" role="toolbar" aria-label="Apps">${[
    ['home', 'Home', '#0a5cff'],
    ['chat', 'Messages', '#20b486'],
    ['img', 'Photos', '#ff7a59'],
    ['book', 'Notes', '#ffb400'],
    ['gear', 'Settings', '#8a8f98'],
    ['mic', 'Voice', '#8a5cf6'],
  ]
    .map(([i, n, c]) => `<button aria-label="${n}" style="--c:${c}">${ic(i, 20, 2)}</button>`)
    .join('')}</div>`,
  init(r) {
    const d = q(r, '.dock-magnify'),
      B = qa(d, 'button');
    const mag = (x) =>
      B.forEach((b) => {
        if (x == null) {
          b.style.setProperty('--s', 1);
          return;
        }
        const R = b.getBoundingClientRect(),
          c = R.left + R.width / 2,
          dist = Math.abs(x - c);
        b.style.setProperty('--s', RM ? 1 : (1 + 0.6 * Math.max(0, 1 - dist / 110)).toFixed(3));
      });
    d.onpointermove = (e) => mag(e.clientX);
    d.onpointerleave = () => mag(null);
    B.forEach(
      (b) =>
        (b.onclick = () => {
          b.classList.remove('b');
          void b.offsetWidth;
          b.classList.add('b');
        }),
    );
  },
});
